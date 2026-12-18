import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';

const VALID_CATEGORIES = new Set([
  'PENDAPATAN_PENJUALAN',
  'PERSEDIAAN_STOK',
  'BEBAN_OPERASIONAL',
  'PEMBAYARAN_UTANG',
  'MODAL_PEMILIK',
  'PRIVE',
]);

const VALID_METHODS = new Set(['TUNAI', 'BANK_EWALLET', 'TEMPO_UTANG']);

interface TransactionRow {
  id: string;
  transaction_date: string;
  account_category: string;
  payment_method: string;
  item_name: string;
  amount: number;
  receipt_image_url: string | null;
  receipt_upload_id: string | null;
  created_at: string;
}

interface JournalRow {
  id: string;
  transaction_id: string;
  debit_account: string;
  credit_account: string;
  amount: number;
  entry_date: string;
  created_at: string;
}

interface ClosingRow {
  closing_date: string;
  status: string;
}

interface ReceiptRow {
  id: string;
  image_url: string;
  receipt_date: string;
  ocr_status: string;
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Sesi tidak valid. Silakan masuk kembali.' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const tab = searchParams.get('tab') === 'jurnal' ? 'jurnal' : 'buku-kas';
    const q = (searchParams.get('q') ?? '').trim();
    const startDate = searchParams.get('startDate') ?? '';
    const endDate = searchParams.get('endDate') ?? '';
    const category = searchParams.get('category') ?? 'ALL';
    const paymentMethod = searchParams.get('paymentMethod') ?? 'ALL';
    const page = Math.max(1, Number.parseInt(searchParams.get('page') ?? '1', 10) || 1);
    const limit = Math.min(50, Math.max(1, Number.parseInt(searchParams.get('limit') ?? '20', 10) || 20));
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    // 1. Cek apakah user memang punya minimal 1 transaksi (membedakan empty state awal vs hasil filter kosong)
    const { count: totalAllCount } = await supabase
      .from('transactions')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id);

    // 2. Query daftar transaksi satuan (untuk summary & tab buku-kas)
    let txQuery = supabase
      .from('transactions')
      .select(
        'id, transaction_date, account_category, payment_method, item_name, amount, receipt_image_url, receipt_upload_id, created_at',
        { count: 'exact' }
      )
      .eq('user_id', user.id);

    if (/^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
      txQuery = txQuery.gte('transaction_date', startDate);
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
      txQuery = txQuery.lte('transaction_date', endDate);
    }
    if (category !== 'ALL' && VALID_CATEGORIES.has(category)) {
      txQuery = txQuery.eq('account_category', category);
    }
    if (paymentMethod === 'UTANG') {
      txQuery = txQuery.or('payment_method.eq.TEMPO_UTANG,account_category.eq.PEMBAYARAN_UTANG');
    } else if (paymentMethod !== 'ALL' && VALID_METHODS.has(paymentMethod)) {
      txQuery = txQuery.eq('payment_method', paymentMethod);
    }
    if (q) {
      txQuery = txQuery.ilike('item_name', `%${q}%`);
    }

    const { data: txData, count: txCount, error: txError } = await txQuery
      .order('transaction_date', { ascending: false })
      .order('created_at', { ascending: false })
      .range(from, to);

    if (txError) {
      return NextResponse.json(
        { error: `Gagal memuat riwayat transaksi: ${txError.message}` },
        { status: 500 }
      );
    }

    const transactions = (txData ?? []) as TransactionRow[];

    // 3. Summary periode aktif (ambil kolom ringan untuk total kartu ringkasan)
    let summaryQuery = supabase
      .from('transactions')
      .select('account_category, payment_method, amount')
      .eq('user_id', user.id);

    if (/^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
      summaryQuery = summaryQuery.gte('transaction_date', startDate);
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
      summaryQuery = summaryQuery.lte('transaction_date', endDate);
    }
    if (category !== 'ALL' && VALID_CATEGORIES.has(category)) {
      summaryQuery = summaryQuery.eq('account_category', category);
    }
    if (paymentMethod === 'UTANG') {
      summaryQuery = summaryQuery.or('payment_method.eq.TEMPO_UTANG,account_category.eq.PEMBAYARAN_UTANG');
    } else if (paymentMethod !== 'ALL' && VALID_METHODS.has(paymentMethod)) {
      summaryQuery = summaryQuery.eq('payment_method', paymentMethod);
    }
    if (q) {
      summaryQuery = summaryQuery.ilike('item_name', `%${q}%`);
    }

    const { data: summaryRows } = await summaryQuery;
    let totalIncome = 0;
    let totalExpense = 0;
    let totalDebtTempo = 0;
    let totalDebtPaid = 0;

    for (const row of summaryRows ?? []) {
      const amt = Number(row.amount) || 0;
      if (row.account_category === 'PENDAPATAN_PENJUALAN' || row.account_category === 'MODAL_PEMILIK') {
        totalIncome += amt;
      } else {
        totalExpense += amt;
      }
      if (row.payment_method === 'TEMPO_UTANG') {
        totalDebtTempo += amt;
      }
      if (row.account_category === 'PEMBAYARAN_UTANG') {
        totalDebtPaid += amt;
      }
    }

    // 4. Ambil status daily_closings (OPEN / CLOSED) untuk tanggal yang relevan
    const datesNeeded = new Set<string>();
    transactions.forEach((t) => datesNeeded.add(t.transaction_date));

    // 5. Ambil journal_entries (baik untuk tab jurnal maupun detail transaksi)
    let journalRows: JournalRow[] = [];
    let journalTotalCount = 0;

    if (tab === 'jurnal') {
      let jQuery = supabase
        .from('journal_entries')
        .select('id, transaction_id, debit_account, credit_account, amount, entry_date, created_at', {
          count: 'exact',
        })
        .eq('user_id', user.id);

      if (/^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
        jQuery = jQuery.gte('entry_date', startDate);
      }
      if (/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
        jQuery = jQuery.lte('entry_date', endDate);
      }

      const { data: jData, count: jCount, error: jError } = await jQuery
        .order('entry_date', { ascending: false })
        .order('created_at', { ascending: false })
        .range(from, to);

      if (jError) {
        return NextResponse.json(
          { error: `Gagal memuat jurnal harian: ${jError.message}` },
          { status: 500 }
        );
      }

      journalRows = (jData ?? []) as JournalRow[];
      journalTotalCount = jCount ?? 0;
      journalRows.forEach((j) => datesNeeded.add(j.entry_date));
    } else if (transactions.length > 0) {
      const txIds = transactions.map((t) => t.id);
      const { data: jData } = await supabase
        .from('journal_entries')
        .select('id, transaction_id, debit_account, credit_account, amount, entry_date, created_at')
        .eq('user_id', user.id)
        .in('transaction_id', txIds);

      journalRows = (jData ?? []) as JournalRow[];
    }

    // 6. Map status closing per tanggal
    const closingStatusMap = new Map<string, string>();
    if (datesNeeded.size > 0) {
      const { data: closingData } = await supabase
        .from('daily_closings')
        .select('closing_date, status')
        .eq('user_id', user.id)
        .in('closing_date', Array.from(datesNeeded));

      for (const c of (closingData ?? []) as ClosingRow[]) {
        closingStatusMap.set(c.closing_date, c.status);
      }
    }

    // 7. Map bukti nota dari receipt_uploads
    const receiptIds = Array.from(
      new Set(
        transactions
          .map((t) => t.receipt_upload_id)
          .filter((id): id is string => Boolean(id))
      )
    );
    const receiptMap = new Map<string, ReceiptRow>();
    if (receiptIds.length > 0) {
      const { data: receiptData } = await supabase
        .from('receipt_uploads')
        .select('id, image_url, receipt_date, ocr_status')
        .eq('user_id', user.id)
        .in('id', receiptIds);

      for (const r of (receiptData ?? []) as ReceiptRow[]) {
        receiptMap.set(r.id, r);
      }
    }

    // 8. Map journal per transaction_id (untuk modal detail di Tab Buku Kas)
    const journalByTxId = new Map<string, JournalRow>();
    for (const j of journalRows) {
      journalByTxId.set(j.transaction_id, j);
    }

    // 9. Map nama item untuk Tab Jurnal Harian
    const txNameById = new Map<string, { item_name: string; account_category: string; payment_method: string }>();
    if (tab === 'jurnal' && journalRows.length > 0) {
      const jTxIds = Array.from(new Set(journalRows.map((j) => j.transaction_id)));
      const { data: txLookup } = await supabase
        .from('transactions')
        .select('id, item_name, account_category, payment_method')
        .eq('user_id', user.id)
        .in('id', jTxIds);

      for (const t of txLookup ?? []) {
        txNameById.set(t.id, {
          item_name: t.item_name,
          account_category: t.account_category,
          payment_method: t.payment_method,
        });
      }
    }

    const enrichedTransactions = transactions.map((t) => {
      const j = journalByTxId.get(t.id);
      const r = t.receipt_upload_id ? receiptMap.get(t.receipt_upload_id) : undefined;
      return {
        ...t,
        closing_status: closingStatusMap.get(t.transaction_date) ?? 'OPEN',
        debit_account: j?.debit_account ?? null,
        credit_account: j?.credit_account ?? null,
        receipt_url: r?.image_url ?? t.receipt_image_url ?? null,
        has_receipt: Boolean(t.receipt_upload_id || t.receipt_image_url),
      };
    });

    const enrichedJournals = journalRows.map((j) => {
      const txInfo = txNameById.get(j.transaction_id);
      return {
        ...j,
        item_name: txInfo?.item_name ?? 'Transaksi',
        account_category: txInfo?.account_category ?? null,
        payment_method: txInfo?.payment_method ?? null,
        closing_status: closingStatusMap.get(j.entry_date) ?? 'OPEN',
      };
    });

    return NextResponse.json({
      hasAnyData: (totalAllCount ?? 0) > 0,
      tab,
      summary: {
        totalTransactions: txCount ?? 0,
        totalIncome,
        totalExpense,
        totalDebtTempo,
        totalDebtPaid,
        netDebtBalance: Math.max(0, totalDebtTempo - totalDebtPaid),
      },
      pagination: {
        page,
        limit,
        totalRecords: tab === 'jurnal' ? journalTotalCount : (txCount ?? 0),
        totalPages: Math.max(
          1,
          Math.ceil((tab === 'jurnal' ? journalTotalCount : (txCount ?? 0)) / limit)
        ),
      },
      transactions: enrichedTransactions,
      journals: enrichedJournals,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Terjadi kesalahan pada server.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}