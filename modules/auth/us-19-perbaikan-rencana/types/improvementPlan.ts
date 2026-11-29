// US-19: Jalur Perbaikan (Rencana 30 Hari) — Type Definitions

/** 3 kode misi yang dievaluasi otomatis */
export type MissionCode = 'UPLOAD_RECEIPT' | 'STREAK_CLOSING' | 'CONNECT_QRIS';

/** Status per-misi */
export type MissionStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';

/** Status overall siklus 30 hari */
export type PlanStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';

/** Satu kartu misi */
export interface MissionItem {
  code: MissionCode;
  title: string;
  description: string;
  /** Bobot estimasi kenaikan Health Score (hanya informasi, tidak dihitung ulang) */
  estimatedScoreBoost: number;
  /** Aktual saat ini — ditampilkan apa adanya meski melebihi target */
  currentCount: number;
  /** Target — untuk Misi 1 bisa diatur pengguna */
  targetCount: number;
  /** true jika currentCount >= targetCount */
  isCompleted: boolean;
  status: MissionStatus;
  /** Nama ikon (string), untuk inline SVG */
  iconName: string;
  /** Satuan hitungan untuk label progress */
  unit: string;
  /** URL tujuan tombol "Kerjakan Sekarang" */
  ctaHref: string;
  /** Label tombol CTA */
  ctaLabel: string;
}

/** ViewModel halaman US-19 */
export interface ImprovementPlanViewModel {
  /** Tanggal mulai siklus (ISO date string YYYY-MM-DD) */
  startDate: string;
  /** Hari ke-X dari 30 (1 s.d. 30, lalu tetap 30 jika sudah lewat) */
  currentDay: number;
  /** Sisa hari (0 s.d. 30) */
  daysRemaining: number;
  /** Jumlah misi selesai (0–3) */
  completedCount: number;
  missions: [MissionItem, MissionItem, MissionItem];
  overallStatus: PlanStatus;
  overallProgressPct: number;
}
