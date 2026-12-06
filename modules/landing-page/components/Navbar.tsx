'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";

interface LandingNavItem {
  label: string;
  href: string;
}

interface StoredUserSummary {
  displayName: string;
  initials: string;
}

const LANDING_NAV_ITEMS: readonly LandingNavItem[] = [
  { label: "Beranda", href: "#beranda" },
  { label: "Fitur Utama", href: "#fitur" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Manfaat UMKM", href: "#manfaat" },
  { label: "Tentang Kami", href: "#tentang-kami" },
  { label: "Kebijakan Privasi", href: "#kebijakan-privasi" },
  { label: "Syarat & Ketentuan", href: "#syarat-ketentuan" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

const AUTH_UPDATED_EVENT = "sliku-auth-updated";

let cachedRawUser: string | null | undefined;
let cachedParsedUser: StoredUserSummary | null = null;

function parseStoredUser(raw: string | null): StoredUserSummary | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === "null" || trimmed === "undefined") return null;

  try {
    const parsed = JSON.parse(trimmed) as Record<string, unknown> | null;
    if (!parsed || typeof parsed !== "object" || Object.keys(parsed).length === 0) {
      return null;
    }

    const rawName = String(
      parsed.full_name ??
        parsed.name ??
        parsed.business_name ??
        parsed.email ??
        "Pengguna"
    ).trim();

    const baseName = rawName.includes("@")
      ? rawName.split("@")[0]
      : rawName;
    const firstWord = baseName.split(/\s+/)[0] || "Profil";
    const displayName =
      firstWord.length > 14 ? `${firstWord.slice(0, 12)}…` : firstWord;

    const words = baseName.split(/\s+/).filter(Boolean);
    const initials =
      words.length >= 2
        ? `${words[0][0]}${words[1][0]}`.toUpperCase()
        : baseName.slice(0, 2).toUpperCase() || "SL";

    return { displayName, initials };
  } catch {
    return null;
  }
}

function getServerAuthSnapshot(): StoredUserSummary | null {
  return null;
}

function getClientAuthSnapshot(): StoredUserSummary | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem("sliku_user");
  if (raw !== cachedRawUser) {
    cachedRawUser = raw;
    cachedParsedUser = parseStoredUser(raw);
  }
  return cachedParsedUser;
}

function subscribeAuthStore(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === "sliku_user") {
      callback();
    }
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(AUTH_UPDATED_EVENT, callback);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(AUTH_UPDATED_EVENT, callback);
  };
}

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#beranda");

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const suppressSpyUntilRef = useRef<number>(0);

  const authUser = useSyncExternalStore(
    subscribeAuthStore,
    getClientAuthSnapshot,
    getServerAuthSnapshot
  );

  // Sinkronisasi hash URL awal & perubahan hash
  useEffect(() => {
    const syncFromHash = () => {
      const currentHash = window.location.hash;
      if (
        currentHash &&
        LANDING_NAV_ITEMS.some((item) => item.href === currentHash)
      ) {
        setActiveHref(currentHash);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  // Scroll-spy otomatis untuk indikator menu aktif di Navbar
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sectionPairs = LANDING_NAV_ITEMS.map((item) => ({
      href: item.href,
      element: document.getElementById(item.href.slice(1)),
    })).filter(
      (entry): entry is { href: string; element: HTMLElement } =>
        entry.element !== null
    );

    if (sectionPairs.length === 0) return;

    const hrefByElement = new Map<Element, string>(
      sectionPairs.map((pair) => [pair.element, pair.href])
    );

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < suppressSpyUntilRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          const matchedHref = hrefByElement.get(visible[0].target);
          if (matchedHref) {
            setActiveHref(matchedHref);
          }
        }
      },
      {
        rootMargin: "-18% 0px -65% 0px",
        threshold: 0.05,
      }
    );

    sectionPairs.forEach((pair) => observer.observe(pair.element));
    return () => observer.disconnect();
  }, []);

  // Tutup drawer mobile saat menekan tombol Escape
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const handleNavItemClick = (href: string) => {
    setActiveHref(href);
    suppressSpyUntilRef.current = Date.now() + 900;
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem("sliku_session_token");
    window.localStorage.removeItem("sliku_user");
    window.sessionStorage.clear();
    window.localStorage.setItem("sliku_logged_out", "true");
    window.dispatchEvent(new Event(AUTH_UPDATED_EVENT));
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#0D3243]/90 border-b border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* BRAND LOGO */}
        <Link
          href="/"
          onClick={() => handleNavItemClick("#beranda")}
          className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-[#B4BD62] rounded-lg p-1 -m-1 group shrink-0"
        >
          <div className="relative w-10 h-10 rounded-xl bg-white/10 p-1 flex items-center justify-center transition-transform group-hover:scale-105">
            <Image
              src="/images/logo.png"
              alt="SLIKU Logo"
              width={36}
              height={36}
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-2xl tracking-wider text-white">
              SLIKU
            </span>
            <span className="text-[10px] text-zinc-300 font-medium tracking-wide -mt-1 hidden sm:block">
              Sistem Informasi Kesehatan Usaha
            </span>
          </div>
        </Link>

        {/* NAVIGATION LINKS (DESKTOP) */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden xl:flex items-center gap-4 text-[13px] font-semibold text-zinc-200"
        >
          {LANDING_NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => handleNavItemClick(item.href)}
                className={`whitespace-nowrap py-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B4BD62] rounded-xs ${
                  isActive
                    ? "text-[#B4BD62] font-bold border-b-2 border-[#B4BD62]"
                    : "text-zinc-200 hover:text-[#B4BD62]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* ACTIONS & MOBILE TOGGLE */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {authUser ? (
            <>
              <Link
                href="/dashboard"
                aria-label={`Buka Dashboard (${authUser.displayName})`}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-white/10 hover:bg-white/15 border border-[#B4BD62]/60 text-white transition-all"
              >
                <span className="w-6 h-6 rounded-full bg-[#B4BD62] text-[#0D3243] text-[11px] font-black flex items-center justify-center shrink-0">
                  {authUser.initials}
                </span>
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-bold border border-white/40 text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
              >
                Keluar
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full text-sm font-bold border border-white/40 text-white hover:bg-white/10 active:scale-95 transition-all"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full text-sm font-bold bg-[#B4BD62] text-[#0D3243] hover:bg-[#a3ab52] active:scale-95 transition-all shadow-md"
              >
                Mulai Sekarang
              </Link>
            </>
          )}

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="landing-mobile-nav"
            aria-label={
              isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/25 text-white hover:bg-white/10 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B4BD62]"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {isMobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* NAVIGATION LINKS (MOBILE / DRAWER) */}
      {isMobileMenuOpen && (
        <nav
          id="landing-mobile-nav"
          aria-label="Navigasi Mobile"
          className="xl:hidden border-t border-white/10 bg-[#0D3243]/95 px-4 sm:px-6 py-3 flex flex-col gap-1 max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          {LANDING_NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => handleNavItemClick(item.href)}
                className={`min-h-[44px] flex items-center px-3 rounded-xl text-sm transition ${
                  isActive
                    ? "bg-white/10 text-[#B4BD62] font-bold"
                    : "font-semibold text-zinc-200 hover:bg-white/10 hover:text-[#B4BD62]"
                }`}
              >
                {item.label}
              </a>
            );
          })}

          {authUser ? (
            <div className="sm:hidden mt-2 pt-2 border-t border-white/10 flex flex-col gap-2">
              <Link
                href="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-sm font-bold bg-[#B4BD62] text-[#0D3243] hover:bg-[#a3ab52] transition-all"
              >
                <span>Profil &amp; Dashboard ({authUser.displayName})</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full text-sm font-bold border border-white/40 text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                Keluar
              </button>
            </div>
          ) : (
            <Link
              href="/register"
              onClick={() => setIsMobileMenuOpen(false)}
              className="sm:hidden mt-2 min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full text-sm font-bold bg-[#B4BD62] text-[#0D3243] hover:bg-[#a3ab52] transition-all shadow-md"
            >
              Mulai Sekarang
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}
