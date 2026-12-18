import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';

type ConfidenceLevel = 'V1' | 'V2' | 'V3' | 'V4';

interface TransactionRow {
  id: string;
  user_id: string;
  daily_closing_id: string | null;
  transaction_date: string;
  account_category: string;
  payment_method: string;
  item_name: string;
  amount: number | string;
  receipt_image_url: string | null;
  receipt_upload_id: string | null;
  created_at: string;
}

interface DailyClosingRow {
  id: string;
  user_id: string;
  closing_date: string;
  status: 'OPEN' | 'CLOSED';
  total_sales: number | string;
  total_inventory_purchase: number | string;
  total_operational_expense: number | string;
  total_debt_created: number | string;
  total_debt_paid: number | string;
  total_owner_capital: number | string;
  total_prive: number | string;
  expected_cash_balance: number | string;
  actual_cash_balance: number | string | null;
  cash_difference: number | string | null;
  difference_reason: string | null;
  closed_at: string | null;
  created_at: string;
  has_receipt_evidence: boolean;
  data_confidence: string;
}

interface ReceiptUploadRow {
  id: string;
  image_url: string;
  receipt_date: string;
  ocr_status: string;
  created_at: string;
}

function getJakartaTodayYmd(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function isValidYmd(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function isSafeImageUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return (
    /^https?:\/\//i.test(trimmed) ||
    /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(trimmed)
  );
}

function normalizeConfidence(value: string | null | undefined): ConfidenceLevel {
  if (value === 'V2' || value === 'V3' || value === 'V4') return value;
  return 'V1';
}

function toNumber(val: number | string | null | undefined): number {
  const n = Number(val ?? 0);
  return Number.isFinite(n) ? n : 0;
}

function createRouteClient(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('ENV_MISSING');
  }

  const cookieCarrier = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          cookieCarrier.cookies.set(name, value, options);
        });
      },
    },
  });

  const applyCookies = (res: NextResponse) => {
    cookieCarrier.cookies.getAll().forEach((cookie) => {
      res.cookies.set(cookie);
    });
    return res;
  };

  return { supabase, applyCookies };
}

export async function GET(request: NextRequest) {
  let routeClient: ReturnType<typeof createRouteClient>;
  try {
    routeClient = createRouteClient(request);
  } catch {
    return NextResponse.json(
      { error: 'Konfigurasi Supabase belum lengkap.' },
      { status: 500 }
    );
  }

  const { supabase, applyCookies } = routeClient;

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return applyCookies(
      NextResponse.json(
        { error: 'Sesi masuk tidak ditemukan. Silakan masuk kembali.' },
        { status: 401 }
      )
    );
  }

  const rawDate = request.nextUrl.searchParams.get('date')?.trim() || '';
  const targetDate = rawDate ? rawDate : getJakartaTodayYmd();

  if (!isValidYmd(targetDate)) {
    return applyCookies(
      NextResponse.json(
        { error: 'Format tanggal tidak valid. Gunakan YYYY-MM-DD.' },
        { status: 400 }
      )
    );
  }

  const [txRes, currentClosingRes, prevClosedRes, uploadRes] = await Promise.all([
    supabase
      .from('transactions')
      .select(
        'id, user_id, daily_closing_id, transaction_date, account_category, payment_method, item_name, amount, receipt_image_url, receipt_upload_id, created_at'
      )
      .eq('user_id', user.id)
      .eq('transaction_date', targetDate)
      .order('created_at', { ascending: true }),
    supabase
      .from('daily_closings')
      .select(
        'id, user_id, closing_date, status, total_sales, total_inventory_purchase, total_operational_expense, total_debt_created, total_debt_paid, total_owner_capital, total_prive, expected_cash_balance, actual_cash_balance, cash_difference, difference_reason, closed_at, created_at, has_receipt_evidence, data_confidence'
      )
      .eq('user_id', user.id)
      .eq('closing_date', targetDate)
      .maybeSingle(),
    supabase
      .from('daily_closings')
      .select('closing_date, expected_cash_balance, actual_cash_balance')
      .eq('user_id', user.id)
      .eq('status', 'CLOSED')
      .lt('closing_date', targetDate)
      .order('closing_date', { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from('receipt_uploads')
      .select('id, image_url, receipt_date, ocr_status, created_at')
      .eq('user_id', user.id)
      .eq('receipt_date', targetDate)
      .order('created_at', { ascending: false }),
  ]);

  if (txRes.error || currentClosingRes.error || prevClosedRes.error || uploadRes.error) {
    return applyCookies(
      NextResponse.json(
        { error: 'Gagal memuat data rekonsiliasi dari database.' },
        { status: 500 }
      )
    );
  }

  const txRows = (txRes.data || []) as TransactionRow[];
  const existingClosing = currentClosingRes.data as DailyClosingRow | null;
  const prevClosed = prevClosedRes.data as {
    closing_date: string;
    expected_cash_balance: number | string;
    actual_cash_balance: number | string | null;
  } | null;
  const uploadRows = (uploadRes.data || []) as ReceiptUploadRow[];

  const uploadMap = new Map<string, ReceiptUploadRow>();
  uploadRows.forEach((u) => uploadMap.set(u.id, u));

  const missingUploadIds = Array.from(
    new Set(
      txRows
        .map((t) => t.receipt_upload_id)
        .filter((id): id is string => Boolean(id) && !uploadMap.has(id as string))
    )
  );

  if (missingUploadIds.length > 0) {
    const { data: extraUploads } = await supabase
      .from('receipt_uploads')
      .select('id, image_url, receipt_date, ocr_status, created_at')
      .eq('user_id', user.id)
      .in('id', missingUploadIds);
    ((extraUploads || []) as ReceiptUploadRow[]).forEach((u) =>
      uploadMap.set(u.id, u)
    );
  }

  const openingCash = prevClosed
    ? toNumber(prevClosed.actual_cash_balance ?? prevClosed.expected_cash_balance)
    : 0;

  let calcSales = 0;
  let calcInventory = 0;
  let calcOperational = 0;
  let calcDebtCreated = 0;
  let calcDebtPaid = 0;
  let calcOwnerCapital = 0;
  let calcPrive = 0;
  let withReceiptCount = 0;

  const normalizedTx = txRows.map((tx) => {
    const amount = toNumber(tx.amount);
    const linkedUpload = tx.receipt_upload_id
      ? uploadMap.get(tx.receipt_upload_id) || null
      : null;
    const rawUrl = tx.receipt_image_url || linkedUpload?.image_url || null;
    const hasReceipt =
      Boolean(tx.receipt_upload_id) || Boolean(rawUrl && rawUrl.trim() !== '');

    if (hasReceipt) withReceiptCount += 1;

    if (tx.payment_method === 'TEMPO_UTANG') {
      calcDebtCreated += amount;
    } else if (tx.account_category === 'PENDAPATAN_PENJUALAN') {
      calcSales += amount;
    } else if (tx.account_category === 'PERSEDIAAN_STOK') {
      calcInventory += amount;
    } else if (tx.account_category === 'BEBAN_OPERASIONAL') {
      calcOperational += amount;
    } else if (tx.account_category === 'PEMBAYARAN_UTANG') {
      calcDebtPaid += amount;
    } else if (tx.account_category === 'MODAL_PEMILIK') {
      calcOwnerCapital += amount;
    } else if (tx.account_category === 'PRIVE') {
      calcPrive += amount;
    }

    return {
      id: tx.id,
      transaction_date: tx.transaction_date,
      account_category: tx.account_category,
      payment_method: tx.payment_method,
      item_name: tx.item_name,
      amount,
      receipt_image_url: isSafeImageUrl(rawUrl) ? rawUrl : null,
      receipt_upload_id: tx.receipt_upload_id,
      has_receipt: hasReceipt,
      daily_closing_id: tx.daily_closing_id,
      created_at: tx.created_at,
    };
  });

  const isClosed = existingClosing?.status === 'CLOSED';

  const totalSales = isClosed ? toNumber(existingClosing.total_sales) : calcSales;
  const totalInventory = isClosed
    ? toNumber(existingClosing.total_inventory_purchase)
    : calcInventory;
  const totalOperational = isClosed
    ? toNumber(existingClosing.total_operational_expense)
    : calcOperational;
  const totalDebtCreated = isClosed
    ? toNumber(existingClosing.total_debt_created)
    : calcDebtCreated;
  const totalDebtPaid = isClosed
    ? toNumber(existingClosing.total_debt_paid)
    : calcDebtPaid;
  const totalOwnerCapital = isClosed
    ? toNumber(existingClosing.total_owner_capital)
    : calcOwnerCapital;
  const totalPrive = isClosed
    ? toNumber(existingClosing.total_prive)
    : calcPrive;

  const totalCashIn = totalSales + totalOwnerCapital;
  const totalCashOut =
    totalInventory + totalOperational + totalDebtPaid + totalPrive;

  const expectedCashBalance = isClosed
    ? toNumber(existingClosing.expected_cash_balance)
    : openingCash + totalCashIn - totalCashOut;

  const allUploads = Array.from(uploadMap.values()).sort(
    (a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)
  );
  const firstSafeImageFromTx =
    normalizedTx.find((t) => Boolean(t.receipt_image_url))?.receipt_image_url ||
    null;
  const firstSafeImageFromUploads =
    allUploads.find((u) => isSafeImageUrl(u.image_url))?.image_url || null;

  const hasReceiptEvidence = isClosed
    ? Boolean(existingClosing.has_receipt_evidence)
    : withReceiptCount > 0 || allUploads.length > 0;

  let dataConfidence: ConfidenceLevel = hasReceiptEvidence ? 'V2' : 'V1';
  if (existingClosing) {
    const existingConf = normalizeConfidence(existingClosing.data_confidence);
    if (isClosed || existingConf === 'V3' || existingConf === 'V4') {
      dataConfidence = existingConf;
    }
  }

  const meta = (user.user_metadata || {}) as Record<string, unknown>;
  const metaStoreName =
    typeof meta.business_name === 'string' && meta.business_name.trim()
      ? meta.business_name.trim()
      : typeof meta.nama_usaha === 'string' && meta.nama_usaha.trim()
        ? meta.nama_usaha.trim()
        : typeof meta.store_name === 'string' && meta.store_name.trim()
          ? meta.store_name.trim()
          : null;

  const status: 'OPEN' | 'CLOSED' | 'EMPTY' = isClosed
    ? 'CLOSED'
    : normalizedTx.length === 0 && !existingClosing
      ? 'EMPTY'
      : 'OPEN';

  return applyCookies(
    NextResponse.json(
      {
        closing_date: targetDate,
        status,
        opening_cash: openingCash,
        prev_closed_date: prevClosed?.closing_date || null,
        totals: {
          total_sales: totalSales,
          total_inventory_purchase: totalInventory,
          total_operational_expense: totalOperational,
          total_debt_created: totalDebtCreated,
          total_debt_paid: totalDebtPaid,
          total_owner_capital: totalOwnerCapital,
          total_prive: totalPrive,
          total_cash_in: totalCashIn,
          total_cash_out: totalCashOut,
        },
        expected_cash_balance: expectedCashBalance,
        actual_cash_balance:
          existingClosing?.actual_cash_balance !== null &&
          existingClosing?.actual_cash_balance !== undefined
            ? toNumber(existingClosing.actual_cash_balance)
            : null,
        cash_difference:
          existingClosing?.cash_difference !== null &&
          existingClosing?.cash_difference !== undefined
            ? toNumber(existingClosing.cash_difference)
            : null,
        difference_reason: existingClosing?.difference_reason || null,
        has_receipt_evidence: hasReceiptEvidence,
        data_confidence: dataConfidence,
        closed_at: existingClosing?.closed_at || null,
        closing_id: existingClosing?.id || null,
        store_name: metaStoreName,
        receipt_summary: {
          total_transactions: normalizedTx.length,
          with_receipt_count: withReceiptCount,
          manual_count: normalizedTx.length - withReceiptCount,
          receipt_uploads_count: allUploads.length,
          primary_image_url: firstSafeImageFromTx || firstSafeImageFromUploads,
          latest_uploaded_at: allUploads[0]?.created_at || null,
        },
        transactions: normalizedTx,
      },
      { status: 200 }
    )
  );
}

export async function POST(request: NextRequest) {
  let routeClient: ReturnType<typeof createRouteClient>;
  try {
    routeClient = createRouteClient(request);
  } catch {
    return NextResponse.json(
      { error: 'Konfigurasi Supabase belum lengkap.' },
      { status: 500 }
    );
  }

  const { supabase, applyCookies } = routeClient;

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return applyCookies(
      NextResponse.json(
        { error: 'Sesi masuk tidak ditemukan. Silakan masuk kembali.' },
        { status: 401 }
      )
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return applyCookies(
        NextResponse.json({ error: 'Payload tidak valid.' }, { status: 400 })
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return applyCookies(
      NextResponse.json({ error: 'Format JSON tidak valid.' }, { status: 400 })
    );
  }

  const closingDate =
    typeof body.closing_date === 'string' ? body.closing_date.trim() : '';
  const actualCashRaw = body.actual_cash_balance;
  const rawReason = body.difference_reason;

  if (!isValidYmd(closingDate)) {
    return applyCookies(
      NextResponse.json(
        { error: 'Tanggal tutup buku tidak valid (YYYY-MM-DD).' },
        { status: 400 }
      )
    );
  }

  if (
    typeof actualCashRaw !== 'number' ||
    !Number.isFinite(actualCashRaw) ||
    !Number.isSafeInteger(actualCashRaw) ||
    actualCashRaw < 0
  ) {
    return applyCookies(
      NextResponse.json(
        { error: 'Kas akhir aktual harus berupa bilangan bulat >= 0.' },
        { status: 400 }
      )
    );
  }

  let differenceReason: string | null = null;
  if (typeof rawReason === 'string') {
    const trimmed = rawReason.trim().slice(0, 500);
    differenceReason = trimmed.length > 0 ? trimmed : null;
  } else if (rawReason !== undefined && rawReason !== null) {
    return applyCookies(
      NextResponse.json(
        { error: 'Catatan selisih harus berupa teks.' },
        { status: 400 }
      )
    );
  }

  const { data, error } = await supabase.rpc('close_sliku_daily_closing', {
    p_closing_date: closingDate,
    p_actual_cash_balance: actualCashRaw,
    p_difference_reason: differenceReason,
  });

  if (error) {
    const msg = error.message || '';
    if (msg.includes('UNAUTHORIZED')) {
      return applyCookies(
        NextResponse.json(
          { error: 'Sesi masuk tidak sah. Silakan masuk kembali.' },
          { status: 401 }
        )
      );
    }
    if (msg.includes('ALREADY_CLOSED')) {
      return applyCookies(
        NextResponse.json(
          {
            error:
              'Daily Closing untuk tanggal ini sudah dikunci (CLOSED) dan tidak dapat diubah lagi.',
          },
          { status: 409 }
        )
      );
    }
    if (msg.includes('NO_TRANSACTIONS')) {
      return applyCookies(
        NextResponse.json(
          {
            error:
              'Belum ada transaksi pada tanggal ini. Tambahkan transaksi terlebih dahulu sebelum tutup buku.',
          },
          { status: 400 }
        )
      );
    }
    if (msg.includes('INVALID_AMOUNT') || msg.includes('INVALID_DATE')) {
      return applyCookies(
        NextResponse.json(
          { error: 'Input tanggal atau nominal kas akhir aktual tidak valid.' },
          { status: 400 }
        )
      );
    }
    if (
      error.code === 'PGRST202' ||
      msg.toLowerCase().includes('close_sliku_daily_closing')
    ) {
      return applyCookies(
        NextResponse.json(
          {
            error:
              'Fungsi database close_sliku_daily_closing belum tersedia di Supabase. Jalankan SQL migrasi US-11 terlebih dahulu.',
          },
          { status: 503 }
        )
      );
    }

    return applyCookies(
      NextResponse.json(
        { error: 'Gagal mengunci Daily Closing. Silakan coba beberapa saat lagi.' },
        { status: 500 }
      )
    );
  }

  return applyCookies(
    NextResponse.json(
      {
        message: 'Daily Closing berhasil dikunci (CLOSED).',
        result: data,
      },
      { status: 200 }
    )
  );
}