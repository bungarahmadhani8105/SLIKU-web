/**
 * NEW US-18: Kalkulasi 5 Faktor Skor (Berbasis Akuntansi UMKM)
 *
 * Faktor:
 *   REV_STABILITY   - Stabilitas Omzet
 *   PROFITABILITY   - Profitabilitas (margin murni: penjualan - (stok + beban ops), tanpa prive/modal)
 *   DISCIPLINE      - Disiplin Pencatatan
 *   GROWTH          - Pertumbuhan Usaha
 *   CASH_HEALTH     - Kesehatan Arus Kas (surplus kas bersih vs sisa utang berjalan)
 */

import {
  ClosedDailyClosingRecord,
  getActiveMerchantId,
  readClosedDailyClosings,
} from '../../../../shared/utils/dailyClosingStorage';
import { readDigitalIntegrations } from '../../../../shared/utils/digitalIntegrationStorage';
import {
  FactorCode,
  FactorScoreItem,
  FiveFactorViewModel,
  StatusCategory,
} from '../types/factorScore';

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function resolveStatus(score: number, isRated: boolean): StatusCategory {
  if (!isRated) return 'UNRATED';
  if (score >= 75) return 'STRONG';
  if (score >= 50) return 'MODERATE';
  return 'WEAK';
}

interface AccountingMetrics {
  revStability: number;
  profitability: number;
  discipline: number;
  growth: number;
  cashHealth: number;
  netMarginPct: number;
  outstandingDebt: number;
  uniqueDays: number;
  closedCount: number;
  growthPct: number;
}

function computeAccountingMetrics(
  records: ClosedDailyClosingRecord[]
): AccountingMetrics {
  const sorted = [...records].sort((a, b) =>
    a.closing_date.localeCompare(b.closing_date)
  );
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 30);
  const cutoffYmd = cutoff.toISOString().slice(0, 10);
  const last30 = sorted.filter((r) => r.closing_date >= cutoffYmd);
  const windowRecords = last30.length > 0 ? last30 : sorted;

  const dailySales = new Map<string, number>();
  let totalSales = 0;
  let totalExpense = 0;
  let totalBalance = 0;
  let matchCount = 0;
  let receiptCount = 0;

  for (const r of windowRecords) {
    const sales = Math.max(0, Number(r.total_income ?? 0));
    const expense = Math.max(0, Number(r.total_expense ?? 0));
    totalSales += sales;
    totalExpense += expense;
    totalBalance += Number(r.actual_closing_balance ?? 0);
    dailySales.set(r.closing_date, (dailySales.get(r.closing_date) ?? 0) + sales);
    if (r.reconciliation_status === 'MATCH') matchCount += 1;
    if (r.confidence_level === 'V2' || r.receipt_file !== null) receiptCount += 1;
  }

  const dailyValues = Array.from(dailySales.values());
  const uniqueDays = dailyValues.length;

  // 1. Stabilitas Omzet
  let revStability = 55;
  if (dailyValues.length >= 2) {
    const mean = dailyValues.reduce((s, v) => s + v, 0) / dailyValues.length;
    if (mean <= 0) {
      revStability = 25;
    } else {
      const variance =
        dailyValues.reduce((s, v) => s + (v - mean) ** 2, 0) / dailyValues.length;
      const cv = Math.sqrt(variance) / mean;
      revStability = Math.round(clamp(30 + (1 - Math.min(cv, 1)) * 70, 20, 100));
    }
  }

  // 2. Profitabilitas (margin usaha murni, memisahkan prive/modal di level sumber data)
  const netProfit = totalSales - totalExpense;
  const netMarginPct =
    totalSales > 0 ? Math.round((netProfit / totalSales) * 100) : netProfit >= 0 ? 0 : -100;
  const profitability =
    totalSales > 0
      ? Math.round(clamp(50 + netMarginPct * 1.25, 5, 100))
      : netProfit >= 0
        ? 45
        : 10;

  // 3. Disiplin Pencatatan (rutinitas CLOSED + bukti nota/digital)
  const integrations = readDigitalIntegrations();
  const activeDigital = integrations.sources.filter(
    (s) => s.connection_status === 'ACTIVE'
  ).length;
  const dayScore = (uniqueDays / 14) * 55;
  const matchScore = (matchCount / Math.max(1, windowRecords.length)) * 25;
  const evidenceScore =
    clamp(receiptCount / Math.max(1, windowRecords.length) + activeDigital * 0.15, 0, 1) *
    20;
  const discipline = Math.round(clamp(dayScore + matchScore + evidenceScore, 10, 100));

  // 4. Pertumbuhan Usaha (paruh kedua vs paruh pertama periode)
  let growthPct = 0;
  let growth = 55;
  if (dailyValues.length >= 2) {
    const mid = Math.floor(dailyValues.length / 2);
    const prevSum = dailyValues.slice(0, mid).reduce((s, v) => s + v, 0);
    const currSum = dailyValues.slice(mid).reduce((s, v) => s + v, 0);
    if (prevSum > 0) {
      growthPct = Math.round(((currSum - prevSum) / prevSum) * 100);
      growth = Math.round(clamp(65 + growthPct * 0.8, 15, 100));
    } else if (currSum > 0) {
      growthPct = 100;
      growth = 85;
    }
  }

  // 5. Kesehatan Arus Kas (surplus kas bersih vs kewajiban/selisih negatif)
  const avgBalance = totalBalance / Math.max(1, windowRecords.length);
  const outstandingDebt = windowRecords.reduce(
    (s, r) => s + Math.max(0, -Number(r.variance_amount ?? 0)),
    0
  );
  const debtRatio =
    outstandingDebt > 0 ? clamp(netProfit / outstandingDebt, -1, 2) : netProfit >= 0 ? 1 : 0.4;
  const cashHealth = Math.round(
    clamp(
      (netProfit >= 0 ? 55 : 20) +
        debtRatio * 25 +
        (avgBalance > 0 ? 15 : 0),
      10,
      100
    )
  );

  return {
    revStability,
    profitability,
    discipline,
    growth,
    cashHealth,
    netMarginPct,
    outstandingDebt,
    uniqueDays,
    closedCount: windowRecords.length,
    growthPct,
  };
}

const FACTOR_META: Record<
  FactorCode,
  { name: string; subtitle: string; weight: number; icon: string }
> = {
  REV_STABILITY: {
    name: 'Stabilitas Omzet',
    subtitle: 'Konsistensi pendapatan penjualan dalam 30 hari terakhir.',
    weight: 25,
    icon: 'bar-chart-3',
  },
  PROFITABILITY: {
    name: 'Profitabilitas',
    subtitle: 'Margin usaha murni (penjualan dikurangi stok & beban ops, tanpa prive/modal).',
    weight: 30,
    icon: 'coins',
  },
  DISCIPLINE: {
    name: 'Disiplin Pencatatan',
    subtitle: 'Rutinitas Daily Closing berstatus CLOSED dan bukti transaksi.',
    weight: 20,
    icon: 'file-check-2',
  },
  GROWTH: {
    name: 'Pertumbuhan Usaha',
    subtitle: 'Perbandingan tren omzet periode berjalan terhadap periode sebelumnya.',
    weight: 10,
    icon: 'trending-up',
  },
  CASH_HEALTH: {
    name: 'Kesehatan Arus Kas',
    subtitle: 'Kapasitas surplus kas bersih operasional terhadap sisa utang berjalan.',
    weight: 15,
    icon: 'shield-check',
  },
};

const FACTOR_ORDER: FactorCode[] = [
  'REV_STABILITY',
  'PROFITABILITY',
  'DISCIPLINE',
  'GROWTH',
  'CASH_HEALTH',
];

function buildNote(code: FactorCode, score: number, m: AccountingMetrics): string {
  switch (code) {
    case 'REV_STABILITY':
      return `Stabilitas omzet ${score}/100 dari ${m.uniqueDays} hari tutup buku aktif.`;
    case 'PROFITABILITY':
      return `Margin usaha murni ${m.netMarginPct}% (prive & modal pemilik dikecualikan).`;
    case 'DISCIPLINE':
      return `${m.closedCount} catatan Daily Closing berstatus CLOSED terverifikasi.`;
    case 'GROWTH':
      return `Perubahan omzet antar-periode tercatat ${m.growthPct >= 0 ? '+' : ''}${m.growthPct}%.`;
    case 'CASH_HEALTH':
      return m.outstandingDebt > 0
        ? `Terdapat selisih/kewajiban kas terpantau Rp${Math.round(m.outstandingDebt).toLocaleString('id-ID')}.`
        : 'Surplus kas bersih terjaga tanpa tekanan utang berjalan.';
  }
}

function buildRecommendation(code: FactorCode): string {
  switch (code) {
    case 'REV_STABILITY':
      return 'Jaga konsistensi penjualan harian dan pantau jam ramai pelanggan.';
    case 'PROFITABILITY':
      return 'Tinjau HPP belanja stok dan tekan beban operasional yang tidak mendesak.';
    case 'DISCIPLINE':
      return 'Lakukan Daily Closing rutin setiap hari dan lampirkan foto nota OCR.';
    case 'GROWTH':
      return 'Evaluasi produk terlaris untuk didorong pada rencana perbaikan 30 hari.';
    case 'CASH_HEALTH':
      return 'Prioritaskan pelunasan utang jatuh tempo dan pertahankan saldo kas akhir.';
  }
}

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
      diagnosticNote: 'Belum ada data Daily Closing CLOSED untuk faktor ini.',
      recommendation: 'Mulai Daily Closing untuk membuka penilaian faktor.',
      iconName: meta.icon,
    };
  }),
  weakestFactors: [],
  dynamicTip:
    'Mulai catat transaksi dan lakukan Daily Closing CLOSED agar 5 faktor skor terhitung.',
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

  const metrics = computeAccountingMetrics(closedRecords);
  const scores: Record<FactorCode, number> = {
    REV_STABILITY: metrics.revStability,
    PROFITABILITY: metrics.profitability,
    DISCIPLINE: metrics.discipline,
    GROWTH: metrics.growth,
    CASH_HEALTH: metrics.cashHealth,
  };

  const factors: FactorScoreItem[] = FACTOR_ORDER.map((code) => {
    const meta = FACTOR_META[code];
    const rawScore = scores[code];
    return {
      factorCode: code,
      factorName: meta.name,
      factorSubtitle: meta.subtitle,
      weightPercentage: meta.weight,
      rawScore,
      weightedContribution: parseFloat(((rawScore * meta.weight) / 10).toFixed(1)),
      statusCategory: resolveStatus(rawScore, true),
      diagnosticNote: buildNote(code, rawScore, metrics),
      recommendation: buildRecommendation(code),
      iconName: meta.icon,
    };
  });

  const overallHealthScore = Math.round(
    factors.reduce((s, f) => s + f.weightedContribution, 0)
  );
  const gradeCode =
    overallHealthScore >= 800
      ? 'A'
      : overallHealthScore >= 650
        ? 'B'
        : overallHealthScore >= 500
          ? 'C'
          : overallHealthScore >= 350
            ? 'D'
            : 'E';

  const weakestFactors = [...factors]
    .sort((a, b) => a.rawScore - b.rawScore)
    .slice(0, 2);

  const weakest = weakestFactors[0];
  const dynamicTip = weakest
    ? `Fokus pada ${weakest.factorName} (${weakest.rawScore}%) lalu lanjutkan ke Rencana Perbaikan 30 Hari (US-19).`
    : BASELINE_FIVE_FACTOR_VIEW_MODEL.dynamicTip;

  return {
    isRated: true,
    overallHealthScore,
    gradeCode,
    factors,
    weakestFactors,
    dynamicTip,
  };
}