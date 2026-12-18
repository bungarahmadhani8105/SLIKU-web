'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Sidebar,
  type DashboardMenuKey,
} from '@/modules/auth/us-05a-dashboard/components/Sidebar';

export default function DailyClosingLoading() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectMenu = (menu: DashboardMenuKey) => {
    if (menu === 'daily-closing') return;
    const routes: Record<DashboardMenuKey, string> = {
      beranda: '/dashboard',
      'daily-closing': '/daily-closing',
      'profil-usaha': '/profil-usaha',
      riwayat: '/riwayat',
      'credit-scoring': '/credit-scoring',
    };
    router.push(routes[menu]);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF8EF]">
      <Sidebar
        activeMenu="daily-closing"
        onSelectMenu={handleSelectMenu}
        isMobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <header className="lg:hidden sticky top-0 z-40 bg-[#0B3844] text-white px-4 py-3 flex items-center justify-between shadow-sm">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Buka menu navigasi"
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-white/10"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <span className="text-lg font-extrabold tracking-tight">SLIKU</span>
        <div className="w-11" />
      </header>

      <div className="flex-1 min-w-0 flex items-center justify-center p-6 lg:p-8">
        <div className="w-full max-w-md bg-white border border-[#ECE8D9] rounded-2xl px-6 py-8 shadow-xs flex flex-col items-center gap-3 text-center">
          <div className="w-7 h-7 rounded-full border-[3px] border-[#DCE6E1] border-t-[#0B3844] animate-spin" />
          <p className="text-sm font-semibold text-[#0B3844]">
            Memuat halaman pencatatan transaksi...
          </p>
        </div>
      </div>
    </div>
  );
}