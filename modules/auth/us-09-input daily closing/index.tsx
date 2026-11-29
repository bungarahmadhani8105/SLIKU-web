'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import {
  Sidebar,
  DashboardMenuKey,
} from '../us-05a-dashboard/components/Sidebar';
import { DailyClosingForm } from './components/DailyClosingForm';
import { useUserProfile } from '../../../shared/hooks/useUserProfile';

const subscribeNoop = () => () => {};

function readIsLoggedOut(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('sliku_logged_out') === 'true';
}

export default function InputDailyClosingModule() {
  const router = useRouter();
  const profile = useUserProfile();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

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
      router.push('/dashboard');
      return;
    }
    if (menu === 'daily-closing') {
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
        activeMenu="daily-closing"
        onSelectMenu={(menu) => handleNavigateMenu(menu)}
        storeName={profile.storeName}
        logoUrl={profile.logoUrl}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      <DailyClosingForm
        onNavigateMenu={handleNavigateMenu}
        onOpenMobileSidebar={() => setIsMobileOpen(true)}
      />
    </div>
  );
}
