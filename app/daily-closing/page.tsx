import { Suspense } from 'react';
import DailyClosingLoading from './DailyClosingLoading';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import {
  DailyClosingForm,
  type TransactionRecord,
} from '@/modules/auth/us-09-input daily closing';

interface DailyClosingPageProps {
  searchParams: Promise<{
    date?: string | string[];
    tab?: string | string[];
  }>;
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

async function DailyClosingContent({ searchParams }: DailyClosingPageProps) {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login?redirectTo=/daily-closing');
  }

  const resolvedParams = await searchParams;
  const rawDate = Array.isArray(resolvedParams.date)
    ? resolvedParams.date[0]
    : resolvedParams.date;
  const rawTab = Array.isArray(resolvedParams.tab)
    ? resolvedParams.tab[0]
    : resolvedParams.tab;

  const targetDate =
    rawDate && isValidYmd(rawDate.trim())
      ? rawDate.trim()
      : getJakartaTodayYmd();

  const initialInputMode =
    rawTab === 'ocr' || rawTab === 'receipt' ? 'receipt' : 'manual';

  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const merchantName =
    typeof meta.business_name === 'string' && meta.business_name.trim()
      ? meta.business_name.trim()
      : typeof meta.nama_usaha === 'string' && meta.nama_usaha.trim()
        ? meta.nama_usaha.trim()
        : typeof meta.store_name === 'string' && meta.store_name.trim()
          ? meta.store_name.trim()
          : 'Usaha UMKM';

  const [{ data: transactions }, { data: closing }] = await Promise.all([
    supabase
      .from('transactions')
      .select(
        'id, transaction_date, account_category, payment_method, item_name, amount, receipt_image_url, created_at'
      )
      .eq('user_id', user.id)
      .eq('transaction_date', targetDate)
      .order('created_at', { ascending: false }),
    supabase
      .from('daily_closings')
      .select('status')
      .eq('user_id', user.id)
      .eq('closing_date', targetDate)
      .maybeSingle(),
  ]);

  return (
    <DailyClosingForm
      merchantName={merchantName}
      initialDate={targetDate}
      initialTransactions={(transactions ?? []) as TransactionRecord[]}
      initialClosingStatus={closing?.status === 'CLOSED' ? 'CLOSED' : 'OPEN'}
      initialInputMode={initialInputMode}
    />
  );
}

export default function DailyClosingPage({ searchParams }: DailyClosingPageProps) {
  return (
    <main className="min-h-screen bg-[#FAF8EF]">
      <Suspense fallback={<DailyClosingLoading />}>
        <DailyClosingContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}