// US-18: Detail 5 Faktor Skor — Type Definitions

/** Kode unik per faktor */
export type FactorCode =
  | 'CASH_STRENGTH'
  | 'REV_STABILITY'
  | 'DISCIPLINE'
  | 'EVIDENCE'
  | 'LIQUIDITY';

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
  /** Kontribusi poin ke total Health Score (rawScore × weight / 10) */
  weightedContribution: number;
  statusCategory: StatusCategory;
  /** Penjelasan singkat kondisi faktor ini */
  diagnosticNote: string;
  /** Rekomendasi tindak lanjut untuk faktor ini */
  recommendation: string;
  /** Nama ikon Lucide yang dipakai kartu ini */
  iconName: string;
}

/** ViewModel lengkap halaman US-18 */
export interface FiveFactorViewModel {
  /** true jika sudah ada data CLOSED */
  isRated: boolean;
  /** Total Health Score (0–1000) — sinkron dengan US-17 */
  overallHealthScore: number;
  gradeCode: string;
  factors: FactorScoreItem[];
  /** Faktor dengan status WEAK/MODERATE terendah — dipakai tips dinamis */
  weakestFactors: FactorScoreItem[];
  /** Teks tips dinamis berdasarkan weakestFactors */
  dynamicTip: string;
}
