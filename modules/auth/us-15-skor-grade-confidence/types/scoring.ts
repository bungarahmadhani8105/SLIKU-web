export type GradeCode = 'A' | 'B' | 'C' | 'D' | 'E' | '-';

export type DataConfidenceCode = 'V1' | 'V2' | 'V3';

export type ChartPeriod = '30d' | '14d' | '7d';

export interface ScoreHistoryPoint {
  date: string; // YYYY-MM-DD
  shortLabel: string; // e.g. "20 Nov"
  fullLabel: string; // e.g. "20 November 2026"
  score: number;
  grade: Exclude<GradeCode, '-'>;
  gradeLabel: string;
  dailyIncome: number;
  dailyExpense: number;
}

export interface BusinessEligibilitySummary {
  isRated: boolean;
  healthScore: number | null;
  healthScoreDescription: string;
  gradeCode: GradeCode;
  gradeLabel: string;
  confidenceLevel: DataConfidenceCode;
  confidenceBadge: string;
  confidenceDescription: string;
  totalClosedDays: number;
  lastClosingDate: string | null;
  lastUpdatedAt: string | null;
  lastUpdatedText: string | null;
  history: ScoreHistoryPoint[];
}
