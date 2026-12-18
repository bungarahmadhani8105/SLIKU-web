export const DAILY_CLOSINGS_STORAGE_KEY = 'sliku_daily_closings';
export const EVIDENCE_RECEIPTS_STORAGE_KEY = 'sliku_evidence_receipts';
export const RECONCILIATION_AUDITS_STORAGE_KEY = 'sliku_reconciliation_audits';
export const DAILY_CLOSINGS_UPDATED_EVENT = 'sliku-daily-closings-updated';
export const CLOSING_UPDATED_EVENT = 'sliku-closing-updated';
export const DEFAULT_MERCHANT_ID = 'umkm-warung-maju';

export type TodayClosingStatus =
  | 'CLOSED_TODAY'
  | 'PENDING_TODAY'
  | 'NO_HISTORY';

export interface CashBalanceSummary {
  currentCashBalance: number;
  totalIncome: number;
  totalExpense: number;
  todayClosingStatus: TodayClosingStatus;
  statusLabel: string;
  lastClosingDate: string | null;
  lastUpdatedAt: string | null;
  latestConfidenceLevel: 'V1' | 'V2' | null;
  todayYmd: string;
}

export interface DailyClosingReceiptFile {
  receipt_id?: string;
  file_url: string;
  file_name?: string;
  file_type?: string;
  file_size_kb?: number;
  uploaded_at?: string;
}

export interface ClosedDailyClosingRecord {
  closing_id: string;
  merchant_id: string;
  closing_date: string; // YYYY-MM-DD (WIB)
  opening_balance: number;
  total_income: number;
  total_expense: number;
  actual_closing_balance: number;
  theoretical_balance: number;
  variance_amount: number;
  reconciliation_status: 'MATCH' | 'DISCREPANCY';
  confidence_level: 'V1' | 'V2';
  closing_status: 'CLOSED';
  discrepancy_note: string | null;
  receipt_file: DailyClosingReceiptFile | null;
  locked_at?: string;
  created_at?: string;
}

interface RawDailyClosingShape {
  closing_id?: unknown;
  id?: unknown;
  merchant_id?: unknown;
  user_id?: unknown;
  closing_date?: unknown;
  tanggal_pencatatan?: unknown;
  date?: unknown;
  tanggal?: unknown;
  opening_cash_balance?: unknown;
  opening_balance?: unknown;
  kas_awal?: unknown;
  total_cash_income?: unknown;
  total_income?: unknown;
  pemasukan?: unknown;
  total_cash_expense?: unknown;
  total_expense?: unknown;
  pengeluaran?: unknown;
  actual_closing_balance?: unknown;
  kas_akhir_aktual?: unknown;
  theoretical_balance?: unknown;
  variance_amount?: unknown;
  selisih?: unknown;
  reconciliation_status?: unknown;
  is_matched?: unknown;
  confidence_data_achieved?: unknown;
  confidence_level?: unknown;
  closing_status?: unknown;
  discrepancy_note?: unknown;
  catatan?: unknown;
  receipt_file?: unknown;
  locked_at?: unknown;
  created_at?: unknown;
}

interface RawEvidenceReceiptShape {
  receipt_id?: unknown;
  closing_id?: unknown;
  merchant_id?: unknown;
  file_url?: unknown;
  file_name?: unknown;
  file_type?: unknown;
  file_size_kb?: unknown;
  is_user_confirmed?: unknown;
  uploaded_at?: unknown;
}

interface RawReconciliationAuditShape {
  closing_id?: unknown;
  reconciliation_status?: unknown;
  discrepancy_note?: unknown;
}

function toFiniteNumber(value: unknown, fallback = 0): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function toOptionalString(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function formatToJakartaYmd(date: Date = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(date);
    const year = parts.find((p) => p.type === 'year')?.value;
    const month = parts.find((p) => p.type === 'month')?.value;
    const day = parts.find((p) => p.type === 'day')?.value;
    if (year && month && day) {
      return `${year}-${month}-${day}`;
    }
  } catch {
    // Fallback ke waktu lokal perangkat bila Intl timeZone tidak didukung
  }
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getLocalTodayYmd(): string {
  return formatToJakartaYmd(new Date());
}

function normalizeDateString(rawDate: unknown, fallbackIso?: unknown): string {
  let jakartaFromFallback: string | null = null;
  let utcFromFallback: string | null = null;

  if (typeof fallbackIso === 'string') {
    const parsed = new Date(fallbackIso);
    if (!Number.isNaN(parsed.getTime())) {
      jakartaFromFallback = formatToJakartaYmd(parsed);
      utcFromFallback = parsed.toISOString().slice(0, 10);
    }
  }

  if (typeof rawDate === 'string' && /^\d{4}-\d{2}-\d{2}/.test(rawDate.trim())) {
    const cleanRaw = rawDate.trim().slice(0, 10);
    if (
      utcFromFallback &&
      jakartaFromFallback &&
      cleanRaw === utcFromFallback &&
      jakartaFromFallback !== cleanRaw
    ) {
      return jakartaFromFallback;
    }
    return cleanRaw;
  }

  if (jakartaFromFallback) {
    return jakartaFromFallback;
  }

  return getLocalTodayYmd();
}

function parseJsonArrayStrict<T>(raw: string | null): T[] {
  if (!raw) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error('Format data riwayat Daily Closing tidak valid.');
  }
  return parsed as T[];
}

function parseJsonArraySafe<T>(raw: string | null): T[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export function getLoggedInUserIdForClosing(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const userRaw = localStorage.getItem('sliku_user');
    if (!userRaw) return null;
    const parsed = JSON.parse(userRaw) as Record<string, unknown>;
    return toOptionalString(parsed.user_id);
  } catch {
    return null;
  }
}

export function getActiveMerchantId(): string {
  if (typeof window === 'undefined') return DEFAULT_MERCHANT_ID;

  try {
    const profileRaw = localStorage.getItem('sliku_user_profile');
    if (profileRaw) {
      const parsed = JSON.parse(profileRaw) as Record<string, unknown>;
      const fromProfile =
        toOptionalString(parsed.merchantId) ??
        toOptionalString(parsed.merchant_id);
      if (fromProfile) return fromProfile;
    }

    const businessRaw = localStorage.getItem('sliku_business_profile');
    if (businessRaw) {
      const parsed = JSON.parse(businessRaw) as Record<string, unknown>;
      const fromBusiness =
        toOptionalString(parsed.merchant_id) ??
        toOptionalString(parsed.merchantId);
      if (fromBusiness) return fromBusiness;
    }

    const userRaw = localStorage.getItem('sliku_user');
    if (userRaw) {
      const parsed = JSON.parse(userRaw) as Record<string, unknown>;
      const fromUser =
        toOptionalString(parsed.merchant_id) ??
        toOptionalString(parsed.merchantId);
      if (fromUser) return fromUser;
    }
  } catch {
    // Fallback ke merchant default bila parsing gagal
  }

  return DEFAULT_MERCHANT_ID;
}

function normalizeReceiptFile(
  rawReceipt: unknown
): DailyClosingReceiptFile | null {
  if (typeof rawReceipt !== 'object' || rawReceipt === null) return null;
  const obj = rawReceipt as RawEvidenceReceiptShape;
  const fileUrl = toOptionalString(obj.file_url);
  if (!fileUrl) return null;

  return {
    ...(toOptionalString(obj.receipt_id)
      ? { receipt_id: toOptionalString(obj.receipt_id)! }
      : {}),
    file_url: fileUrl,
    ...(toOptionalString(obj.file_name)
      ? { file_name: toOptionalString(obj.file_name)! }
      : {}),
    ...(toOptionalString(obj.file_type)
      ? { file_type: toOptionalString(obj.file_type)! }
      : {}),
    ...(typeof obj.file_size_kb === 'number'
      ? { file_size_kb: obj.file_size_kb }
      : {}),
    ...(toOptionalString(obj.uploaded_at)
      ? { uploaded_at: toOptionalString(obj.uploaded_at)! }
      : {}),
  };
}

export function readClosedDailyClosings(
  merchantId = getActiveMerchantId()
): ClosedDailyClosingRecord[] {
  if (typeof window === 'undefined') return [];

  const rawClosings = localStorage.getItem(DAILY_CLOSINGS_STORAGE_KEY);
  const closings = parseJsonArrayStrict<RawDailyClosingShape>(rawClosings);
  const receipts = parseJsonArraySafe<RawEvidenceReceiptShape>(
    localStorage.getItem(EVIDENCE_RECEIPTS_STORAGE_KEY)
  );
  const audits = parseJsonArraySafe<RawReconciliationAuditShape>(
    localStorage.getItem(RECONCILIATION_AUDITS_STORAGE_KEY)
  );

  const normalized: ClosedDailyClosingRecord[] = [];

  for (const item of closings) {
    if (typeof item !== 'object' || item === null) continue;
    if (String(item.closing_status ?? '').trim().toUpperCase() !== 'CLOSED') continue;

    const itemMerchantId =
      toOptionalString(item.merchant_id) ??
      toOptionalString(item.user_id) ??
      DEFAULT_MERCHANT_ID;

    const merchantMatches =
      itemMerchantId === merchantId ||
      itemMerchantId === DEFAULT_MERCHANT_ID ||
      !item.merchant_id ||
      !merchantId;
    if (!merchantMatches) continue;

    const closingId =
      toOptionalString(item.closing_id) ?? toOptionalString(item.id);
    if (!closingId) continue;

    const openingBalance = toFiniteNumber(
      item.opening_cash_balance ?? item.opening_balance ?? item.kas_awal,
      0
    );
    const totalIncome = toFiniteNumber(
      item.total_cash_income ?? item.total_income ?? item.pemasukan,
      0
    );
    const totalExpense = toFiniteNumber(
      item.total_cash_expense ?? item.total_expense ?? item.pengeluaran,
      0
    );
    const actualClosingBalance = toFiniteNumber(
      item.actual_closing_balance ?? item.kas_akhir_aktual,
      0
    );
    const theoreticalBalance =
      item.theoretical_balance !== undefined
        ? toFiniteNumber(item.theoretical_balance, 0)
        : openingBalance + totalIncome - totalExpense;
    const varianceAmount =
      item.variance_amount !== undefined
        ? toFiniteNumber(item.variance_amount, 0)
        : item.selisih !== undefined
          ? toFiniteNumber(item.selisih, 0)
          : actualClosingBalance - theoreticalBalance;

    const matchedAudit = audits.find(
      (a) => toOptionalString(a.closing_id) === closingId
    );

    const rawRecStatus =
      toOptionalString(item.reconciliation_status) ??
      toOptionalString(matchedAudit?.reconciliation_status);
    const reconciliationStatus: 'MATCH' | 'DISCREPANCY' =
      rawRecStatus === 'MATCH' || rawRecStatus === 'DISCREPANCY'
        ? rawRecStatus
        : varianceAmount === 0
          ? 'MATCH'
          : 'DISCREPANCY';

    const embeddedReceipt = normalizeReceiptFile(item.receipt_file);
    const linkedReceiptRaw = receipts.find(
      (r) =>
        toOptionalString(r.closing_id) === closingId &&
        r.is_user_confirmed !== false
    );
    const linkedReceipt = linkedReceiptRaw
      ? normalizeReceiptFile(linkedReceiptRaw)
      : null;

    const receiptFile = embeddedReceipt ?? linkedReceipt;

    const rawConfidence =
      toOptionalString(item.confidence_data_achieved) ??
      toOptionalString(item.confidence_level);
    const confidenceLevel: 'V1' | 'V2' =
      rawConfidence === 'V2' || receiptFile !== null ? 'V2' : 'V1';

    const discrepancyNote =
      toOptionalString(item.discrepancy_note) ??
      toOptionalString(item.catatan) ??
      toOptionalString(matchedAudit?.discrepancy_note) ??
      null;

    const closingDate = normalizeDateString(
      item.closing_date ??
      item.tanggal_pencatatan ??
      item.date ??
      item.tanggal,
      item.created_at ?? item.locked_at
    );

    normalized.push({
      closing_id: closingId,
      merchant_id: itemMerchantId,
      closing_date: closingDate,
      opening_balance: openingBalance,
      total_income: totalIncome,
      total_expense: totalExpense,
      actual_closing_balance: actualClosingBalance,
      theoretical_balance: theoreticalBalance,
      variance_amount: varianceAmount,
      reconciliation_status: reconciliationStatus,
      confidence_level: confidenceLevel,
      closing_status: 'CLOSED',
      discrepancy_note: discrepancyNote,
      receipt_file: receiptFile,
      ...(toOptionalString(item.locked_at)
        ? { locked_at: toOptionalString(item.locked_at)! }
        : {}),
      ...(toOptionalString(item.created_at)
        ? { created_at: toOptionalString(item.created_at)! }
        : {}),
    });
  }

  return normalized.sort((a, b) => {
    const dateCompare = b.closing_date.localeCompare(a.closing_date);
    if (dateCompare !== 0) return dateCompare;
    const bTime = Date.parse(b.locked_at ?? b.created_at ?? '');
    const aTime = Date.parse(a.locked_at ?? a.created_at ?? '');
    return (Number.isNaN(bTime) ? 0 : bTime) - (Number.isNaN(aTime) ? 0 : aTime);
  });
}

export function dispatchDailyClosingsUpdatedEvent(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(DAILY_CLOSINGS_UPDATED_EVENT));
  window.dispatchEvent(new Event(CLOSING_UPDATED_EVENT));
}

export function hydrateDailyClosingsFromServer(serverData: {
  merchant?: Record<string, unknown> | null;
  closings?: Record<string, unknown>[] | null;
}): void {
  if (typeof window === 'undefined') return;

  const srvMerchant = serverData?.merchant;
  const srvClosings = Array.isArray(serverData?.closings)
    ? serverData.closings
    : [];

  if (srvMerchant?.merchant_id) {
    const merchantIdStr = String(srvMerchant.merchant_id);
    try {
      const existingProfile = JSON.parse(
        localStorage.getItem('sliku_user_profile') || '{}'
      ) as Record<string, unknown>;
      localStorage.setItem(
        'sliku_user_profile',
        JSON.stringify({ ...existingProfile, merchantId: merchantIdStr })
      );
    } catch {
      // Abaikan jika JSON lama tidak valid
    }

    try {
      const existingBusiness = JSON.parse(
        localStorage.getItem('sliku_business_profile') || '{}'
      ) as Record<string, unknown>;
      localStorage.setItem(
        'sliku_business_profile',
        JSON.stringify({ ...existingBusiness, ...srvMerchant })
      );
    } catch {
      // Abaikan jika JSON lama tidak valid
    }
  }

  const existingLocal = parseJsonArraySafe<Record<string, unknown>>(
    localStorage.getItem(DAILY_CLOSINGS_STORAGE_KEY)
  );

  // Pertahankan catatan DRAFT lokal yang belum dikunci
  const localDrafts = existingLocal.filter(
    (item) => item.closing_status !== 'CLOSED'
  );

  const serverMapped = srvClosings.map((row) => {
    const cid = String(row.closing_id || '');
    const matchedLocal = existingLocal.find(
      (l) => String(l.closing_id || l.id || '') === cid
    );
    const opening = toFiniteNumber(row.opening_cash_balance, 0);
    const income = toFiniteNumber(row.total_cash_income, 0);
    const expense = toFiniteNumber(row.total_cash_expense, 0);
    const actual = toFiniteNumber(row.actual_closing_balance, 0);
    const variance = toFiniteNumber(row.variance_amount, 0);

    return {
      ...(matchedLocal ?? {}),
      id: cid,
      closing_id: cid,
      merchant_id: String(
        row.merchant_id || srvMerchant?.merchant_id || DEFAULT_MERCHANT_ID
      ),
      closing_date: normalizeDateString(row.closing_date, row.locked_at),
      tanggal_pencatatan: normalizeDateString(row.closing_date, row.locked_at),
      opening_cash_balance: opening,
      opening_balance: opening,
      kas_awal: opening,
      total_cash_income: income,
      total_income: income,
      pemasukan: income,
      total_cash_expense: expense,
      total_expense: expense,
      pengeluaran: expense,
      theoretical_balance: toFiniteNumber(
        row.theoretical_balance,
        opening + income - expense
      ),
      actual_closing_balance: actual,
      kas_akhir_aktual: actual,
      variance_amount: variance,
      selisih: variance,
      is_matched:
        typeof row.is_matched === 'boolean' ? row.is_matched : variance === 0,
      reconciliation_status:
        row.is_matched === true || variance === 0 ? 'MATCH' : 'DISCREPANCY',
      confidence_data_achieved: String(row.confidence_data_achieved || 'V1'),
      confidence_level: String(row.confidence_data_achieved || 'V1'),
      closing_status: String(row.closing_status || 'CLOSED'),
      is_immutable: true,
      locked_at: row.locked_at ?? row.updated_at ?? row.created_at,
      created_at: row.created_at ?? row.locked_at,
    };
  });

  localStorage.setItem(
    DAILY_CLOSINGS_STORAGE_KEY,
    JSON.stringify([...serverMapped, ...localDrafts])
  );
  dispatchDailyClosingsUpdatedEvent();
}

export async function syncDailyClosingToSupabase(payload: {
  closing_id?: string;
  store_name?: string;
  closing_date: string;
  opening_cash_balance: number;
  total_cash_income: number;
  total_cash_expense: number;
  theoretical_balance: number;
  actual_closing_balance: number;
  variance_amount: number;
  is_matched: boolean;
  confidence_data_achieved: string;
  locked_at: string;
  created_at?: string;
}): Promise<{ ok: boolean; closingId?: string; error?: string }> {
  const userId = getLoggedInUserIdForClosing();
  if (!userId) {
    return {
      ok: false,
      error:
        'Sesi login belum tersambung ke akun Supabase. Silakan klik Keluar lalu Masuk ulang.',
    };
  }

  try {
    const res = await fetch('/api/daily-closing', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: userId,
        merchant_id: getActiveMerchantId(),
        ...payload,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      return {
        ok: false,
        error: data?.error || 'Gagal menyimpan Daily Closing ke Supabase.',
      };
    }

    if (data?.closing) {
      hydrateDailyClosingsFromServer({
        merchant: data.merchant || null,
        closings: [data.closing],
      });
    }

    return {
      ok: true,
      closingId: data?.closing?.closing_id
        ? String(data.closing.closing_id)
        : undefined,
    };
  } catch {
    return {
      ok: false,
      error: 'Gangguan jaringan saat menghubungi Supabase.',
    };
  }
}

export const DEFAULT_CASH_BALANCE_SUMMARY: CashBalanceSummary = {
  currentCashBalance: 0,
  totalIncome: 0,
  totalExpense: 0,
  todayClosingStatus: 'NO_HISTORY',
  statusLabel: 'Belum Tutup Buku Hari Ini',
  lastClosingDate: null,
  lastUpdatedAt: null,
  latestConfidenceLevel: null,
  todayYmd: '',
};

export function readCashBalanceSummary(
  merchantId = getActiveMerchantId()
): CashBalanceSummary {
  if (typeof window === 'undefined') {
    return DEFAULT_CASH_BALANCE_SUMMARY;
  }

  const todayYmd = getLocalTodayYmd();

  let closedList: ClosedDailyClosingRecord[] = [];
  try {
    closedList = readClosedDailyClosings(merchantId);
  } catch {
    closedList = [];
  }

  if (closedList.length === 0) {
    return {
      ...DEFAULT_CASH_BALANCE_SUMMARY,
      todayYmd,
    };
  }

  const latest = closedList[0];
  const isClosedToday = latest.closing_date === todayYmd || Boolean(latest.locked_at && latest.locked_at.slice(0, 10) === todayYmd);

  return {
    currentCashBalance: latest.actual_closing_balance,
    totalIncome: latest.total_income,
    totalExpense: latest.total_expense,
    todayClosingStatus: isClosedToday ? 'CLOSED_TODAY' : 'PENDING_TODAY',
    statusLabel: isClosedToday
      ? 'Tutup Buku Hari Ini Selesai'
      : 'Belum Tutup Buku Hari Ini',
    lastClosingDate: latest.closing_date,
    lastUpdatedAt: latest.locked_at ?? latest.created_at ?? null,
    latestConfidenceLevel: latest.confidence_level,
    todayYmd,
  };
}