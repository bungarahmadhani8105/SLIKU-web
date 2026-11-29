/**
 * US-20: Paspor SLIKU — tipe data
 */

export interface FactorLine {
  name: string;
  score: number; // 0-100
  weight: number; // bobot % (30, 25, 20, 15, 10)
}

export interface TrendPoint {
  date: string;        // YYYY-MM-DD
  shortLabel: string;  // "24 Okt"
  surplus: number;     // surplus kas hari itu (income - expense)
}

export interface PassportViewModel {
  /** Apakah syarat hari CLOSED sudah terpenuhi */
  isEligible: boolean;
  /** Hari CLOSED yang sudah ada */
  closedDaysCount: number;
  /** Minimum hari yang diperlukan */
  minDaysRequired: number;

  /* ---- Data usaha ---- */
  storeName: string;
  businessCategory: string;

  /* ---- Nomor & tanggal paspor ---- */
  passportSerial: string;        // "SLK-YYYYMM-XXXXX"
  generatedAt: Date;
  expiresAt: Date;

  /* ---- Ringkasan skor ---- */
  healthScore: number;           // 0-1000
  gradeCode: string;             // A-E
  gradeLabel: string;
  confidenceCode: string;        // V1-V3
  confidenceBadge: string;

  /* ---- 5 Faktor ---- */
  factors: FactorLine[];

  /* ---- Tren ---- */
  trendPoints: TrendPoint[];     // maksimum 30 titik terakhir
  totalIncome30d: number;
  totalExpense30d: number;
  avgDailySurplus: number;

  /* ---- Nama file ---- */
  pdfFilename: string;           // "Paspor_SLIKU_NamaUsaha.pdf"
}
