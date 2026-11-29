import {
  ClosedDailyClosingRecord,
  getActiveMerchantId,
  getLocalTodayYmd,
  readClosedDailyClosings,
} from '../../../../shared/utils/dailyClosingStorage';
import {
  CashflowInsight,
  CashflowPeriod,
  CashflowSummaryCards,
  CashflowTrendResult,
  DailyCashflowPoint,
} from '../types/cashflow';

function formatYmdShortId(ymd: string): string {
  const parts = ymd.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return ymd;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
  }).format(date);
}

function formatYmdCompactId(ymd: string): string {
  const parts = ymd.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return ymd;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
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

export function formatRupiahId(amount: number): string {
  const absFormatted = Math.abs(Math.round(amount)).toLocaleString('id-ID');
  return amount < 0 ? `-Rp${absFormatted}` : `Rp${absFormatted}`;
}

export function formatRupiahCompactAxis(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs === 0) return 'Rp0';
  if (abs >= 1_000_000) {
    const jt = abs / 1_000_000;
    const text = Number.isInteger(jt)
      ? String(jt)
      : jt.toFixed(1).replace('.', ',');
    return `${sign}Rp${text} jt`;
  }
  if (abs >= 1_000) {
    const rb = abs / 1_000;
    const text = Number.isInteger(rb)
      ? String(rb)
      : rb.toFixed(0);
    return `${sign}Rp${text} rb`;
  }
  return `${sign}Rp${Math.round(abs)}`;
}

function shiftYmd(baseYmd: string, deltaDays: number): string {
  const [y, m, d] = baseYmd.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + deltaDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function aggregateDailyCashflowPoints(
  closedRecords: ClosedDailyClosingRecord[]
): DailyCashflowPoint[] {
  if (closedRecords.length === 0) return [];

  const grouped = new Map<
    string,
    { totalIncome: number; totalExpense: number }
  >();

  for (const record of closedRecords) {
    const prev = grouped.get(record.closing_date) ?? {
      totalIncome: 0,
      totalExpense: 0,
    };
    grouped.set(record.closing_date, {
      totalIncome: prev.totalIncome + Math.max(0, record.total_income),
      totalExpense: prev.totalExpense + Math.max(0, record.total_expense),
    });
  }

  return Array.from(grouped.entries())
    .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
    .map(([date, totals]) => ({
      date,
      shortLabel: formatYmdShortId(date),
      fullLabel: formatYmdFullId(date),
      compactDateLabel: formatYmdCompactId(date),
      totalIncome: totals.totalIncome,
      totalExpense: totals.totalExpense,
      dailySurplus: totals.totalIncome - totals.totalExpense,
    }));
}

function calculateChangePercent(
  currentValue: number,
  previousValue: number,
  hasComparisonData: boolean
): number | null {
  if (!hasComparisonData || previousValue === 0) return null;
  return Math.round(((currentValue - previousValue) / Math.abs(previousValue)) * 100);
}

export function buildCashflowTrendResult(
  allPoints: DailyCashflowPoint[],
  period: CashflowPeriod
): CashflowTrendResult {
  const days = period === '7d' ? 7 : 30;
  const todayYmd = getLocalTodayYmd();

  const currentStartYmd = shiftYmd(todayYmd, -(days - 1));
  const previousEndYmd = shiftYmd(currentStartYmd, -1);
  const previousStartYmd = shiftYmd(previousEndYmd, -(days - 1));

  const periodPoints = allPoints.filter(
    (pt) => pt.date >= currentStartYmd && pt.date <= todayYmd
  );
  const previousPoints = allPoints.filter(
    (pt) => pt.date >= previousStartYmd && pt.date <= previousEndYmd
  );

  const totalIncome = periodPoints.reduce((acc, p) => acc + p.totalIncome, 0);
  const totalExpense = periodPoints.reduce((acc, p) => acc + p.totalExpense, 0);
  const totalSurplus = totalIncome - totalExpense;

  const prevIncome = previousPoints.reduce((acc, p) => acc + p.totalIncome, 0);
  const prevExpense = previousPoints.reduce((acc, p) => acc + p.totalExpense, 0);
  const prevSurplus = prevIncome - prevExpense;

  const hasPrevData = previousPoints.length > 0;
  const hasCurrentData = periodPoints.length > 0;

  const incomeChangePct = hasCurrentData
    ? calculateChangePercent(totalIncome, prevIncome, hasPrevData)
    : null;
  const expenseChangePct = hasCurrentData
    ? calculateChangePercent(totalExpense, prevExpense, hasPrevData)
    : null;
  const surplusChangePct = hasCurrentData
    ? calculateChangePercent(totalSurplus, prevSurplus, hasPrevData)
    : null;

  const summary: CashflowSummaryCards = {
    totalIncome,
    totalExpense,
    totalSurplus,
    incomeChangePct,
    expenseChangePct,
    surplusChangePct,
  };

  let highestSurplus: DailyCashflowPoint | null = null;
  let lowestSurplus: DailyCashflowPoint | null = null;

  for (const pt of periodPoints) {
    if (!highestSurplus || pt.dailySurplus > highestSurplus.dailySurplus) {
      highestSurplus = pt;
    }
    if (!lowestSurplus || pt.dailySurplus < lowestSurplus.dailySurplus) {
      lowestSurplus = pt;
    }
  }

  let trendDirection: CashflowInsight['trendDirection'] = 'INSUFFICIENT';
  if (surplusChangePct !== null) {
    if (surplusChangePct > 0) trendDirection = 'UPWARD';
    else if (surplusChangePct < 0) trendDirection = 'DOWNWARD';
    else trendDirection = 'STABLE';
  }

  const averageDailySurplus =
    periodPoints.length > 0 ? totalSurplus / periodPoints.length : null;

  const insight: CashflowInsight = {
    trendDirection,
    changePercent: surplusChangePct,
    averageDailySurplus,
    highestSurplus,
    lowestSurplus,
  };

  return {
    period,
    totalClosedCount: allPoints.length,
    periodPoints,
    summary,
    insight,
    canRenderChart: allPoints.length >= 2 && periodPoints.length >= 2,
  };
}

export function readAllDailyCashflowPoints(): DailyCashflowPoint[] {
  if (typeof window === 'undefined') return [];
  const merchantId = getActiveMerchantId();
  const closedRecords = readClosedDailyClosings(merchantId);
  return aggregateDailyCashflowPoints(closedRecords);
}
