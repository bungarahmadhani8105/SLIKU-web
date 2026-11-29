/**
 * US-18: Kalkulasi 5 Faktor Skor
 *
 * Faktor dan bobot sesuai spec:
 *   CASH_STRENGTH   — Kekuatan Arus Kas      30%
 *   REV_STABILITY   — Stabilitas Pendapatan  25%
 *   DISCIPLINE      — Kedisiplinan Pencatatan 20%
 *   EVIDENCE        — Kelengkapan Bukti Data 15%
 *   LIQUIDITY       — Ketahanan Likuiditas   10%
 *
 * Kalkulasi sinkron dengan US-17 (computeFiveFactors di creditScoringViewModel.ts)
 * agar total Health Score tidak bertentangan.
 */

import {
  ClosedDailyClosingRecord,
  EVIDENCE_RECEIPTS_STORAGE_KEY,
  getActiveMerchantId,
  readClosedDailyClosings,
} from '../../../../shared/utils/dailyClosingStorage';
import { readDigitalIntegrations } from '../../../../shared/utils/digitalIntegrationStorage';
import { readUserProfile } from '../../../../shared/utils/profileStorage';
import {
  FactorCode,
  FactorScoreItem,
  FiveFactorViewModel,
  StatusCategory,
} from '../types/factorScore';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function formatRupiah(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString('id-ID');
  return amount < 0 ? `-Rp${abs}` : `Rp${abs}`;
}

function resolveStatus(score: number, isRated: boolean): StatusCategory {
  if (!isRated) return 'UNRATED';
  if (score >= 75) return 'STRONG';
  if (score >= 50) return 'MODERATE';
  return 'WEAK';
}

// ---------------------------------------------------------------------------
// 5-Faktor kalkulasi (sinkron dengan US-17 computeFiveFactors)
// ---------------------------------------------------------------------------

interface RawFactorScores {
  cashStrength: number;    // 0-100
  revStability: number;    // 0-100
  discipline: number;      // 0-100
  evidence: number;        // 0-100
  liquidity: number;       // 0-100
}

function computeRawFactorScores(
  closedRecords: ClosedDailyClosingRecord[]
): RawFactorScores {
  if (closedRecords.length === 0) {
    return {
      cashStrength: 0,
      revStability: 0,
      discipline: 0,
      evidence: 0,
      liquidity: 0,
    };
  }

  const dailyTotals = new Map<string, number>();
  let totalIncome = 0;
  let totalExpense = 0;
  let matchCount = 0;
  let positiveBalanceCount = 0;
  let totalActualBalance = 0;
  let hasReceiptCount = 0;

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
    totalActualBalance += rec.actual_closing_balance;
    if (rec.confidence_level === 'V2' || rec.receipt_file !== null)
      hasReceiptCount += 1;
  }

  const sortedDailyIncomes = Array.from(dailyTotals.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, v]) => v);

  const uniqueDays = sortedDailyIncomes.length;

  // ---- 1. Kekuatan Arus Kas (30%) ---- Surplus / Pemasukan
  let cashStrength = 40;
  if (totalIncome > 0) {
    const surplusRatio = clamp(
      (totalIncome - totalExpense) / totalIncome,
      -1,
      1
    );
    cashStrength =
      surplusRatio >= 0.35
        ? 100
        : surplusRatio >= 0
        ? Math.round(45 + (surplusRatio / 0.35) * 55)
        : Math.round(Math.max(5, 45 * (1 + surplusRatio)));
  } else if (totalExpense > 0) {
    cashStrength = 5;
  }

  // ---- 2. Stabilitas Pendapatan (25%) ---- CV omzet harian
  let revStability = 55;
  if (sortedDailyIncomes.length >= 2) {
    const mean =
      sortedDailyIncomes.reduce((s, v) => s + v, 0) /
      sortedDailyIncomes.length;
    if (mean <= 0) {
      revStability = 30;
    } else {
      const variance =
        sortedDailyIncomes.reduce((s, v) => s + (v - mean) ** 2, 0) /
        sortedDailyIncomes.length;
      const cv = Math.sqrt(variance) / mean;
      revStability = Math.round(
        clamp(30 + (1 - Math.min(cv, 1)) * 70, 20, 100)
      );
    }
  }

  // ---- 3. Kedisiplinan Pencatatan (20%) ---- rutinitas daily closing
  const discipline = Math.round(clamp((uniqueDays / 14) * 100, 15, 100));

  // ---- 4. Kelengkapan Bukti Data (15%) ---- rasio nota / integrasi digital
  const integrations = readDigitalIntegrations();
  const activeDigitalCount = integrations.sources.filter(
    (s) => s.connection_status === 'ACTIVE'
  ).length;

  // Ambil bukti dari localStorage EVIDENCE_RECEIPTS_STORAGE_KEY
  let receiptRatio = hasReceiptCount / closedRecords.length;

  // Boost jika ada integrasi digital aktif
  const digitalBoost = Math.min(activeDigitalCount * 0.15, 0.4);
  const evidenceRaw = clamp(receiptRatio + digitalBoost, 0, 1);
  const evidence = Math.round(clamp(evidenceRaw * 100, 5, 100));

  // ---- 5. Ketahanan Likuiditas (10%) ---- saldo vs avg pengeluaran
  const matchRatio = matchCount / closedRecords.length;
  const posBalanceRatio = positiveBalanceCount / closedRecords.length;
  let liquidity = Math.round(
    clamp(matchRatio * 60 + posBalanceRatio * 40, 10, 100)
  );

  // Tambahan: jika average balance mencukupi 3+ hari pengeluaran, boost
  if (totalExpense > 0) {
    const avgDailyExp = totalExpense / closedRecords.length;
    const avgBalance = totalActualBalance / closedRecords.length;
    if (avgBalance >= avgDailyExp * 3) {
      liquidity = Math.min(100, liquidity + 10);
    }
  }

  return {
    cashStrength: Math.round(cashStrength),
    revStability: Math.round(revStability),
    discipline: Math.round(discipline),
    evidence: Math.round(evidence),
    liquidity: Math.round(liquidity),
  };
}

// ---------------------------------------------------------------------------
// Diagnostic notes & recommendations (dinamis)
// ---------------------------------------------------------------------------

function buildDiagnosticNote(
  code: FactorCode,
  score: number,
  records: ClosedDailyClosingRecord[]
): string {
  const totalIncome = records.reduce((s, r) => s + Math.max(0, r.total_income), 0);
  const totalExpense = records.reduce((s, r) => s + Math.max(0, r.total_expense), 0);
  const uniqueDays = new Set(records.map((r) => r.closing_date)).size;
  const matchCount = records.filter((r) => r.reconciliation_status === 'MATCH').length;
  const matchPct = records.length ? Math.round((matchCount / records.length) * 100) : 0;
  const surplusRatio =
    totalIncome > 0
      ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100)
      : 0;

  switch (code) {
    case 'CASH_STRENGTH':
      if (score >= 75)
        return `Surplus kas harian rata-rata mencapai ${surplusRatio}% dari total pemasukan.`;
      if (score >= 50)
        return `Surplus kas cukup positif (${surplusRatio}%), namun masih bisa ditingkatkan.`;
      return `Pengeluaran melebihi atau mendekati pemasukan (surplus ${surplusRatio}%). Perlu pengendalian biaya.`;

    case 'REV_STABILITY':
      if (score >= 75)
        return `Omzet harian stabil dalam ${uniqueDays} hari terakhir tanpa penurunan tajam.`;
      if (score >= 50)
        return `Omzet cukup stabil selama ${uniqueDays} hari, tetapi masih ada fluktuasi sedang.`;
      return `Omzet harian berfluktuasi cukup tinggi selama ${uniqueDays} hari pencatatan.`;

    case 'DISCIPLINE':
      if (score >= 75)
        return `Rutin melakukan Daily Closing dengan tingkat kecocokan kas ${matchPct}%.`;
      if (score >= 50)
        return `Pencatatan cukup teratur selama ${uniqueDays} hari, kecocokan kas ${matchPct}%.`;
      return `Pencatatan masih belum konsisten (${uniqueDays} hari) dengan kecocokan kas ${matchPct}%.`;

    case 'EVIDENCE':
      if (score >= 75)
        return `Sebagian besar transaksi sudah dilengkapi bukti nota atau integrasi digital.`;
      if (score >= 50)
        return `Sebagian transaksi sudah ada buktinya, namun kelengkapan masih perlu ditingkatkan.`;
      return `Hanya sedikit transaksi yang dilengkapi foto nota atau sumber data digital.`;

    case 'LIQUIDITY':
      if (score >= 75)
        return `Saldo kas tersedia cukup untuk menutup biaya operasional beberapa hari ke depan.`;
      if (score >= 50)
        return `Ketahanan likuiditas cukup, namun perlu dijaga agar tidak turun lebih jauh.`;
      return `Saldo kas harian rata-rata kurang memadai untuk menutup biaya operasional rutin.`;

    default:
      return 'Data belum tersedia.';
  }
}

function buildRecommendation(code: FactorCode, score: number): string {
  if (score >= 75) {
    return 'Pertahankan kondisi ini dengan konsistensi pencatatan setiap hari.';
  }

  switch (code) {
    case 'CASH_STRENGTH':
      return 'Kurangi pengeluaran yang tidak perlu dan tingkatkan margin usaha agar surplus kas meningkat.';
    case 'REV_STABILITY':
      return 'Lakukan promosi rutin atau program loyalitas pelanggan untuk menstabilkan omzet harian.';
    case 'DISCIPLINE':
      return 'Biasakan melakukan Daily Closing setiap hari, idealnya sebelum pukul 22.00, dan pastikan rekonsiliasi kas sesuai.';
    case 'EVIDENCE':
      return 'Foto setiap nota pengeluaran besar dan hubungkan sumber digital (QRIS/POS) agar bukti data lebih lengkap.';
    case 'LIQUIDITY':
      return 'Jaga saldo kas minimal setara 3–5 hari pengeluaran operasional sebagai cadangan likuiditas.';
    default:
      return 'Lakukan pencatatan rutin untuk meningkatkan skor faktor ini.';
  }
}

// ---------------------------------------------------------------------------
// Master static factor metadata
// ---------------------------------------------------------------------------

const FACTOR_META: Record<
  FactorCode,
  { name: string; subtitle: string; weight: number; icon: string }
> = {
  CASH_STRENGTH: {
    name: 'Kekuatan Arus Kas',
    subtitle: 'Kemampuan menghasilkan arus kas yang stabil.',
    weight: 30,
    icon: 'coins',
  },
  REV_STABILITY: {
    name: 'Stabilitas Pendapatan',
    subtitle: 'Konsistensi pendapatan usaha dari waktu ke waktu.',
    weight: 25,
    icon: 'bar-chart-3',
  },
  DISCIPLINE: {
    name: 'Kedisiplinan Pencatatan',
    subtitle: 'Ketepatan dan konsistensi pencatatan transaksi.',
    weight: 20,
    icon: 'file-check-2',
  },
  EVIDENCE: {
    name: 'Kelengkapan Bukti Data',
    subtitle: 'Ketersediaan bukti transaksi (foto nota, dll).',
    weight: 15,
    icon: 'camera',
  },
  LIQUIDITY: {
    name: 'Ketahanan Likuiditas',
    subtitle: 'Kemampuan memenuhi kewajiban jangka pendek.',
    weight: 10,
    icon: 'shield-check',
  },
};

const FACTOR_ORDER: FactorCode[] = [
  'CASH_STRENGTH',
  'REV_STABILITY',
  'DISCIPLINE',
  'EVIDENCE',
  'LIQUIDITY',
];

// ---------------------------------------------------------------------------
// Build dynamic tip
// ---------------------------------------------------------------------------

function buildDynamicTip(weakest: FactorScoreItem[]): string {
  if (weakest.length === 0) {
    return 'Semua faktor dalam kondisi optimal! Pertahankan konsistensi pencatatan setiap harinya.';
  }
  const names = weakest.map((f) => `**${f.factorName}**`).join(', ');
  return `Fokus pada faktor yang masih perlu perhatian: ${names}, agar skor kesehatan usaha Anda semakin baik.`;
}

// ---------------------------------------------------------------------------
// Public builder
// ---------------------------------------------------------------------------

export const BASELINE_FIVE_FACTOR_VIEW_MODEL: FiveFactorViewModel = {
  isRated: false,
  overallHealthScore: 0,
  gradeCode: '-',
  factors: FACTOR_ORDER.map((code) => {
    const meta = FACTOR_META[code];
    return {
      factorCode: code,
      factorName: meta.name,
      factorSubtitle: meta.subtitle,
      weightPercentage: meta.weight,
      rawScore: 0,
      weightedContribution: 0,
      statusCategory: 'UNRATED',
      diagnosticNote: 'Belum ada data Daily Closing untuk faktor ini.',
      recommendation: 'Mulai lakukan Daily Closing untuk mendapatkan penilaian faktor.',
      iconName: meta.icon,
    };
  }),
  weakestFactors: [],
  dynamicTip:
    'Mulai catat Daily Closing setiap hari agar sistem dapat menghitung faktor skor usaha Anda.',
};

export function buildFiveFactorViewModel(): FiveFactorViewModel {
  if (typeof window === 'undefined') {
    return BASELINE_FIVE_FACTOR_VIEW_MODEL;
  }

  const merchantId = getActiveMerchantId();
  const closedRecords = readClosedDailyClosings(merchantId);

  if (closedRecords.length === 0) {
    return BASELINE_FIVE_FACTOR_VIEW_MODEL;
  }

  const raw = computeRawFactorScores(closedRecords);

  const scoreMap: Record<FactorCode, number> = {
    CASH_STRENGTH: raw.cashStrength,
    REV_STABILITY: raw.revStability,
    DISCIPLINE: raw.discipline,
    EVIDENCE: raw.evidence,
    LIQUIDITY: raw.liquidity,
  };

  const factors: FactorScoreItem[] = FACTOR_ORDER.map((code) => {
    const meta = FACTOR_META[code];
    const score = scoreMap[code];
    const status = resolveStatus(score, true);
    return {
      factorCode: code,
      factorName: meta.name,
      factorSubtitle: meta.subtitle,
      weightPercentage: meta.weight,
      rawScore: score,
      weightedContribution: parseFloat(
        ((score * meta.weight) / 10).toFixed(1)
      ),
      statusCategory: status,
      diagnosticNote: buildDiagnosticNote(code, score, closedRecords),
      recommendation: buildRecommendation(code, score),
      iconName: meta.icon,
    };
  });

  // Health Score total (skala 1000) = sum(rawScore * weight / 10)
  const overallHealthScore = Math.round(
    factors.reduce((s, f) => s + f.weightedContribution, 0)
  );

  // Grade
  let gradeCode = 'E';
  if (overallHealthScore >= 800) gradeCode = 'A';
  else if (overallHealthScore >= 650) gradeCode = 'B';
  else if (overallHealthScore >= 500) gradeCode = 'C';
  else if (overallHealthScore >= 350) gradeCode = 'D';

  // Weakest = faktor bukan STRONG, diurutkan skor terendah dulu
  const weakestFactors = factors
    .filter((f) => f.statusCategory !== 'STRONG')
    .sort((a, b) => a.rawScore - b.rawScore)
    .slice(0, 2);

  return {
    isRated: true,
    overallHealthScore,
    gradeCode,
    factors,
    weakestFactors,
    dynamicTip: buildDynamicTip(weakestFactors),
  };
}
