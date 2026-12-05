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

function hashPassword(password: string): string {
    const salt = crypto.randomBytes(16).toString('hex');
    const derivedKey = crypto.scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${derivedKey}`;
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

type UserRow = {
    user_id: string;
    nomor_hp: string | null;
    email: string | null;
    status_akun: string | null;
};

async function findUserByContact(
    supabase: ReturnType<typeof getAdminSupabase>,
    method: 'phone' | 'email',
    contactValue: string
): Promise<{ user: UserRow | null; error: string | null }> {
    if (method === 'phone') {
        const candidates = buildPhoneCandidates(contactValue);
        if (candidates.length === 0) {
            return { user: null, error: null };
        }

        const { data, error } = await supabase
            .from('users')
            .select('user_id, nomor_hp, email, status_akun')
            .in('nomor_hp', candidates)
            .limit(5);

        if (error) return { user: null, error: error.message };
        return { user: (data && data[0]) || null, error: null };
    }

    const normalizedEmail = contactValue.toLowerCase();
    const { data, error } = await supabase
        .from('users')
        .select('user_id, nomor_hp, email, status_akun')
        .ilike('email', normalizedEmail)
        .limit(5);

    if (error) return { user: null, error: error.message };
    return { user: (data && data[0]) || null, error: null };
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const action = body?.action as 'verify' | 'reset';
        const method = body?.method as 'phone' | 'email';
        const contactValue = String(body?.contactValue || '').trim();

        if (!contactValue || (method !== 'phone' && method !== 'email')) {
            return NextResponse.json(
                { error: 'Akun tidak ditemukan. Periksa nomor HP atau email-mu.' },
                { status: 400 }
            );
        }

        const supabase = getAdminSupabase();
        const { user: matchedUser, error: findError } = await findUserByContact(
            supabase,
            method,
            contactValue
        );

        if (findError) {
            return NextResponse.json({ error: findError }, { status: 500 });
        }

        if (!matchedUser) {
            return NextResponse.json(
                { error: 'Akun tidak ditemukan. Periksa nomor HP atau email-mu.' },
                { status: 404 }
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

        // TAHAP 1: Verifikasi akun terdaftar
        if (action === 'verify') {
            return NextResponse.json(
                { message: 'Akun ditemukan. Silakan lanjutkan atur sandi baru.' },
                { status: 200 }
            );
        }

        // TAHAP 2: Validasi OTP simulasi & perbarui kata sandi di Supabase
        if (action === 'reset') {
            const otp = String(body?.otp || '').trim();
            const newPassword = String(body?.newPassword || '');

            const hasLetter = /[a-zA-Z]/.test(newPassword);
            const hasNumber = /[0-9]/.test(newPassword);
            const isPasswordValid = newPassword.length >= 8 && hasLetter && hasNumber;

            if (otp !== '123456' || !isPasswordValid) {
                return NextResponse.json(
                    {
                        error:
                            'OTP atau kata sandi tidak valid. Periksa kode dan syarat sandi.',
                    },
                    { status: 400 }
                );
            }

            const newPasswordHash = hashPassword(newPassword);

            const { error: updateError } = await supabase
                .from('users')
                .update({ password_hash: newPasswordHash })
                .eq('user_id', matchedUser.user_id);

            if (updateError) {
                return NextResponse.json(
                    { error: updateError.message },
                    { status: 500 }
                );
            }

            return NextResponse.json(
                { message: 'Kata sandi berhasil diperbarui.' },
                { status: 200 }
            );
        }

        return NextResponse.json(
            { error: 'Permintaan tidak valid.' },
            { status: 400 }
        );
    } catch (err) {
        const message =
            err instanceof Error ? err.message : 'Terjadi kesalahan server.';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}