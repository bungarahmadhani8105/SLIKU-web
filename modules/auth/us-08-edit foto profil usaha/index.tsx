'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    Sidebar,
    DashboardMenuKey,
} from '../us-05a-dashboard/components/Sidebar';
import { EditFotoProfilForm } from './components/EditFotoProfilForm';

export default function EditFotoProfilModule() {
    const router = useRouter();
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [storeName, setStoreName] = useState('Warung Maju');
    const [pendingFeatureModal, setPendingFeatureModal] = useState<string | null>(
        null
    );
    const [isCheckingSession, setIsCheckingSession] = useState(true);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const isLoggedOut = localStorage.getItem('sliku_logged_out') === 'true';
        if (isLoggedOut) {
            router.replace('/login');
            return;
        }

        const savedProfile = localStorage.getItem('sliku_business_profile');
        if (savedProfile) {
            try {
                const parsed = JSON.parse(savedProfile);
                if (parsed?.nama_usaha) {
                    setStoreName(parsed.nama_usaha);
                }
            } catch {
                // Abaikan
            }
        }

        setIsCheckingSession(false);
    }, [router]);

    const handleNavigateMenu = (
        menu: DashboardMenuKey,
        featureTitle?: string
    ) => {
        if (menu === 'beranda') {
            router.push('/dashboard');
            return;
        }

        if (menu === 'profil-usaha') {
            router.push('/profil-usaha');
            return;
        }

        const defaultLabels: Record<
            Exclude<DashboardMenuKey, 'beranda' | 'profil-usaha'>,
            string
        > = {
            'daily-closing': 'US-09: Daily Closing',
            riwayat: 'Riwayat Transaksi',
            'credit-scoring': 'Credit Scoring UMKM',
        };

        setPendingFeatureModal(featureTitle || defaultLabels[menu]);
    };

    if (isCheckingSession) {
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
                storeName={storeName}
                isMobileOpen={isMobileOpen}
                onCloseMobile={() => setIsMobileOpen(false)}
            />

            <EditFotoProfilForm
                onNavigateMenu={handleNavigateMenu}
                onOpenMobileSidebar={() => setIsMobileOpen(true)}
                onStoreNameUpdated={(updatedName) => setStoreName(updatedName)}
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
                            Kembali ke Foto Profil &amp; Logo Usaha
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}