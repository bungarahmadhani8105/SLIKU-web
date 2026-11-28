'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import {
  Sidebar,
  DashboardMenuKey,
} from '../us-05a-dashboard/components/Sidebar';
import {
  ProfilUsahaForm,
  ProfilUsahaTabKey,
} from './components/ProfilUsahaForm';
import { LogoutModal, clearUserSession } from '../us-04-logout';
import { useUserProfile } from '../../../shared/hooks/useUserProfile';

interface ProfilUsahaModuleProps {
  initialTab?: ProfilUsahaTabKey;
}

const subscribeNoop = () => () => {};

function readClientMount(): boolean {
  return true;
}

function readSearchString(): string {
  if (typeof window === 'undefined') return '';
  return window.location.search;
}

function readIsLoggedOut(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('sliku_logged_out') === 'true';
}

export default function ProfilUsahaModule({
  initialTab = 'profil-akun',
}: ProfilUsahaModuleProps) {
  const router = useRouter();
  const profile = useUserProfile();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [pendingFeatureModal, setPendingFeatureModal] = useState<string | null>(
    null
  );

  const isClientMounted = useSyncExternalStore(
    subscribeNoop,
    readClientMount,
    () => false
  );
  const searchString = useSyncExternalStore(
    subscribeNoop,
    readSearchString,
    () => ''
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

  const params = new URLSearchParams(searchString);
  const tabParam = params.get('tab');
  const fokusParam = params.get('fokus');

  const resolvedInitialTab: ProfilUsahaTabKey =
    tabParam === 'tujuan-penggunaan'
      ? 'tujuan-penggunaan'
      : tabParam === 'profil-akun'
      ? 'profil-akun'
      : initialTab;

  const autoFocusTarget: 'foto' | 'akun' | null =
    fokusParam === 'foto' || fokusParam === 'akun' ? fokusParam : null;

  const handleNavigateMenu = (
    menu: DashboardMenuKey,
    featureTitle?: string
  ) => {
    if (menu === 'beranda') {
      router.push('/dashboard');
      return;
    }

    if (menu === 'daily-closing') {
      router.push('/daily-closing');
      return;
    }

    if (menu === 'profil-usaha') {
      setPendingFeatureModal(null);
      return;
    }

    const defaultLabels: Record<
      Exclude<DashboardMenuKey, 'beranda' | 'daily-closing' | 'profil-usaha'>,
      string
    > = {
      riwayat: 'Riwayat Transaksi',
      'credit-scoring': 'Credit Scoring UMKM',
    };

    setPendingFeatureModal(featureTitle || defaultLabels[menu]);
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
        activeMenu="profil-usaha"
        onSelectMenu={(menu) => handleNavigateMenu(menu)}
        storeName={profile.storeName}
        logoUrl={profile.logoUrl}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      <ProfilUsahaForm
        key={resolvedInitialTab}
        initialTab={resolvedInitialTab}
        autoFocusTarget={autoFocusTarget}
        onNavigateMenu={handleNavigateMenu}
        onOpenMobileSidebar={() => setIsMobileOpen(true)}
        onRequestLogout={() => setIsLogoutModalOpen(true)}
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
              Halaman modul ini akan diimplementasikan setelah operan desain UI/UX berikutnya selesai.
            </p>
            <button
              type="button"
              onClick={() => setPendingFeatureModal(null)}
              className="w-full py-3 px-6 rounded-full bg-[#0B3844] text-white text-sm font-bold hover:bg-[#082A33] transition-colors cursor-pointer"
            >
              Kembali ke Profil Usaha
            </button>
          </div>
        </div>
      )}

      <LogoutModal
        isOpen={isLogoutModalOpen}
        onConfirm={handleConfirmLogout}
        onCancel={() => setIsLogoutModalOpen(false)}
      />
    </div>
  );
}
