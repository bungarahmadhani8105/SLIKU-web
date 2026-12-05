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

function verifyPassword(password: string, storedHash: string | null): boolean {
    if (!storedHash) return false;

    if (storedHash.includes(':')) {
        const [salt, keyHex] = storedHash.split(':');
        if (!salt || !keyHex) return false;

        const derivedBuf = crypto.scryptSync(password, salt, 64);
        const keyBuf = Buffer.from(keyHex, 'hex');

        if (derivedBuf.length !== keyBuf.length) return false;
        return crypto.timingSafeEqual(derivedBuf, keyBuf);
    }

    const a = Buffer.from(password, 'utf8');
    const b = Buffer.from(storedHash, 'utf8');
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
}

function buildPhoneCandidates(rawInput: string): string[] {
    const digits = rawInput.replace(/\D/g, '');
    if (!digits) return [];

    const candidates = new Set<string>([digits]);
    const withoutZero = digits.replace(/^0+/, '');

    if (withoutZero) {
        candidates.add(withoutZero);
        candidates.add(`0${withoutZero}`);

        if (withoutZero.startsWith('62')) {
            const localWithout62 = withoutZero.slice(2);
            if (localWithout62) {
                candidates.add(localWithout62);
                candidates.add(`0${localWithout62}`);
            }
        } else if (withoutZero.startsWith('8')) {
            candidates.add(`62${withoutZero}`);
        }
    }

    return Array.from(candidates);
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const method = body?.method as 'phone' | 'email';
        const contactValue = String(body?.contactValue || '').trim();
        const password = String(body?.password || '');

        if (!contactValue || !password) {
            return NextResponse.json(
                {
                    error:
                        method === 'email'
                            ? 'Kredensial tidak cocok. Periksa email dan kata sandimu.'
                            : 'Kredensial tidak cocok. Periksa nomor HP dan kata sandimu.',
                },
                { status: 400 }
            );
        }

        const supabase = getAdminSupabase();

        type UserRow = {
            user_id: string;
            nomor_hp: string | null;
            email: string | null;
            password_hash: string | null;
            status_akun: string | null;
            created_at?: string;
        };

        let matchedUser: UserRow | null = null;

        if (method === 'phone') {
            const candidates = buildPhoneCandidates(contactValue);
            if (candidates.length === 0) {
                return NextResponse.json(
                    { error: 'Kredensial tidak cocok. Periksa nomor HP dan kata sandimu.' },
                    { status: 401 }
                );
            }

            const { data, error } = await supabase
                .from('users')
                .select('user_id, nomor_hp, email, password_hash, status_akun, created_at')
                .in('nomor_hp', candidates)
                .limit(5);

            if (error) {
                return NextResponse.json({ error: error.message }, { status: 500 });
            }

            matchedUser = (data && data[0]) || null;
        } else if (method === 'email') {
            const normalizedEmail = contactValue.toLowerCase();

            const { data, error } = await supabase
                .from('users')
                .select('user_id, nomor_hp, email, password_hash, status_akun, created_at')
                .ilike('email', normalizedEmail)
                .limit(5);

            if (error) {
                return NextResponse.json({ error: error.message }, { status: 500 });
            }

            matchedUser = (data && data[0]) || null;
        } else {
            return NextResponse.json(
                { error: 'Metode masuk tidak valid.' },
                { status: 400 }
            );
        }

        if (!matchedUser) {
            return NextResponse.json(
                {
                    error:
                        method === 'email'
                            ? 'Kredensial tidak cocok. Periksa email dan kata sandimu.'
                            : 'Kredensial tidak cocok. Periksa nomor HP dan kata sandimu.',
                },
                { status: 401 }
            );
        }

        const statusLower = String(matchedUser.status_akun || '').toLowerCase();
        if (
            statusLower === 'nonaktif' ||
            statusLower === 'dinonaktifkan' ||
            statusLower === 'inactive' ||
            statusLower === 'suspended'
        ) {
            return NextResponse.json(
                { error: 'Akun Dinonaktifkan. Silakan hubungi layanan bantuan SLIKU.' },
                { status: 403 }
            );
        }

        const passwordValid = verifyPassword(password, matchedUser.password_hash);
        if (!passwordValid) {
            return NextResponse.json(
                {
                    error:
                        method === 'email'
                            ? 'Kredensial tidak cocok. Periksa email dan kata sandimu.'
                            : 'Kredensial tidak cocok. Periksa nomor HP dan kata sandimu.',
                },
                { status: 401 }
            );
        }

        const safeUser = {
            user_id: matchedUser.user_id,
            nomor_hp: matchedUser.nomor_hp,
            email: matchedUser.email,
            status_akun: matchedUser.status_akun,
            created_at: matchedUser.created_at,
        };

        return NextResponse.json(
            {
                message: 'Berhasil masuk.',
                user: safeUser,
            },
            { status: 200 }
        );
    } catch (err) {
        const message =
            err instanceof Error ? err.message : 'Terjadi kesalahan server.';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}