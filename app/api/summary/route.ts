import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { fetchDashboardHomeData } from '@/modules/auth/us-05a-dashboard';

export async function GET() {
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

    const summary = await fetchDashboardHomeData(
      supabase,
      user.id,
      user.email
    );

    return NextResponse.json(summary, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Gagal memuat ringkasan beranda.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}