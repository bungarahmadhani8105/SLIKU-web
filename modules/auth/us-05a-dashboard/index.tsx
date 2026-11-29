'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar, DashboardMenuKey } from './components/Sidebar';
import { DashboardHome } from './components/DashboardHome';
import { useUserProfile } from '../../../shared/hooks/useUserProfile';

const subscribeNoop = () => () => {};

function readIsLoggedOut(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('sliku_logged_out') === 'true';
}

export default function DashboardModule() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState<DashboardMenuKey>('beranda');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const profile = useUserProfile();

  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const isLoggedOut = useSyncExternalStore(
    subscribeNoop,
    readIsLoggedOut,
    () => false
  );

  useEffect(() => {
    if (isClient && isLoggedOut) {
      router.replace('/login');
    }
  }, [isClient, isLoggedOut, router]);

  const handleNavigateMenu = (menu: DashboardMenuKey) => {
    if (menu === 'beranda') {
      setActiveMenu('beranda');
      return;
    }

    if (menu === 'daily-closing') {
      router.push('/daily-closing');
      return;
    }

    if (menu === 'profil-usaha') {
      router.push('/profil-usaha');
      return;
    }

    if (menu === 'riwayat') {
      router.push('/riwayat');
      return;
    }

    if (menu === 'credit-scoring') {
      router.push('/credit-scoring');
    }
  };

  if (!isClient || isLoggedOut) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8EF] text-[#0B3844] text-sm font-semibold">
        Memeriksa sesi masuk...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#FAF8EF]">
      <Sidebar
        activeMenu={activeMenu}
        onSelectMenu={(menu) => handleNavigateMenu(menu)}
        storeName={profile.storeName}
        logoUrl={profile.logoUrl}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      <DashboardHome
        onNavigateMenu={handleNavigateMenu}
        onOpenMobileSidebar={() => setIsMobileOpen(true)}
      />
    </div>
  );
}
