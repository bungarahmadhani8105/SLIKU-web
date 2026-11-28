'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogoutModal, clearUserSession } from '../../us-04-logout';
import { useUserProfile } from '../../../../shared/hooks/useUserProfile';
import { DEFAULT_STORE_NAME } from '../../../../shared/utils/profileStorage';

export type DashboardMenuKey =
  | 'beranda'
  | 'daily-closing'
  | 'profil-usaha'
  | 'riwayat'
  | 'credit-scoring';

interface SidebarProps {
  activeMenu: DashboardMenuKey;
  onSelectMenu: (menu: DashboardMenuKey) => void;
  storeName?: string;
  logoUrl?: string | null;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeMenu,
  onSelectMenu,
  storeName,
  logoUrl,
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const router = useRouter();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const syncedProfile = useUserProfile();
  const displayStoreName =
    syncedProfile.storeName || storeName || DEFAULT_STORE_NAME;
  const displayLogoUrl = syncedProfile.logoUrl ?? logoUrl ?? null;

  const menuItems: {
    key: DashboardMenuKey;
    label: string;
    icon: React.ReactNode;
  }[] = [
    {
      key: 'beranda',
      label: 'Beranda',
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      key: 'daily-closing',
      label: 'Daily Closing',
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <path d="m9 16 2 2 4-4" />
        </svg>
      ),
    },
    {
      key: 'profil-usaha',
      label: 'Profil Usaha',
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
          <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
          <path d="M2 7h20" />
          <path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7" />
        </svg>
      ),
    },
    {
      key: 'riwayat',
      label: 'Riwayat',
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M12 7v5l4 2" />
        </svg>
      ),
    },
    {
      key: 'credit-scoring',
      label: 'Credit Scoring',
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M3 3v18h18" />
          <path d="M18 17V9" />
          <path d="M13 17V5" />
          <path d="M8 17v-3" />
        </svg>
      ),
    },
  ];

  const handleOpenLogoutModal = () => {
    onCloseMobile();
    setIsLogoutModalOpen(true);
  };

  const handleConfirmLogout = () => {
    clearUserSession();
    setIsLogoutModalOpen(false);
    router.replace('/login');
  };

  const sidebarContent = (
    <aside className="w-64 bg-[#0B3844] text-white flex flex-col justify-between shrink-0 relative overflow-hidden h-screen sticky top-0 select-none">
      {/* Dekorasi daun pojok kiri bawah */}
      <div className="absolute bottom-0 left-0 w-48 h-36 pointer-events-none opacity-30">
        <svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-20 150C-10 90 35 65 75 150H-20Z" fill="#7CA88A" />
          <path d="M35 150C55 75 110 80 125 150H35Z" fill="#5D8C73" />
          <path d="M90 150C115 105 155 110 170 150H90Z" fill="#46725E" />
        </svg>
      </div>

      <div className="p-6 z-10">
        {/* Brand Logo SLIKU */}
        <div className="flex items-center justify-between mb-10 px-2">
          <Link
            href="/dashboard"
            onClick={() => {
              onSelectMenu('beranda');
              onCloseMobile();
            }}
            className="flex items-center gap-3"
          >
            <div className="w-9 h-9 rounded-xl border-2 border-white/90 flex items-center justify-center relative shrink-0">
              <svg
                className="w-6 h-6 text-white"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 9.5C21 7.5 18.8 6 16 6C13.2 6 11 7.5 11 9.5C11 11.5 13 12.6 16 13.5C19 14.4 21 15.6 21 17.8C21 20 18.8 21.5 16 21.5C13.2 21.5 11 20 11 18"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M19 12.5C19 11 17.5 10 15.5 10C13.5 10 12 11 12 12.5C12 14 13.5 14.8 15.5 15.5C17.5 16.2 19 17.1 19 18.8C19 20.5 17.5 21.5 15.5 21.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            </div>
            <span className="text-2xl font-extrabold tracking-wide">SLIKU</span>
          </Link>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Tutup menu navigasi"
            className="lg:hidden p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Menu Navigasi */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive = activeMenu === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  onSelectMenu(item.key);
                  onCloseMobile();
                }}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-full text-sm transition cursor-pointer ${
                  isActive
                    ? 'bg-[#528070] text-white font-semibold shadow-xs'
                    : 'text-white/80 hover:text-white hover:bg-white/10 font-medium'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Profil Usaha & Keluar */}
      <div className="p-6 z-10">
        <div className="border-t border-white/15 pt-5 mb-4">
          <button
            type="button"
            onClick={() => {
              onSelectMenu('profil-usaha');
              onCloseMobile();
            }}
            className="w-full flex items-center justify-between text-left group cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-[#E8E6D9] flex items-center justify-center text-[#0B3844] shrink-0 overflow-hidden">
                {displayLogoUrl ? (
                  <img
                    src={displayLogoUrl}
                    alt={`Logo ${displayStoreName}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white leading-tight truncate">
                  {displayStoreName}
                </p>
                <p className="text-xs text-white/60 mt-0.5">UMKM</p>
              </div>
            </div>
            <svg
              className="w-4 h-4 text-white/70 group-hover:text-white transition shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>

        {/* Tombol Keluar -> Buka Modal Konfirmasi US-04 */}
        <button
          type="button"
          onClick={handleOpenLogoutModal}
          className="w-full flex items-center gap-3 px-2 py-2 text-sm text-white/85 hover:text-white font-medium transition cursor-pointer"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Keluar</span>
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block shrink-0">{sidebarContent}</div>

      {/* Mobile Drawer Sidebar */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={onCloseMobile}
          />
          <div className="relative z-10">{sidebarContent}</div>
        </div>
      )}

      {/* Modal Konfirmasi Logout (US-04) */}
      <LogoutModal
        isOpen={isLogoutModalOpen}
        onConfirm={handleConfirmLogout}
        onCancel={() => setIsLogoutModalOpen(false)}
      />
    </>
  );
}