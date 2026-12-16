import type { SupabaseClient } from '@supabase/supabase-js';
import {
  getAccountFlowType,
  type AccountCategory,
  type PaymentMethod,
} from '@/lib/accounting/journalMapper';
import type {
  DashboardHomeData,
  DashboardRecentTransaction,
  ProfileCompletionStatus,
  WeeklyActivityPoint,
} from '../types/dashboard';

const DAY_NAMES_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const MONTH_NAMES_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

function getTodayWibIso(): string {
  const nowWib = new Date(Date.now() + 7 * 60 * 60 * 1000);
  return nowWib.toISOString().slice(0, 10);
}

function getLast7DaysWib(todayIso: string): Array<{
  isoDate: string;
  dayLabel: string;
  shortDateLabel: string;
}> {
  const baseDate = new Date(`${todayIso}T00:00:00Z`);
  const days: Array<{
    isoDate: string;
    dayLabel: string;
    shortDateLabel: string;
  }> = [];

  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date(baseDate.getTime() - offset * 24 * 60 * 60 * 1000);
    const isoDate = d.toISOString().slice(0, 10);
    const dayLabel = DAY_NAMES_ID[d.getUTCDay()] ?? '-';
    const shortDateLabel = `${d.getUTCDate()} ${
      MONTH_NAMES_ID[d.getUTCMonth()] ?? ''
    }`;
    days.push({ isoDate, dayLabel, shortDateLabel });
  }

  return days;
}

function evaluateProfileCompletion(
  profile: Record<string, unknown> | null
): ProfileCompletionStatus {
  if (!profile) {
    return {
      isComplete: false,
      percentage: 0,
      missingFields: [
        'Nama Usaha',
        'Kategori / Sektor Usaha',
        'Alamat Usaha',
        'Nomor Kontak',
        'Legalitas NIB / SKU',
      ],
      hasLegalDoc: false,
    };
  }

  const hasText = (...keys: string[]) =>
    keys.some((key) => {
      const val = profile[key];
      return typeof val === 'string' && val.trim().length > 0;
    });

  const checks: Array<{ label: string; passed: boolean }> = [
    {
      label: 'Nama Usaha',
      passed: hasText('business_name', 'merchant_name', 'nama_usaha'),
    },
    {
      label: 'Kategori / Sektor Usaha',
      passed: hasText(
        'business_category',
        'business_type',
        'sector',
        'sektor_usaha',
        'kategori_usaha'
      ),
    },
    {
      label: 'Alamat Usaha',
      passed: hasText('address', 'business_address', 'alamat', 'city', 'kota'),
    },
    {
      label: 'Nomor Kontak',
      passed: hasText('phone', 'phone_number', 'whatsapp', 'no_hp', 'no_telp'),
    },
    {
      label: 'Legalitas NIB / SKU',
      passed: hasText(
        'nib',
        'sku',
        'nib_number',
        'sku_number',
        'legality_doc_url',
        'dokumen_legalitas'
      ),
    },
  ];

  const completedCount = checks.filter((c) => c.passed).length;
  const percentage = Math.round((completedCount / checks.length) * 100);
  const missingFields = checks.filter((c) => !c.passed).map((c) => c.label);
  const hasLegalDoc = checks[4].passed;

  return {
    isComplete: missingFields.length === 0,
    percentage,
    missingFields,
    hasLegalDoc,
  };
}

export async function fetchDashboardHomeData(
  supabase: SupabaseClient,
  userId: string,
  fallbackEmail?: string | null
): Promise<DashboardHomeData> {
  const todayDate = getTodayWibIso();
  const last7Days = getLast7DaysWib(todayDate);
  const startDate7d = last7Days[0]?.isoDate ?? todayDate;

  const [
    profileRes,
    todayTxRes,
    debtTxRes,
    weeklyTxRes,
    weeklyClosingsRes,
    recentTxRes,
  ] = await Promise.all([
    supabase
      .from('business_profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle(),
    supabase
      .from('transactions')
      .select('account_category, payment_method, amount')
      .eq('user_id', userId)
      .eq('transaction_date', todayDate),
    supabase
      .from('transactions')
      .select('account_category, payment_method, amount')
      .eq('user_id', userId)
      .or('payment_method.eq.TEMPO_UTANG,account_category.eq.PEMBAYARAN_UTANG'),
    supabase
      .from('transactions')
      .select('transaction_date, account_category, amount')
      .eq('user_id', userId)
      .gte('transaction_date', startDate7d)
      .lte('transaction_date', todayDate),
    supabase
      .from('daily_closings')
      .select('*')
      .eq('user_id', userId)
      .gte('closing_date', startDate7d)
      .lte('closing_date', todayDate),
    supabase
      .from('transactions')
      .select(
        'id, transaction_date, account_category, payment_method, item_name, amount, created_at'
      )
      .eq('user_id', userId)
      .order('transaction_date', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(5),
  ]);

  const profile = (profileRes.data as Record<string, unknown> | null) ?? null;
  const merchantName =
    (typeof profile?.business_name === 'string' && profile.business_name.trim()) ||
    (typeof profile?.merchant_name === 'string' && profile.merchant_name.trim()) ||
    (typeof profile?.nama_usaha === 'string' && profile.nama_usaha.trim()) ||
    (fallbackEmail ? fallbackEmail.split('@')[0] : 'Pelaku UMKM');

  const profileCompletion = evaluateProfileCompletion(profile);

  // 1. Hitung Kas Masuk & Kas Keluar Hari Ini (TUNAI / BANK_EWALLET)
  let todayCashIn = 0;
  let todayCashOut = 0;
  const todayTransactions = todayTxRes.data ?? [];

  for (const tx of todayTransactions) {
    const method = tx.payment_method as PaymentMethod;
    const category = tx.account_category as AccountCategory;
    const amount = Number(tx.amount) || 0;

    if (method === 'TEMPO_UTANG') continue;

    const flow = getAccountFlowType(category);
    if (flow === 'income') {
      todayCashIn += amount;
    } else if (flow === 'expense') {
      todayCashOut += amount;
    }
  }

  // Ambil data daily_closings hari ini
  const closingsList = (weeklyClosingsRes.data ?? []) as Array<
    Record<string, unknown>
  >;
  const todayClosingRow =
    closingsList.find((row) => row.closing_date === todayDate) ?? null;

  const netCashToday = todayCashIn - todayCashOut;
  const rawOpeningCash =
    typeof todayClosingRow?.opening_cash === 'number'
      ? Number(todayClosingRow.opening_cash)
      : null;
  const expectedCashBalance =
    typeof todayClosingRow?.expected_cash_balance === 'number'
      ? Number(todayClosingRow.expected_cash_balance)
      : null;

  const openingCash =
    rawOpeningCash !== null
      ? rawOpeningCash
      : expectedCashBalance !== null
      ? Math.max(0, expectedCashBalance - netCashToday)
      : 0;

  const remainingCash = openingCash + netCashToday;

  // 2. Hitung Utang Usaha Berjalan (TEMPO_UTANG - PEMBAYARAN_UTANG)
  let totalTempoPurchases = 0;
  let totalDebtPayments = 0;

  for (const tx of debtTxRes.data ?? []) {
    const amount = Number(tx.amount) || 0;
    if (tx.payment_method === 'TEMPO_UTANG') {
      totalTempoPurchases += amount;
    }
    if (tx.account_category === 'PEMBAYARAN_UTANG') {
      totalDebtPayments += amount;
    }
  }

  const outstandingDebt = Math.max(0, totalTempoPurchases - totalDebtPayments);

  // 3. Agregasi Grafik Aktivitas 7 Hari Terakhir
  const weeklyActivity: WeeklyActivityPoint[] = last7Days.map((day) => {
    let income = 0;
    let expense = 0;
    let transactionCount = 0;

    for (const tx of weeklyTxRes.data ?? []) {
      if (tx.transaction_date !== day.isoDate) continue;
      const amount = Number(tx.amount) || 0;
      const flow = getAccountFlowType(tx.account_category as AccountCategory);
      if (flow === 'income') income += amount;
      if (flow === 'expense') expense += amount;
      transactionCount += 1;
    }

    const closingRow = closingsList.find(
      (c) => c.closing_date === day.isoDate
    );
    const closingStatus: 'OPEN' | 'CLOSED' =
      closingRow?.status === 'CLOSED' ? 'CLOSED' : 'OPEN';

    return {
      date: day.isoDate,
      dayLabel: day.dayLabel,
      shortDateLabel: day.shortDateLabel,
      income,
      expense,
      totalVolume: income + expense,
      transactionCount,
      closingStatus,
    };
  });

  const todayStatus: 'OPEN' | 'CLOSED' =
    todayClosingRow?.status === 'CLOSED' ? 'CLOSED' : 'OPEN';
  const todayConfidence: 'V1' | 'V2' =
    todayClosingRow?.data_confidence === 'V2' ? 'V2' : 'V1';

  const recentTransactions: DashboardRecentTransaction[] = (
    recentTxRes.data ?? []
  ).map((tx) => ({
    id: String(tx.id),
    transaction_date: String(tx.transaction_date),
    account_category: tx.account_category as AccountCategory,
    payment_method: tx.payment_method as PaymentMethod,
    item_name: String(tx.item_name),
    amount: Number(tx.amount) || 0,
    created_at: tx.created_at ? String(tx.created_at) : undefined,
  }));

  return {
    merchantName,
    todayDate,
    profileCompletion,
    cashSummary: {
      openingCash,
      todayCashIn,
      todayCashOut,
      remainingCash,
    },
    debtSummary: {
      totalTempoPurchases,
      totalDebtPayments,
      outstandingDebt,
    },
    todayClosing: {
      closingDate: todayDate,
      status: todayStatus,
      dataConfidence: todayConfidence,
      transactionCount: todayTransactions.length,
    },
    weeklyActivity,
    recentTransactions,
  };
}