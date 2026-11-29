import { GradeCode } from '../../us-15-skor-grade-confidence/types/scoring';

export type ConfidenceLadderCode = 'C1' | 'C2' | 'C3' | 'C4';

export interface ConfidenceLevelDefinition {
  code: ConfidenceLadderCode;
  title: string;
  shortBadge: string;
  description: string;
  badgeBgClass: string;
  badgeTextClass: string;
}

export interface RadarFactorScore {
  key:
    | 'stabilitas_omzet'
    | 'profitabilitas'
    | 'disiplin_pencatatan'
    | 'pertumbuhan_usaha'
    | 'kesehatan_arus_kas';
  label: string;
  score: number; // 0 - 100
}

export interface CreditScoringViewModel {
  isRated: boolean;
  healthScore: number | null;
  categoryLabel: string;
  gradeCode: GradeCode;
  gradeDescription: string;
  confidenceCode: ConfidenceLadderCode;
  confidenceShortBadge: string;
  confidenceDescription: string;
  radarFactors: RadarFactorScore[];
  analysisSummary: string;
  analysisPoints: [string, string, string];
  totalClosedDays: number;
  canGeneratePassport: boolean;
}
