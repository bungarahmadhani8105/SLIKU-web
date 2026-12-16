import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import {
  DailyClosingForm,
  type TransactionRecord,
} from '@/modules/auth/us-09-input daily closing';

async function DailyClosingContent() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login?redirectTo=/daily-closing');
  }

  const todayIso = new Date().toISOString().slice(0, 10);

  const [{ data: merchant }, { data: transactions }, { data: closing }] =
    await Promise.all([
      supabase
        .from('merchants')
        .select('business_name')
        .eq('user_id', user.id)
        .maybeSingle(),
      supabase
        .from('transactions')
        .select(
          'id, transaction_date, account_category, payment_method, item_name, amount, receipt_image_url, created_at'
        )
        .eq('user_id', user.id)
        .eq('transaction_date', todayIso)
        .order('created_at', { ascending: false }),
      supabase
        .from('daily_closings')
        .select('status')
        .eq('user_id', user.id)
        .eq('closing_date', todayIso)
        .maybeSingle(),
    ]);

  return (
    <DailyClosingForm
      merchantName={merchant?.business_name ?? 'Usaha UMKM'}
      initialDate={todayIso}
      initialTransactions={(transactions ?? []) as TransactionRecord[]}
      initialClosingStatus={
        closing?.status === 'CLOSED' ? 'CLOSED' : 'OPEN'
      }
    />
  );
}

function DailyClosingFallback() {
  return (
    <div className="w-full max-w-6xl mx-auto py-10 text-center text-sm font-semibold text-[#0A434A]">
      Memuat halaman pencatatan transaksi...
    </div>
  );
}

export default function DailyClosingPage() {
  return (
    <main className="min-h-screen bg-[#FAF8EF] px-4 sm:px-8 py-6">
      <Suspense fallback={<DailyClosingFallback />}>
        <DailyClosingContent />
      </Suspense>
    </main>
  );
}