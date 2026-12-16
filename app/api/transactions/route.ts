import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import {
  isTempoAllowed,
  mapTransactionToJournal,
  type AccountCategory,
  type PaymentMethod,
} from '@/lib/accounting/journalMapper';

const createTransactionSchema = z
  .object({
    transactionDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal tidak valid (YYYY-MM-DD).'),
    accountCategory: z.enum([
      'PENDAPATAN_PENJUALAN',
      'PERSEDIAAN_STOK',
      'BEBAN_OPERASIONAL',
      'PEMBAYARAN_UTANG',
      'MODAL_PEMILIK',
      'PRIVE',
    ]),
    paymentMethod: z.enum(['TUNAI', 'BANK_EWALLET', 'TEMPO_UTANG']),
    itemName: z
      .string()
      .trim()
      .min(1, 'Nama item / keterangan wajib diisi.')
      .max(200, 'Nama item maksimal 200 karakter.'),
    amount: z
      .number({ invalid_type_error: 'Nominal harus berupa angka.' })
      .int('Nominal harus berupa bilangan bulat Rupiah.')
      .positive('Nominal harus diisi dan lebih dari Rp0.'),
    receiptImageUrl: z.string().url().nullable().optional(),
  })
  .refine(
    (data) =>
      data.paymentMethod !== 'TEMPO_UTANG' ||
      isTempoAllowed(data.accountCategory),
    {
      message:
        'Metode Tempo / Utang hanya berlaku untuk Persediaan / Belanja Stok atau Beban Operasional Harian.',
      path: ['paymentMethod'],
    }
  );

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
    const dateParam =
      searchParams.get('date') ?? new Date().toISOString().slice(0, 10);

    const { data: transactions, error: txError } = await supabase
      .from('transactions')
      .select(
        'id, transaction_date, account_category, payment_method, item_name, amount, receipt_image_url, created_at'
      )
      .eq('user_id', user.id)
      .eq('transaction_date', dateParam)
      .order('created_at', { ascending: false });

    if (txError) {
      return NextResponse.json(
        { error: `Gagal memuat transaksi: ${txError.message}` },
        { status: 500 }
      );
    }

    const { data: closing } = await supabase
      .from('daily_closings')
      .select('id, status, expected_cash_balance')
      .eq('user_id', user.id)
      .eq('closing_date', dateParam)
      .maybeSingle();

    return NextResponse.json({
      transactions: transactions ?? [],
      closingStatus: closing?.status ?? 'OPEN',
      expectedCashBalance: closing?.expected_cash_balance ?? 0,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Terjadi kesalahan pada server.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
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

    const body: unknown = await request.json();
    const parsed = createTransactionSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error: firstIssue?.message ?? 'Data transaksi tidak valid.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const {
      transactionDate,
      accountCategory,
      paymentMethod,
      itemName,
      amount,
      receiptImageUrl,
    } = parsed.data;

    const journalPair = mapTransactionToJournal(
      accountCategory as AccountCategory,
      paymentMethod as PaymentMethod
    );

    const { data: rpcResult, error: rpcError } = await supabase.rpc(
      'record_sliku_transaction',
      {
        p_user_id: user.id,
        p_transaction_date: transactionDate,
        p_account_category: accountCategory,
        p_payment_method: paymentMethod,
        p_item_name: itemName,
        p_amount: amount,
        p_debit_account: journalPair.debitAccount,
        p_credit_account: journalPair.creditAccount,
        p_receipt_image_url: receiptImageUrl ?? null,
      }
    );

    if (rpcError) {
      return NextResponse.json(
        { error: rpcError.message || 'Gagal menyimpan transaksi.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        message: 'Transaksi berhasil disimpan.',
        transaction: rpcResult,
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Terjadi kesalahan pada server.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}