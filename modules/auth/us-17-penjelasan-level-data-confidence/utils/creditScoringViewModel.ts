import {
  ClosedDailyClosingRecord,
  getActiveMerchantId,
  readClosedDailyClosings,
} from '../../../../shared/utils/dailyClosingStorage';
import { readDigitalIntegrations } from '../../../../shared/utils/digitalIntegrationStorage';
import {
  BASELINE_ELIGIBILITY_SUMMARY,
  calculateBusinessEligibility,
  resolveDataConfidence,
} from '../../us-15-skor-grade-confidence/utils/scoreCalculator';
import { GradeCode } from '../../us-15-skor-grade-confidence/types/scoring';
import {
  ConfidenceLadderCode,
  ConfidenceLevelDefinition,
  CreditScoringViewModel,
  RadarFactorScore,
} from '../types/confidence';

export const CONFIDENCE_LEVEL_MASTER: ConfidenceLevelDefinition[] = [
  {
    code: 'C1',
    title: 'Kepercayaan Rendah',
    shortBadge: 'Rendah',
    description: 'Data masih sangat terbatas.',
    badgeBgClass: 'bg-[#D9F0E2]',
    badgeTextClass: 'text-[#247A52]',
  },
  {
    code: 'C2',
    title: 'Kepercayaan Cukup',
    shortBadge: 'Cukup',
    description: 'Data sudah tersedia, tetapi masih membutuhkan kelengkapan.',
    badgeBgClass: 'bg-[#D8F0D2]',
    badgeTextClass: 'text-[#1E7E48]',
  },
  {
    code: 'C3',
    title: 'Kepercayaan Tinggi',
    shortBadge: 'Tinggi',
    description: 'Data relatif lengkap dan konsisten.',
    badgeBgClass: 'bg-[#CFEBD8]',
    badgeTextClass: 'text-[#177A57]',
  },
  {
    code: 'C4',
    title: 'Kepercayaan Sangat Tinggi',
    shortBadge: 'Sangat Tinggi',
    description:
      'Data sangat lengkap dan memiliki tingkat konsistensi tinggi.',
    badgeBgClass: 'bg-[#197B56]',
    badgeTextClass: 'text-white',
  },
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function formatRupiah(amount: number): string {
  const absFormatted = Math.abs(Math.round(amount)).toLocaleString('id-ID');
  return amount < 0 ? `-Rp${absFormatted}` : `Rp${absFormatted}`;
}

function resolveConfidenceLadderCode(
  closedRecords: ClosedDailyClosingRecord[],
  merchantId: string
): ConfidenceLadderCode {
  const baseConfidence = resolveDataConfidence(closedRecords, merchantId);
  const integrations = readDigitalIntegrations();
  const activeDigitalCount = integrations.sources.filter(
    (s) => s.connection_status === 'ACTIVE'
  ).length;
  const hasReceipt = closedRecords.some(
    (item) => item.confidence_level === 'V2' || item.receipt_file !== null
  );

  if (baseConfidence.level === 'V3') {
    const uniqueDays = new Set(closedRecords.map((r) => r.closing_date)).size;
    if (
      (activeDigitalCount >= 1 && hasReceipt && uniqueDays >= 7) ||
      (activeDigitalCount >= 2 && uniqueDays >= 2)
    ) {
      return 'C4';
    }
    return 'C3';
  }

  if (baseConfidence.level === 'V2') {
    return 'C2';
  }

  return 'C1';
}

function mapConfidenceCardCopy(
  code: ConfidenceLadderCode,
  isRated: boolean
): { badge: string; description: string } {
  const master = CONFIDENCE_LEVEL_MASTER.find((item) => item.code === code)!;
  if (code === 'C4') {
    return {
      badge: master.shortBadge,
      description:
        'Data sangat lengkap dan terverifikasi dari berbagai sumber secara konsisten.',
    };
  }
  if (code === 'C3') {
    return {
      badge: master.shortBadge,
      description:
        'Data Anda relatif lengkap dan didukung sumber data digital aktif.',
    };
  }
  if (code === 'C2') {
    return {
      badge: master.shortBadge,
      description: 'Data Anda cukup lengkap untuk analisis yang akurat.',
    };
  }
  return {
    badge: master.shortBadge,
    description: isRated
      ? 'Data baru berupa catatan mandiri dan masih membutuhkan kelengkapan bukti.'
      : 'Data masih terbatas. Mulai catat Daily Closing untuk membangun profil kepercayaan.',
  };
}

function mapGradeCardCopy(gradeCode: GradeCode): {
  categoryLabel: string;
  gradeDescription: string;
} {
  switch (gradeCode) {
    case 'A':
      return {
        categoryLabel: 'Sangat Baik',
        gradeDescription: 'Kinerja usaha Anda tergolong sangat baik.',
      };
    case 'B':
      return {
        categoryLabel: 'Baik',
        gradeDescription: 'Kinerja usaha Anda tergolong baik.',
      };
    case 'C':
      return {
        categoryLabel: 'Cukup Baik',
        gradeDescription: 'Kinerja usaha Anda tergolong cukup baik.',
      };
    case 'D':
      return {
        categoryLabel: 'Perlu Perhatian',
        gradeDescription: 'Kinerja usaha Anda perlu perhatian lebih lanjut.',
      };
    case 'E':
      return {
        categoryLabel: 'Rentan',
        gradeDescription: 'Kinerja usaha Anda dalam kondisi perlu pembenahan.',
      };
    default:
      return {
        categoryLabel: 'Belum Dinilai',
        gradeDescription:
          'Belum ada data Daily Closing yang cukup untuk menentukan grade.',
      };
  }
}

function computeFiveFactors(
  closedRecords: ClosedDailyClosingRecord[]
): RadarFactorScore[] {
  if (closedRecords.length === 0) {
    return [
      { key: 'stabilitas_omzet', label: 'Stabilitas Omzet', score: 0 },
      { key: 'profitabilitas', label: 'Profitabilitas', score: 0 },
      { key: 'disiplin_pencatatan', label: 'Disiplin Pencatatan', score: 0 },
      { key: 'pertumbuhan_usaha', label: 'Pertumbuhan Usaha', score: 0 },
      { key: 'kesehatan_arus_kas', label: 'Kesehatan Arus Kas', score: 0 },
    ];
  }

  const dailyTotals = new Map<string, number>();
  let totalIncome = 0;
  let totalExpense = 0;
  let matchCount = 0;
  let positiveBalanceCount = 0;

  for (const rec of closedRecords) {
    const inc = Math.max(0, rec.total_income);
    const exp = Math.max(0, rec.total_expense);
    totalIncome += inc;
    totalExpense += exp;
    dailyTotals.set(
      rec.closing_date,
      (dailyTotals.get(rec.closing_date) ?? 0) + inc
    );
    if (rec.reconciliation_status === 'MATCH') matchCount += 1;
    if (rec.actual_closing_balance > 0) positiveBalanceCount += 1;
  }

  const sortedDailyIncomes = Array.from(dailyTotals.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, val]) => val);

  // 1. Stabilitas Omzet (0 - 100)
  let stabilitasScore = 55;
  if (sortedDailyIncomes.length >= 2) {
    const mean =
      sortedDailyIncomes.reduce((s, v) => s + v, 0) / sortedDailyIncomes.length;
    if (mean <= 0) {
      stabilitasScore = 30;
    } else {
      const variance =
        sortedDailyIncomes.reduce((s, v) => s + (v - mean) ** 2, 0) /
        sortedDailyIncomes.length;
      const cv = Math.sqrt(variance) / mean;
      stabilitasScore = Math.round(
        clamp(30 + (1 - Math.min(cv, 1)) * 70, 20, 100)
      );
    }
  }

  // 2. Profitabilitas (0 - 100)
  let profitScore = 40;
  if (totalIncome > 0) {
    const margin = clamp((totalIncome - totalExpense) / totalIncome, -1, 1);
    profitScore =
      margin >= 0.35
        ? 100
        : margin >= 0
        ? Math.round(45 + (margin / 0.35) * 55)
        : Math.round(Math.max(5, 45 * (1 + margin)));
  } else if (totalExpense > 0) {
    profitScore = 5;
  }

  // 3. Disiplin Pencatatan (0 - 100)
  const uniqueDays = sortedDailyIncomes.length;
  const disiplinScore = Math.round(clamp((uniqueDays / 14) * 100, 15, 100));

  // 4. Pertumbuhan Usaha (0 - 100)
  let pertumbuhanScore = 50;
  if (sortedDailyIncomes.length >= 2) {
    const mid = Math.floor(sortedDailyIncomes.length / 2);
    const earlier = sortedDailyIncomes.slice(0, mid);
    const recent = sortedDailyIncomes.slice(mid);
    const avgEarlier =
      earlier.reduce((s, v) => s + v, 0) / Math.max(1, earlier.length);
    const avgRecent =
      recent.reduce((s, v) => s + v, 0) / Math.max(1, recent.length);
    if (avgEarlier > 0) {
      const growth = clamp((avgRecent - avgEarlier) / avgEarlier, -0.5, 0.5);
      pertumbuhanScore = Math.round(clamp(65 + growth * 70, 25, 100));
    } else if (avgRecent > 0) {
      pertumbuhanScore = 80;
    }
  }

  // 5. Kesehatan Arus Kas (0 - 100)
  const matchRatio = matchCount / closedRecords.length;
  const posBalanceRatio = positiveBalanceCount / closedRecords.length;
  const arusKasScore = Math.round(
    clamp(matchRatio * 70 + posBalanceRatio * 30, 15, 100)
  );

  return [
    { key: 'stabilitas_omzet', label: 'Stabilitas Omzet', score: stabilitasScore },
    { key: 'profitabilitas', label: 'Profitabilitas', score: profitScore },
    { key: 'disiplin_pencatatan', label: 'Disiplin Pencatatan', score: disiplinScore },
    { key: 'pertumbuhan_usaha', label: 'Pertumbuhan Usaha', score: pertumbuhanScore },
    { key: 'kesehatan_arus_kas', label: 'Kesehatan Arus Kas', score: arusKasScore },
  ];
}

function buildDynamicAnalysis(
  closedRecords: ClosedDailyClosingRecord[],
  factors: RadarFactorScore[],
  gradeCode: GradeCode
): { summary: string; points: [string, string, string] } {
  if (closedRecords.length === 0) {
    return {
      summary:
        'Belum ada riwayat Daily Closing berstatus CLOSED. Lakukan pencatatan harian agar sistem dapat menganalisis kondisi keuangan usaha Anda.',
      points: [
        'Catat Daily Closing secara rutin untuk membentuk stabilitas omzet.',
        'Unggah bukti nota (OCR) atau hubungkan QRIS/POS untuk meningkatkan Confidence.',
        'Pastikan rekonsiliasi kas sesuai agar skor kesehatan usaha optimal.',
      ],
    };
  }

  const totalIncome = closedRecords.reduce(
    (s, r) => s + Math.max(0, r.total_income),
    0
  );
  const totalExpense = closedRecords.reduce(
    (s, r) => s + Math.max(0, r.total_expense),
    0
  );
  const netSurplus = totalIncome - totalExpense;
  const matchCount = closedRecords.filter(
    (r) => r.reconciliation_status === 'MATCH'
  ).length;
  const matchPct = Math.round((matchCount / closedRecords.length) * 100);
  const uniqueDays = new Set(closedRecords.map((r) => r.closing_date)).size;

  const stabilitas = factors.find((f) => f.key === 'stabilitas_omzet')?.score ?? 0;

  const summary =
    gradeCode === 'A' || gradeCode === 'B'
      ? 'Usaha Anda menunjukkan kondisi keuangan yang stabil dengan pengelolaan arus kas dan pencatatan yang baik.'
      : gradeCode === 'C'
      ? 'Usaha Anda berada pada kondisi cukup stabil, namun masih ada ruang peningkatan pada konsistensi arus kas.'
      : 'Arus kas usaha Anda memerlukan perhatian lebih lanjut pada pengendalian pengeluaran dan disiplin tutup buku.';

  const point1 = `Stabilitas omzet tercatat pada skor ${stabilitas}/100 dari ${uniqueDays} hari pencatatan Daily Closing.`;
  const point2 =
    netSurplus >= 0
      ? `Arus kas menunjukkan surplus bersih sebesar ${formatRupiah(netSurplus)}.`
      : `Pengeluaran melampaui pemasukan sebesar ${formatRupiah(Math.abs(netSurplus))}; perlu evaluasi arus kas.`;
  const riskLabel =
    gradeCode === 'A' || gradeCode === 'B'
      ? 'rendah'
      : gradeCode === 'C'
      ? 'sedang'
      : 'perlu perhatian';
  const point3 = `Kesesuaian rekonsiliasi kas mencapai ${matchPct}% dengan tingkat risiko kredit kategori ${riskLabel}.`;

  return {
    summary,
    points: [point1, point2, point3],
  };
}

export const BASELINE_CREDIT_SCORING_VIEW_MODEL: CreditScoringViewModel = {
  isRated: false,
  healthScore: BASELINE_ELIGIBILITY_SUMMARY.healthScore,
  categoryLabel: 'Belum Dinilai',
  gradeCode: BASELINE_ELIGIBILITY_SUMMARY.gradeCode,
  gradeDescription:
    'Belum ada data Daily Closing yang cukup untuk menentukan grade.',
  confidenceCode: 'C1',
  confidenceShortBadge: 'Rendah',
  confidenceDescription:
    'Data masih terbatas. Mulai catat Daily Closing untuk membangun profil kepercayaan.',
  radarFactors: computeFiveFactors([]),
  analysisSummary:
    'Belum ada riwayat Daily Closing berstatus CLOSED. Lakukan pencatatan harian agar sistem dapat menganalisis kondisi keuangan usaha Anda.',
  analysisPoints: [
    'Catat Daily Closing secara rutin untuk membentuk stabilitas omzet.',
    'Unggah bukti nota (OCR) atau hubungkan QRIS/POS untuk meningkatkan Confidence.',
    'Pastikan rekonsiliasi kas sesuai agar skor kesehatan usaha optimal.',
  ],
  totalClosedDays: 0,
  canGeneratePassport: false,
};

export function buildCreditScoringViewModel(): CreditScoringViewModel {
  if (typeof window === 'undefined') {
    return BASELINE_CREDIT_SCORING_VIEW_MODEL;
  }

  const merchantId = getActiveMerchantId();
  const closedRecords = readClosedDailyClosings(merchantId);
  const eligibility = calculateBusinessEligibility();
  const confidenceCode = resolveConfidenceLadderCode(closedRecords, merchantId);
  const confidenceCopy = mapConfidenceCardCopy(
    confidenceCode,
    eligibility.isRated
  );
  const gradeCopy = mapGradeCardCopy(eligibility.gradeCode);
  const radarFactors = computeFiveFactors(closedRecords);
  const analysis = buildDynamicAnalysis(
    closedRecords,
    radarFactors,
    eligibility.gradeCode
  );

  return {
    isRated: eligibility.isRated,
    healthScore: eligibility.healthScore,
    categoryLabel: gradeCopy.categoryLabel,
    gradeCode: eligibility.gradeCode,
    gradeDescription: gradeCopy.gradeDescription,
    confidenceCode,
    confidenceShortBadge: confidenceCopy.badge,
    confidenceDescription: confidenceCopy.description,
    radarFactors,
    analysisSummary: analysis.summary,
    analysisPoints: analysis.points,
    totalClosedDays: eligibility.totalClosedDays,
    canGeneratePassport: false,
  };
}
