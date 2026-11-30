'use client';

import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardMenuKey } from '../../us-05a-dashboard/components/Sidebar';
import { getLocalTodayYmd } from '../../../../shared/utils/dailyClosingStorage';

const subscribeNoop = () => () => { };

function readEditModeFlag(): boolean {
    if (typeof window === 'undefined') return false;
    return window.location.search.includes('mode=edit');
}

function readClosingsRaw(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('sliku_daily_closings');
}

interface DailyClosingFormProps {
    onNavigateMenu: (menu: DashboardMenuKey, featureTitle?: string) => void;
    onOpenMobileSidebar: () => void;
}

interface DailyClosingRecord {
    id: string;
    user_id: string;
    tanggal_pencatatan: string;
    kas_awal: number;
    pemasukan: number;
    pengeluaran: number;
    kas_akhir_aktual: number;
    selisih: number;
    catatan: string | null;
    confidence_level?: 'V1' | 'V2' | 'V3' | 'V4';
    closing_status?: 'DRAFT' | 'CLOSED';
    created_at: string;
}

interface CalculationOutcome {
    perkiraanKasAkhir: number;
    kasAkhirAktual: number;
    selisih: number;
    isBalance: boolean;
}

function formatRupiahDigits(rawDigits: string): string {
    if (!rawDigits) return '';
    const num = Number(rawDigits);
    if (Number.isNaN(num)) return '';
    return num.toLocaleString('id-ID');
}

function formatTodayLabelId(ymd: string): string {
    const parts = ymd.split('-').map(Number);
    if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return ymd;
    const localDate = new Date(parts[0], parts[1] - 1, parts[2]);
    return new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(localDate);
}

export function DailyClosingForm({
    onOpenMobileSidebar,
}: DailyClosingFormProps) {
    const router = useRouter();

    const [storeName, setStoreName] = useState('Warung Maju');
    const isEditMode = useSyncExternalStore(subscribeNoop, readEditModeFlag, () => false);
    const rawClosings = useSyncExternalStore(subscribeNoop, readClosingsRaw, () => null);
    const todayYmd = useSyncExternalStore(subscribeNoop, getLocalTodayYmd, () => '');

    const draftToEdit = useMemo<DailyClosingRecord | null>(() => {
        if (!isEditMode || !rawClosings) return null;
        try {
            const parsed: unknown = JSON.parse(rawClosings);
            if (!Array.isArray(parsed) || parsed.length === 0) return null;
            const first = parsed[0] as DailyClosingRecord;
            if (first && first.closing_status !== 'CLOSED') return first;
            return null;
        } catch {
            return null;
        }
    }, [isEditMode, rawClosings]);

    const [kasAwalDraft, setKasAwalDraft] = useState<string | null>(null);
    const [pemasukanDraft, setPemasukanDraft] = useState<string | null>(null);
    const [pengeluaranDraft, setPengeluaranDraft] = useState<string | null>(null);
    const [kasAkhirAktualDraft, setKasAkhirAktualDraft] = useState<string | null>(null);

    const kasAwal = kasAwalDraft !== null ? kasAwalDraft : (draftToEdit ? String(draftToEdit.kas_awal) : '');
    const pemasukan = pemasukanDraft !== null ? pemasukanDraft : (draftToEdit ? String(draftToEdit.pemasukan) : '');
    const pengeluaran = pengeluaranDraft !== null ? pengeluaranDraft : (draftToEdit ? String(draftToEdit.pengeluaran) : '');
    const kasAkhirAktual = kasAkhirAktualDraft !== null ? kasAkhirAktualDraft : (draftToEdit ? String(draftToEdit.kas_akhir_aktual) : '');

    const [nonDigitAlert, setNonDigitAlert] = useState('');
    const [formError, setFormError] = useState('');
    const [calculation, setCalculation] = useState<CalculationOutcome | null>(null);
    const [catatanSelisihDraft, setCatatanSelisihDraft] = useState<string | null>(null);
    const catatanSelisih = catatanSelisihDraft !== null ? catatanSelisihDraft : (draftToEdit?.catatan || '');
    const [isSaving, setIsSaving] = useState(false);
    const [successBanner, setSuccessBanner] = useState('');
    const [showNotifPopover, setShowNotifPopover] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const savedProfile = localStorage.getItem('sliku_business_profile');
        if (savedProfile) {
            try {
                const parsed = JSON.parse(savedProfile);
                if (parsed?.nama_usaha) setStoreName(parsed.nama_usaha);
            } catch {
                // Abaikan jika JSON tidak valid
            }
        }
    }, []);

    const handleNumericInput = (
        rawValue: string,
        setter: React.Dispatch<React.SetStateAction<string | null>>
    ) => {
        const hasNonDigit = /[^\d.]/.test(rawValue);
        if (hasNonDigit) {
            setNonDigitAlert('Input hanya menerima format angka.');
        } else if (nonDigitAlert) {
            setNonDigitAlert('');
        }

        const digitsOnly = rawValue.replace(/\D/g, '');
        const normalized = digitsOnly.replace(/^0+(?=\d)/, '');
        setter(normalized);

        if (formError) setFormError('');
        if (calculation) setCalculation(null);
    };

    const persistDailyClosing = (outcome: CalculationOutcome, noteText: string) => {
        setIsSaving(true);

        setTimeout(() => {
            if (typeof window !== 'undefined') {
                const existingRaw = localStorage.getItem('sliku_daily_closings');
                let list: DailyClosingRecord[] = [];
                if (existingRaw) {
                    try {
                        const parsed = JSON.parse(existingRaw);
                        if (Array.isArray(parsed)) list = parsed;
                    } catch {
                        list = [];
                    }
                }

                const now = new Date();
                const jakartaTodayYmd = getLocalTodayYmd();

                if (draftToEdit) {
                    const updatedList = list.map((item) =>
                        item.id === draftToEdit.id
                            ? {
                                ...item,
                                tanggal_pencatatan: jakartaTodayYmd,
                                kas_awal: Number(kasAwal),
                                pemasukan: Number(pemasukan),
                                pengeluaran: Number(pengeluaran),
                                kas_akhir_aktual: outcome.kasAkhirAktual,
                                selisih: outcome.selisih,
                                catatan: noteText.trim() ? noteText.trim() : null,
                            }
                            : item
                    );
                    localStorage.setItem(
                        'sliku_daily_closings',
                        JSON.stringify(updatedList)
                    );
                } else {
                    const newRecord: DailyClosingRecord = {
                        id: `dc-${Date.now()}`,
                        user_id: 'umkm-warung-maju',
                        tanggal_pencatatan: jakartaTodayYmd,
                        kas_awal: Number(kasAwal),
                        pemasukan: Number(pemasukan),
                        pengeluaran: Number(pengeluaran),
                        kas_akhir_aktual: outcome.kasAkhirAktual,
                        selisih: outcome.selisih,
                        catatan: noteText.trim() ? noteText.trim() : null,
                        confidence_level: 'V1',
                        closing_status: 'DRAFT',
                        created_at: now.toISOString(),
                    };

                    localStorage.setItem(
                        'sliku_daily_closings',
                        JSON.stringify([newRecord, ...list])
                    );
                }
            }

            setIsSaving(false);
            setSuccessBanner(
                outcome.isBalance
                    ? 'Saldo Balance / Sesuai — Melanjutkan ke konfirmasi rekonsiliasi...'
                    : 'Rekap Daily Closing disimpan — Melanjutkan ke konfirmasi rekonsiliasi...'
            );

            setTimeout(() => {
                router.push('/daily-closing/konfirmasi-rekonsiliasi');
            }, 1000);
        }, 400);
    };

    const handleCalculateAndSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isSaving || successBanner) return;

        setFormError('');
        setNonDigitAlert('');

        if (
            kasAwal === '' ||
            pemasukan === '' ||
            pengeluaran === '' ||
            kasAkhirAktual === ''
        ) {
            setFormError('Semua 4 angka utama wajib diisi sebelum menyimpan rekap.');
            return;
        }

        const numKasAwal = Number(kasAwal);
        const numPemasukan = Number(pemasukan);
        const numPengeluaran = Number(pengeluaran);
        const numKasAktual = Number(kasAkhirAktual);

        const perkiraanKasAkhir = numKasAwal + numPemasukan - numPengeluaran;
        const selisih = numKasAktual - perkiraanKasAkhir;
        const isBalance = selisih === 0;

        const outcome: CalculationOutcome = {
            perkiraanKasAkhir,
            kasAkhirAktual: numKasAktual,
            selisih,
            isBalance,
        };

        setCalculation(outcome);

        if (isBalance) {
            persistDailyClosing(outcome, '');
        }
    };

    const nominalFields = [
        {
            id: 'kas-awal',
            label: 'Kas Awal',
            subtitle: 'Saldo kas sebelum mulai berjualan',
            value: kasAwal,
            setter: setKasAwalDraft,
            icon: '🪙',
        },
        {
            id: 'pemasukan',
            label: 'Pemasukan',
            subtitle: 'Total penjualan tunai dan QRIS hari ini',
            value: pemasukan,
            setter: setPemasukanDraft,
            icon: '🛒',
        },
        {
            id: 'pengeluaran',
            label: 'Pengeluaran',
            subtitle: 'Total uang yang keluar hari ini',
            value: pengeluaran,
            setter: setPengeluaranDraft,
            icon: '🧾',
        },
        {
            id: 'kas-akhir-aktual',
            label: 'Kas Akhir Aktual',
            subtitle: 'Uang fisik dan saldo rekening saat tutup',
            value: kasAkhirAktual,
            setter: setKasAkhirAktualDraft,
            icon: '👛',
        },
    ];

    const isDiffStep = calculation !== null && !calculation.isBalance;

    return (
        <div className="flex-1 flex flex-col min-w-0 bg-[#FAF8EF] text-[#10343E] relative overflow-x-hidden">
            {/* TOP HEADER */}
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
                    <h1 className="text-2xl font-extrabold text-[#0B3844] tracking-tight">
                        Daily Closing
                    </h1>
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
                                        Tutup Buku Harian
                                    </p>
                                    <p className="mt-0.5">
                                        Catat 4 angka utama setiap tutup toko untuk menjaga skor kredit UMKM.
                                    </p>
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

            {/* HERO BANNER */}
            <section className="relative bg-[#F6F4E1] px-5 sm:px-8 pt-6 pb-16 overflow-hidden">
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            'radial-gradient(circle at 85% 90%, rgba(134, 180, 132, 0.35) 0%, transparent 55%)',
                    }}
                />
                <div className="max-w-6xl mx-auto relative z-10">
                    <nav
                        aria-label="Breadcrumb"
                        className="flex items-center gap-2 text-xs font-semibold text-[#5A7178] mb-3"
                    >
                        <Link
                            href="/dashboard"
                            className="hover:text-[#0B3844] transition-colors"
                        >
                            Beranda
                        </Link>
                        <span>›</span>
                        <span className="text-[#0B3844]">Daily Closing</span>
                    </nav>

                    <h2 className="text-3xl md:text-[34px] font-extrabold text-[#0B3844] tracking-tight">
                        Catat Keuangan Harianmu
                    </h2>
                    <p className="text-[#5A7178] text-sm sm:text-base mt-1.5 font-medium">
                        Masukkan 4 angka utama untuk menutup catatan keuangan hari ini.
                    </p>

                    <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                        {todayYmd && (
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#DCE3CE] text-[#0B3844] text-xs font-bold">
                                <span>📅</span>
                                <span>{formatTodayLabelId(todayYmd)}</span>
                            </div>
                        )}
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8EFE0] text-[#285249] text-xs font-bold">
                            <span>🕒</span>
                            <span>Estimasi waktu &lt; 1 menit</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* MAIN FORM CARD */}
            <main className="px-5 sm:px-8 -mt-8 pb-12 z-20 relative">
                <form
                    onSubmit={handleCalculateAndSubmit}
                    className="max-w-6xl mx-auto"
                    noValidate
                >
                    {successBanner && (
                        <div
                            role="status"
                            className="mb-5 rounded-2xl bg-[#E6F4EA] border border-[#2D6A4F]/30 px-5 py-4 flex items-center gap-3 text-sm font-bold text-[#1E5631]"
                        >
                            <span className="w-6 h-6 rounded-full bg-[#2D6A4F] text-white flex items-center justify-center text-xs shrink-0">
                                ✓
                            </span>
                            <span>{successBanner}</span>
                        </div>
                    )}

                    {(formError || nonDigitAlert) && (
                        <div
                            role="alert"
                            className="mb-5 rounded-2xl bg-[#FDE8E5] border border-[#B93829]/30 px-5 py-3.5 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#B93829]"
                        >
                            <span>⚠️</span>
                            <span>{formError || nonDigitAlert}</span>
                        </div>
                    )}

                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#F0EDE1]">
                        {/* Header Card */}
                        <div className="flex items-center gap-3 mb-7">
                            <div className="w-10 h-10 rounded-xl bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] text-lg shrink-0">
                                🧮
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-[#0B3844]">
                                4 Angka Utama
                            </h3>
                        </div>

                        {/* Grid 2x2 Input Nominal */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {nominalFields.map((field) => (
                                <div key={field.id}>
                                    <div className="flex items-start gap-3 mb-2.5">
                                        <span className="text-xl leading-none mt-0.5 select-none">
                                            {field.icon}
                                        </span>
                                        <div>
                                            <label
                                                htmlFor={field.id}
                                                className="block text-sm sm:text-base font-bold text-[#0B3844]"
                                            >
                                                {field.label}
                                            </label>
                                            <p className="text-xs text-[#5A7178] mt-0.5">
                                                {field.subtitle}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center rounded-2xl border border-[#DCE0D8] bg-[#FAF9F5] focus-within:bg-white focus-within:border-[#0B3844] focus-within:ring-2 focus-within:ring-[#0B3844]/10 px-4 py-3 transition-all">
                                        <span className="text-sm font-bold text-[#0B3844] mr-3 select-none">
                                            Rp
                                        </span>
                                        <input
                                            id={field.id}
                                            type="text"
                                            inputMode="numeric"
                                            value={formatRupiahDigits(field.value)}
                                            onChange={(e) =>
                                                handleNumericInput(e.target.value, field.setter)
                                            }
                                            placeholder="0"
                                            className="w-full text-sm sm:text-base font-semibold text-[#10343E] placeholder:text-[#9AA8AC] bg-transparent outline-none"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Box Ringkasan Perhitungan */}
                        <div className="mt-7 rounded-2xl bg-[#F3F6EA] border border-[#DCE5D2] p-4 sm:p-5">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="flex items-center gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-[#D8F1C4] flex items-center justify-center text-[#0B3844] text-lg shrink-0">
                                        🧮
                                    </div>
                                    <div>
                                        <p className="text-sm sm:text-base font-bold text-[#0B3844]">
                                            Ringkasan Perhitungan
                                        </p>
                                        <p className="text-xs sm:text-sm text-[#49636A] mt-0.5">
                                            Kas Awal + Pemasukan - Pengeluaran
                                        </p>
                                    </div>
                                </div>

                                <div className="hidden md:block h-10 w-px bg-[#D4DEC9]" />

                                <div className="md:text-right">
                                    <p className="text-xs sm:text-sm font-bold text-[#0B3844]">
                                        Perkiraan Kas Akhir:
                                    </p>
                                    {calculation ? (
                                        <p className="text-base sm:text-lg font-extrabold text-[#0B3844] mt-0.5">
                                            Rp {calculation.perkiraanKasAkhir.toLocaleString('id-ID')}
                                        </p>
                                    ) : (
                                        <p className="text-xs sm:text-sm italic text-[#5A7178] mt-0.5">
                                            Akan dihitung setelah data diisi
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Status Balance / Sesuai */}
                            {calculation && calculation.isBalance && (
                                <div className="mt-4 rounded-xl bg-[#E1F3E6] border border-[#4E9A51]/40 px-4 py-3 flex items-center gap-3 text-xs sm:text-sm font-bold text-[#1E5631]">
                                    <span>✅</span>
                                    <span>
                                        Saldo Balance / Sesuai — Kas Akhir Aktual (Rp{' '}
                                        {calculation.kasAkhirAktual.toLocaleString('id-ID')}) sama dengan hasil perhitungan.
                                    </span>
                                </div>
                            )}

                            {/* Peringatan Ada Selisih + Catatan Opsional */}
                            {isDiffStep && calculation && (
                                <div className="mt-4 rounded-xl bg-[#FFF4E5] border border-[#D97706]/40 p-4 space-y-3">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <p className="text-sm font-extrabold text-[#9A3412]">
                                            ⚠️ Ada Selisih Rp
                                            {Math.abs(calculation.selisih).toLocaleString('id-ID')}
                                        </p>
                                        <span className="text-xs font-semibold text-[#9A3412]">
                                            Kas Akhir Aktual: Rp{' '}
                                            {calculation.kasAkhirAktual.toLocaleString('id-ID')} (
                                            {calculation.selisih < 0 ? 'Kurang' : 'Lebih'})
                                        </span>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="catatan-selisih"
                                            className="block text-xs font-bold text-[#0B3844] mb-1.5"
                                        >
                                            Catatan Selisih (Opsional)
                                        </label>
                                        <textarea
                                            id="catatan-selisih"
                                            rows={2}
                                            value={catatanSelisih}
                                            onChange={(e) => setCatatanSelisihDraft(e.target.value)}
                                            placeholder="Contoh: Selisih kembalian tunai atau biaya parkir kurir..."
                                            className="w-full rounded-xl border border-[#DCE0D8] bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#10343E] outline-none focus:border-[#0B3844]"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Info Catatan Bawah */}
                        <div className="mt-5 flex items-center gap-2 text-xs sm:text-sm text-[#3E5860]">
                            <span className="w-4 h-4 rounded-full border border-[#0B3844] text-[#0B3844] inline-flex items-center justify-center text-[10px] font-bold shrink-0">
                                i
                            </span>
                            <span>
                                Jika terdapat selisih, kamu dapat menambahkan catatan sebelum menyimpan.
                            </span>
                        </div>

                        {/* Pintasan ke US-10: Unggah Bukti & Simulasi OCR */}
                        <div className="mt-5 rounded-2xl bg-[#EFF4E3] border border-[#DCE3CE] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-[#0B3844]">
                                <span className="text-base shrink-0">🧾</span>
                                <span>
                                    Punya foto nota transaksi? Lampirkan melalui simulasi OCR untuk menaikkan Data Confidence menjadi <strong>V2</strong>.
                                </span>
                            </div>
                            <Link
                                href="/daily-closing/unggah-bukti"
                                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full border border-[#0B3844]/40 bg-white hover:bg-[#FAF8EF] text-[#0B3844] text-xs font-bold transition shrink-0 whitespace-nowrap"
                            >
                                <span>Unggah Foto Nota ›</span>
                            </Link>
                        </div>
                    </div>

                    {/* BARIS TOMBOL AKSI BAWAH */}
                    <div className="mt-6 flex items-center justify-end gap-3.5">
                        {isDiffStep && calculation ? (
                            <>
                                <button
                                    type="button"
                                    onClick={() => setCalculation(null)}
                                    disabled={isSaving}
                                    className="min-w-[155px] py-3 px-6 rounded-full border border-[#0B3844]/40 bg-[#FAF8EF] hover:bg-[#EFECE0] text-[#0B3844] text-sm font-bold transition cursor-pointer"
                                >
                                    Perbaiki Angka
                                </button>
                                <button
                                    type="button"
                                    onClick={() => persistDailyClosing(calculation, catatanSelisih)}
                                    disabled={isSaving}
                                    className="min-w-[195px] py-3 px-7 rounded-full bg-[#0B3844] hover:bg-[#082A33] disabled:opacity-60 text-white text-sm font-bold transition shadow-sm cursor-pointer"
                                >
                                    {isSaving ? 'Menyimpan...' : 'Konfirmasi Simpan ›'}
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    type="button"
                                    onClick={() => router.push('/dashboard')}
                                    className="min-w-[130px] py-3 px-7 rounded-full border border-[#0B3844]/40 bg-[#FAF8EF] hover:bg-[#EFECE0] text-[#0B3844] text-sm font-bold transition cursor-pointer"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSaving || Boolean(successBanner)}
                                    className="min-w-[195px] py-3 px-7 rounded-full bg-[#0B3844] hover:bg-[#082A33] disabled:opacity-60 text-white text-sm font-bold transition shadow-sm cursor-pointer"
                                >
                                    {isSaving ? 'Menyimpan...' : 'Simpan Rekap ›'}
                                </button>
                            </>
                        )}
                    </div>
                </form>
            </main>
        </div>
    );
}