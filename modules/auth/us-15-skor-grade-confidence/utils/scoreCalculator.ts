import {
  ClosedDailyClosingRecord,
  EVIDENCE_RECEIPTS_STORAGE_KEY,
  getActiveMerchantId,
  getLocalTodayYmd,
  readClosedDailyClosings,
} from '../../../../shared/utils/dailyClosingStorage';
import {
  DigitalProviderType,
  readDigitalIntegrations,
} from '../../../../shared/utils/digitalIntegrationStorage';
import {
  BusinessEligibilitySummary,
  ChartPeriod,
  DataConfidenceCode,
  GradeCode,
  ScoreHistoryPoint,
} from '../types/scoring';

interface GradeMapping {
  code: Exclude<GradeCode, '-'>;
  label: string;
  description: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function mapScoreToGrade(score: number): GradeMapping {
  if (score >= 800) {
    return {
      code: 'A',
      label: 'Sangat Sehat',
      description: 'Kesehatan usaha dalam kategori sangat baik',
    };
  }
  if (score >= 650) {
    return {
      code: 'B',
      label: 'Sehat',
      description: 'Kesehatan usaha dalam kategori baik',
    };
  }
  if (score >= 500) {
    return {
      code: 'C',
      label: 'Cukup Sehat',
      description: 'Kesehatan usaha dalam kategori cukup baik',
    };
  }
  if (score >= 350) {
    return {
      code: 'D',
      label: 'Perlu Perhatian',
      description: 'Kesehatan usaha perlu perhatian lebih lanjut',
    };
  }
  return {
    code: 'E',
    label: 'Rentan',
    description: 'Kesehatan usaha dalam kondisi rentan',
  };
}

function formatYmdShortId(ymd: string): string {
  const parts = ymd.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return ymd;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
  }).format(date);
}

function formatYmdFullId(ymd: string): string {
  const parts = ymd.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return ymd;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatUpdatedBannerDate(
  closingDate: string | null,
  timestampIso: string | null
): string | null {
  if (timestampIso) {
    const parsed = new Date(timestampIso);
    if (!Number.isNaN(parsed.getTime())) {
      const dateStr = new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Asia/Jakarta',
      }).format(parsed);
      const timeStr = new Intl.DateTimeFormat('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Jakarta',
      })
        .format(parsed)
        .replace(':', '.');
      return `${dateStr} pukul ${timeStr} WIB`;
    }
  }
  if (closingDate) {
    return formatYmdFullId(closingDate);
  }
  return null;
}

/**
 * Menghitung Health Score (0-1000) secara deterministik dari riwayat Daily Closing berstatus CLOSED:
 * 1. Profitabilitas arus kas (maks 350)
 * 2. Akurasi rekonsiliasi MATCH vs DISCREPANCY (maks 250)
 * 3. Kestabilan omzet harian (maks 200)
 * 4. Disiplin pencatatan & saldo kas positif (maks 200)
 */
export function computeHealthScoreFromClosings(
  records: ClosedDailyClosingRecord[]
): number {
  if (records.length === 0) return 0;

  let totalIncome = 0;
  let totalExpense = 0;
  let accuracySum = 0;
  let positiveBalanceCount = 0;
  const dailyIncomeMap = new Map<string, number>();

  for (const record of records) {
    const income = Math.max(0, record.total_income);
    const expense = Math.max(0, record.total_expense);

    totalIncome += income;
    totalExpense += expense;

    dailyIncomeMap.set(
      record.closing_date,
      (dailyIncomeMap.get(record.closing_date) ?? 0) + income
    );

    if (record.reconciliation_status === 'MATCH') {
      accuracySum += 1;
    } else {
      const denom = Math.max(
        Math.abs(record.actual_closing_balance),
        income,
        100_000
      );
      const ratio = 1 - Math.abs(record.variance_amount) / denom;
      accuracySum += Math.max(0.2, ratio);
    }

    if (record.actual_closing_balance > 0) {
      positiveBalanceCount += 1;
    }
  }

  let profitScore = 120;
  if (totalIncome > 0) {
    const margin = clamp((totalIncome - totalExpense) / totalIncome, -1, 1);
    if (margin >= 0.35) {
      profitScore = 350;
    } else if (margin >= 0) {
      profitScore = 150 + (margin / 0.35) * 200;
    } else {
      profitScore = Math.max(0, 150 * (1 + margin));
    }
  } else if (totalExpense > 0) {
    profitScore = 0;
  }

  const reconciliationScore = (accuracySum / records.length) * 250;

  const dailyIncomes = Array.from(dailyIncomeMap.values());
  let stabilityScore = 100;
  if (dailyIncomes.length >= 2) {
    const mean =
      dailyIncomes.reduce((sum, val) => sum + val, 0) / dailyIncomes.length;
    if (mean <= 0) {
      stabilityScore = 80;
    } else {
      const variance =
        dailyIncomes.reduce((sum, val) => sum + (val - mean) ** 2, 0) /
        dailyIncomes.length;
      const cv = Math.sqrt(variance) / mean;
      const stabilityRatio = clamp(1 - Math.min(cv, 1), 0, 1);
      stabilityScore = 80 + stabilityRatio * 120;
    }
  }

  const uniqueDays = dailyIncomeMap.size;
  const disciplineScore = Math.min(1, uniqueDays / 14) * 150;
  const balanceScore = (positiveBalanceCount / records.length) * 50;

  return Math.round(
    clamp(
      profitScore +
        reconciliationScore +
        stabilityScore +
        disciplineScore +
        balanceScore,
      0,
      1000
    )
  );
}

function formatProviderNameList(providers: DigitalProviderType[]): string {
  const labels = providers.map((type) =>
    type === 'QRIS'
      ? 'QRIS'
      : type === 'POS'
      ? 'Aplikasi Kasir/POS'
      : 'Mutasi Rekening'
  );
  if (labels.length === 0) return '';
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} dan ${labels[1]}`;
  return `${labels.slice(0, -1).join(', ')}, dan ${labels[labels.length - 1]}`;
}

function hasConfirmedReceiptInStorage(merchantId: string): boolean {
  if (typeof window === 'undefined') return false;
  const raw = localStorage.getItem(EVIDENCE_RECEIPTS_STORAGE_KEY);
  if (!raw) return false;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return false;
    return parsed.some((item) => {
      if (typeof item !== 'object' || item === null) return false;
      const rec = item as {
        merchant_id?: unknown;
        is_user_confirmed?: unknown;
      };
      const itemMerchant =
        typeof rec.merchant_id === 'string' && rec.merchant_id.trim()
          ? rec.merchant_id.trim()
          : merchantId;
      return itemMerchant === merchantId && rec.is_user_confirmed !== false;
    });
  } catch {
    return false;
  }
}

export function resolveDataConfidence(
  closedRecords: ClosedDailyClosingRecord[],
  merchantId: string
): {
  level: DataConfidenceCode;
  badge: string;
  description: string;
} {
  const integrations = readDigitalIntegrations();
  const activeProviders = integrations.sources
    .filter((s) => s.connection_status === 'ACTIVE')
    .map((s) => s.provider_type);

  if (activeProviders.length > 0) {
    return {
      level: 'V3',
      badge: 'Terverifikasi',
      description: `Didukung oleh ${formatProviderNameList(activeProviders)} dan sumber data digital`,
    };
  }

  const hasReceiptInClosings = closedRecords.some(
    (item) => item.confidence_level === 'V2' || item.receipt_file !== null
  );
  if (hasReceiptInClosings || hasConfirmedReceiptInStorage(merchantId)) {
    return {
      level: 'V2',
      badge: 'Dengan Bukti Nota',
      description: 'Didukung oleh bukti nota transaksi yang telah diunggah',
    };
  }

  return {
    level: 'V1',
    badge: 'Catatan Mandiri',
    description:
      closedRecords.length === 0
        ? 'Belum ada bukti nota atau koneksi sumber data digital'
        : 'Berdasarkan pencatatan kas harian secara mandiri',
  };
}

function buildScoreHistory(
  closedRecords: ClosedDailyClosingRecord[]
): ScoreHistoryPoint[] {
  if (closedRecords.length === 0) return [];

  const sortedAsc = [...closedRecords].sort((a, b) => {
    const dateCompare = a.closing_date.localeCompare(b.closing_date);
    if (dateCompare !== 0) return dateCompare;
    const aTime = Date.parse(a.locked_at ?? a.created_at ?? '');
    const bTime = Date.parse(b.locked_at ?? b.created_at ?? '');
    return (Number.isNaN(aTime) ? 0 : aTime) - (Number.isNaN(bTime) ? 0 : bTime);
  });

  const uniqueDates = Array.from(
    new Set(sortedAsc.map((record) => record.closing_date))
  );

  const history: ScoreHistoryPoint[] = [];

  for (const date of uniqueDates) {
    const cumulativeRecords = sortedAsc.filter(
      (record) => record.closing_date <= date
    );
    const dayRecords = sortedAsc.filter((record) => record.closing_date === date);
    const dailyIncome = dayRecords.reduce(
      (sum, record) => sum + record.total_income,
      0
    );
    const dailyExpense = dayRecords.reduce(
      (sum, record) => sum + record.total_expense,
      0
    );

    const score = computeHealthScoreFromClosings(cumulativeRecords);
    const grade = mapScoreToGrade(score);

    history.push({
      date,
      shortLabel: formatYmdShortId(date),
      fullLabel: formatYmdFullId(date),
      score,
      grade: grade.code,
      gradeLabel: grade.label,
      dailyIncome,
      dailyExpense,
    });
  }

  return history;
}

export function filterHistoryByPeriod(
  history: ScoreHistoryPoint[],
  period: ChartPeriod
): ScoreHistoryPoint[] {
  if (history.length === 0) return [];

  const days = period === '7d' ? 7 : period === '14d' ? 14 : 30;
  const todayYmd = getLocalTodayYmd();
  const [y, m, d] = todayYmd.split('-').map(Number);
  const anchor = new Date(y, m - 1, d);
  anchor.setDate(anchor.getDate() - (days - 1));

  const cutoffYear = anchor.getFullYear();
  const cutoffMonth = String(anchor.getMonth() + 1).padStart(2, '0');
  const cutoffDay = String(anchor.getDate()).padStart(2, '0');
  const cutoffYmd = `${cutoffYear}-${cutoffMonth}-${cutoffDay}`;

  return history.filter((point) => point.date >= cutoffYmd);
}

export const BASELINE_ELIGIBILITY_SUMMARY: BusinessEligibilitySummary = {
  isRated: false,
  healthScore: null,
  healthScoreDescription:
    'Data belum cukup untuk menilai skor. Catat Daily Closing terlebih dahulu.',
  gradeCode: '-',
  gradeLabel: 'Belum Dinilai',
  confidenceLevel: 'V1',
  confidenceBadge: 'Catatan Mandiri',
  confidenceDescription: 'Belum ada bukti nota atau koneksi sumber data digital',
  totalClosedDays: 0,
  lastClosingDate: null,
  lastUpdatedAt: null,
  lastUpdatedText: null,
  history: [],
};

export function calculateBusinessEligibility(): BusinessEligibilitySummary {
  if (typeof window === 'undefined') {
    return BASELINE_ELIGIBILITY_SUMMARY;
  }

  const merchantId = getActiveMerchantId();
  const closedRecords = readClosedDailyClosings(merchantId);
  const confidence = resolveDataConfidence(closedRecords, merchantId);

  if (closedRecords.length === 0) {
    return {
      ...BASELINE_ELIGIBILITY_SUMMARY,
      confidenceLevel: confidence.level,
      confidenceBadge: confidence.badge,
      confidenceDescription: confidence.description,
    };
  }

  const healthScore = computeHealthScoreFromClosings(closedRecords);
  const grade = mapScoreToGrade(healthScore);
  const history = buildScoreHistory(closedRecords);
  const latest = closedRecords[0];
  const lastUpdatedAt = latest.locked_at ?? latest.created_at ?? null;
  const lastUpdatedText = formatUpdatedBannerDate(
    latest.closing_date,
    lastUpdatedAt
  );

  return {
    isRated: true,
    healthScore,
    healthScoreDescription: grade.description,
    gradeCode: grade.code,
    gradeLabel: grade.label,
    confidenceLevel: confidence.level,
    confidenceBadge: confidence.badge,
    confidenceDescription: confidence.description,
    totalClosedDays: history.length,
    lastClosingDate: latest.closing_date,
    lastUpdatedAt,
    lastUpdatedText,
    history,
  };
}
