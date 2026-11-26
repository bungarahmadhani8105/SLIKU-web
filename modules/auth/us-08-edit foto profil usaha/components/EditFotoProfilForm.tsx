'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';

interface EditFotoProfilFormProps {
    onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
    onOpenMobileSidebar: () => void;
    onStoreNameUpdated: (newStoreName: string) => void;
}

interface LogoDataState {
    logo_url: string | null;
    file_name: string;
    file_size: string;
}

const MAX_LOGO_SIZE_BYTES = 2 * 1024 * 1024;
const ALLOWED_IMAGE_MIMES = ['image/jpeg', 'image/png'];
const ALLOWED_IMAGE_EXTS = ['.jpg', '.jpeg', '.png'];

function StoreIcon({ className = 'w-6 h-6' }: { className?: string }) {
    return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
            <path d="M2 7h20" />
        </svg>
    );
}

export function EditFotoProfilForm({
    onOpenMobileSidebar,
    onStoreNameUpdated,
}: EditFotoProfilFormProps) {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const [storeName, setStoreName] = useState('Warung Maju');
    const [logoState, setLogoState] = useState<LogoDataState>({
        logo_url: null,
        file_name: 'logo-warung.jpg',
        file_size: '1,4 MB',
    });
    const [hasCustomImage, setHasCustomImage] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');
    const [statusFeedback, setStatusFeedback] = useState('Foto akan langsung diperbarui setelah berhasil diunggah.');
    const [isSaving, setIsSaving] = useState(false);
    const [showNotifPopover, setShowNotifPopover] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const savedRaw = localStorage.getItem('sliku_business_profile');
        if (!savedRaw) return;
        try {
            const parsed = JSON.parse(savedRaw);
            if (parsed?.nama_usaha) {
                setStoreName(parsed.nama_usaha);
                onStoreNameUpdated(parsed.nama_usaha);
            }
            if (typeof parsed?.logo_url === 'string') {
                if (parsed.logo_url) {
                    setLogoState({
                        logo_url: parsed.logo_url,
                        file_name: parsed.logo_file_name || 'logo-warung.jpg',
                        file_size: parsed.logo_file_size || '1,4 MB',
                    });
                    setHasCustomImage(true);
                } else {
                    setLogoState({ logo_url: null, file_name: '', file_size: '' });
                    setHasCustomImage(false);
                }
            }
        } catch {
            // Abaikan jika JSON tidak valid
        }
    }, [onStoreNameUpdated]);

    const formatFileSize = (bytes: number) =>
        bytes < 1024 * 1024
            ? `${Math.max(1, Math.round(bytes / 1024))} KB`
            : `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;

    const openFilePicker = () => {
        if (!isSaving) fileInputRef.current?.click();
    };

    const handleSelectPhoto = (file: File | undefined) => {
        if (!file) return;
        setErrorMessage('');
        const lowerName = file.name.toLowerCase();
        const validExt = ALLOWED_IMAGE_EXTS.some((ext) => lowerName.endsWith(ext));
        const validMime = ALLOWED_IMAGE_MIMES.includes(file.type);

        if ((!validExt && !validMime) || file.size > MAX_LOGO_SIZE_BYTES) {
            setErrorMessage('Format foto harus JPG/PNG dan maksimal 2MB');
            if (fileInputRef.current) fileInputRef.current.value = '';
            return;
        }

        setLogoState({
            logo_url: URL.createObjectURL(file),
            file_name: file.name,
            file_size: formatFileSize(file.size),
        });
        setHasCustomImage(true);
        setStatusFeedback('Foto / Logo Berhasil Diubah.');
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleDeletePhoto = () => {
        if (isSaving) return;
        setErrorMessage('');
        setLogoState({ logo_url: null, file_name: '', file_size: '' });
        setHasCustomImage(false);
        setStatusFeedback('Foto profil berhasil dihapus.');
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSaveChanges = (e: React.FormEvent) => {
        e.preventDefault();
        if (errorMessage || isSaving) return;
        setIsSaving(true);

        setTimeout(() => {
            if (typeof window !== 'undefined') {
                const savedRaw = localStorage.getItem('sliku_business_profile');
                let nextProfile: Record<string, unknown> = { nama_usaha: storeName };
                if (savedRaw) {
                    try {
                        nextProfile = { ...JSON.parse(savedRaw), nama_usaha: storeName };
                    } catch {
                        // Gunakan default
                    }
                }
                nextProfile.logo_url = logoState.logo_url;
                nextProfile.logo_file_name = logoState.file_name || null;
                nextProfile.logo_file_size = logoState.file_size || null;
                nextProfile.updated_at = new Date().toISOString();
                localStorage.setItem('sliku_business_profile', JSON.stringify(nextProfile));
            }
            setIsSaving(false);
            router.push('/profil-usaha');
        }, 350);
    };

    return (
        <div className="flex-1 flex flex-col min-w-0 bg-[#FAF8EF] text-[#10343E] relative overflow-x-hidden">
            <header className="h-20 bg-[#FAF8EF] border-b border-[#EAE6D7] px-5 sm:px-8 flex items-center justify-between shrink-0 sticky top-0 z-30">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={onOpenMobileSidebar}
                        aria-label="Buka menu navigasi"
                        className="lg:hidden p-2 rounded-xl border border-[#DCD7C6] text-[#0B3844] hover:bg-black/5"
                    >
                        ☰
                    </button>
                    <h1 className="text-2xl font-extrabold text-[#0B3844] tracking-tight">Profil Usaha</h1>
                </div>

                <div className="flex items-center gap-5">
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setShowNotifPopover((prev) => !prev)}
                            aria-label="Notifikasi"
                            className="relative p-2 text-[#0B3844] hover:bg-black/5 rounded-full transition cursor-pointer"
                        >
                            🔔
                            <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-[#FAF8EF]" />
                        </button>

                        {showNotifPopover && (
                            <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-lg border border-[#F0EDE1] p-4 z-40 text-xs">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-bold text-[#0B3844]">Notifikasi</span>
                                    <button type="button" onClick={() => setShowNotifPopover(false)} className="text-[#5A7178] hover:text-[#0B3844] cursor-pointer">
                                        Tutup
                                    </button>
                                </div>
                                <div className="p-2.5 rounded-xl bg-[#FAF8EF] text-[#5A7178]">
                                    <p className="font-semibold text-[#0B3844]">Logo &amp; Foto Usaha</p>
                                    <p className="mt-0.5">Unggah gambar JPG atau PNG maksimal 2 MB untuk tampilan Paspor SLIKU.</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="h-6 w-px bg-[#DCD7C6]" />
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0B3844]">
                        <span>{storeName}</span>
                        <span>▾</span>
                    </div>
                </div>
            </header>

            <section className="relative bg-[#F6F4E1] px-5 sm:px-8 pt-6 pb-16 overflow-hidden">
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: 'radial-gradient(circle at 82% 85%, rgba(134, 180, 132, 0.35) 0%, transparent 55%)' }}
                />
                <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start md:items-end justify-between">
                    <div className="z-10 max-w-2xl">
                        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#5A7178] mb-3">
                            <Link href="/dashboard" className="hover:text-[#0B3844] transition-colors">Beranda</Link>
                            <span>›</span>
                            <Link href="/profil-usaha" className="hover:text-[#0B3844] transition-colors">Profil Usaha</Link>
                        </nav>
                        <h2 className="text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight">
                            Foto Profil &amp; Logo Usaha
                        </h2>
                        <p className="text-[#5A7178] text-sm sm:text-base mt-1.5 font-medium">
                            Perbarui foto profil atau logo usahamu agar Paspor SLIKU terlihat lebih profesional.
                        </p>
                    </div>

                    <div className="hidden md:flex items-end justify-end relative z-10 -mb-14 pr-6 pointer-events-none select-none">
                        <img
                            src="/images/ciku-profil.png"
                            alt="Maskot Ciku SLIKU"
                            onError={(e) => {
                                const target = e.currentTarget;
                                if (target.src.endsWith('/images/ciku-profil.png')) target.src = '/images/ciku-dashboard.png';
                                else if (target.src.endsWith('/images/ciku-dashboard.png')) target.src = '/images/ciku-login.png';
                            }}
                            className="w-48 h-48 object-contain drop-shadow-sm"
                        />
                    </div>
                </div>
            </section>

            <main className="px-5 sm:px-8 -mt-8 pb-12 z-20 relative">
                <form onSubmit={handleSaveChanges} className="max-w-6xl mx-auto" noValidate>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                        onChange={(e) => handleSelectPhoto(e.target.files?.[0])}
                        className="hidden"
                    />

                    {errorMessage && (
                        <div role="alert" className="mb-6 rounded-2xl bg-[#FDE8E5] border border-[#B93829]/30 px-5 py-3.5 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#B93829]">
                            <span>⚠️</span>
                            <span>{errorMessage}</span>
                        </div>
                    )}

                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1]">
                        <div className="flex items-center gap-3 mb-7">
                            <div className="w-10 h-10 rounded-xl bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] shrink-0">
                                <StoreIcon className="w-5 h-5" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-[#0B3844]">Foto Profil / Logo Usaha</h3>
                        </div>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
                            <div className="relative shrink-0">
                                <button
                                    type="button"
                                    onClick={openFilePicker}
                                    aria-label="Unggah atau ubah foto profil usaha"
                                    className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#FBF1D3] border-4 border-[#F4ECD4] flex items-center justify-center overflow-hidden shadow-2xs cursor-pointer"
                                >
                                    {logoState.logo_url ? (
                                        <img src={logoState.logo_url} alt={`Logo ${storeName}`} className="w-full h-full object-cover" />
                                    ) : (
                                        <StoreIcon className="w-14 h-14 text-[#0B3844]" />
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={openFilePicker}
                                    aria-label="Pilih foto baru"
                                    className="w-10 h-10 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white border-2 border-white flex items-center justify-center shadow-sm transition cursor-pointer absolute bottom-0.5 right-0.5 text-sm"
                                >
                                    📷
                                </button>
                            </div>

                            <div className="flex-1 min-w-0">
                                <h4 className="text-xl sm:text-2xl font-extrabold text-[#0B3844] truncate">{storeName}</h4>
                                <p className="text-sm font-semibold text-[#5A7178] mt-1">
                                    {hasCustomImage ? 'Logo usaha saat ini' : 'Menggunakan avatar bawaan (default)'}
                                </p>
                                <p className="text-xs sm:text-sm text-[#6B7E84] mt-0.5">
                                    Gunakan foto yang jelas agar usaha mudah dikenali.
                                </p>

                                <div className="mt-4 flex flex-wrap items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={openFilePicker}
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#C6D1CC] bg-white hover:bg-[#F5F8F6] text-[#0B3844] text-xs sm:text-sm font-bold transition cursor-pointer"
                                    >
                                        <span>⬆ Ubah Foto</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleDeletePhoto}
                                        disabled={!hasCustomImage && !logoState.logo_url}
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#C6D1CC] bg-white hover:bg-[#FDE8E5]/50 disabled:opacity-45 text-[#0B3844] hover:text-[#B93829] text-xs sm:text-sm font-bold transition cursor-pointer"
                                    >
                                        <span>🗑 Hapus Foto</span>
                                    </button>
                                </div>

                                <p className="mt-3 text-xs text-[#5A7178]">ⓘ Format JPG atau PNG • Maks. 2 MB</p>
                            </div>
                        </div>

                        <hr className="my-6 border-[#ECE9DC]" />

                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-3.5 min-w-0">
                                {logoState.logo_url ? (
                                    <img src={logoState.logo_url} alt={logoState.file_name || 'Preview'} className="w-12 h-12 rounded-xl object-cover border border-[#E5DEC9] shrink-0" />
                                ) : (
                                    <div className="w-12 h-12 rounded-xl bg-[#F7E8BA] flex items-center justify-center text-[#0B3844] shrink-0">
                                        <StoreIcon className="w-6 h-6" />
                                    </div>
                                )}
                                <div className="min-w-0">
                                    <p className="text-sm font-bold text-[#0B3844] truncate">
                                        {hasCustomImage ? logoState.file_name || 'logo-warung.jpg' : 'Belum ada file foto (Avatar default aktif)'}
                                    </p>
                                    <p className="text-xs text-[#5A7178] mt-0.5">{hasCustomImage ? logoState.file_size || '1,4 MB' : '0 KB'}</p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={openFilePicker}
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#C6D1CC] bg-white hover:bg-[#F5F8F6] text-[#0B3844] text-xs sm:text-sm font-bold transition cursor-pointer"
                            >
                                <span>↻ Ganti Foto</span>
                            </button>
                        </div>

                        <div role="status" className="mt-6 rounded-2xl bg-[#EEF5E6] px-4 py-3.5 flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#2E5A36]">
                            <span className="w-5 h-5 rounded-full bg-[#4E9A51] text-white inline-flex items-center justify-center text-xs font-bold shrink-0">✓</span>
                            <span>{statusFeedback}</span>
                        </div>
                    </div>

                    <div className="mt-6 flex items-center justify-end gap-3.5">
                        <button
                            type="button"
                            onClick={() => router.push('/profil-usaha')}
                            className="min-w-[130px] py-3 px-7 rounded-full border border-[#0B3844]/40 bg-[#FAF8EF] hover:bg-[#EFECE0] text-[#0B3844] text-sm font-bold transition cursor-pointer"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={isSaving || Boolean(errorMessage)}
                            className="min-w-[205px] py-3 px-7 rounded-full bg-[#0B3844] hover:bg-[#082A33] disabled:opacity-60 text-white text-sm font-bold transition shadow-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <span>{isSaving ? 'Menyimpan...' : 'Simpan Perubahan ›'}</span>
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
}