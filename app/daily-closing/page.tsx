import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import SlikuAppShell from '@/components/layout/SlikuAppShell';
import DailyClosingForm from '@/modules/auth/us-09-input daily closing/components/DailyClosingForm';
import type { TransactionRecord } from '@/modules/auth/us-09-input daily closing/types/transaction';

function getTodayWibIso(): string {
  const nowWib = new Date(Date.now() + 7 * 60 * 60 * 1000);
  return nowWib.toISOString().slice(0, 10);
}

function DailyClosingLoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF8EF]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 rounded-full border-4 border-[#0A434A]/20 border-t-[#0A434A] animate-spin" />
        <p className="text-sm font-bold text-[#0A434A]">
          Memuat pencatatan transaksi...
        </p>
      </div>
    </div>
  );
}

async function DailyClosingContent({
  searchParamsPromise,
}: {
  searchParamsPromise?: Promise<{ tab?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login');
  }

  const resolvedParams = searchParamsPromise
    ? await searchParamsPromise
    : undefined;
  const initialTab =
    resolvedParams?.tab === 'tutup-buku'
      ? 'reconcile'
      : resolvedParams?.tab === 'nota'
      ? 'receipt'
      : 'manual';

  const todayDate = getTodayWibIso();

  const [profileRes, txRes, closingRes] = await Promise.all([
    supabase
      .from('business_profiles')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle(),
    supabase
      .from('transactions')
      .select(
        'id, transaction_date, account_category, payment_method, item_name, amount, receipt_image_url, created_at'
      )
      .eq('user_id', user.id)
      .eq('transaction_date', todayDate)
      .order('created_at', { ascending: false }),
    supabase
      .from('daily_closings')
      .select('status')
      .eq('user_id', user.id)
      .eq('closing_date', todayDate)
      .maybeSingle(),
  ]);

  const profile = (profileRes.data as Record<string, unknown> | null) ?? null;
  const merchantName =
    (typeof profile?.business_name === 'string' && profile.business_name.trim()) ||
    (typeof profile?.merchant_name === 'string' && profile.merchant_name.trim()) ||
    (typeof profile?.nama_usaha === 'string' && profile.nama_usaha.trim()) ||
    (user.email ? user.email.split('@')[0] : 'Pelaku UMKM');

  const initialTransactions: TransactionRecord[] = (txRes.data ?? []).map(
    (row) => ({
      id: String(row.id),
      transaction_date: String(row.transaction_date),
      account_category: row.account_category,
      payment_method: row.payment_method,
      item_name: String(row.item_name),
      amount: Number(row.amount) || 0,
      receipt_image_url: row.receipt_image_url ?? null,
      created_at: row.created_at ? String(row.created_at) : '',
    })
  );

  const initialClosingStatus: 'OPEN' | 'CLOSED' =
    closingRes.data?.status === 'CLOSED' ? 'CLOSED' : 'OPEN';

  return (
    <SlikuAppShell merchantName={merchantName}>
      <DailyClosingForm
        merchantName={merchantName}
        initialDate={todayDate}
        initialTransactions={initialTransactions}
        initialClosingStatus={initialClosingStatus}
        initialTab={initialTab}
      />
    </SlikuAppShell>
  );
}

export default function DailyClosingPage({
  searchParams,
}: {
  searchParams?: Promise<{ tab?: string }>;
}) {
  return (
    <Suspense fallback={<DailyClosingLoadingFallback />}>
      <DailyClosingContent searchParamsPromise={searchParams} />
    </Suspense>
  );
}