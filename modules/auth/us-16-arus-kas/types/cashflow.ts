export type CashflowPeriod = '7d' | '30d';

export interface DailyCashflowPoint {
  date: string; // YYYY-MM-DD
  shortLabel: string; // e.g. "17 Nov"
  fullLabel: string; // e.g. "17 November 2026"
  compactDateLabel: string; // e.g. "17 Nov 2026"
  totalIncome: number;
  totalExpense: number;
  dailySurplus: number;
}

export interface CashflowSummaryCards {
  totalIncome: number;
  totalExpense: number;
  totalSurplus: number;
  incomeChangePct: number | null;
  expenseChangePct: number | null;
  surplusChangePct: number | null;
}

export interface CashflowInsight {
  trendDirection: 'UPWARD' | 'DOWNWARD' | 'STABLE' | 'INSUFFICIENT';
  changePercent: number | null;
  averageDailySurplus: number | null;
  highestSurplus: DailyCashflowPoint | null;
  lowestSurplus: DailyCashflowPoint | null;
}

export interface CashflowTrendResult {
  period: CashflowPeriod;
  totalClosedCount: number;
  periodPoints: DailyCashflowPoint[];
  summary: CashflowSummaryCards;
  insight: CashflowInsight;
  canRenderChart: boolean;
}
