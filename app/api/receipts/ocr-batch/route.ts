import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import {
  isTempoAllowed,
  mapTransactionToJournal,
  type AccountCategory,
  type PaymentMethod,
} from '@/lib/accounting/journalMapper';

const VALID_CATEGORIES: AccountCategory[] = [
  'PENDAPATAN_PENJUALAN',
  'PERSEDIAAN_STOK',
  'BEBAN_OPERASIONAL',
  'PEMBAYARAN_UTANG',
  'MODAL_PEMILIK',
  'PRIVE',
];

const VALID_METHODS: PaymentMethod[] = [
  'TUNAI',
  'BANK_EWALLET',
  'TEMPO_UTANG',
];

interface IncomingOcrRow {
  itemName: string;
  accountCategory: AccountCategory;
  paymentMethod: PaymentMethod;
  amount: number;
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

    const formData = await request.formData();
    const file = formData.get('file');
    const receiptDate = String(formData.get('receiptDate') ?? '');
    const rawOcrItemsStr = String(formData.get('rawOcrItems') ?? '[]');
    const itemsStr = String(formData.get('items') ?? '[]');

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: 'File bukti nota wajib dilampirkan.' },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'Ukuran foto nota maksimal 5 MB.' },
        { status: 400 }
      );
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(receiptDate)) {
      return NextResponse.json(
        { error: 'Format tanggal nota tidak valid (YYYY-MM-DD).' },
        { status: 400 }
      );
    }

    let parsedItems: IncomingOcrRow[] = [];
    let rawOcrItems: unknown = [];
    try {
      parsedItems = JSON.parse(itemsStr) as IncomingOcrRow[];
      rawOcrItems = JSON.parse(rawOcrItemsStr);
    } catch {
      return NextResponse.json(
        { error: 'Format daftar item OCR tidak valid.' },
        { status: 400 }
      );
    }

    if (!Array.isArray(parsedItems) || parsedItems.length === 0) {
      return NextResponse.json(
        { error: 'Minimal 1 item transaksi harus dikonfirmasi.' },
        { status: 400 }
      );
    }

    const mappedItems = parsedItems.map((row, idx) => {
      const itemName = String(row.itemName ?? '').trim();
      const amount = Number(row.amount);

      if (!itemName) {
        throw new Error(`Nama item pada baris #${idx + 1} wajib diisi.`);
      }
      if (!VALID_CATEGORIES.includes(row.accountCategory)) {
        throw new Error(`Kategori akun pada baris #${idx + 1} tidak valid.`);
      }
      if (!VALID_METHODS.includes(row.paymentMethod)) {
        throw new Error(
          `Metode pembayaran pada baris #${idx + 1} tidak valid.`
        );
      }
      if (!Number.isInteger(amount) || amount <= 0) {
        throw new Error(
          `Nominal pada baris #${idx + 1} harus lebih dari Rp0.`
        );
      }
      if (
        row.paymentMethod === 'TEMPO_UTANG' &&
        !isTempoAllowed(row.accountCategory)
      ) {
        throw new Error(
          `Metode Tempo / Utang pada baris #${idx + 1} hanya berlaku untuk Persediaan atau Beban Operasional.`
        );
      }

      const journal = mapTransactionToJournal(
        row.accountCategory,
        row.paymentMethod
      );

      return {
        itemName,
        accountCategory: row.accountCategory,
        paymentMethod: row.paymentMethod,
        amount,
        debitAccount: journal.debitAccount,
        creditAccount: journal.creditAccount,
      };
    });

    // Unggah berkas ke Supabase Storage bucket 'receipts'
    const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storagePath = `${user.id}/${Date.now()}-${safeFileName}`;
    let imageUrl = `receipt://${storagePath}`;

    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const { error: uploadError } = await supabase.storage
      .from('receipts')
      .upload(storagePath, fileBuffer, {
        contentType: file.type || 'application/octet-stream',
        upsert: false,
      });

    if (!uploadError) {
      const { data: publicUrlData } = supabase.storage
        .from('receipts')
        .getPublicUrl(storagePath);
      if (publicUrlData?.publicUrl) {
        imageUrl = publicUrlData.publicUrl;
      }
    }

    // Simpan atomik ke receipt_uploads + transactions + journal_entries + V2
    const { data: rpcData, error: rpcError } = await supabase.rpc(
      'record_sliku_ocr_batch',
      {
        p_user_id: user.id,
        p_image_url: imageUrl,
        p_receipt_date: receiptDate,
        p_raw_ocr_items: rawOcrItems,
        p_items: mappedItems,
      }
    );

    if (rpcError) {
      return NextResponse.json(
        { error: rpcError.message || 'Gagal menyimpan batch transaksi nota.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        message: 'Bukti nota berhasil disimpan. Data Confidence meningkat ke V2.',
        dataConfidence: 'V2',
        transactions: rpcData?.transactions ?? [],
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Terjadi kesalahan pada server.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}