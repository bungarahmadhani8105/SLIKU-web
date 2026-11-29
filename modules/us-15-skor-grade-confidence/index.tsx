'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import {
  Sidebar,
  DashboardMenuKey,
} from '../auth/us-05a-dashboard/components/Sidebar';
import { LogoutModal, clearUserSession } from '../auth/us-04-logout';
import { useUserProfile } from '../../shared/hooks/useUserProfile';
import { RingkasanKelayakanView } from './components/RingkasanKelayakanView';

interface SkorGradeConfidenceModuleProps {
  activeMenu?: DashboardMenuKey;
}

const subscribeNoop = () => () => {};

function readClientMount(): boolean {
  return true;
}

function readIsLoggedOut(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('sliku_logged_out') === 'true';
}

export default function SkorGradeConfidenceModule({
  activeMenu = 'credit-scoring',
}: SkorGradeConfidenceModuleProps) {
  const router = useRouter();
  const profile = useUserProfile();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const isClientMounted = useSyncExternalStore(
    subscribeNoop,
    readClientMount,
    () => false
  );
  const isLoggedOut = useSyncExternalStore(
    subscribeNoop,
    readIsLoggedOut,
    () => false
  );

  useEffect(() => {
    if (isClientMounted && isLoggedOut) {
      router.replace('/login');
    }
  }, [isClientMounted, isLoggedOut, router]);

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

  const handleConfirmLogout = () => {
    clearUserSession();
    setIsLogoutModalOpen(false);
    router.replace('/login');
  };

  if (!isClientMounted || isLoggedOut) {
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

      <RingkasanKelayakanView
        onNavigateMenu={handleNavigateMenu}
        onOpenMobileSidebar={() => setIsMobileOpen(true)}
        onRequestLogout={() => setIsLogoutModalOpen(true)}
      />

      <LogoutModal
        isOpen={isLogoutModalOpen}
        onConfirm={handleConfirmLogout}
        onCancel={() => setIsLogoutModalOpen(false)}
      />
    </div>
  );
}
