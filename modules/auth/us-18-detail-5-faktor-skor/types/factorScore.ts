// NEW US-18: Detail 5 Faktor Skor (Berbasis Akuntansi UMKM) — Type Definitions

/** Kode unik 5 faktor NEW US-18 */
export type FactorCode =
  | 'REV_STABILITY'
  | 'PROFITABILITY'
  | 'DISCIPLINE'
  | 'GROWTH'
  | 'CASH_HEALTH';

/** Kategori status faktor berdasarkan raw_score */
export type StatusCategory = 'STRONG' | 'MODERATE' | 'WEAK' | 'UNRATED';

/** Satu baris faktor skor yang akan dirender */
export interface FactorScoreItem {
  factorCode: FactorCode;
  factorName: string;
  /** Sub-deskripsi singkat di bawah nama */
  factorSubtitle: string;
  /** Bobot kontribusi terhadap Health Score (30, 25, 20, 15, 10) */
  weightPercentage: number;
  /** Nilai capaian 0–100 yang langsung jadi lebar progress bar */
  rawScore: number;
  /** Kontribusi poin ke total Health Score (rawScore * weight / 10) */
  weightedContribution: number;
  statusCategory: StatusCategory;
  /** Penjelasan singkat kondisi faktor ini */
  diagnosticNote: string;
  /** Rekomendasi tindak lanjut untuk faktor ini */
  recommendation: string;
  /** Nama ikon yang dipakai kartu ini */
  iconName: string;
}

/** ViewModel lengkap halaman NEW US-18 */
export interface FiveFactorViewModel {
  /** true jika sudah ada data CLOSED */
  isRated: boolean;
  /** Total Health Score (0–1000) */
  overallHealthScore: number;
  gradeCode: string;
  factors: FactorScoreItem[];
  /** Faktor terlemah — dipakai tips dinamis & sorotan US-19 */
  weakestFactors: FactorScoreItem[];
  /** Teks tips dinamis berdasarkan weakestFactors */
  dynamicTip: string;
}