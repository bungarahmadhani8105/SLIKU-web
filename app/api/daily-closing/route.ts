import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const UUID_REGEX =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function getAdminSupabase() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const secretKey =
        process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;

    if (!url || !secretKey) {
        throw new Error(
            'Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY'
        );
    }

    return createClient(url, secretKey, {
        auth: { persistSession: false, autoRefreshToken: false },
    });
}

async function resolveMerchantTable(
    supabase: ReturnType<typeof getAdminSupabase>
): Promise<'merchant' | 'merchants'> {
    const { error } = await supabase
        .from('merchant')
        .select('merchant_id')
        .limit(1);

    if (error && error.code === '42P01') {
        return 'merchants';
    }
    return 'merchant';
}

export async function GET(req: NextRequest) {
    try {
        const userId = req.nextUrl.searchParams.get('user_id')?.trim();
        if (!userId) {
            return NextResponse.json(
                { error: 'user_id wajib disertakan.' },
                { status: 400 }
            );
        }

        const supabase = getAdminSupabase();
        const merchantTable = await resolveMerchantTable(supabase);

        const { data: merchantRows, error: merchantError } = await supabase
            .from(merchantTable)
            .select('*')
            .eq('user_id', userId)
            .order('updated_at', { ascending: false })
            .limit(1);

        if (merchantError) {
            return NextResponse.json(
                { error: merchantError.message },
                { status: 500 }
            );
        }

        const merchant = (merchantRows && merchantRows[0]) || null;
        if (!merchant?.merchant_id) {
            return NextResponse.json(
                { merchant: null, closings: [] },
                { status: 200 }
            );
        }

        const { data: closings, error: closingError } = await supabase
            .from('daily_closing')
            .select('*')
            .eq('merchant_id', merchant.merchant_id)
            .order('closing_date', { ascending: false })
            .order('created_at', { ascending: false });

        if (closingError) {
            return NextResponse.json(
                { error: closingError.message },
                { status: 500 }
            );
        }

        return NextResponse.json(
            {
                merchant,
                closings: closings || [],
            },
            { status: 200 }
        );
    } catch (err) {
        const message =
            err instanceof Error ? err.message : 'Terjadi kesalahan server.';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const userId = String(body?.user_id || '').trim();

        if (!userId) {
            return NextResponse.json(
                {
                    error:
                        'Sesi login belum tersambung ke akun Supabase. Silakan klik Keluar lalu Masuk ulang.',
                },
                { status: 401 }
            );
        }

        const supabase = getAdminSupabase();
        const merchantTable = await resolveMerchantTable(supabase);
        const nowIso = new Date().toISOString();

        // 1. Pastikan user_id ada di tabel users
        const { data: existingUser, error: userError } = await supabase
            .from('users')
            .select('user_id')
            .eq('user_id', userId)
            .maybeSingle();

        if (userError) {
            return NextResponse.json({ error: userError.message }, { status: 500 });
        }
        if (!existingUser) {
            return NextResponse.json(
                {
                    error:
                        'Akun pengguna tidak ditemukan di Supabase. Silakan Keluar lalu Masuk ulang.',
                },
                { status: 401 }
            );
        }

        // 2. Ambil atau buat baris merchant milik user_id agar foreign key merchant_id valid
        const { data: merchantRows, error: findMerchantError } = await supabase
            .from(merchantTable)
            .select('*')
            .eq('user_id', userId)
            .order('updated_at', { ascending: false })
            .limit(1);

        if (findMerchantError) {
            return NextResponse.json(
                { error: findMerchantError.message },
                { status: 500 }
            );
        }

        let merchant = (merchantRows && merchantRows[0]) || null;

        if (!merchant?.merchant_id) {
            const defaultMerchantPayload: Record<string, unknown> = {
                merchant_id: crypto.randomUUID(),
                user_id: userId,
                business_name: String(body?.store_name || 'Usaha SLIKU').trim(),
                business_address: '-',
                business_location: '-',
                business_duration_years: 0,
                business_category: 'UMKM',
                document_type: 'NIB',
                current_cash_balance: 0,
                highest_confidence_level: 'V1',
                created_at: nowIso,
                updated_at: nowIso,
            };

            const { data: createdMerchant, error: createMerchantError } =
                await supabase
                    .from(merchantTable)
                    .insert(defaultMerchantPayload)
                    .select('*')
                    .single();

            if (createMerchantError) {
                return NextResponse.json(
                    {
                        error: `Gagal menyiapkan data merchant: ${createMerchantError.message}`,
                    },
                    { status: 500 }
                );
            }
            merchant = createdMerchant;
        }

        const merchantId = String(merchant.merchant_id);

        // 3. Siapkan payload kolom sesuai tabel daily_closing di Supabase
        const rawClosingId = String(body?.closing_id || '').trim();
        const closingId = UUID_REGEX.test(rawClosingId)
            ? rawClosingId
            : crypto.randomUUID();

        const closingDate = String(
            body?.closing_date || nowIso.slice(0, 10)
        ).slice(0, 10);
        const openingCashBalance = Number(body?.opening_cash_balance ?? 0);
        const totalCashIncome = Number(body?.total_cash_income ?? 0);
        const totalCashExpense = Number(body?.total_cash_expense ?? 0);
        const theoreticalBalance =
            body?.theoretical_balance !== undefined
                ? Number(body.theoretical_balance)
                : openingCashBalance + totalCashIncome - totalCashExpense;
        const actualClosingBalance = Number(body?.actual_closing_balance ?? 0);
        const varianceAmount =
            body?.variance_amount !== undefined
                ? Number(body.variance_amount)
                : actualClosingBalance - theoreticalBalance;
        const isMatched =
            typeof body?.is_matched === 'boolean'
                ? body.is_matched
                : varianceAmount === 0;
        const confidenceDataAchieved = String(
            body?.confidence_data_achieved || 'V1'
        );
        const lockedAt = String(body?.locked_at || nowIso);
        const createdAt = String(body?.created_at || nowIso);

        const closingPayload: Record<string, unknown> = {
            closing_id: closingId,
            merchant_id: merchantId,
            closing_date: closingDate,
            opening_cash_balance: openingCashBalance,
            total_cash_income: totalCashIncome,
            total_cash_expense: totalCashExpense,
            theoretical_balance: theoreticalBalance,
            actual_closing_balance: actualClosingBalance,
            variance_amount: varianceAmount,
            is_matched: isMatched,
            closing_status: 'CLOSED',
            confidence_data_achieved: confidenceDataAchieved,
            locked_at: lockedAt,
            created_at: createdAt,
            updated_at: nowIso,
        };

        const { data: savedClosing, error: insertClosingError } = await supabase
            .from('daily_closing')
            .upsert(closingPayload, { onConflict: 'closing_id' })
            .select('*')
            .single();

        if (insertClosingError) {
            return NextResponse.json(
                {
                    error: `Gagal menyimpan ke tabel daily_closing: ${insertClosingError.message}`,
                },
                { status: 500 }
            );
        }

        // 4. Perbarui saldo kas terkini & tanggal tutup buku terakhir di tabel merchant
        const { data: updatedMerchant } = await supabase
            .from(merchantTable)
            .update({
                current_cash_balance: actualClosingBalance,
                last_closing_date: closingDate,
                last_closing_at: lockedAt,
                updated_at: nowIso,
            })
            .eq('merchant_id', merchantId)
            .select('*')
            .maybeSingle();

        return NextResponse.json(
            {
                message: 'Daily Closing berhasil dikunci dan disimpan ke Supabase.',
                closing: savedClosing,
                merchant: updatedMerchant || merchant,
            },
            { status: 200 }
        );
    } catch (err) {
        const message =
            err instanceof Error ? err.message : 'Terjadi kesalahan server.';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}