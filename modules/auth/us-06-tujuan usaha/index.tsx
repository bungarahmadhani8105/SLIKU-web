'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function TujuanPenggunaanModule() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/profil-usaha?tab=tujuan-penggunaan');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF8EF] text-[#0B3844] text-sm font-semibold">
      Mengalihkan ke halaman Tujuan Penggunaan...
    </div>
  );
}
