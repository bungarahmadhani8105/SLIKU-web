/**
 * US-19: Kalkulasi Rencana 30 Hari
 *
 * - Misi 1 UPLOAD_RECEIPT : hitungan nota valid di sliku_daily_closings
 *                            (confidence_level V2 atau receipt_file ada),
 *                            target bisa diatur & disimpan pengguna ke LS key
 *                            'sliku_us19_receipt_target'.
 * - Misi 2 STREAK_CLOSING  : jumlah record unik status CLOSED di sliku_daily_closings.
 *                             Target tetap 7.
 * - Misi 3 CONNECT_QRIS    : jumlah sumber digital aktif di sliku_digital_integrations.
 *                             Target tetap 1.
 *
 * Siklus 30 hari disimpan di localStorage 'sliku_us19_plan_start'.
 */

import {
  ClosedDailyClosingRecord,
  getActiveMerchantId,
  readClosedDailyClosings,
} from '../../../../shared/utils/dailyClosingStorage';
import { readDigitalIntegrations } from '../../../../shared/utils/digitalIntegrationStorage';
import {
  ImprovementPlanViewModel,
  MissionItem,
  MissionStatus,
  PlanStatus,
} from '../types/improvementPlan';

// ---------------------------------------------------------------------------
// Storage keys
// ---------------------------------------------------------------------------

export const PLAN_START_KEY = 'sliku_us19_plan_start';
export const RECEIPT_TARGET_KEY = 'sliku_us19_receipt_target';
const DEFAULT_RECEIPT_TARGET = 50;
const CLOSING_STREAK_TARGET = 7;
const QRIS_TARGET = 1;
const PLAN_DAYS = 30;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getTodayYmd(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function diffDays(from: string, to: string): number {
  const a = new Date(from);
  const b = new Date(to);
  return Math.floor((b.getTime() - a.getTime()) / 86_400_000);
}

/** Ambil atau buat tanggal mulai siklus 30 hari */
export function getOrCreatePlanStart(): string {
  if (typeof window === 'undefined') return getTodayYmd();
  const stored = localStorage.getItem(PLAN_START_KEY);
  if (stored) return stored;
  const today = getTodayYmd();
  localStorage.setItem(PLAN_START_KEY, today);
  return today;
}

/** Reset siklus 30 hari (mulai ulang) */
export function resetPlanStart(): void {
  if (typeof window === 'undefined') return;
  const today = getTodayYmd();
  localStorage.setItem(PLAN_START_KEY, today);
}

/** Baca target nota Misi 1 */
export function readReceiptTarget(): number {
  if (typeof window === 'undefined') return DEFAULT_RECEIPT_TARGET;
  const raw = localStorage.getItem(RECEIPT_TARGET_KEY);
  if (!raw) return DEFAULT_RECEIPT_TARGET;
  const n = parseInt(raw, 10);
  return Number.isFinite(n) && n > 0 ? n : DEFAULT_RECEIPT_TARGET;
}

/** Simpan target nota Misi 1 */
export function saveReceiptTarget(value: number): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(RECEIPT_TARGET_KEY, String(Math.max(1, value)));
}

// ---------------------------------------------------------------------------
// Misi kalkulasi
// ---------------------------------------------------------------------------

function countReceiptEvidence(records: ClosedDailyClosingRecord[]): number {
  return records.filter(
    (r) => r.confidence_level === 'V2' || r.receipt_file !== null
  ).length;
}

function countUniqueClosed(records: ClosedDailyClosingRecord[]): number {
  return new Set(records.map((r) => r.closing_date)).size;
}

function countActiveDigital(): number {
  const integ = readDigitalIntegrations();
  return integ.sources.filter((s) => s.connection_status === 'ACTIVE').length;
}

function missionStatus(current: number, target: number): MissionStatus {
  if (current <= 0) return 'PENDING';
  if (current >= target) return 'COMPLETED';
  return 'IN_PROGRESS';
}

function overallStatus(completed: number): PlanStatus {
  if (completed === 0) return 'NOT_STARTED';
  if (completed >= 3) return 'COMPLETED';
  return 'IN_PROGRESS';
}

// ---------------------------------------------------------------------------
// Builder
// ---------------------------------------------------------------------------

export function buildImprovementPlanViewModel(): ImprovementPlanViewModel {
  if (typeof window === 'undefined') {
    // SSR baseline
    const today = getTodayYmd();
    return buildBaseline(today);
  }

  const startDate = getOrCreatePlanStart();
  const today = getTodayYmd();

  const elapsed = Math.max(0, diffDays(startDate, today));
  const currentDay = Math.min(elapsed + 1, PLAN_DAYS);
  const daysRemaining = Math.max(0, PLAN_DAYS - elapsed);

  const merchantId = getActiveMerchantId();
  const closedRecords = readClosedDailyClosings(merchantId);

  const receiptTarget = readReceiptTarget();
  const receiptActual = countReceiptEvidence(closedRecords);
  const closingActual = countUniqueClosed(closedRecords);
  const qrisActual = countActiveDigital();

  const m1Completed = receiptActual >= receiptTarget;
  const m2Completed = closingActual >= CLOSING_STREAK_TARGET;
  const m3Completed = qrisActual >= QRIS_TARGET;

  const completedCount = [m1Completed, m2Completed, m3Completed].filter(
    Boolean
  ).length;

  const missions: [MissionItem, MissionItem, MissionItem] = [
    {
      code: 'UPLOAD_RECEIPT',
      title: 'Lengkapi Bukti Nota',
      description:
        'Unggah bukti transaksi agar data penjualan lebih lengkap dan akurat.',
      estimatedScoreBoost: 45,
      currentCount: receiptActual,
      targetCount: receiptTarget,
      isCompleted: m1Completed,
      status: missionStatus(receiptActual, receiptTarget),
      iconName: 'list-checks',
      unit: 'nota',
      ctaHref: '/daily-closing',
      ctaLabel: 'Unggah Nota Sekarang',
    },
    {
      code: 'STREAK_CLOSING',
      title: 'Rutin Daily Closing',
      description:
        'Lakukan pencatatan dan penutupan kas secara konsisten selama 7 hari.',
      estimatedScoreBoost: 35,
      currentCount: closingActual,
      targetCount: CLOSING_STREAK_TARGET,
      isCompleted: m2Completed,
      status: missionStatus(closingActual, CLOSING_STREAK_TARGET),
      iconName: 'calendar-days',
      unit: 'hari',
      ctaHref: '/daily-closing',
      ctaLabel: 'Mulai Daily Closing',
    },
    {
      code: 'CONNECT_QRIS',
      title: 'Hubungkan QRIS',
      description:
        'Sambungkan akun QRIS untuk melengkapi sumber data transaksi.',
      estimatedScoreBoost: 50,
      currentCount: qrisActual,
      targetCount: QRIS_TARGET,
      isCompleted: m3Completed,
      status: missionStatus(qrisActual, QRIS_TARGET),
      iconName: 'qr-code',
      unit: 'koneksi',
      ctaHref: '/profil-usaha',
      ctaLabel: 'Hubungkan QRIS',
    },
  ];

  return {
    startDate,
    currentDay,
    daysRemaining,
    completedCount,
    missions,
    overallStatus: overallStatus(completedCount),
    overallProgressPct: Math.round((completedCount / 3) * 100),
  };
}

function buildBaseline(startDate: string): ImprovementPlanViewModel {
  const missions: [MissionItem, MissionItem, MissionItem] = [
    {
      code: 'UPLOAD_RECEIPT',
      title: 'Lengkapi Bukti Nota',
      description:
        'Unggah bukti transaksi agar data penjualan lebih lengkap dan akurat.',
      estimatedScoreBoost: 45,
      currentCount: 0,
      targetCount: DEFAULT_RECEIPT_TARGET,
      isCompleted: false,
      status: 'PENDING',
      iconName: 'list-checks',
      unit: 'nota',
      ctaHref: '/daily-closing',
      ctaLabel: 'Unggah Nota Sekarang',
    },
    {
      code: 'STREAK_CLOSING',
      title: 'Rutin Daily Closing',
      description:
        'Lakukan pencatatan dan penutupan kas secara konsisten selama 7 hari.',
      estimatedScoreBoost: 35,
      currentCount: 0,
      targetCount: CLOSING_STREAK_TARGET,
      isCompleted: false,
      status: 'PENDING',
      iconName: 'calendar-days',
      unit: 'hari',
      ctaHref: '/daily-closing',
      ctaLabel: 'Mulai Daily Closing',
    },
    {
      code: 'CONNECT_QRIS',
      title: 'Hubungkan QRIS',
      description:
        'Sambungkan akun QRIS untuk melengkapi sumber data transaksi.',
      estimatedScoreBoost: 50,
      currentCount: 0,
      targetCount: QRIS_TARGET,
      isCompleted: false,
      status: 'PENDING',
      iconName: 'qr-code',
      unit: 'koneksi',
      ctaHref: '/profil-usaha',
      ctaLabel: 'Hubungkan QRIS',
    },
  ];

  return {
    startDate,
    currentDay: 1,
    daysRemaining: PLAN_DAYS,
    completedCount: 0,
    missions,
    overallStatus: 'NOT_STARTED',
    overallProgressPct: 0,
  };
}
