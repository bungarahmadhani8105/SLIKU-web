/**
 * US-20: Paspor SLIKU — kalkulator data dinamis dari localStorage
 *
 * Data sources:
 *   - US-15/17/18: calculateBusinessEligibility(), resolveDataConfidence(), mapScoreToGrade()
 *   - US-16: aggregateDailyCashflowPoints()
 *   - US-18: computeRawFactorScores via fiveFactorCalculator (re-computed inline to avoid circular)
 *   - profileStorage: nama usaha & kategori
 *
 * Minimum syarat: 7 hari CLOSED (sesuai database-20.md SQL check eligible_days >= 7)
 */

import {
  getActiveMerchantId,
  getLocalTodayYmd,
  readClosedDailyClosings,
} from '../../../../shared/utils/dailyClosingStorage';
import { readDigitalIntegrations } from '../../../../shared/utils/digitalIntegrationStorage';
import { readUserProfile } from '../../../../shared/utils/profileStorage';

import { FactorLine, PassportViewModel, TrendPoint } from '../types/passport';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

export const MIN_CLOSED_DAYS = 7;
const PASSPORT_SERIAL_KEY = 'sliku_us20_passport_serial';
const PASSPORT_GENERATED_KEY = 'sliku_us20_generated_at';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function ymdToDate(ymd: string): Date {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatYmdShortId(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
  }).format(new Date(y, m - 1, d));
}

/** Buat nomor seri SLK-YYYYMM-XXXXX dari tanggal + hash sederhana */
function buildPassportSerial(storeName: string, now: Date): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  // 5-digit deterministic dari nama usaha + timestamp (agar idempotent dalam satu sesi)
  let hash = 0;
  const seed = storeName + now.toDateString();
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) & 0xffffffff;
  }
  const serial = String(Math.abs(hash) % 99999).padStart(5, '0');
  return `SLK-${year}${month}-${serial}`;
}

/** Sanitasi nama untuk nama file PDF */
function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9_\-À-ÖØ-öø-ÿ]/g, '_').replace(/_+/g, '_');
}

// ---------------------------------------------------------------------------
// Kalkulasi 5 faktor (sinkron dengan US-18, inline agar tidak circular import)
// ---------------------------------------------------------------------------

interface RawFactors {
  cashStrength: number;
  revStability: number;
  discipline: number;
  evidence: number;
  liquidity: number;
}

function computeRawFactors(
  closedRecords: ReturnType<typeof readClosedDailyClosings>
): RawFactors {
  if (closedRecords.length === 0) {
    return { cashStrength: 0, revStability: 0, discipline: 0, evidence: 0, liquidity: 0 };
  }

  const dailyTotals = new Map<string, number>();
  let totalIncome = 0;
  let totalExpense = 0;
  let matchCount = 0;
  let positiveBalanceCount = 0;
  let totalActualBalance = 0;
  let hasReceiptCount = 0;

  for (const rec of closedRecords) {
    const inc = Math.max(0, rec.total_income);
    const exp = Math.max(0, rec.total_expense);
    totalIncome += inc;
    totalExpense += exp;
    dailyTotals.set(rec.closing_date, (dailyTotals.get(rec.closing_date) ?? 0) + inc);
    if (rec.reconciliation_status === 'MATCH') matchCount += 1;
    if (rec.actual_closing_balance > 0) positiveBalanceCount += 1;
    totalActualBalance += rec.actual_closing_balance;
    if (rec.confidence_level === 'V2' || rec.receipt_file !== null) hasReceiptCount += 1;
  }

  const sortedDailyIncomes = Array.from(dailyTotals.values());
  const uniqueDays = sortedDailyIncomes.length;

  // 1. Kekuatan Arus Kas (30%)
  let cashStrength = 40;
  if (totalIncome > 0) {
    const r = clamp((totalIncome - totalExpense) / totalIncome, -1, 1);
    cashStrength = r >= 0.35 ? 100 : r >= 0 ? Math.round(45 + (r / 0.35) * 55) : Math.round(Math.max(5, 45 * (1 + r)));
  } else if (totalExpense > 0) {
    cashStrength = 5;
  }

  // 2. Stabilitas Pendapatan (25%)
  let revStability = 55;
  if (sortedDailyIncomes.length >= 2) {
    const mean = sortedDailyIncomes.reduce((s, v) => s + v, 0) / sortedDailyIncomes.length;
    if (mean <= 0) {
      revStability = 30;
    } else {
      const variance = sortedDailyIncomes.reduce((s, v) => s + (v - mean) ** 2, 0) / sortedDailyIncomes.length;
      const cv = Math.sqrt(variance) / mean;
      revStability = Math.round(clamp(30 + (1 - Math.min(cv, 1)) * 70, 20, 100));
    }
  }

  // 3. Kedisiplinan Pencatatan (20%)
  const discipline = Math.round(clamp((uniqueDays / 14) * 100, 15, 100));

  // 4. Kelengkapan Bukti Data (15%)
  const integrations = readDigitalIntegrations();
  const activeDigitalCount = integrations.sources.filter(s => s.connection_status === 'ACTIVE').length;
  const receiptRatio = hasReceiptCount / closedRecords.length;
  const digitalBoost = Math.min(activeDigitalCount * 0.15, 0.4);
  const evidence = Math.round(clamp((receiptRatio + digitalBoost) * 100, 5, 100));

  // 5. Ketahanan Likuiditas (10%)
  const matchRatio = matchCount / closedRecords.length;
  const posBalanceRatio = positiveBalanceCount / closedRecords.length;
  let liquidity = Math.round(clamp(matchRatio * 60 + posBalanceRatio * 40, 10, 100));
  if (totalExpense > 0) {
    const avgDailyExp = totalExpense / closedRecords.length;
    const avgBalance = totalActualBalance / closedRecords.length;
    if (avgBalance >= avgDailyExp * 3) liquidity = Math.min(100, liquidity + 10);
  }

  return {
    cashStrength: Math.round(cashStrength),
    revStability: Math.round(revStability),
    discipline: Math.round(discipline),
    evidence: Math.round(evidence),
    liquidity: Math.round(liquidity),
  };
}

// ---------------------------------------------------------------------------
// Kalkulasi Health Score (sinkron dengan US-15 scoreCalculator)
// ---------------------------------------------------------------------------

function computeHealthScore(
  closedRecords: ReturnType<typeof readClosedDailyClosings>
): number {
  if (closedRecords.length === 0) return 0;
  const raw = computeRawFactors(closedRecords);
  // Weighted sum: score * weight / 10 → skala 1000
  return Math.round(
    raw.cashStrength * 30 / 10 +
    raw.revStability * 25 / 10 +
    raw.discipline * 20 / 10 +
    raw.evidence * 15 / 10 +
    raw.liquidity * 10 / 10
  );
}

function mapGrade(score: number): { code: string; label: string } {
  if (score >= 800) return { code: 'A', label: 'Sangat Sehat' };
  if (score >= 650) return { code: 'B', label: 'Sehat' };
  if (score >= 500) return { code: 'C', label: 'Cukup Sehat' };
  if (score >= 350) return { code: 'D', label: 'Perlu Perhatian' };
  return { code: 'E', label: 'Rentan' };
}

function resolveConfidence(
  closedRecords: ReturnType<typeof readClosedDailyClosings>
): { code: string; badge: string } {
  const integrations = readDigitalIntegrations();
  const hasActive = integrations.sources.some(s => s.connection_status === 'ACTIVE');
  if (hasActive) return { code: 'V3', badge: 'Terverifikasi' };
  const hasReceipt = closedRecords.some(r => r.confidence_level === 'V2' || r.receipt_file !== null);
  if (hasReceipt) return { code: 'V2', badge: 'Dengan Bukti Nota' };
  return { code: 'V1', badge: 'Catatan Mandiri' };
}

// ---------------------------------------------------------------------------
// Tren 30 hari (dari data US-16)
// ---------------------------------------------------------------------------

function buildTrendPoints(
  closedRecords: ReturnType<typeof readClosedDailyClosings>
): TrendPoint[] {
  if (closedRecords.length === 0) return [];

  const todayYmd = getLocalTodayYmd();
  const [ty, tm, td] = todayYmd.split('-').map(Number);
  const anchor = new Date(ty, tm - 1, td);
  anchor.setDate(anchor.getDate() - 29); // 30 hari ke belakang
  const cutoffYear = anchor.getFullYear();
  const cutoffMonth = String(anchor.getMonth() + 1).padStart(2, '0');
  const cutoffDay = String(anchor.getDate()).padStart(2, '0');
  const cutoffYmd = `${cutoffYear}-${cutoffMonth}-${cutoffDay}`;

  const grouped = new Map<string, number>();
  for (const rec of closedRecords) {
    if (rec.closing_date < cutoffYmd) continue;
    const prev = grouped.get(rec.closing_date) ?? 0;
    grouped.set(rec.closing_date, prev + rec.total_income - rec.total_expense);
  }

  return Array.from(grouped.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, surplus]) => ({
      date,
      shortLabel: formatYmdShortId(date),
      surplus,
    }));
}

// ---------------------------------------------------------------------------
// Simpan/baca serial paspor di localStorage agar idempotent
// ---------------------------------------------------------------------------

function getOrCreatePassportSerial(storeName: string, now: Date): string {
  if (typeof window === 'undefined') return buildPassportSerial(storeName, now);
  const existing = localStorage.getItem(PASSPORT_SERIAL_KEY);
  if (existing) return existing;
  const serial = buildPassportSerial(storeName, now);
  localStorage.setItem(PASSPORT_SERIAL_KEY, serial);
  return serial;
}

function getOrCreateGeneratedAt(): Date {
  if (typeof window === 'undefined') return new Date();
  const existing = localStorage.getItem(PASSPORT_GENERATED_KEY);
  if (existing) {
    const parsed = new Date(existing);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  const now = new Date();
  localStorage.setItem(PASSPORT_GENERATED_KEY, now.toISOString());
  return now;
}

/** Reset serial & tanggal (untuk "buat ulang" paspor) */
export function resetPassportData(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(PASSPORT_SERIAL_KEY);
  localStorage.removeItem(PASSPORT_GENERATED_KEY);
}

// ---------------------------------------------------------------------------
// Public builder
// ---------------------------------------------------------------------------

export function buildPassportViewModel(): PassportViewModel {
  if (typeof window === 'undefined') {
    // SSR fallback — not eligible, no data
    return {
      isEligible: false,
      closedDaysCount: 0,
      minDaysRequired: MIN_CLOSED_DAYS,
      storeName: '',
      businessCategory: '',
      passportSerial: '',
      generatedAt: new Date(),
      expiresAt: new Date(),
      healthScore: 0,
      gradeCode: 'E',
      gradeLabel: 'Rentan',
      confidenceCode: 'V1',
      confidenceBadge: 'Catatan Mandiri',
      factors: [],
      trendPoints: [],
      totalIncome30d: 0,
      totalExpense30d: 0,
      avgDailySurplus: 0,
      pdfFilename: 'Paspor_SLIKU.pdf',
    };
  }

  const merchantId = getActiveMerchantId();
  const closedRecords = readClosedDailyClosings(merchantId);
  const profile = readUserProfile();
  const storeName = profile?.storeName ?? 'Usaha Saya';
  const businessCategory = 'UMKM';

  // Hitung unique days (sama seperti SQL: COUNT CLOSED per hari)
  const uniqueClosedDays = new Set(closedRecords.map(r => r.closing_date)).size;
  const isEligible = uniqueClosedDays >= MIN_CLOSED_DAYS;

  if (!isEligible) {
    return {
      isEligible: false,
      closedDaysCount: uniqueClosedDays,
      minDaysRequired: MIN_CLOSED_DAYS,
      storeName,
      businessCategory,
      passportSerial: '',
      generatedAt: new Date(),
      expiresAt: new Date(),
      healthScore: 0,
      gradeCode: 'E',
      gradeLabel: 'Rentan',
      confidenceCode: 'V1',
      confidenceBadge: 'Catatan Mandiri',
      factors: [],
      trendPoints: [],
      totalIncome30d: 0,
      totalExpense30d: 0,
      avgDailySurplus: 0,
      pdfFilename: `Paspor_SLIKU_${sanitizeFilename(storeName)}.pdf`,
    };
  }

  // Data skor
  const healthScore = computeHealthScore(closedRecords);
  const { code: gradeCode, label: gradeLabel } = mapGrade(healthScore);
  const { code: confidenceCode, badge: confidenceBadge } = resolveConfidence(closedRecords);

  // 5 faktor
  const raw = computeRawFactors(closedRecords);
  const factors: FactorLine[] = [
    { name: 'Kekuatan Arus Kas', score: raw.cashStrength, weight: 30 },
    { name: 'Stabilitas Pendapatan', score: raw.revStability, weight: 25 },
    { name: 'Kedisiplinan Pencatatan', score: raw.discipline, weight: 20 },
    { name: 'Kelengkapan Bukti Data', score: raw.evidence, weight: 15 },
    { name: 'Ketahanan Likuiditas', score: raw.liquidity, weight: 10 },
  ];

  // Tren 30 hari
  const trendPoints = buildTrendPoints(closedRecords);

  // Ringkasan kas 30 hari
  const todayYmd = getLocalTodayYmd();
  const [ty, tm, td] = todayYmd.split('-').map(Number);
  const anchor = new Date(ty, tm - 1, td);
  anchor.setDate(anchor.getDate() - 29);
  const cutYmd = `${anchor.getFullYear()}-${String(anchor.getMonth() + 1).padStart(2, '0')}-${String(anchor.getDate()).padStart(2, '0')}`;

  let totalIncome30d = 0;
  let totalExpense30d = 0;
  for (const rec of closedRecords) {
    if (rec.closing_date >= cutYmd) {
      totalIncome30d += Math.max(0, rec.total_income);
      totalExpense30d += Math.max(0, rec.total_expense);
    }
  }
  const days30 = trendPoints.length || 1;
  const avgDailySurplus = (totalIncome30d - totalExpense30d) / days30;

  // Paspor serial & tanggal (idempotent)
  const generatedAt = getOrCreateGeneratedAt();
  const passportSerial = getOrCreatePassportSerial(storeName, generatedAt);
  const expiresAt = new Date(generatedAt);
  expiresAt.setDate(expiresAt.getDate() + 30);

  const pdfFilename = `Paspor_SLIKU_${sanitizeFilename(storeName)}.pdf`;

  return {
    isEligible: true,
    closedDaysCount: uniqueClosedDays,
    minDaysRequired: MIN_CLOSED_DAYS,
    storeName,
    businessCategory,
    passportSerial,
    generatedAt,
    expiresAt,
    healthScore,
    gradeCode,
    gradeLabel,
    confidenceCode,
    confidenceBadge,
    factors,
    trendPoints,
    totalIncome30d,
    totalExpense30d,
    avgDailySurplus,
    pdfFilename,
  };
}
