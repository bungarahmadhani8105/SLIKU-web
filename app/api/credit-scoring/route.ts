import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

function getSupabaseAdmin() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey =
        process.env.SUPABASE_SERVICE_ROLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !serviceKey) {
        throw new Error('Konfigurasi Supabase URL / Key belum tersedia.');
    }

    return createClient(url, serviceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
    });
}

function clamp(v: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, v));
}

function getTodayYmdWib(): string {
    return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).format(new Date());
}

function addDaysYmd(ymd: string, days: number): string {
    const [y, m, d] = ymd.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    dt.setUTCDate(dt.getUTCDate() + days);
    return dt.toISOString().slice(0, 10);
}

function mapGrade(score: number): { code: string; label: string } {
    if (score >= 800) return { code: 'A', label: 'Sangat Sehat' };
    if (score >= 650) return { code: 'B', label: 'Sehat' };
    if (score >= 500) return { code: 'C', label: 'Cukup Sehat' };
    if (score >= 350) return { code: 'D', label: 'Perlu Perhatian' };
    return { code: 'E', label: 'Rentan' };
}

function makeShortId(prefix: string, seed: string): string {
    const clean = seed.replace(/[^a-zA-Z0-9]/g, '').slice(0, 24);
    return `${prefix}_${clean}`.slice(0, 36);
}

interface DailyClosingRow {
    closing_id: string;
    merchant_id: string;
    closing_date: string;
    total_cash_income: number | null;
    total_cash_expense: number | null;
    actual_closing_balance: number | null;
    variance_amount: number | null;
    is_matched: boolean | null;
    closing_status: string | null;
    confidence_level_achieved: string | null;
    locked_at: string | null;
    created_at: string | null;
}

async function resolveMerchantForUser(
    supabase: ReturnType<typeof getSupabaseAdmin>,
    userId: string
) {
    const { data: merchant, error: fetchError } = await supabase
        .from('merchant')
        .select('merchant_id, user_id, business_name, highest_confidence_level')
        .eq('user_id', userId)
        .limit(1)
        .maybeSingle();

    if (fetchError) {
        throw new Error(`Gagal membaca data merchant: ${fetchError.message}`);
    }

    if (merchant) return merchant;

    const newMerchantId = makeShortId('mrc', userId);
    const { data: created, error: createError } = await supabase
        .from('merchant')
        .upsert(
            {
                merchant_id: newMerchantId,
                user_id: userId,
                business_name: 'Usaha SLIKU',
                highest_confidence_level: 'V1',
            },
            { onConflict: 'merchant_id' }
        )
        .select('merchant_id, user_id, business_name, highest_confidence_level')
        .single();

    if (createError) {
        throw new Error(`Gagal membuat data merchant: ${createError.message}`);
    }

    return created;
}

async function syncCreditScoringToSupabase(
    supabase: ReturnType<typeof getSupabaseAdmin>,
    userId: string,
    customReceiptTarget?: number
) {
    const merchant = await resolveMerchantForUser(supabase, userId);
    if (!merchant) {
        throw new Error('Data merchant tidak ditemukan.');
    }
    const merchantId = String(merchant.merchant_id);

    // 1. Ambil sumber digital aktif, daily_closing CLOSED, dan evidence_receipt
    const [sourcesRes, closingsRes, receiptsRes, existingPlanRes] =
        await Promise.all([
            supabase
                .from('digital_data_source')
                .select('*')
                .eq('merchant_id', merchantId),
            supabase
                .from('daily_closing')
                .select('*')
                .eq('merchant_id', merchantId)
                .eq('closing_status', 'CLOSED')
                .order('closing_date', { ascending: false }),
            supabase
                .from('evidence_receipt')
                .select('receipt_id, closing_id, is_user_confirmed')
                .eq('merchant_id', merchantId),
            supabase
                .from('improvement_plan')
                .select('*')
                .eq('merchant_id', merchantId)
                .order('created_at', { ascending: false })
                .limit(1)
                .maybeSingle(),
        ]);

    const sources = sourcesRes.data ?? [];
    const activeSources = sources.filter(
        (s: Record<string, unknown>) =>
            String(s.connections_status ?? s.connection_status ?? '').toUpperCase() ===
            'ACTIVE'
    );

    const closings = (closingsRes.data ?? []) as DailyClosingRow[];
    const receipts = receiptsRes.data ?? [];
    const confirmedReceiptsCount = receipts.filter(
        (r: Record<string, unknown>) => r.is_user_confirmed !== false
    ).length;

    const v2ClosingsCount = closings.filter(
        (c) => String(c.confidence_level_achieved ?? '').toUpperCase() === 'V2'
    ).length;
    const totalReceiptEvidence = Math.max(
        confirmedReceiptsCount,
        v2ClosingsCount
    );

    // 2. Hitung confidence level V1/V2/V3 & ladder C1-C4
    let confidenceLevel: 'V1' | 'V2' | 'V3' = 'V1';
    let confidenceLabel = 'Catatan Mandiri';
    if (activeSources.length > 0) {
        confidenceLevel = 'V3';
        confidenceLabel = 'Terverifikasi';
    } else if (totalReceiptEvidence > 0) {
        confidenceLevel = 'V2';
        confidenceLabel = 'Dengan Bukti Nota';
    }

    const uniqueClosedDays = new Set(closings.map((c) => c.closing_date)).size;
    let confidenceLadder: 'C1' | 'C2' | 'C3' | 'C4' = 'C1';
    if (confidenceLevel === 'V3') {
        confidenceLadder =
            (activeSources.length >= 1 &&
                totalReceiptEvidence > 0 &&
                uniqueClosedDays >= 7) ||
                (activeSources.length >= 2 && uniqueClosedDays >= 2)
                ? 'C4'
                : 'C3';
    } else if (confidenceLevel === 'V2') {
        confidenceLadder = 'C2';
    }

    // Update highest_confidence_level di tabel merchant
    const { error: merchantUpdateError } = await supabase
        .from('merchant')
        .update({ highest_confidence_level: confidenceLevel })
        .eq('merchant_id', merchantId);

    if (merchantUpdateError) {
        throw new Error(
            `Gagal memperbarui tabel merchant: ${merchantUpdateError.message}`
        );
    }

    // 3. Hitung 5 faktor skor (sinkron dengan US-17 & US-18)
    const isRated = closings.length > 0;
    let cashStrength = 0;
    let revStability = 0;
    let discipline = 0;
    let evidence = 0;
    let liquidity = 0;

    if (isRated) {
        const dailyTotals = new Map<string, number>();
        let totalIncome = 0;
        let totalExpense = 0;
        let matchCount = 0;
        let positiveBalanceCount = 0;
        let totalActualBalance = 0;

        for (const rec of closings) {
            const inc = Math.max(0, Number(rec.total_cash_income ?? 0));
            const exp = Math.max(0, Number(rec.total_cash_expense ?? 0));
            const bal = Number(rec.actual_closing_balance ?? 0);
            totalIncome += inc;
            totalExpense += exp;
            dailyTotals.set(
                rec.closing_date,
                (dailyTotals.get(rec.closing_date) ?? 0) + inc
            );
            if (rec.is_matched) matchCount += 1;
            if (bal > 0) positiveBalanceCount += 1;
            totalActualBalance += bal;
        }

        const sortedDailyIncomes = Array.from(dailyTotals.entries())
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([, v]) => v);

        // CASH_STRENGTH (30%)
        if (totalIncome > 0) {
            const surplusRatio = clamp(
                (totalIncome - totalExpense) / totalIncome,
                -1,
                1
            );
            cashStrength =
                surplusRatio >= 0.35
                    ? 100
                    : surplusRatio >= 0
                        ? Math.round(45 + (surplusRatio / 0.35) * 55)
                        : Math.round(Math.max(5, 45 * (1 + surplusRatio)));
        } else if (totalExpense > 0) {
            cashStrength = 5;
        } else {
            cashStrength = 40;
        }

        // REV_STABILITY (25%)
        revStability = 55;
        if (sortedDailyIncomes.length >= 2) {
            const mean =
                sortedDailyIncomes.reduce((s, v) => s + v, 0) /
                sortedDailyIncomes.length;
            if (mean <= 0) {
                revStability = 30;
            } else {
                const variance =
                    sortedDailyIncomes.reduce((s, v) => s + (v - mean) ** 2, 0) /
                    sortedDailyIncomes.length;
                const cv = Math.sqrt(variance) / mean;
                revStability = Math.round(
                    clamp(30 + (1 - Math.min(cv, 1)) * 70, 20, 100)
                );
            }
        }

        // DISCIPLINE (20%)
        discipline = Math.round(clamp((uniqueClosedDays / 14) * 100, 15, 100));

        // EVIDENCE (15%)
        const receiptRatio = totalReceiptEvidence / closings.length;
        const digitalBoost = Math.min(activeSources.length * 0.15, 0.4);
        evidence = Math.round(
            clamp(clamp(receiptRatio + digitalBoost, 0, 1) * 100, 5, 100)
        );

        // LIQUIDITY (10%)
        const matchRatio = matchCount / closings.length;
        const posBalanceRatio = positiveBalanceCount / closings.length;
        liquidity = Math.round(
            clamp(matchRatio * 60 + posBalanceRatio * 40, 10, 100)
        );
        if (totalExpense > 0) {
            const avgDailyExp = totalExpense / closings.length;
            const avgBalance = totalActualBalance / closings.length;
            if (avgBalance >= avgDailyExp * 3) {
                liquidity = Math.min(100, liquidity + 10);
            }
        }
    }

    const factorRows = [
        {
            factor_code: 'CASH_STRENGTH',
            factor_name: 'Kekuatan Arus Kas',
            weight_percentage: 30,
            raw_score: cashStrength,
            weighted_contribution: Number(((cashStrength * 30) / 10).toFixed(1)),
            status_category: !isRated
                ? 'UNRATED'
                : cashStrength >= 75
                    ? 'STRONG'
                    : cashStrength >= 50
                        ? 'MODERATE'
                        : 'WEAK',
            diagnostic_note: isRated
                ? `Kekuatan arus kas berada pada skor ${cashStrength}/100.`
                : 'Belum ada data Daily Closing untuk faktor ini.',
        },
        {
            factor_code: 'REV_STABILITY',
            factor_name: 'Stabilitas Pendapatan',
            weight_percentage: 25,
            raw_score: revStability,
            weighted_contribution: Number(((revStability * 25) / 10).toFixed(1)),
            status_category: !isRated
                ? 'UNRATED'
                : revStability >= 75
                    ? 'STRONG'
                    : revStability >= 50
                        ? 'MODERATE'
                        : 'WEAK',
            diagnostic_note: isRated
                ? `Stabilitas pendapatan tercatat pada ${uniqueClosedDays} hari tutup buku.`
                : 'Belum ada data Daily Closing untuk faktor ini.',
        },
        {
            factor_code: 'DISCIPLINE',
            factor_name: 'Kedisiplinan Pencatatan',
            weight_percentage: 20,
            raw_score: discipline,
            weighted_contribution: Number(((discipline * 20) / 10).toFixed(1)),
            status_category: !isRated
                ? 'UNRATED'
                : discipline >= 75
                    ? 'STRONG'
                    : discipline >= 50
                        ? 'MODERATE'
                        : 'WEAK',
            diagnostic_note: isRated
                ? `Tercatat ${uniqueClosedDays} hari Daily Closing berstatus CLOSED.`
                : 'Belum ada data Daily Closing untuk faktor ini.',
        },
        {
            factor_code: 'EVIDENCE',
            factor_name: 'Kelengkapan Bukti Data',
            weight_percentage: 15,
            raw_score: evidence,
            weighted_contribution: Number(((evidence * 15) / 10).toFixed(1)),
            status_category: !isRated
                ? 'UNRATED'
                : evidence >= 75
                    ? 'STRONG'
                    : evidence >= 50
                        ? 'MODERATE'
                        : 'WEAK',
            diagnostic_note: isRated
                ? `${totalReceiptEvidence} bukti nota dan ${activeSources.length} sumber digital aktif.`
                : 'Belum ada data Daily Closing untuk faktor ini.',
        },
        {
            factor_code: 'LIQUIDITY',
            factor_name: 'Ketahanan Likuiditas',
            weight_percentage: 10,
            raw_score: liquidity,
            weighted_contribution: Number(((liquidity * 10) / 10).toFixed(1)),
            status_category: !isRated
                ? 'UNRATED'
                : liquidity >= 75
                    ? 'STRONG'
                    : liquidity >= 50
                        ? 'MODERATE'
                        : 'WEAK',
            diagnostic_note: isRated
                ? `Ketahanan likuiditas pada skor ${liquidity}/100.`
                : 'Belum ada data Daily Closing untuk faktor ini.',
        },
    ];

    const healthScore = isRated
        ? Math.round(
            factorRows.reduce((sum, item) => sum + item.weighted_contribution, 0)
        )
        : 0;
    const grade = isRated
        ? mapGrade(healthScore)
        : { code: '-', label: 'Belum Dinilai' };

    // 4. Simpan snapshot ke business_health_snapshot & score_factor_breakdown
    const snapshotId = makeShortId('snp', merchantId);
    const nowIso = new Date().toISOString();

    const { error: snapshotError } = await supabase
        .from('business_health_snapshot')
        .upsert(
            {
                snapshot_id: snapshotId,
                merchant_id: merchantId,
                health_score: healthScore,
                grade_code: grade.code,
                grade_label: grade.label,
                confidence_level: confidenceLevel,
                confidence_label: confidenceLabel,
                total_closed_days: uniqueClosedDays,
                calculated_at: nowIso,
            },
            { onConflict: 'snapshot_id' }
        );

    if (snapshotError) {
        throw new Error(
            `Gagal menyimpan business_health_snapshot: ${snapshotError.message}`
        );
    }

    const factorsToUpsert = factorRows.map((f) => ({
        factor_id: makeShortId('fct', `${merchantId}_${f.factor_code}`),
        snapshot_id: snapshotId,
        ...f,
    }));

    const { error: factorError } = await supabase
        .from('score_factor_breakdown')
        .upsert(factorsToUpsert, { onConflict: 'factor_id' });

    if (factorError) {
        throw new Error(
            `Gagal menyimpan score_factor_breakdown: ${factorError.message}`
        );
    }

    // 5. Sinkronkan improvement_plan & improvement_action_item (US-19)
    const planId = existingPlanRes.data?.plan_id
        ? String(existingPlanRes.data.plan_id)
        : makeShortId('pln', merchantId);
    const startDate = existingPlanRes.data?.start_date
        ? String(existingPlanRes.data.start_date)
        : getTodayYmdWib();
    const endDate = existingPlanRes.data?.end_date
        ? String(existingPlanRes.data.end_date)
        : addDaysYmd(startDate, 30);

    const { data: existingActions } = await supabase
        .from('improvement_action_item')
        .select('*')
        .eq('plan_id', planId);

    const existingReceiptAction = (existingActions ?? []).find(
        (a: Record<string, unknown>) => a.action_code === 'UPLOAD_RECEIPT'
    );
    const receiptTarget =
        customReceiptTarget && customReceiptTarget > 0
            ? Math.round(customReceiptTarget)
            : Number(existingReceiptAction?.target_count ?? 50);

    const m1Done = totalReceiptEvidence >= receiptTarget;
    const m2Done = uniqueClosedDays >= 7;
    const m3Done = activeSources.length >= 1;
    const completedActions = [m1Done, m2Done, m3Done].filter(Boolean).length;
    const planStatus =
        completedActions === 0
            ? 'NOT_STARTED'
            : completedActions >= 3
                ? 'COMPLETED'
                : 'IN_PROGRESS';

    const { error: planError } = await supabase
        .from('improvement_plan')
        .upsert(
            {
                plan_id: planId,
                merchant_id: merchantId,
                snapshot_id: snapshotId,
                title: 'Rencana Peningkatan Kelayakan 30 Hari',
                start_date: startDate,
                end_date: endDate,
                total_actions: 3,
                completed_actions: completedActions,
                overall_status: planStatus,
                updated_at: nowIso,
            },
            { onConflict: 'plan_id' }
        );

    if (planError) {
        throw new Error(
            `Gagal menyimpan improvement_plan: ${planError.message}`
        );
    }

    const actionItemsToUpsert = [
        {
            action_id: makeShortId('act', `${planId}_UPLOAD_RECEIPT`),
            plan_id: planId,
            action_code: 'UPLOAD_RECEIPT',
            title: 'Lengkapi Bukti Nota',
            description:
                'Unggah bukti transaksi agar data penjualan lebih lengkap dan akurat.',
            target_count: receiptTarget,
            current_count: totalReceiptEvidence,
            unit_label: 'nota',
            is_user_customized:
                Boolean(customReceiptTarget) ||
                Boolean(existingReceiptAction?.is_user_customized),
            status:
                totalReceiptEvidence <= 0
                    ? 'PENDING'
                    : m1Done
                        ? 'COMPLETED'
                        : 'IN_PROGRESS',
            cta_route: '/daily-closing',
            updated_at: nowIso,
        },
        {
            action_id: makeShortId('act', `${planId}_STREAK_CLOSING`),
            plan_id: planId,
            action_code: 'STREAK_CLOSING',
            title: 'Rutin Daily Closing',
            description:
                'Lakukan pencatatan dan penutupan kas secara konsisten selama 7 hari.',
            target_count: 7,
            current_count: uniqueClosedDays,
            unit_label: 'hari',
            is_user_customized: false,
            status:
                uniqueClosedDays <= 0
                    ? 'PENDING'
                    : m2Done
                        ? 'COMPLETED'
                        : 'IN_PROGRESS',
            cta_route: '/daily-closing',
            updated_at: nowIso,
        },
        {
            action_id: makeShortId('act', `${planId}_CONNECT_QRIS`),
            plan_id: planId,
            action_code: 'CONNECT_QRIS',
            title: 'Hubungkan QRIS',
            description:
                'Sambungkan akun QRIS untuk melengkapi sumber data transaksi.',
            target_count: 1,
            current_count: activeSources.length,
            unit_label: 'koneksi',
            is_user_customized: false,
            status:
                activeSources.length <= 0
                    ? 'PENDING'
                    : m3Done
                        ? 'COMPLETED'
                        : 'IN_PROGRESS',
            cta_route: '/integrasi-data',
            updated_at: nowIso,
        },
    ];

    const { error: actionError } = await supabase
        .from('improvement_action_item')
        .upsert(actionItemsToUpsert, { onConflict: 'action_id' });

    if (actionError) {
        throw new Error(
            `Gagal menyimpan improvement_action_item: ${actionError.message}`
        );
    }

    return {
        merchantId,
        isRated,
        healthScore: isRated ? healthScore : null,
        gradeCode: grade.code,
        gradeLabel: grade.label,
        confidenceLevel,
        confidenceLabel,
        confidenceLadder,
        totalClosedDays: uniqueClosedDays,
        activeSources,
        closings,
        factors: factorRows,
        plan: {
            planId,
            startDate,
            endDate,
            completedActions,
            overallStatus: planStatus,
            receiptTarget,
            receiptActual: totalReceiptEvidence,
            closingActual: uniqueClosedDays,
            qrisActual: activeSources.length,
        },
    };
}

export async function GET(req: NextRequest) {
    try {
        const userId = req.nextUrl.searchParams.get('user_id')?.trim();
        if (!userId) {
            return NextResponse.json(
                { error: 'Parameter user_id wajib diisi.' },
                { status: 400 }
            );
        }

        const supabase = getSupabaseAdmin();
        const result = await syncCreditScoringToSupabase(supabase, userId);
        return NextResponse.json(result, { status: 200 });
    } catch (err) {
        return NextResponse.json(
            {
                error:
                    err instanceof Error
                        ? err.message
                        : 'Gagal memuat data Credit Scoring dari Supabase.',
            },
            { status: 500 }
        );
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = (await req.json()) as {
            user_id?: string;
            receipt_target?: number;
        };
        const userId = String(body.user_id ?? '').trim();
        if (!userId) {
            return NextResponse.json(
                { error: 'Field user_id wajib diisi.' },
                { status: 400 }
            );
        }

        const supabase = getSupabaseAdmin();
        const result = await syncCreditScoringToSupabase(
            supabase,
            userId,
            body.receipt_target
        );
        return NextResponse.json(result, { status: 200 });
    } catch (err) {
        return NextResponse.json(
            {
                error:
                    err instanceof Error
                        ? err.message
                        : 'Gagal memperbarui data Credit Scoring ke Supabase.',
            },
            { status: 500 }
        );
    }
}