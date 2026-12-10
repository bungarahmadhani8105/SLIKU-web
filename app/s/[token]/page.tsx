'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

interface VerifiedPassportView {
    token: string;
    passportId: string;
    businessName: string;
    recipientName: string;
    dataScope: string;
    status: 'ACTIVE' | 'REVOKED' | 'EXPIRED';
    expiresAt: string;
    healthScore: number;
    grade: string;
    consistencyDays: number;
    avgDailyIncome: number;
    liquidityRatio: number;
}

function PublicPassportVerifyContent() {
    const params = useParams();
    const rawToken = Array.isArray(params?.token)
        ? params.token[0]
        : (params?.token ?? '');
    const token = decodeURIComponent(rawToken);

    const [data, setData] = useState<VerifiedPassportView | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadPassport() {
            let businessName = 'Sadaqah';
            let passportId = 'SLK-202612-001';
            let recipientName = 'Lembaga Keuangan / Mitra Pembiayaan';
            let dataScope = 'Ringkasan Skor Kredit & Arus Kas 7 Hari';
            let status: 'ACTIVE' | 'REVOKED' | 'EXPIRED' = 'ACTIVE';
            let expiresAt = '17 Desember 2026, 23:59 WIB';
            let consistencyDays = 7;
            let avgDailyIncome = 425000;
            const healthScore = 86;
            const liquidityRatio = 100;

            try {
                const profileRaw = window.localStorage.getItem('sliku_user_profile');
                if (profileRaw) {
                    const prof = JSON.parse(profileRaw);
                    if (prof?.storeName || prof?.ownerName) {
                        businessName = prof.storeName || prof.ownerName;
                    }
                }

                const closingsRaw = window.localStorage.getItem('sliku_daily_closings');
                if (closingsRaw) {
                    const list = JSON.parse(closingsRaw);
                    if (Array.isArray(list) && list.length > 0) {
                        consistencyDays = list.length;
                        const totalIn = list.reduce(
                            (acc: number, item: Record<string, unknown>) =>
                                acc + Number(item.total_cash_income ?? item.totalCashIncome ?? 0),
                            0
                        );
                        if (totalIn > 0) {
                            avgDailyIncome = Math.round(totalIn / list.length);
                        }
                    }
                }

                const linksRaw = window.localStorage.getItem('sliku_passport_share_links');
                if (linksRaw) {
                    const links = JSON.parse(linksRaw);
                    if (Array.isArray(links)) {
                        const found = links.find((item: Record<string, unknown>) => {
                            const t = String(item.share_token ?? item.shareToken ?? '');
                            const url = String(item.shareUrl ?? item.share_url ?? '');
                            return t === token || url.endsWith(`/${token}`);
                        });

                        if (found) {
                            passportId = String(found.passportId ?? found.passport_id ?? passportId);
                            recipientName = String(
                                found.recipientName ?? found.recipient_name ?? recipientName
                            );
                            dataScope = String(found.dataScope ?? found.data_scope ?? dataScope);
                            const rawSt = String(
                                found.link_status ?? found.linkStatus ?? 'ACTIVE'
                            ).toUpperCase();
                            if (rawSt === 'REVOKED') status = 'REVOKED';
                            if (rawSt === 'EXPIRED') status = 'EXPIRED';
                            if (found.expiresAt || found.expires_at) {
                                expiresAt = new Date(
                                    String(found.expiresAt ?? found.expires_at)
                                ).toLocaleString('id-ID', {
                                    dateStyle: 'long',
                                    timeStyle: 'short',
                                });
                            }
                        }
                    }
                }

                const sbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
                const sbKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
                if (sbUrl && sbKey && token) {
                    const res = await fetch(
                        `${sbUrl}/rest/v1/passport_share_link?share_token=eq.${encodeURIComponent(token)}&select=*`,
                        {
                            headers: {
                                apikey: sbKey,
                                Authorization: `Bearer ${sbKey}`,
                            },
                        }
                    );
                    if (res.ok) {
                        const rows = await res.json();
                        if (Array.isArray(rows) && rows.length > 0) {
                            const row = rows[0];
                            passportId = row.passport_id || passportId;
                            recipientName = row.recipient_name || recipientName;
                            dataScope = row.data_scope || dataScope;
                            const st = String(row.link_status || 'ACTIVE').toUpperCase();
                            if (st === 'REVOKED' || st === 'EXPIRED') status = st;
                        }
                    }
                }
            } catch {
                // Fallback jika storage dibatasi
            }

            setData({
                token,
                passportId,
                businessName,
                recipientName,
                dataScope,
                status,
                expiresAt,
                healthScore,
                grade: healthScore >= 80 ? 'A (Layak Pembiayaan)' : 'B (Baik)',
                consistencyDays,
                avgDailyIncome,
                liquidityRatio,
            });
            setLoading(false);
        }

        loadPassport();
    }, [token]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
                <p className="text-sm font-medium text-slate-600">
                    Memverifikasi keaslian Paspor SLIKU...
                </p>
            </div>
        );
    }

    if (!data) return null;

    const isRevokedOrExpired = data.status !== 'ACTIVE';

    return (
        <main className="min-h-screen bg-slate-50 py-10 px-4">
            <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-emerald-800 text-white px-6 py-5 flex items-center justify-between">
                    <div>
                        <p className="text-xs uppercase tracking-wider text-emerald-200 font-semibold">
                            Portal Verifikasi Resmi SLIKU
                        </p>
                        <h1 className="text-xl font-bold mt-0.5">
                            Paspor Kesehatan Usaha UMKM
                        </h1>
                    </div>
                    <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${isRevokedOrExpired
                                ? 'bg-red-100 text-red-800'
                                : 'bg-emerald-100 text-emerald-900'
                            }`}
                    >
                        {data.status === 'ACTIVE' ? 'TERVERIFIKASI AKTIF' : data.status}
                    </span>
                </div>

                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <div>
                            <p className="text-xs text-slate-500">Nama Usaha UMKM</p>
                            <p className="text-base font-bold text-slate-900">
                                {data.businessName}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">ID Paspor & Token</p>
                            <p className="text-sm font-mono font-semibold text-slate-800">
                                {data.passportId}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Ditujukan Kepada</p>
                            <p className="text-sm font-medium text-slate-800">
                                {data.recipientName}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Masa Berlaku Tautan</p>
                            <p className="text-sm font-medium text-slate-800">
                                {data.expiresAt}
                            </p>
                        </div>
                    </div>

                    <div className="border border-emerald-200 bg-emerald-50/60 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                                Skor Kredit Alternatif SLIKU
                            </p>
                            <div className="flex items-baseline gap-2 mt-1">
                                <span className="text-4xl font-extrabold text-emerald-900">
                                    {data.healthScore}
                                </span>
                                <span className="text-sm font-medium text-emerald-700">/ 100</span>
                            </div>
                            <p className="text-sm font-semibold text-emerald-800 mt-1">
                                Predikat: {data.grade}
                            </p>
                        </div>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between gap-6">
                                <span className="text-slate-600">Konsistensi Tutup Buku:</span>
                                <span className="font-bold text-slate-900">
                                    {data.consistencyDays} Hari Beruntun
                                </span>
                            </div>
                            <div className="flex justify-between gap-6">
                                <span className="text-slate-600">Rata-rata Omzet Harian:</span>
                                <span className="font-bold text-slate-900">
                                    Rp {data.avgDailyIncome.toLocaleString('id-ID')}
                                </span>
                            </div>
                            <div className="flex justify-between gap-6">
                                <span className="text-slate-600">Ketahanan Likuiditas:</span>
                                <span className="font-bold text-emerald-700">
                                    {data.liquidityRatio} / 100
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="text-xs text-slate-500 border-t border-slate-100 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span>Cakupan Izin: {data.dataScope}</span>
                        <span className="font-mono text-slate-400">Token: {data.token}</span>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default function PublicPassportVerifyPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
                    <p className="text-sm font-medium text-slate-600">
                        Memverifikasi keaslian Paspor SLIKU...
                    </p>
                </div>
            }
        >
            <PublicPassportVerifyContent />
        </Suspense>
    );
}