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
            return NextResponse.json({ merchant: null, sources: [] }, { status: 200 });
        }

        const { data: sources, error: sourceError } = await supabase
            .from('digital_data_source')
            .select('source_id, merchant_id, channel_type, provider_name, connections_status, last_synced_at')
            .eq('merchant_id', merchant.merchant_id)
            .order('last_synced_at', { ascending: false });

        if (sourceError && sourceError.code === '42P01') {
            return NextResponse.json(
                { merchant, sources: [], tableMissing: true },
                { status: 200 }
            );
        }

        if (sourceError) {
            return NextResponse.json(
                { error: sourceError.message },
                { status: 500 }
            );
        }

        const normalizedSources = (sources || []).map((row) => ({
            source_id: row.source_id,
            merchant_id: row.merchant_id,
            provider_type: row.channel_type,
            channel_type: row.channel_type,
            provider_name: row.provider_name,
            connection_status: row.connections_status,
            connections_status: row.connections_status,
            last_synced_at: row.last_synced_at,
        }));

        return NextResponse.json(
            {
                merchant,
                sources: normalizedSources,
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
        const channelType = String(
            body?.channel_type || body?.provider_type || ''
        ).trim();
        const providerName = String(body?.provider_name || '').trim();
        const rawStatus = String(
            body?.connections_status || body?.connection_status || ''
        ).trim();
        const connectionsStatus =
            rawStatus === 'ACTIVE' ? 'ACTIVE' : 'DISCONNECTED';
        const highestConfidenceLevel = String(
            body?.highest_confidence_level ||
            (connectionsStatus === 'ACTIVE' ? 'V3' : 'V1')
        );

        if (!userId || !channelType) {
            return NextResponse.json(
                { error: 'user_id dan channel_type wajib disertakan.' },
                { status: 400 }
            );
        }

        const supabase = getAdminSupabase();
        const merchantTable = await resolveMerchantTable(supabase);
        const nowIso = new Date().toISOString();
        const lastSyncedAt =
            connectionsStatus === 'ACTIVE'
                ? body?.last_synced_at || nowIso
                : body?.last_synced_at ?? null;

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
            const { data: createdMerchant, error: createMerchantError } =
                await supabase
                    .from(merchantTable)
                    .insert({
                        merchant_id: crypto.randomUUID(),
                        user_id: userId,
                        business_name: 'Usaha SLIKU',
                        business_address: '-',
                        business_location: '-',
                        business_duration_years: 0,
                        business_category: 'UMKM',
                        document_type: 'NIB',
                        current_cash_balance: 0,
                        highest_confidence_level: highestConfidenceLevel,
                        created_at: nowIso,
                        updated_at: nowIso,
                    })
                    .select('*')
                    .single();

            if (createMerchantError) {
                return NextResponse.json(
                    { error: createMerchantError.message },
                    { status: 500 }
                );
            }
            merchant = createdMerchant;
        }

        const merchantId = String(merchant.merchant_id);
        let savedSource: Record<string, unknown> | null = null;

        const { data: existingSource } = await supabase
            .from('digital_data_source')
            .select('source_id')
            .eq('merchant_id', merchantId)
            .eq('channel_type', channelType)
            .maybeSingle();

        const sourcePayload = {
            merchant_id: merchantId,
            channel_type: channelType,
            provider_name: providerName || channelType,
            connections_status: connectionsStatus,
            last_synced_at: lastSyncedAt,
        };

        if (existingSource?.source_id) {
            const { data: updated, error: updateErr } = await supabase
                .from('digital_data_source')
                .update(sourcePayload)
                .eq('source_id', existingSource.source_id)
                .select('source_id, merchant_id, channel_type, provider_name, connections_status, last_synced_at')
                .single();

            if (updateErr && updateErr.code !== '42P01') {
                return NextResponse.json(
                    { error: updateErr.message },
                    { status: 500 }
                );
            }
            savedSource = updated || null;
        } else {
            const { data: inserted, error: insertErr } = await supabase
                .from('digital_data_source')
                .insert({
                    source_id: crypto.randomUUID(),
                    ...sourcePayload,
                })
                .select('source_id, merchant_id, channel_type, provider_name, connections_status, last_synced_at')
                .single();

            if (insertErr && insertErr.code !== '42P01') {
                return NextResponse.json(
                    { error: insertErr.message },
                    { status: 500 }
                );
            }
            savedSource = inserted || null;
        }

        const { data: updatedMerchant } = await supabase
            .from(merchantTable)
            .update({
                highest_confidence_level: highestConfidenceLevel,
                updated_at: nowIso,
            })
            .eq('merchant_id', merchantId)
            .select('*')
            .maybeSingle();

        return NextResponse.json(
            {
                message: 'Status integrasi sumber data digital berhasil disimpan.',
                source: savedSource,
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