'use client';

import React, { useState } from 'react';
import { Sidebar, DashboardMenuKey } from './components/Sidebar';
import { DashboardHome } from './components/DashboardHome';

export default function DashboardModule() {
  const [activeMenu, setActiveMenu] = useState<DashboardMenuKey>('beranda');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [pendingFeatureModal, setPendingFeatureModal] = useState<string | null>(
    null
  );

  const handleNavigateMenu = (
    menu: DashboardMenuKey,
    featureTitle?: string
  ) => {
    if (menu === 'beranda') {
      setActiveMenu('beranda');
      setPendingFeatureModal(null);
      return;
    }

    const defaultLabels: Record<Exclude<DashboardMenuKey, 'beranda'>, string> =
      {
        'daily-closing': 'US-09: Daily Closing',
        'profil-usaha': 'US-05B: Profil Usaha',
        riwayat: 'Riwayat Transaksi',
        'credit-scoring': 'Credit Scoring UMKM',
      };

    setPendingFeatureModal(featureTitle || defaultLabels[menu]);
  };

  return (
    <div className="min-h-screen flex bg-[#FAF8EF]">
      <Sidebar
        activeMenu={activeMenu}
        onSelectMenu={(menu) => handleNavigateMenu(menu)}
        storeName="Warung Maju"
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      <DashboardHome
        onNavigateMenu={handleNavigateMenu}
        onOpenMobileSidebar={() => setIsMobileOpen(true)}
      />

      {pendingFeatureModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#F0EDE1] shadow-xl max-w-md w-full p-6 sm:p-7 text-center">
            <div className="w-12 h-12 rounded-full bg-[#D8F1C4] text-[#0B3844] flex items-center justify-center mx-auto mb-4 font-black text-lg">
              ↗
            </div>
            <h4 className="text-xl font-black text-[#0B3844] mb-2">
              {pendingFeatureModal}
            </h4>
            <p className="text-sm text-[#5A7178] leading-relaxed mb-6">
              Navigasi dari <strong>US-05A Dashboard Home</strong> sudah terhubung. Halaman modul ini akan diimplementasikan setelah operan desain UI/UX berikutnya selesai.
            </p>
            <button
              type="button"
              onClick={() => {
                setPendingFeatureModal(null);
                setActiveMenu('beranda');
              }}
              className="w-full py-3 px-6 rounded-full bg-[#0B3844] text-white text-sm font-bold hover:bg-[#082A33] transition-colors cursor-pointer"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      )}
    </div>
  );
}