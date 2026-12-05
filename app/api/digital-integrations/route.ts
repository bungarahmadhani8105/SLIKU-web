import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

type AllowedChannelType = 'QRIS_MERCHANT' | 'POS_SYSTEM' | 'BANK_MUTATION';

function getAdminSupabase() {
    const url =
        process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
    const secretKey =
        process.env.SUPABASE_SERVICE_ROLE_KEY ||
        process.env.SUPABASE_SECRET_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !secretKey) {
        throw new Error(
            'Konfigurasi Supabase (URL / Key) di environment belum lengkap.'
        );
    }

    return createClient(url, secretKey, {
        auth: { persistSession: false, autoRefreshToken: false },
    });
}

function normalizeChannelType(raw: string): AllowedChannelType | null {
    const cleaned = raw.trim().toUpperCase();
    if (cleaned === 'QRIS_MERCHANT' || cleaned.includes('QRIS')) {
        return 'QRIS_MERCHANT';
    }
    if (
        cleaned === 'POS_SYSTEM' ||
        cleaned.includes('POS') ||
        cleaned.includes('KASIR')
    ) {
        return 'POS_SYSTEM';
    }
    if (
        cleaned === 'BANK_MUTATION' ||
        cleaned.includes('BANK') ||
        cleaned.includes('MUTASI') ||
        cleaned.includes('REKENING')
    ) {
        return 'BANK_MUTATION';
    }
    return null;
}

async function findMerchantByUserId(
    supabase: ReturnType<typeof getAdminSupabase>,
    userId: string
) {
    for (const tableName of ['merchant', 'merchants'] as const) {
        const { data, error } = await supabase
            .from(tableName)
            .select('*')
            .eq('user_id', userId)
            .limit(1);

        if (!error) {
            return {
                tableName,
                merchant: (data && data[0]) || null,
            };
        }
        if (error.code !== '42P01') {
            throw new Error(`[${tableName}] ${error.message} (${error.code || ''})`);
        }
    }
    return { tableName: 'merchant' as const, merchant: null };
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
        const { merchant } = await findMerchantByUserId(supabase, userId);

        if (!merchant?.merchant_id) {
            return NextResponse.json({ merchant: null, sources: [] }, { status: 200 });
        }

        const { data: sources, error: sourceError } = await supabase
            .from('digital_data_source')
            .select('*')
            .eq('merchant_id', String(merchant.merchant_id));

        if (sourceError && sourceError.code !== '42P01') {
            return NextResponse.json(
                {
                    error: `[digital_data_source] ${sourceError.message}`,
                    code: sourceError.code,
                    details: sourceError.details,
                },
                { status: 500 }
            );
        }

        const normalizedSources = (sources || []).map((row) => {
            const r = row as Record<string, unknown>;
            const channel = String(r.channel_type || r.provider_type || '');
            const status = String(
                r.connections_status ??
                r.connection_status ??
                r.status ??
                'DISCONNECTED'
            );
            return {
                source_id: r.source_id,
                merchant_id: r.merchant_id,
                provider_type: channel,
                channel_type: channel,
                provider_name: r.provider_name || channel,
                connection_status: status,
                connections_status: status,
                last_synced_at: r.last_synced_at ?? null,
            };
        });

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
        const rawChannel = String(
            body?.channel_type || body?.provider_type || ''
        ).trim();
        const channelType = normalizeChannelType(rawChannel);
        const providerName = String(body?.provider_name || '').trim();
        const rawStatus = String(
            body?.connections_status ??
            body?.connection_status ??
            body?.status ??
            ''
        ).trim();
        const connectionsStatus =
            rawStatus === 'ACTIVE' ? 'ACTIVE' : 'DISCONNECTED';
        const highestConfidenceLevel = String(
            body?.highest_confidence_level ||
            (connectionsStatus === 'ACTIVE' ? 'V3' : 'V1')
        );

        if (!userId || !channelType) {
            return NextResponse.json(
                {
                    error:
                        'user_id dan channel_type valid (QRIS_MERCHANT, POS_SYSTEM, BANK_MUTATION) wajib disertakan.',
                },
                { status: 400 }
            );
        }

        const supabase = getAdminSupabase();
        const nowIso = new Date().toISOString();
        const rawSynced =
            connectionsStatus === 'ACTIVE'
                ? body?.last_synced_at || nowIso
                : body?.last_synced_at ?? null;
        const lastSyncedAt =
            typeof rawSynced === 'string' && !Number.isNaN(Date.parse(rawSynced))
                ? new Date(rawSynced).toISOString()
                : connectionsStatus === 'ACTIVE'
                    ? nowIso
                    : null;

        const { tableName, merchant: existingMerchant } = await findMerchantByUserId(
            supabase,
            userId
        );
        let merchant = existingMerchant;

        if (!merchant?.merchant_id) {
            const { data: createdMerchant, error: createErr } = await supabase
                .from(tableName)
                .insert({
                    merchant_id: `mrc-${crypto.randomUUID().slice(0, 8)}`,
                    user_id: userId,
                    business_name: 'Usaha SLIKU',
                    highest_confidence_level: highestConfidenceLevel,
                })
                .select('*')
                .single();

            if (createErr) {
                return NextResponse.json(
                    {
                        error: `[insert ${tableName}] ${createErr.message}`,
                        code: createErr.code,
                        details: createErr.details,
                    },
                    { status: 500 }
                );
            }
            merchant = createdMerchant;
        }

        const merchantId = String(merchant.merchant_id);

        const { data: existingRows, error: findSrcErr } = await supabase
            .from('digital_data_source')
            .select('*')
            .eq('merchant_id', merchantId)
            .eq('channel_type', channelType)
            .limit(1);

        if (findSrcErr && findSrcErr.code !== '42P01') {
            return NextResponse.json(
                {
                    error: `[select digital_data_source] ${findSrcErr.message}`,
                    code: findSrcErr.code,
                    details: findSrcErr.details,
                },
                { status: 500 }
            );
        }

        const existingSource = (existingRows && existingRows[0]) || null;
        let savedSource: Record<string, unknown> | null = existingSource;

        const statusKey = existingSource
            ? 'connections_status' in existingSource
                ? 'connections_status'
                : 'connection_status' in existingSource
                    ? 'connection_status'
                    : 'status' in existingSource
                        ? 'status'
                        : 'connection_status'
            : 'connection_status';

        const baseFields: Record<string, unknown> = {
            merchant_id: merchantId,
            channel_type: channelType,
            provider_name: providerName || rawChannel,
            [statusKey]: connectionsStatus,
            last_synced_at: lastSyncedAt,
        };

        if (existingSource?.source_id) {
            const { data: updated, error: updErr } = await supabase
                .from('digital_data_source')
                .update(baseFields)
                .eq('source_id', String(existingSource.source_id))
                .select('*')
                .single();

            if (updErr) {
                return NextResponse.json(
                    {
                        error: `[update digital_data_source] ${updErr.message}`,
                        code: updErr.code,
                        details: updErr.details,
                    },
                    { status: 500 }
                );
            }
            savedSource = updated;
        } else {
            const slug = channelType.toLowerCase().replace('_merchant', '').replace('_system', '').replace('_mutation', '');
            const { data: inserted, error: insErr } = await supabase
                .from('digital_data_source')
                .insert({
                    source_id: `src-${slug}-${crypto.randomUUID().slice(0, 8)}`,
                    ...baseFields,
                })
                .select('*')
                .single();

            if (insErr) {
                return NextResponse.json(
                    {
                        error: `[insert digital_data_source] ${insErr.message}`,
                        code: insErr.code,
                        details: insErr.details,
                    },
                    { status: 500 }
                );
            }
            savedSource = inserted;
        }

        const { data: updatedMerchant } = await supabase
            .from(tableName)
            .update({
                highest_confidence_level: highestConfidenceLevel,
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