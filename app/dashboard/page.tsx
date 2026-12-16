import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import SlikuAppShell from '@/components/layout/SlikuAppShell';
import {
  DashboardHome,
  fetchDashboardHomeData,
} from '@/modules/auth/us-05a-dashboard';

function DashboardLoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF8EF]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 rounded-full border-4 border-[#0A434A]/20 border-t-[#0A434A] animate-spin" />
        <p className="text-sm font-bold text-[#0A434A]">
          Memuat ringkasan usaha...
        </p>
      </div>
    </div>
  );
}

async function DashboardContent() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login');
  }

  const initialData = await fetchDashboardHomeData(
    supabase,
    user.id,
    user.email
  );

  return (
    <SlikuAppShell merchantName={initialData.merchantName}>
      <DashboardHome initialData={initialData} />
    </SlikuAppShell>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardLoadingFallback />}>
      <DashboardContent />
    </Suspense>
  );
}