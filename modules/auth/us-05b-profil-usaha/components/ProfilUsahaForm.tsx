'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';
import { AccountInfoCard } from '../../us-07-edit profil usaha/components/EditProfilUsahaForm';
import { TujuanPenggunaanPanel } from '../../us-06-tujuan usaha/components/TujuanPenggunaanForm';
import {
  DEFAULT_USER_PROFILE,
  DRAFT_TUJUAN_SESSION_KEY,
  JenisDokumenLegalitas,
  SlikuUserProfile,
  TujuanOptionId,
  readUserProfile,
  saveUserProfile,
} from '../../../../shared/utils/profileStorage';

export type ProfilUsahaTabKey = 'profil-akun' | 'tujuan-penggunaan';

interface ProfilUsahaFormProps {
  initialTab?: ProfilUsahaTabKey;
  autoFocusTarget?: 'foto' | 'akun' | null;
  onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
  onOpenMobileSidebar: () => void;
  onRequestLogout: () => void;
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const ALLOWED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];

const COMPACT_NAV_ITEMS: { key: DashboardMenuKey; label: string }[] = [
  { key: 'beranda', label: 'Beranda' },
  { key: 'daily-closing', label: 'Daily Closing' },
  { key: 'profil-usaha', label: 'Profil Usaha' },
  { key: 'riwayat', label: 'Riwayat' },
  { key: 'credit-scoring', label: 'Credit Scoring' },
];

export function ProfilUsahaForm({
  initialTab = 'profil-akun',
  autoFocusTarget = null,
  onNavigateMenu,
  onOpenMobileSidebar,
  onRequestLogout,
}: ProfilUsahaFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const accountDropdownRef = useRef<HTMLDivElement | null>(null);

  const [activeTab, setActiveTab] = useState<ProfilUsahaTabKey>(initialTab);
  const [savedSnapshot, setSavedSnapshot] =
    useState<SlikuUserProfile>(DEFAULT_USER_PROFILE);

  // Tab 1 state (Profil & Akun)
  const [storeName, setStoreName] = useState(DEFAULT_USER_PROFILE.storeName);
  const [ownerName, setOwnerName] = useState(DEFAULT_USER_PROFILE.ownerName);
  const [email, setEmail] = useState(DEFAULT_USER_PROFILE.email);
  const [phone, setPhone] = useState(DEFAULT_USER_PROFILE.phone);
  const [logoUrl, setLogoUrl] = useState<string | null>(
    DEFAULT_USER_PROFILE.logoUrl
  );
  const [isVerified, setIsVerified] = useState(DEFAULT_USER_PROFILE.isVerified);
  const [updatedAt, setUpdatedAt] = useState<string | undefined>(undefined);

  const [jenisDokumen, setJenisDokumen] = useState<JenisDokumenLegalitas>('NIB');
  const [nomorLegalitas, setNomorLegalitas] = useState('');
  const [selectedFile, setSelectedFile] = useState<{
    name: string;
    sizeLabel: string;
  } | null>(null);

  // Tab 2 state (Tujuan Penggunaan - dipertahankan selama sesi navigasi antar tab)
  const [draftGoals, setDraftGoals] = useState<TujuanOptionId[]>([]);

  // UI state
  const [isDragging, setIsDragging] = useState(false);
  const [logoError, setLogoError] = useState('');
  const [fileError, setFileError] = useState('');
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const [resetToken, setResetToken] = useState(0);
  const [isSavingTab1, setIsSavingTab1] = useState(false);
  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  // Sinkronisasi tab awal jika prop berubah
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Muat data tersimpan dari localStorage saat mount (client-only -> bebas hydration error)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const loaded = readUserProfile();
    setSavedSnapshot(loaded);
    setStoreName(loaded.storeName);
    setOwnerName(loaded.ownerName);
    setEmail(loaded.email);
    setPhone(loaded.phone);
    setLogoUrl(loaded.logoUrl);
    setIsVerified(loaded.isVerified);
    setUpdatedAt(loaded.updatedAt);
    setJenisDokumen(loaded.jenisDokumen);
    setNomorLegalitas(loaded.nomorLegalitas);
    setSelectedFile(
      loaded.dokumenNama
        ? {
            name: loaded.dokumenNama,
            sizeLabel: loaded.dokumenUkuran || 'Tersimpan',
          }
        : null
    );

    // Muat pilihan sementara tujuan penggunaan jika ada di sessionStorage
    const sessionDraftRaw = sessionStorage.getItem(DRAFT_TUJUAN_SESSION_KEY);
    if (sessionDraftRaw) {
      try {
        const parsedDraft = JSON.parse(sessionDraftRaw);
        if (Array.isArray(parsedDraft)) {
          setDraftGoals(parsedDraft as TujuanOptionId[]);
          return;
        }
      } catch {
        // Abaikan jika JSON session tidak valid
      }
    }
    setDraftGoals(loaded.tujuanPenggunaan);
  }, []);

  // Tutup dropdown menu akun saat klik di luar
  useEffect(() => {
    if (!showAccountMenu) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        accountDropdownRef.current &&
        !accountDropdownRef.current.contains(event.target as Node)
      ) {
        setShowAccountMenu(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowAccountMenu(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showAccountMenu]);

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const validateAndSetFile = (file: File | undefined) => {
    if (!file) return;
    setFileError('');

    const lowerName = file.name.toLowerCase();
    const hasValidExtension = ALLOWED_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext)
    );
    const hasValidMime = ALLOWED_MIME_TYPES.includes(file.type);

    if (
      (!hasValidExtension && !hasValidMime) ||
      file.size > MAX_FILE_SIZE_BYTES
    ) {
      setFileError(
        'Format file harus PDF, JPG, atau PNG dengan ukuran maksimal 5 MB.'
      );
      setFieldErrors((prev) => ({ ...prev, dokumen: true }));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setSelectedFile({
      name: file.name,
      sizeLabel: formatFileSize(file.size),
    });
    setFieldErrors((prev) => ({ ...prev, dokumen: false }));
    if (formError) setFormError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDropFile = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    validateAndSetFile(droppedFile);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setFileError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCommitInlineAccountField = (patch: {
    storeName?: string;
    ownerName?: string;
    email?: string;
    phone?: string;
  }) => {
    const updated = saveUserProfile(patch);
    setSavedSnapshot(updated);
    setStoreName(updated.storeName);
    setOwnerName(updated.ownerName);
    setEmail(updated.email);
    setPhone(updated.phone);
    setUpdatedAt(updated.updatedAt);
  };

  const handleSaveLogoImmediately = (nextLogoUrl: string | null) => {
    const updated = saveUserProfile({ logoUrl: nextLogoUrl });
    setSavedSnapshot(updated);
    setLogoUrl(updated.logoUrl);
    setUpdatedAt(updated.updatedAt);
  };

  const handleCancelTab1 = () => {
    const latestSaved = readUserProfile();
    setSavedSnapshot(latestSaved);
    setStoreName(latestSaved.storeName);
    setOwnerName(latestSaved.ownerName);
    setEmail(latestSaved.email);
    setPhone(latestSaved.phone);
    setLogoUrl(latestSaved.logoUrl);
    setIsVerified(latestSaved.isVerified);
    setUpdatedAt(latestSaved.updatedAt);
    setJenisDokumen(latestSaved.jenisDokumen);
    setNomorLegalitas(latestSaved.nomorLegalitas);
    setSelectedFile(
      latestSaved.dokumenNama
        ? {
            name: latestSaved.dokumenNama,
            sizeLabel: latestSaved.dokumenUkuran || 'Tersimpan',
          }
        : null
    );
    setLogoError('');
    setFileError('');
    setFormError('');
    setFieldErrors({});
    if (fileInputRef.current) fileInputRef.current.value = '';
    setResetToken((prev) => prev + 1);
  };

  const handleSubmitTab1 = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const nextFieldErrors: Record<string, boolean> = {
      nomorLegalitas: !nomorLegalitas.trim(),
      dokumen: !selectedFile,
    };

    setFieldErrors(nextFieldErrors);

    if (Object.values(nextFieldErrors).some(Boolean) || fileError || logoError) {
      setFormError(
        fileError ||
          logoError ||
          'Kolom bertanda * wajib diisi sebelum melanjutkan.'
      );
      return;
    }

    if (jenisDokumen === 'NIB') {
      const digitsOnly = nomorLegalitas.replace(/\D/g, '');
      if (digitsOnly.length === 0 || digitsOnly.length > 13) {
        setFieldErrors((prev) => ({ ...prev, nomorLegalitas: true }));
        setFormError(
          'Nomor Induk Berusaha (NIB) harus berupa angka maksimal 13 digit.'
        );
        return;
      }
    }

    setIsSavingTab1(true);

    const trimmedStore = storeName.trim() || DEFAULT_USER_PROFILE.storeName;
    const resolvedOwner =
      ownerName.trim() && ownerName !== DEFAULT_USER_PROFILE.ownerName
        ? ownerName.trim()
        : trimmedStore;

    const updated = saveUserProfile({
      storeName: trimmedStore,
      ownerName: resolvedOwner,
      logoUrl,
      email: email.trim() || DEFAULT_USER_PROFILE.email,
      phone: phone.trim() || DEFAULT_USER_PROFILE.phone,
      isVerified: true,
      jenisDokumen,
      nomorLegalitas: nomorLegalitas.trim(),
      dokumenNama: selectedFile!.name,
      dokumenUkuran: selectedFile!.sizeLabel,
    });

    setSavedSnapshot(updated);
    setStoreName(updated.storeName);
    setOwnerName(updated.ownerName);
    setUpdatedAt(updated.updatedAt);
    setIsSavingTab1(false);
    setActiveTab('tujuan-penggunaan');
  };

  const handleToggleGoal = (goalId: TujuanOptionId) => {
    setDraftGoals((prev) => {
      const next = prev.includes(goalId)
        ? prev.filter((item) => item !== goalId)
        : [...prev, goalId];
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(DRAFT_TUJUAN_SESSION_KEY, JSON.stringify(next));
      }
      return next;
    });
  };

  const switchToTab = (tab: ProfilUsahaTabKey) => {
    setFormError('');
    setActiveTab(tab);
    setShowAccountMenu(false);
  };

  const isTab1 = activeTab === 'profil-akun';

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#FAF8EF] text-[#10343E] relative overflow-x-hidden">
      {/* Dekorasi daun halus pojok bawah halaman */}
      <div className="pointer-events-none select-none absolute bottom-0 left-0 w-64 h-40 opacity-50 z-0">
        <svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-20 160C5 85 55 70 95 160H-20Z" fill="#CFE8BE" />
          <path d="M40 160C75 65 135 80 155 160H40Z" fill="#B5DBAE" />
          <path d="M115 160C145 110 190 115 210 160H115Z" fill="#DDF0CE" />
        </svg>
      </div>
      <div className="pointer-events-none select-none absolute bottom-0 right-0 w-72 h-44 opacity-50 z-0">
        <svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M110 170C135 100 185 110 205 170H110Z" fill="#DDF0CE" />
          <path d="M165 170C195 75 255 85 280 170H165Z" fill="#B5DBAE" />
          <path d="M220 170C240 110 275 115 295 170H220Z" fill="#CFE8BE" />
        </svg>
      </div>

      {/* ==================== HEADER ATAS ==================== */}
      <header className="h-20 bg-[#FAF8EF] border-b border-[#EAE6D7] px-5 sm:px-8 flex items-center justify-between shrink-0 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Buka menu navigasi"
            className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#DCD7C6] text-[#0B3844] hover:bg-black/5 cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <h1 className="text-xl sm:text-2xl font-extrabold text-[#0B3844] tracking-tight">
            {isTab1 ? 'Profil Usaha' : 'Tujuan Penggunaan'}
          </h1>
        </div>

        <div className="flex items-center gap-4 sm:gap-5">
          {/* Ikon Notifikasi */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowNotifPopover((prev) => !prev);
                setShowAccountMenu(false);
              }}
              aria-label="Notifikasi"
              className="relative p-2 text-[#0B3844] hover:bg-black/5 rounded-full transition cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-[#FAF8EF]" />
            </button>

            {showNotifPopover && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-lg border border-[#F0EDE1] p-4 z-40 text-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-[#0B3844]">Notifikasi</span>
                  <button
                    type="button"
                    onClick={() => setShowNotifPopover(false)}
                    className="text-[#5A7178] hover:text-[#0B3844] cursor-pointer"
                  >
                    Tutup
                  </button>
                </div>
                <div className="p-2.5 rounded-xl bg-[#FAF8EF] text-[#5A7178]">
                  <p className="font-semibold text-[#0B3844]">
                    {isTab1 ? 'Validasi Profil Usaha' : 'Satu Langkah Lagi!'}
                  </p>
                  <p className="mt-0.5">
                    {isTab1
                      ? 'Lengkapi informasi akun dan unggah dokumen NIB/SKU agar profilmu tervalidasi.'
                      : 'Pilih minimal satu tujuan penggunaan untuk rekomendasi yang relevan.'}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-px bg-[#DCD7C6]" />

          {/* Dropdown Menu Akun Usaha */}
          <div className="relative" ref={accountDropdownRef}>
            <button
              type="button"
              onClick={() => {
                setShowAccountMenu((prev) => !prev);
                setShowNotifPopover(false);
              }}
              aria-expanded={showAccountMenu}
              aria-haspopup="menu"
              className="flex items-center gap-2 text-sm font-semibold text-[#0B3844] hover:opacity-80 transition py-1.5 px-2 rounded-xl cursor-pointer"
            >
              <span className="max-w-[140px] sm:max-w-[180px] truncate">
                {storeName}
              </span>
              <svg
                className={`w-4 h-4 transition-transform ${
                  showAccountMenu ? 'rotate-180' : ''
                }`}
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

            {showAccountMenu && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-lg border border-[#F0EDE1] p-2 z-40 text-sm"
              >
                <div className="px-3 py-2.5 border-b border-[#F0EDE1] flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#E8E6D9] text-[#0B3844] flex items-center justify-center shrink-0 overflow-hidden">
                    {logoUrl ? (
                      <img
                        src={logoUrl}
                        alt={storeName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-[#0B3844] truncate">
                      {storeName}
                    </p>
                    <p className="text-xs text-[#5A7178] truncate">UMKM</p>
                  </div>
                </div>

                <div className="py-1 space-y-0.5">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => switchToTab('profil-akun')}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0B3844] hover:bg-[#FAF8EF] transition cursor-pointer"
                  >
                    Profil &amp; Akun
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => switchToTab('tujuan-penggunaan')}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0B3844] hover:bg-[#FAF8EF] transition cursor-pointer"
                  >
                    Tujuan Penggunaan
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShowAccountMenu(false);
                      onNavigateMenu('beranda');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0B3844] hover:bg-[#FAF8EF] transition cursor-pointer"
                  >
                    Kembali ke Beranda
                  </button>
                </div>

                <div className="pt-1 border-t border-[#F0EDE1]">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShowAccountMenu(false);
                      onRequestLogout();
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-[#B93829] hover:bg-[#FDE8E5]/60 transition cursor-pointer"
                  >
                    Keluar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Navigasi Ringkas Layar Kecil (< lg) */}
      <nav
        aria-label="Navigasi ringkas"
        className="lg:hidden bg-[#0B3844] text-white px-4 py-2 overflow-x-auto flex items-center gap-2 border-b border-white/10"
      >
        {COMPACT_NAV_ITEMS.map((item) => {
          const active = item.key === 'profil-usaha';
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigateMenu(item.key)}
              className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'bg-[#568172] text-white'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* ==================== AREA PENGENALAN & TAB ==================== */}
      <section className="relative bg-gradient-to-b from-[#FAF8EF] to-[#F5F2DE] px-5 sm:px-8 pt-6 pb-8 overflow-hidden z-10">
        {/* Siluet daun pastel lembut di kanan */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 82% 85%, rgba(134, 180, 132, 0.28) 0%, transparent 55%)',
          }}
        />
        <div className="hidden md:block absolute right-8 bottom-0 w-72 h-44 pointer-events-none opacity-65">
          <svg viewBox="0 0 300 180" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 180C55 110 100 100 130 180H40Z" fill="#DFEDD2" />
            <path d="M110 180C140 70 200 75 220 180H110Z" fill="#C7E1B9" />
            <path d="M195 180C220 95 270 100 295 180H195Z" fill="#B5D7AC" />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          <div className="z-10 max-w-2xl">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5A7178] mb-3"
            >
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 hover:text-[#0B3844] transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5"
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
                <span>Beranda</span>
              </Link>
              <span>›</span>
              {isTab1 ? (
                <span className="text-[#0B3844]">Profil Usaha</span>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => switchToTab('profil-akun')}
                    className="hover:text-[#0B3844] transition-colors cursor-pointer"
                  >
                    Profil Usaha
                  </button>
                  <span>›</span>
                  <span className="text-[#0B3844]">Tujuan Penggunaan</span>
                </>
              )}
            </nav>

            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight">
              {isTab1 ? 'Lengkapi Identitas Usahamu' : 'Pilih tujuan penggunaan'}
            </h2>
            <p className="text-[#5A7178] text-sm sm:text-base mt-1.5 font-medium">
              {isTab1
                ? 'Isi informasi usaha dan unggah dokumen legalitas agar profilmu tervalidasi.'
                : 'Kamu bisa memilih lebih dari satu.'}
            </p>

            {/* Dua Tab Utama */}
            <div
              role="tablist"
              aria-label="Navigasi bagian Profil Usaha"
              className="mt-6 inline-flex items-center bg-white rounded-2xl shadow-[0_2px_12px_rgba(11,56,68,0.06)] border border-[#ECE8D9] px-2 pt-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isTab1}
                onClick={() => switchToTab('profil-akun')}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm transition-all cursor-pointer border-b-[3px] rounded-t-xl ${
                  isTab1
                    ? 'border-[#0B3844] text-[#0B3844] font-bold'
                    : 'border-transparent text-[#5A7178] hover:text-[#0B3844] font-semibold'
                }`}
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z" />
                </svg>
                <span>{isTab1 ? 'Profil & Akun' : 'Profil Akun'}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={!isTab1}
                onClick={() => switchToTab('tujuan-penggunaan')}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm transition-all cursor-pointer border-b-[3px] rounded-t-xl ${
                  !isTab1
                    ? 'border-[#0B3844] text-[#0B3844] font-bold'
                    : 'border-transparent text-[#5A7178] hover:text-[#0B3844] font-semibold'
                }`}
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
                <span>Tujuan Penggunaan</span>
              </button>
            </div>
          </div>

          {/* Maskot Tupai SLIKU di sisi kanan area pengenalan tanpa menutupi judul/tab/form */}
          <div className="hidden md:flex items-end justify-end relative z-10 -mb-8 pr-2 pointer-events-none select-none shrink-0">
            <img
              src="/images/ciku-dashboard.png"
              alt="Maskot Tupai Ciku SLIKU"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src.endsWith('/images/ciku-dashboard.png')) {
                  target.src = '/images/ciku.png';
                }
              }}
              className="w-44 lg:w-52 h-40 lg:h-44 object-contain [mask-image:radial-gradient(ellipse_at_center,black_68%,transparent_100%)]"
            />
          </div>
        </div>
      </section>

      {/* ==================== KONTEN UTAMA TAB ==================== */}
      <main className="px-5 sm:px-8 pt-6 pb-12 z-20 relative">
        <div className="max-w-6xl mx-auto">
          {isTab1 ? (
            <form onSubmit={handleSubmitTab1} noValidate>
              {/* Pesan Error Umum */}
              {formError && (
                <div
                  role="alert"
                  className="mb-5 rounded-2xl bg-[#FDE8E5] border border-[#B93829]/30 px-5 py-3.5 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#B93829]"
                >
                  <span>⚠️</span>
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* KARTU KIRI: INFORMASI AKUN (5 cols) */}
                <div className="lg:col-span-5 flex flex-col">
                  <div className="flex-1 flex flex-col [&>*]:flex-1">
                    <AccountInfoCard
                      storeName={storeName}
                      email={email}
                      phone={phone}
                      logoUrl={logoUrl}
                      savedLogoUrl={savedSnapshot.logoUrl}
                      isVerified={isVerified}
                      updatedAt={updatedAt}
                      logoError={logoError}
                      autoFocusTarget={autoFocusTarget}
                      resetToken={resetToken}
                      onChangeLogoUrl={setLogoUrl}
                      onLogoError={setLogoError}
                      onSaveLogoImmediately={handleSaveLogoImmediately}
                      onCommitField={handleCommitInlineAccountField}
                    />
                  </div>
                </div>

                {/* KARTU KANAN: LEGALITAS USAHA (7 cols) */}
                <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1] flex flex-col justify-between">
                  <div>
                    {/* Header Kartu */}
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-full bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] shrink-0">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          <polyline points="9 12 11 14 15 10" />
                        </svg>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#0B3844]">
                        Legalitas Usaha
                      </h3>
                    </div>

                    <div className="space-y-5">
                      {/* Jenis Dokumen * */}
                      <div>
                        <label className="block text-sm font-bold text-[#0B3844] mb-2">
                          Jenis Dokumen <span className="text-[#B93829]">*</span>
                        </label>
                        <div
                          role="radiogroup"
                          aria-label="Jenis Dokumen Legalitas"
                          className="grid grid-cols-2 gap-3.5"
                        >
                          {(['NIB', 'SKU'] as const).map((docType) => {
                            const isSelected = jenisDokumen === docType;
                            return (
                              <button
                                key={docType}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                onClick={() => {
                                  setJenisDokumen(docType);
                                  setFieldErrors((prev) => ({
                                    ...prev,
                                    nomorLegalitas: false,
                                  }));
                                  if (formError) setFormError('');
                                }}
                                className={`flex items-center gap-3 py-3 px-4 rounded-2xl border text-sm font-bold transition-all cursor-pointer ${
                                  isSelected
                                    ? 'border-[#0B3844] border-[1.5px] bg-white text-[#0B3844]'
                                    : 'border-[#E2E5DE] bg-[#FBFBF9] text-[#68797E] hover:border-[#0B3844]/40'
                                }`}
                              >
                                <span
                                  className={`w-4 h-4 rounded-full flex items-center justify-center border shrink-0 ${
                                    isSelected
                                      ? 'border-[#0B3844] bg-[#0B3844]'
                                      : 'border-[#C5CCC8] bg-[#E5E8E3]'
                                  }`}
                                >
                                  {isSelected && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                  )}
                                </span>
                                <span>{docType}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Nomor Legalitas * */}
                      <div>
                        <label
                          htmlFor="nomor-legalitas"
                          className="block text-sm font-bold text-[#0B3844] mb-2"
                        >
                          Nomor Legalitas{' '}
                          <span className="text-[#B93829]">*</span>
                        </label>
                        <input
                          id="nomor-legalitas"
                          type="text"
                          inputMode={jenisDokumen === 'NIB' ? 'numeric' : 'text'}
                          maxLength={jenisDokumen === 'NIB' ? 13 : 40}
                          value={nomorLegalitas}
                          onChange={(e) => {
                            const val =
                              jenisDokumen === 'NIB'
                                ? e.target.value.replace(/\D/g, '')
                                : e.target.value;
                            setNomorLegalitas(val);
                            if (fieldErrors.nomorLegalitas) {
                              setFieldErrors((prev) => ({
                                ...prev,
                                nomorLegalitas: false,
                              }));
                            }
                            if (formError) setFormError('');
                          }}
                          placeholder={
                            jenisDokumen === 'NIB'
                              ? 'Masukkan nomor NIB'
                              : 'Masukkan nomor SKU'
                          }
                          className={`w-full rounded-2xl border px-4 py-3 text-sm text-[#10343E] placeholder:text-[#98A6AA] outline-none transition-all ${
                            fieldErrors.nomorLegalitas
                              ? 'border-[#B93829] bg-[#FDE8E5]/20 focus:ring-2 focus:ring-[#B93829]/20'
                              : 'border-[#DCE0D8] bg-white focus:border-[#0B3844] focus:ring-2 focus:ring-[#0B3844]/10'
                          }`}
                        />
                      </div>

                      {/* Unggah Dokumen * */}
                      <div>
                        <label className="block text-sm font-bold text-[#0B3844] mb-2">
                          Unggah Dokumen{' '}
                          <span className="text-[#B93829]">*</span>
                        </label>

                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) =>
                            validateAndSetFile(e.target.files?.[0])
                          }
                          className="hidden"
                        />

                        {!selectedFile ? (
                          <div
                            onDragOver={(e) => {
                              e.preventDefault();
                              setIsDragging(true);
                            }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={handleDropFile}
                            onClick={() => fileInputRef.current?.click()}
                            className={`rounded-2xl border-2 border-dashed p-6 text-center transition-all cursor-pointer ${
                              isDragging
                                ? 'border-[#0B3844] bg-[#D8F1C4]/25'
                                : fieldErrors.dokumen || fileError
                                ? 'border-[#B93829] bg-[#FDE8E5]/20'
                                : 'border-[#D3CCB4] bg-[#FAF7EB] hover:border-[#0B3844]/60 hover:bg-[#F5F1DF]'
                            }`}
                          >
                            <div className="w-11 h-11 rounded-full bg-white/80 border border-[#DCE2DA] text-[#0B3844] flex items-center justify-center mx-auto mb-2.5">
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                viewBox="0 0 24 24"
                              >
                                <path d="M16 16l-4-4-4 4" />
                                <path d="M12 12v9" />
                                <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                              </svg>
                            </div>

                            <p className="text-sm font-semibold text-[#0B3844]">
                              Seret file ke sini atau{' '}
                              <span className="text-[#2D6A4F] underline font-bold">
                                pilih file
                              </span>
                            </p>
                            <p className="text-xs text-[#5A7178] mt-1">
                              Format PDF, JPG, PNG • Maks. 5 MB
                            </p>
                          </div>
                        ) : (
                          <div className="rounded-2xl border border-[#8EBD9D] bg-[#F4F9F2] p-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-10 h-10 rounded-xl bg-[#D8F1C4] text-[#0B3844] flex items-center justify-center shrink-0 font-bold text-xs">
                                {selectedFile.name.toLowerCase().endsWith('.pdf')
                                  ? 'PDF'
                                  : 'IMG'}
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-[#0B3844] truncate">
                                  {selectedFile.name}
                                </p>
                                <p className="text-xs text-[#2D6A4F] font-medium">
                                  {selectedFile.sizeLabel} • Siap disimpan
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="px-3 py-1.5 rounded-full text-xs font-bold border border-[#0B3844]/30 bg-white text-[#0B3844] hover:bg-[#F4F6F0] transition cursor-pointer"
                              >
                                Ganti
                              </button>
                              <button
                                type="button"
                                onClick={handleRemoveFile}
                                className="px-3 py-1.5 rounded-full text-xs font-bold text-[#B93829] hover:bg-[#FDE8E5] transition cursor-pointer"
                              >
                                Hapus
                              </button>
                            </div>
                          </div>
                        )}

                        {fileError && (
                          <p className="mt-2 text-xs font-semibold text-[#B93829]">
                            ⚠️ {fileError}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Tautan Ganti Dokumen kanan bawah kartu */}
                  <div className="mt-5 pt-2 flex flex-wrap items-center justify-end gap-1.5 text-xs text-[#3E5860]">
                    <span className="w-4 h-4 rounded-full border border-[#5A7178] text-[#5A7178] inline-flex items-center justify-center text-[10px] font-bold shrink-0">
                      i
                    </span>
                    <span>Ingin mengganti dokumen?</span>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="font-bold text-[#0B3844] hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <span>Ganti Dokumen</span>
                      <span aria-hidden="true">›</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Footer Tab 1 */}
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#3E5860] font-medium">
                  <span className="w-5 h-5 rounded-full border border-[#0B3844] text-[#0B3844] inline-flex items-center justify-center text-xs font-bold shrink-0">
                    i
                  </span>
                  <span>
                    Kolom bertanda{' '}
                    <span className="text-[#B93829] font-bold">*</span> wajib
                    diisi.
                  </span>
                </div>

                <div className="flex items-center gap-3.5 justify-end">
                  <button
                    type="button"
                    onClick={handleCancelTab1}
                    className="min-w-[130px] py-3 px-7 rounded-full border border-[#0B3844]/40 bg-[#FAF8EF] hover:bg-[#EFECE0] text-[#0B3844] text-sm font-bold transition cursor-pointer"
                  >
                    Batal
                  </button>

                  <button
                    type="submit"
                    disabled={isSavingTab1}
                    className="min-w-[205px] py-3 px-7 rounded-full bg-[#0B3844] hover:bg-[#082A33] active:scale-[0.99] disabled:opacity-60 text-white text-sm font-bold transition shadow-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>
                      {isSavingTab1 ? 'Menyimpan...' : 'Simpan & Lanjutkan'}
                    </span>
                    {!isSavingTab1 && (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <TujuanPenggunaanPanel
              selectedGoals={draftGoals}
              onToggleGoal={handleToggleGoal}
              onBack={() => switchToTab('profil-akun')}
              onSaveSuccess={() => router.push('/dashboard')}
            />
          )}
        </div>
      </main>
    </div>
  );
}
