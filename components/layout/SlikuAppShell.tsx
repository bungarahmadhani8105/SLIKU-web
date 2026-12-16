'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

type IconName =
  | 'home'
  | 'pencil-square'
  | 'store'
  | 'history'
  | 'scoring'
  | 'user'
  | 'logout'
  | 'bell'
  | 'menu'
  | 'close'
  | 'chevron-down';

function SvgIcon({
  name,
  className = 'w-4 h-4',
}: {
  name: IconName;
  className?: string;
}) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (name) {
    case 'home':
      return (
        <svg {...common}>
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case 'pencil-square':
      return (
        <svg {...common}>
          <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z" />
        </svg>
      );
    case 'store':
      return (
        <svg {...common}>
          <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
          <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
          <path d="M2 7h20" />
        </svg>
      );
    case 'history':
      return (
        <svg {...common}>
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M12 7v5l4 2" />
        </svg>
      );
    case 'scoring':
      return (
        <svg {...common}>
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      );
    case 'user':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M20 21a8 8 0 0 0-16 0" />
        </svg>
      );
    case 'logout':
      return (
        <svg {...common}>
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      );
    case 'bell':
      return (
        <svg {...common}>
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...common}>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      );
    case 'close':
      return (
        <svg {...common}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    case 'chevron-down':
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
  }
}

function SlikuLogoMark() {
  return (
    <svg
      className="w-9 h-9 text-white shrink-0"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    >
      <circle cx="20" cy="20" r="16" strokeOpacity="0.35" />
      <path d="M13 15c2-4 10-5 13-1 3 4-2 8-7 7-5-1-9 3-6 7 3 4 11 3 14-1" />
      <path d="M11 22c3 3 9 3 12 0" />
    </svg>
  );
}

const NAV_ITEMS: Array<{
  label: string;
  href: string;
  icon: IconName;
}> = [
  { label: 'Beranda', href: '/dashboard', icon: 'home' },
  { label: 'Catat Transaksi', href: '/daily-closing', icon: 'pencil-square' },
  { label: 'Profil Usaha', href: '/profil-usaha', icon: 'store' },
  { label: 'Riwayat', href: '/riwayat', icon: 'history' },
  { label: 'Credit Scoring', href: '/credit-scoring', icon: 'scoring' },
];

export default function SlikuAppShell({
  merchantName,
  children,
}: {
  merchantName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  async function handleLogout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // Tetap lanjutkan ke halaman login
    }
    router.push('/login');
  }

  function isNavActive(href: string): boolean {
    if (!pathname) return false;
    if (href === '/dashboard') {
      return pathname === '/dashboard';
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const SidebarContent = (
    <div className="flex flex-col justify-between h-full relative overflow-hidden">
      {/* Bagian Atas: Logo & Menu */}
      <div className="pt-6 px-4">
        <Link href="/dashboard" className="flex items-center gap-3 px-2">
          <SlikuLogoMark />
          <span className="text-2xl font-extrabold tracking-tight text-white">
            SLIKU
          </span>
        </Link>

        <nav className="mt-8 space-y-1.5" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-[44px] flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm transition ${
                  active
                    ? 'bg-white/15 text-white font-extrabold shadow-xs'
                    : 'text-white/85 hover:text-white hover:bg-white/10 font-semibold'
                }`}
              >
                <SvgIcon name={item.icon} className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bagian Bawah: Profil Usaha & Keluar */}
      <div className="px-4 pb-6 pt-4 border-t border-white/15 relative z-10">
        <Link
          href="/profil-usaha"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/10 transition"
        >
          <div className="w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <SvgIcon name="user" className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <p className="text-sm font-bold text-white truncate">
                {merchantName}
              </p>
              <SvgIcon
                name="chevron-down"
                className="w-3.5 h-3.5 text-white/80 shrink-0"
              />
            </div>
            <p className="text-xs text-white/75 font-medium">UMKM</p>
          </div>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-3 min-h-[44px] w-full flex items-center gap-3.5 px-3 py-2 rounded-xl text-sm font-semibold text-white/90 hover:text-white hover:bg-white/10 transition"
        >
          <SvgIcon name="logout" className="w-5 h-5 shrink-0" />
          <span>Keluar</span>
        </button>
      </div>

      <div className="pointer-events-none absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-[#1C7C76]/35 blur-2xl" />
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF8EF]">
      {/* SIDEBAR DESKTOP PERSISTEN */}
      <aside className="hidden lg:block w-[236px] shrink-0 bg-[#0A434A] text-white sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* HEADER MOBILE (< 1024px) */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#0A434A] text-white px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Buka menu navigasi"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-white/10"
          >
            <SvgIcon name="menu" className="w-5 h-5" />
          </button>
          <Link href="/dashboard" className="flex items-center gap-2">
            <SlikuLogoMark />
            <span className="text-lg font-extrabold tracking-tight">SLIKU</span>
          </Link>
        </div>

        <span className="text-xs font-bold bg-white/15 px-3 py-1.5 rounded-full truncate max-w-[140px]">
          {merchantName}
        </span>
      </header>

      {/* DRAWER SIDEBAR MOBILE */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-64 max-w-[80vw] bg-[#0A434A] text-white h-full shadow-xl">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Tutup menu navigasi"
              className="absolute top-4 right-3 z-20 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-white/80 hover:text-white"
            >
              <SvgIcon name="close" className="w-5 h-5" />
            </button>
            {SidebarContent}
          </div>
        </div>
      )}

      {/* AREA KONTEN KANAN (Hanya bagian ini yang berganti saat pindah menu) */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Bar Desktop */}
        <div className="hidden lg:flex items-center justify-end gap-4 px-8 pt-4">
          <button
            type="button"
            aria-label="Notifikasi"
            className="relative p-2 rounded-full text-[#0A434A] hover:bg-black/5 transition"
          >
            <SvgIcon name="bell" className="w-5 h-5" />
            <span className="w-2 h-2 rounded-full bg-red-500 absolute top-2 right-2" />
          </button>

          <span className="h-5 w-[1px] bg-[#D4E2DC]" />

          <Link
            href="/profil-usaha"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0A434A] hover:opacity-80 transition"
          >
            <span>{merchantName}</span>
            <SvgIcon name="chevron-down" className="w-4 h-4 text-[#577378]" />
          </Link>
        </div>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}