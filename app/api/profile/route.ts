import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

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

        const [
            { data: userRow, error: userError },
            { data: merchantRows, error: merchantError },
        ] = await Promise.all([
            supabase
                .from('users')
                .select('user_id, email, nomor_hp, status_akun, created_at')
                .eq('user_id', userId)
                .maybeSingle(),
            supabase
                .from(merchantTable)
                .select('*')
                .eq('user_id', userId)
                .order('updated_at', { ascending: false })
                .limit(1),
        ]);

        if (userError) {
            return NextResponse.json({ error: userError.message }, { status: 500 });
        }
        if (merchantError) {
            return NextResponse.json(
                { error: merchantError.message },
                { status: 500 }
            );
        }

        return NextResponse.json(
            {
                user: userRow || null,
                merchant: (merchantRows && merchantRows[0]) || null,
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

        // Pastikan user_id benar-benar ada di tabel users
        const { data: existingUser, error: checkUserError } = await supabase
            .from('users')
            .select('user_id, email, nomor_hp, status_akun, created_at')
            .eq('user_id', userId)
            .maybeSingle();

        if (checkUserError) {
            return NextResponse.json(
                { error: checkUserError.message },
                { status: 500 }
            );
        }

        if (!existingUser) {
            return NextResponse.json(
                {
                    error:
                        'Akun login tidak ditemukan di tabel users. Silakan klik Keluar lalu Masuk ulang.',
                },
                { status: 401 }
            );
        }

        // 1. Perbarui email / nomor_hp di tabel users jika valid
        const userUpdate: Record<string, string> = {};
        if (
            typeof body?.email === 'string' &&
            body.email.trim() &&
            body.email.trim() !== 'user@email.com'
        ) {
            userUpdate.email = body.email.trim().toLowerCase();
        }
        if (
            typeof body?.phone === 'string' &&
            body.phone.trim() &&
            body.phone.trim() !== '0812 3456 7890'
        ) {
            userUpdate.nomor_hp = body.phone.trim();
        }

        let updatedUser = existingUser;
        if (Object.keys(userUpdate).length > 0) {
            const { data: uData } = await supabase
                .from('users')
                .update(userUpdate)
                .eq('user_id', userId)
                .select('user_id, email, nomor_hp, status_akun, created_at')
                .maybeSingle();
            if (uData) {
                updatedUser = uData;
            }
        }

        // 2. Cek apakah baris merchant untuk user_id ini sudah ada
        const { data: existingRows, error: findError } = await supabase
            .from(merchantTable)
            .select('*')
            .eq('user_id', userId)
            .order('updated_at', { ascending: false })
            .limit(1);

        if (findError) {
            return NextResponse.json({ error: findError.message }, { status: 500 });
        }

        const existingMerchant = (existingRows && existingRows[0]) || null;

        const documentLabel =
            typeof body?.dokumenNama === 'string' && body.dokumenNama.trim()
                ? body?.dokumenUkuran
                    ? `${body.dokumenNama.trim()} (${String(body.dokumenUkuran).trim()})`
                    : body.dokumenNama.trim()
                : undefined;

        const merchantPayload: Record<string, unknown> = {
            updated_at: nowIso,
        };

        if (typeof body?.storeName === 'string' && body.storeName.trim()) {
            merchantPayload.business_name = body.storeName.trim();
        }
        if (body?.logoUrl !== undefined) {
            merchantPayload.logo_url = body.logoUrl || null;
        }
        if (body?.jenisDokumen === 'NIB' || body?.jenisDokumen === 'SKU') {
            merchantPayload.document_type = body.jenisDokumen;
        }
        if (typeof body?.nomorLegalitas === 'string') {
            merchantPayload.nib_number = body.nomorLegalitas.trim() || null;
        }
        if (documentLabel !== undefined) {
            merchantPayload.document_url = documentLabel;
        }

        let savedMerchant = null;

        if (existingMerchant?.merchant_id) {
            const { data: updatedData, error: updateError } = await supabase
                .from(merchantTable)
                .update(merchantPayload)
                .eq('merchant_id', existingMerchant.merchant_id)
                .select('*')
                .single();

            if (updateError) {
                return NextResponse.json(
                    { error: `Gagal update merchant: ${updateError.message}` },
                    { status: 500 }
                );
            }
            savedMerchant = updatedData;
        } else {
            const baseInsertPayload: Record<string, unknown> = {
                merchant_id: crypto.randomUUID(),
                user_id: userId,
                business_name:
                    (merchantPayload.business_name as string) || 'Usaha SLIKU',
                business_address: '-',
                business_location: '-',
                business_duration_years: 0,
                business_category: 'UMKM',
                document_type: (merchantPayload.document_type as string) || 'NIB',
                nib_number: (merchantPayload.nib_number as string | null) ?? null,
                document_url: (merchantPayload.document_url as string | null) ?? null,
                logo_url: (merchantPayload.logo_url as string | null) ?? null,
                current_cash_balance: 0,
                highest_confidence_level: 'V1',
                created_at: nowIso,
                updated_at: nowIso,
            };

            const { data: insertedData, error: insertError } = await supabase
                .from(merchantTable)
                .insert(baseInsertPayload)
                .select('*')
                .single();

            if (insertError) {
                // Jika merchant_id bertipe integer/serial (bukan UUID), coba ulang tanpa merchant_id manual
                if (insertError.code === '22P02') {
                    const withoutManualId = { ...baseInsertPayload };
                    delete withoutManualId.merchant_id;

                    const { data: retryData, error: retryError } = await supabase
                        .from(merchantTable)
                        .insert(withoutManualId)
                        .select('*')
                        .single();

                    if (retryError) {
                        return NextResponse.json(
                            { error: `Gagal simpan merchant: ${retryError.message}` },
                            { status: 500 }
                        );
                    }
                    savedMerchant = retryData;
                } else {
                    return NextResponse.json(
                        { error: `Gagal simpan merchant: ${insertError.message}` },
                        { status: 500 }
                    );
                }
            } else {
                savedMerchant = insertedData;
            }
        }

        return NextResponse.json(
            {
                message: 'Profil usaha berhasil disimpan ke Supabase.',
                user: updatedUser,
                merchant: savedMerchant,
            },
            { status: 200 }
        );
    } catch (err) {
        const message =
            err instanceof Error ? err.message : 'Terjadi kesalahan server.';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}