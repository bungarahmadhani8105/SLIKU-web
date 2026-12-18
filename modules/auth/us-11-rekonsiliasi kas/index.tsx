'use client';

import React, { Suspense, useState, useSyncExternalStore } from 'react';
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
    if (typeof parsed === 'object' && parsed !== null) {
      const record = parsed as Record<string, unknown>;
      if (typeof record.nama_usaha === 'string' && record.nama_usaha.trim()) {
        return record.nama_usaha.trim();
      }
      if (
        typeof record.business_name === 'string' &&
        record.business_name.trim()
      ) {
        return record.business_name.trim();
      }
    }
  } catch {
    // Abaikan jika JSON lama tidak valid
  }
  return 'Warung Maju';
}

export default function KonfirmasiRekonsiliasiModule() {
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [resolvedStoreName, setResolvedStoreName] = useState<string | null>(
    null
  );

  const fallbackStoreName = useSyncExternalStore(
    subscribeNoop,
    readStoreNameFromStorage,
    () => 'Warung Maju'
  );

  const storeName = resolvedStoreName || fallbackStoreName;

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

  return (
    <div className="min-h-screen flex bg-[#FBFBF6]">
      <Sidebar
        activeMenu="daily-closing"
        onSelectMenu={(menu) => handleNavigateMenu(menu)}
        storeName={storeName}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center p-8 text-sm font-semibold text-[#355860]">
            Memuat halaman konfirmasi rekonsiliasi...
          </div>
        }
      >
        <ReconciliationConfirmation
          storeName={storeName}
          onStoreNameResolved={(name) => {
            if (name && name.trim()) setResolvedStoreName(name.trim());
          }}
          onNavigateMenu={handleNavigateMenu}
          onOpenMobileSidebar={() => setIsMobileOpen(true)}
        />
      </Suspense>
    </div>
  );
}