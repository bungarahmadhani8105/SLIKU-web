'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import {
  Sidebar,
  DashboardMenuKey,
} from '../us-05a-dashboard/components/Sidebar';
import { ReconciliationConfirmation } from './components/ReconciliationConfirmation';

const subscribeNoop = () => () => {};

function readStoreNameFromStorage(): string {
  if (typeof window === 'undefined') return 'Warung Maju';
  const savedProfile = localStorage.getItem('sliku_business_profile');
  if (!savedProfile) return 'Warung Maju';
  try {
    const parsed: unknown = JSON.parse(savedProfile);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'nama_usaha' in parsed &&
      typeof (parsed as { nama_usaha?: unknown }).nama_usaha === 'string' &&
      (parsed as { nama_usaha: string }).nama_usaha.trim() !== ''
    ) {
      return (parsed as { nama_usaha: string }).nama_usaha;
    }
  } catch {
    // Abaikan jika JSON tidak valid
  }
  return 'Warung Maju';
}

export default function KonfirmasiRekonsiliasiModule() {
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const storeName = useSyncExternalStore(
    subscribeNoop,
    readStoreNameFromStorage,
    () => 'Warung Maju'
  );
  const isLoggedOut = isClient
    ? localStorage.getItem('sliku_logged_out') === 'true'
    : false;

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
        activeMenu="daily-closing"
        onSelectMenu={(menu) => handleNavigateMenu(menu)}
        storeName={storeName}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      <ReconciliationConfirmation
        onNavigateMenu={handleNavigateMenu}
        onOpenMobileSidebar={() => setIsMobileOpen(true)}
      />
    </div>
  );
}
