'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';
import {
  DEFAULT_OWNER_NAME,
  fileToProfileLogoDataUrl,
  readUserProfile,
  saveUserProfile,
} from '../../../../shared/utils/profileStorage';

interface EditProfilUsahaFormProps {
  onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
  onOpenMobileSidebar: () => void;
  onStoreNameUpdated: (newStoreName: string) => void;
}

interface StoredBusinessProfile {
  nama_usaha: string;
  alamat_usaha: string;
  lokasi_usaha: string;
  lama_usaha: string;
  jenis_dokumen: 'NIB' | 'SKU';
  nomor_legalitas: string;
  dokumen_nama: string;
  dokumen_ukuran: string;
  is_verified: boolean;
  updated_at?: string;
}

const DEFAULT_PROFILE: StoredBusinessProfile = {
  nama_usaha: 'Warung Maju',
  alamat_usaha: 'Jl. Melati No. 12, Jakarta Selatan',
  lokasi_usaha: 'Jakarta Selatan',
  lama_usaha: '3 - 5 tahun',
  jenis_dokumen: 'NIB',
  nomor_legalitas: '9120001234567',
  dokumen_nama: 'NIB_Warung_Maju.pdf',
  dokumen_ukuran: '1,8 MB',
  is_verified: true,
};

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const ALLOWED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];

const MAX_LOGO_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB
const ALLOWED_LOGO_MIME_TYPES = ['image/jpeg', 'image/png'];
const ALLOWED_LOGO_EXTENSIONS = ['.jpg', '.jpeg', '.png'];

const LAMA_USAHA_OPTIONS = [
  'Kurang dari 1 tahun',
  '1 - 2 tahun',
  '3 - 5 tahun',
  'Lebih dari 5 tahun',
];

export function EditProfilUsahaForm({
  onOpenMobileSidebar,
  onStoreNameUpdated,
}: EditProfilUsahaFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const logoInputRef = useRef<HTMLInputElement | null>(null);

  const [namaPemilik, setNamaPemilik] = useState(DEFAULT_OWNER_NAME);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [logoError, setLogoError] = useState('');
  const [namaUsaha, setNamaUsaha] = useState(DEFAULT_PROFILE.nama_usaha);
  const [alamatUsaha, setAlamatUsaha] = useState(DEFAULT_PROFILE.alamat_usaha);
  const [lokasiUsaha, setLokasiUsaha] = useState(DEFAULT_PROFILE.lokasi_usaha);
  const [lamaUsaha, setLamaUsaha] = useState(DEFAULT_PROFILE.lama_usaha);
  const [jenisDokumen, setJenisDokumen] = useState<'NIB' | 'SKU'>(
    DEFAULT_PROFILE.jenis_dokumen
  );
  const [nomorLegalitas, setNomorLegalitas] = useState(
    DEFAULT_PROFILE.nomor_legalitas
  );

  // Dokumen aktif saat ini (bisa dokumen lama tersimpan atau file baru yang dipilih)
  const [activeDoc, setActiveDoc] = useState<{
    name: string;
    sizeLabel: string;
    isNewUpload: boolean;
  }>({
    name: DEFAULT_PROFILE.dokumen_nama,
    sizeLabel: DEFAULT_PROFILE.dokumen_ukuran,
    isNewUpload: false,
  });

  const [formError, setFormError] = useState('');
  const [fileError, setFileError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showNotifPopover, setShowNotifPopover] = useState(false);

  // Pre-fill form dari data profil tersimpan saat halaman edit dibuka
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const syncedProfile = readUserProfile();
    setNamaPemilik(syncedProfile.ownerName);
    setLogoUrl(syncedProfile.logoUrl);

    const savedRaw = localStorage.getItem('sliku_business_profile');
    if (savedRaw) {
      try {
        const parsed: Partial<StoredBusinessProfile> = JSON.parse(savedRaw);
        if (parsed.nama_usaha) setNamaUsaha(parsed.nama_usaha);
        else setNamaUsaha(syncedProfile.storeName);
        if (parsed.alamat_usaha) setAlamatUsaha(parsed.alamat_usaha);
        if (parsed.lokasi_usaha) setLokasiUsaha(parsed.lokasi_usaha);
        if (parsed.lama_usaha) setLamaUsaha(parsed.lama_usaha);
        if (parsed.jenis_dokumen === 'NIB' || parsed.jenis_dokumen === 'SKU') {
          setJenisDokumen(parsed.jenis_dokumen);
        }
        if (parsed.nomor_legalitas) setNomorLegalitas(parsed.nomor_legalitas);

        if (parsed.dokumen_nama) {
          setActiveDoc({
            name: parsed.dokumen_nama,
            sizeLabel: parsed.dokumen_ukuran || 'Dokumen tersimpan',
            isNewUpload: false,
          });
        }
      } catch {
        setNamaUsaha(syncedProfile.storeName);
      }
    } else {
      setNamaUsaha(syncedProfile.storeName);
    }
  }, []);

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
  };

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    setFileError('');

    const lowerName = file.name.toLowerCase();
    const hasValidExt = ALLOWED_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext)
    );
    const hasValidMime = ALLOWED_MIME_TYPES.includes(file.type);

    if ((!hasValidExt && !hasValidMime) || file.size > MAX_FILE_SIZE_BYTES) {
      setFileError('Format tidak didukung atau ukuran terlalu besar');
      return;
    }

    setActiveDoc({
      name: file.name,
      sizeLabel: formatFileSize(file.size),
      isNewUpload: true,
    });
    if (formError) setFormError('');
  };

  const handleLogoChange = async (file: File | undefined) => {
    if (!file) return;
    setLogoError('');

    const lowerName = file.name.toLowerCase();
    const hasValidExt = ALLOWED_LOGO_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext)
    );
    const hasValidMime = ALLOWED_LOGO_MIME_TYPES.includes(file.type);

    if ((!hasValidExt && !hasValidMime) || file.size > MAX_LOGO_SIZE_BYTES) {
      setLogoError('Format foto harus JPG/PNG dan maksimal 2MB');
      if (logoInputRef.current) logoInputRef.current.value = '';
      return;
    }

    try {
      const dataUrl = await fileToProfileLogoDataUrl(file);
      setLogoUrl(dataUrl);
      if (formError) setFormError('');
    } catch {
      setLogoError('Gagal memproses gambar. Silakan coba lagi.');
    } finally {
      if (logoInputRef.current) logoInputRef.current.value = '';
    }
  };

  const handleRemoveLogo = () => {
    setLogoUrl(null);
    setLogoError('');
    if (logoInputRef.current) logoInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const nextFieldErrors: Record<string, boolean> = {
      namaUsaha: !namaUsaha.trim(),
      alamatUsaha: !alamatUsaha.trim(),
      lokasiUsaha: !lokasiUsaha.trim(),
      lamaUsaha: !lamaUsaha.trim(),
      nomorLegalitas: !nomorLegalitas.trim(),
    };

    setFieldErrors(nextFieldErrors);

    if (Object.values(nextFieldErrors).some(Boolean)) {
      setFormError('Kolom wajib tidak boleh kosong');
      return;
    }

    if (fileError || logoError) {
      setFormError(fileError || logoError);
      return;
    }

    if (jenisDokumen === 'NIB') {
      const digitsOnly = nomorLegalitas.replace(/\D/g, '');
      if (digitsOnly.length > 13) {
        setFieldErrors((prev) => ({ ...prev, nomorLegalitas: true }));
        setFormError('Nomor Induk Berusaha (NIB) maksimal 13 digit.');
        return;
      }
    }

    setIsSaving(true);

    // Simulasi operasi UPDATE pada tabel business_profiles & sinkronisasi localStorage
    setTimeout(() => {
      const resolvedOwnerName = namaPemilik.trim() || DEFAULT_OWNER_NAME;
      const updatedPayload: StoredBusinessProfile = {
        nama_usaha: namaUsaha.trim(),
        alamat_usaha: alamatUsaha.trim(),
        lokasi_usaha: lokasiUsaha.trim(),
        lama_usaha: lamaUsaha,
        jenis_dokumen: jenisDokumen,
        nomor_legalitas: nomorLegalitas.trim(),
        dokumen_nama: activeDoc.name,
        dokumen_ukuran: activeDoc.sizeLabel,
        is_verified: true,
        updated_at: new Date().toISOString(),
      };

      saveUserProfile(
        {
          ownerName: resolvedOwnerName,
          storeName: updatedPayload.nama_usaha,
          logoUrl,
        },
        updatedPayload as unknown as Record<string, unknown>
      );

      onStoreNameUpdated(updatedPayload.nama_usaha);
      setIsSaving(false);
      setSuccessMessage('Profil berhasil diperbarui');

      // Kembali ke halaman Profil Usaha sesuai Acceptance Criteria US-07
      setTimeout(() => {
        router.push('/profil-usaha');
      }, 1100);
    }, 450);
  };

  const docExtensionLabel = activeDoc.name.toLowerCase().endsWith('.pdf')
    ? 'PDF'
    : activeDoc.name.toLowerCase().endsWith('.png')
    ? 'PNG'
    : 'JPG';

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#FAF8EF] text-[#10343E] relative overflow-x-hidden">
      {/* ==================== TOP HEADER ==================== */}
      <header className="h-20 bg-[#FAF8EF] border-b border-[#EAE6D7] px-5 sm:px-8 flex items-center justify-between shrink-0 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Buka menu navigasi"
            className="lg:hidden p-2 rounded-xl border border-[#DCD7C6] text-[#0B3844] hover:bg-black/5"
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

          <h1 className="text-2xl font-extrabold text-[#0B3844] tracking-tight">
            Profil Usaha
          </h1>
        </div>

        <div className="flex items-center gap-5">
          {/* Notification Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowNotifPopover((prev) => !prev)}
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
                    Mode Edit Profil Usaha
                  </p>
                  <p className="mt-0.5">
                    Perbarui kolom yang diperlukan lalu klik Simpan Perubahan.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-px bg-[#DCD7C6]" />

          {/* Store Selector */}
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0B3844]">
            <span>{namaUsaha.trim() || 'Warung Maju'}</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </header>

      {/* ==================== HERO BANNER & BREADCRUMB ==================== */}
      <section className="relative bg-[#F6F4E1] px-5 sm:px-8 pt-6 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 82% 85%, rgba(134, 180, 132, 0.35) 0%, transparent 55%)',
          }}
        />

        <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start md:items-end justify-between">
          <div className="z-10 max-w-2xl">
            {/* Breadcrumb: Beranda > Profil Usaha > Edit Profil */}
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
              <Link
                href="/profil-usaha"
                className="hover:text-[#0B3844] transition-colors"
              >
                Profil Usaha
              </Link>
              <span>›</span>
              <span className="text-[#0B3844]">Edit Profil</span>
            </nav>

            {/* Judul + Badge Profil Terverifikasi */}
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight">
                Perbarui Detail Usahamu
              </h2>
              <span className="inline-flex items-center gap-1.5 bg-[#67A46B] text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-2xs">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
                <span>Profil terverifikasi</span>
              </span>
            </div>

            <p className="text-[#5A7178] text-sm sm:text-base mt-1.5 font-medium">
              Pastikan informasi usahamu selalu akurat dan terbaru.
            </p>
          </div>

          {/* Maskot Ciku */}
          <div className="hidden md:flex items-end justify-end relative z-10 -mb-14 pr-6 pointer-events-none select-none">
            <img
              src="/images/ciku-profil.png"
              alt="Maskot Ciku SLIKU"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src.endsWith('/images/ciku-profil.png')) {
                  target.src = '/images/ciku-dashboard.png';
                } else if (target.src.endsWith('/images/ciku-dashboard.png')) {
                  target.src = '/images/ciku-login.png';
                }
              }}
              className="w-48 h-48 object-contain drop-shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* ==================== FORM EDIT 2 KARTU ==================== */}
      <main className="px-5 sm:px-8 -mt-8 pb-12 z-20 relative">
        <form onSubmit={handleSubmit} className="max-w-6xl mx-auto" noValidate>
          {/* Notifikasi Sukses */}
          {successMessage && (
            <div
              role="status"
              className="mb-6 rounded-2xl bg-[#E6F4EA] border border-[#2D6A4F]/30 px-5 py-4 flex items-center gap-3 text-sm font-bold text-[#1E5631] shadow-xs"
            >
              <span className="w-6 h-6 rounded-full bg-[#2D6A4F] text-white flex items-center justify-center text-xs shrink-0">
                ✓
              </span>
              <span>{successMessage}</span>
            </div>
          )}

          {/* Pesan Error Validasi */}
          {formError && (
            <div
              role="alert"
              className="mb-6 rounded-2xl bg-[#FDE8E5] border border-[#B93829]/30 px-5 py-3.5 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#B93829]"
            >
              <span>⚠️</span>
              <span>{formError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* =========================================================== */}
            {/* KARTU KIRI: IDENTITAS USAHA (PRE-FILLED)                    */}
            {/* =========================================================== */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1] flex flex-col justify-between">
              <div>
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
                      <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
                      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                      <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
                      <path d="M2 7h20" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0B3844]">
                    Identitas Usaha
                  </h3>
                </div>

                <div className="space-y-5">
                  {/* Foto Profil / Logo Usaha */}
                  <div>
                    <label className="block text-sm font-bold text-[#0B3844] mb-2">
                      Foto Profil / Logo Usaha
                    </label>
                    <input
                      ref={logoInputRef}
                      type="file"
                      accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                      onChange={(e) => void handleLogoChange(e.target.files?.[0])}
                      className="hidden"
                    />
                    <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#DCE0D8] bg-[#FBFBF8] p-3.5">
                      <div className="w-14 h-14 rounded-full bg-[#FBF1D3] border-2 border-[#E5DEC9] flex items-center justify-center overflow-hidden shrink-0 text-[#0B3844]">
                        {logoUrl ? (
                          <img
                            src={logoUrl}
                            alt={`Logo ${namaUsaha.trim() || 'Usaha'}`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            viewBox="0 0 24 24"
                          >
                            <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
                            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                            <path d="M2 7h20" />
                          </svg>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => logoInputRef.current?.click()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#CBD3CC] bg-white hover:bg-[#F4F6F0] text-[#0B3844] text-xs font-bold transition cursor-pointer"
                          >
                            <span>{logoUrl ? 'Ganti Foto' : 'Unggah Foto'}</span>
                          </button>
                          {logoUrl && (
                            <button
                              type="button"
                              onClick={handleRemoveLogo}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-[#F2C6C1] bg-white hover:bg-[#FDE8E5] text-[#B93829] text-xs font-bold transition cursor-pointer"
                            >
                              Hapus
                            </button>
                          )}
                        </div>
                        <p className="text-[11px] text-[#5A7178] mt-1.5">
                          Format JPG atau PNG • Maks. 2 MB
                        </p>
                      </div>
                    </div>
                    {logoError && (
                      <p className="mt-1.5 text-xs font-semibold text-[#B93829]">
                        ⚠️ {logoError}
                      </p>
                    )}
                  </div>

                  {/* Nama Pemilik / Sapaan */}
                  <div>
                    <label
                      htmlFor="edit-nama-pemilik"
                      className="block text-sm font-bold text-[#0B3844] mb-2"
                    >
                      Nama Pemilik / Sapaan
                    </label>
                    <input
                      id="edit-nama-pemilik"
                      type="text"
                      value={namaPemilik}
                      onChange={(e) => {
                        setNamaPemilik(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="Contoh: Bu Rina"
                      className="w-full rounded-2xl border border-[#DCE0D8] bg-white px-4 py-3 text-sm text-[#10343E] outline-none transition-all focus:border-[#0B3844] focus:ring-2 focus:ring-[#0B3844]/10"
                    />
                  </div>

                  {/* Nama Usaha * */}
                  <div>
                    <label
                      htmlFor="edit-nama-usaha"
                      className="block text-sm font-bold text-[#0B3844] mb-2"
                    >
                      Nama Usaha <span className="text-[#B93829]">*</span>
                    </label>
                    <input
                      id="edit-nama-usaha"
                      type="text"
                      value={namaUsaha}
                      onChange={(e) => {
                        setNamaUsaha(e.target.value);
                        if (fieldErrors.namaUsaha) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            namaUsaha: false,
                          }));
                        }
                        if (formError) setFormError('');
                      }}
                      placeholder="Contoh: Warung Maju"
                      className={`w-full rounded-2xl border px-4 py-3 text-sm text-[#10343E] outline-none transition-all ${
                        fieldErrors.namaUsaha
                          ? 'border-[#B93829] bg-[#FDE8E5]/20 focus:ring-2 focus:ring-[#B93829]/20'
                          : 'border-[#DCE0D8] bg-white focus:border-[#0B3844] focus:ring-2 focus:ring-[#0B3844]/10'
                      }`}
                    />
                  </div>

                  {/* Alamat Usaha * */}
                  <div>
                    <label
                      htmlFor="edit-alamat-usaha"
                      className="block text-sm font-bold text-[#0B3844] mb-2"
                    >
                      Alamat Usaha <span className="text-[#B93829]">*</span>
                    </label>
                    <textarea
                      id="edit-alamat-usaha"
                      rows={3}
                      value={alamatUsaha}
                      onChange={(e) => {
                        setAlamatUsaha(e.target.value);
                        if (fieldErrors.alamatUsaha) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            alamatUsaha: false,
                          }));
                        }
                        if (formError) setFormError('');
                      }}
                      placeholder="Masukkan alamat lengkap usaha"
                      className={`w-full rounded-2xl border px-4 py-3 text-sm text-[#10343E] outline-none transition-all resize-y ${
                        fieldErrors.alamatUsaha
                          ? 'border-[#B93829] bg-[#FDE8E5]/20 focus:ring-2 focus:ring-[#B93829]/20'
                          : 'border-[#DCE0D8] bg-white focus:border-[#0B3844] focus:ring-2 focus:ring-[#0B3844]/10'
                      }`}
                    />
                  </div>

                  {/* Lokasi Usaha * & Lama Usaha * */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="edit-lokasi-usaha"
                        className="block text-sm font-bold text-[#0B3844] mb-2"
                      >
                        Lokasi Usaha <span className="text-[#B93829]">*</span>
                      </label>
                      <div
                        className={`flex items-center rounded-2xl border px-3.5 py-3 transition-all ${
                          fieldErrors.lokasiUsaha
                            ? 'border-[#B93829] bg-[#FDE8E5]/20 focus-within:ring-2 focus-within:ring-[#B93829]/20'
                            : 'border-[#DCE0D8] bg-white focus-within:border-[#0B3844] focus-within:ring-2 focus-within:ring-[#0B3844]/10'
                        }`}
                      >
                        <svg
                          className="w-4 h-4 text-[#5A7178] mr-2 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <input
                          id="edit-lokasi-usaha"
                          type="text"
                          value={lokasiUsaha}
                          onChange={(e) => {
                            setLokasiUsaha(e.target.value);
                            if (fieldErrors.lokasiUsaha) {
                              setFieldErrors((prev) => ({
                                ...prev,
                                lokasiUsaha: false,
                              }));
                            }
                            if (formError) setFormError('');
                          }}
                          placeholder="Contoh: Jakarta Selatan"
                          className="w-full text-sm text-[#10343E] outline-none bg-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="edit-lama-usaha"
                        className="block text-sm font-bold text-[#0B3844] mb-2"
                      >
                        Lama Usaha <span className="text-[#B93829]">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="edit-lama-usaha"
                          value={lamaUsaha}
                          onChange={(e) => {
                            setLamaUsaha(e.target.value);
                            if (fieldErrors.lamaUsaha) {
                              setFieldErrors((prev) => ({
                                ...prev,
                                lamaUsaha: false,
                              }));
                            }
                            if (formError) setFormError('');
                          }}
                          className={`w-full appearance-none rounded-2xl border px-4 py-3 pr-9 text-sm text-[#10343E] outline-none transition-all cursor-pointer ${
                            fieldErrors.lamaUsaha
                              ? 'border-[#B93829] bg-[#FDE8E5]/20 focus:ring-2 focus:ring-[#B93829]/20'
                              : 'border-[#DCE0D8] bg-white focus:border-[#0B3844] focus:ring-2 focus:ring-[#0B3844]/10'
                          }`}
                        >
                          <option value="">Pilih lama usaha</option>
                          {LAMA_USAHA_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <svg
                          className="w-4 h-4 text-[#0B3844] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* =========================================================== */}
            {/* KARTU KANAN: LEGALITAS USAHA (PRE-FILLED + GANTI DOKUMEN)  */}
            {/* =========================================================== */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1] flex flex-col justify-between">
              <div>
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
                    <div className="grid grid-cols-2 gap-3.5">
                      {(['NIB', 'SKU'] as const).map((docType) => {
                        const isSelected = jenisDokumen === docType;
                        return (
                          <button
                            key={docType}
                            type="button"
                            onClick={() => {
                              setJenisDokumen(docType);
                              if (formError) setFormError('');
                            }}
                            className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-2xl border text-sm font-bold transition-all cursor-pointer ${
                              isSelected
                                ? 'border-[#0B3844] border-[1.5px] bg-[#FAF9F3] text-[#0B3844]'
                                : 'border-[#E2E5DE] bg-[#FBFBF9] text-[#68797E] hover:border-[#0B3844]/40'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-full flex items-center justify-center border ${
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
                      htmlFor="edit-nomor-legalitas"
                      className="block text-sm font-bold text-[#0B3844] mb-2"
                    >
                      Nomor Legalitas <span className="text-[#B93829]">*</span>
                    </label>
                    <input
                      id="edit-nomor-legalitas"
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
                      className={`w-full rounded-2xl border px-4 py-3 text-sm text-[#10343E] outline-none transition-all ${
                        fieldErrors.nomorLegalitas
                          ? 'border-[#B93829] bg-[#FDE8E5]/20 focus:ring-2 focus:ring-[#B93829]/20'
                          : 'border-[#DCE0D8] bg-white focus:border-[#0B3844] focus:ring-2 focus:ring-[#0B3844]/10'
                      }`}
                    />
                  </div>

                  {/* Dokumen Legalitas + Tombol Ganti Dokumen */}
                  <div>
                    <label className="block text-sm font-bold text-[#0B3844] mb-2">
                      Dokumen Legalitas
                    </label>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileChange(e.target.files?.[0])}
                      className="hidden"
                    />

                    <div className="rounded-2xl border border-[#DCE2DA] bg-[#FBFBF8] p-3.5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-11 rounded-lg bg-[#E63946] text-white flex flex-col items-center justify-center shrink-0 font-extrabold text-[10px] leading-none">
                          <span>{docExtensionLabel}</span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#0B3844] truncate">
                            {activeDoc.name}
                          </p>
                          <p className="text-xs text-[#5A7178] mt-0.5">
                            {activeDoc.sizeLabel}
                            {activeDoc.isNewUpload ? ' • File baru dipilih' : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-[#EEF2EE] text-[#3E5860] text-[11px] font-semibold">
                          {activeDoc.isNewUpload
                            ? 'Siap diupdate'
                            : 'Dokumen saat ini'}
                        </span>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#CBD3CC] bg-white hover:bg-[#F4F6F0] text-[#0B3844] text-xs font-bold transition cursor-pointer"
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
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" y1="3" x2="12" y2="15" />
                          </svg>
                          <span>Ganti Dokumen</span>
                        </button>
                      </div>
                    </div>

                    {fileError && (
                      <p className="mt-2 text-xs font-semibold text-[#B93829]">
                        ⚠️ {fileError}
                      </p>
                    )}

                    <div className="mt-2.5 flex items-center gap-1.5 text-xs text-[#5A7178]">
                      <span className="w-4 h-4 rounded-full border border-[#5A7178] inline-flex items-center justify-center text-[10px] font-bold shrink-0">
                        i
                      </span>
                      <span>Format file: PDF, JPG, PNG • Maks. 5 MB</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ==================== BARIS AKSI BAWAH ==================== */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#3E5860] font-medium">
              <span className="w-5 h-5 rounded-full border border-[#0B3844] text-[#0B3844] inline-flex items-center justify-center text-xs font-bold shrink-0">
                i
              </span>
              <span>
                Kolom bertanda <span className="text-[#B93829] font-bold">*</span>{' '}
                wajib diisi.
              </span>
            </div>

            <div className="flex items-center gap-3.5 justify-end">
              <button
                type="button"
                onClick={() => router.push('/profil-usaha')}
                className="min-w-[130px] py-3 px-7 rounded-full border border-[#0B3844]/40 bg-[#FAF8EF] hover:bg-[#EFECE0] text-[#0B3844] text-sm font-bold transition cursor-pointer"
              >
                Batal
              </button>

              <button
                type="submit"
                disabled={isSaving || Boolean(successMessage)}
                className="min-w-[200px] py-3 px-7 rounded-full bg-[#0B3844] hover:bg-[#082A33] active:scale-[0.99] disabled:opacity-60 text-white text-sm font-bold transition shadow-sm inline-flex items-center justify-center gap-2 cursor-pointer"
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
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                  <polyline points="17 21 17 13 7 13 7 21" />
                  <polyline points="7 3 7 8 15 8" />
                </svg>
                <span>
                  {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
                </span>
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}