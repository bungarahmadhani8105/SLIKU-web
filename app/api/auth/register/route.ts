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
    const derived = crypto.scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${derived}`;
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const method = body?.method as 'phone' | 'email';
        const contactValue = String(body?.contactValue || '').trim();
        const password = String(body?.password || '');
        const agree = Boolean(body?.agree);

        if (!agree) {
            return NextResponse.json(
                {
                    error:
                        'Anda wajib menyetujui Syarat & Ketentuan dan Kebijakan Privasi.',
                },
                { status: 400 }
            );
        }

        if (
            password.length < 8 ||
            !/[a-zA-Z]/.test(password) ||
            !/[0-9]/.test(password)
        ) {
            return NextResponse.json(
                {
                    error:
                        'Kata sandi minimal 8 karakter dan mengandung huruf serta angka.',
                },
                { status: 400 }
            );
        }

        let nomorHp: string | null = null;
        let email: string | null = null;

        if (method === 'phone') {
            const cleanPhone = contactValue.replace(/\D/g, '');
            const isIndoPhone =
                cleanPhone.startsWith('08') ||
                cleanPhone.startsWith('628') ||
                cleanPhone.startsWith('8');

            if (
                !cleanPhone ||
                cleanPhone.length < 10 ||
                cleanPhone.length > 14 ||
                !isIndoPhone
            ) {
                return NextResponse.json(
                    { error: 'Format nomor HP tidak valid.' },
                    { status: 400 }
                );
            }
            nomorHp = cleanPhone;
        } else if (method === 'email') {
            const normalizedEmail = contactValue.toLowerCase();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
                return NextResponse.json(
                    { error: 'Format email tidak valid.' },
                    { status: 400 }
                );
            }
            email = normalizedEmail;
        } else {
            return NextResponse.json(
                { error: 'Metode pendaftaran tidak valid.' },
                { status: 400 }
            );
        }

        const supabase = getAdminSupabase();

        if (nomorHp) {
            const { data: existingPhone, error: phoneErr } = await supabase
                .from('users')
                .select('user_id')
                .eq('nomor_hp', nomorHp)
                .maybeSingle();

            if (phoneErr) {
                return NextResponse.json({ error: phoneErr.message }, { status: 500 });
            }
            if (existingPhone) {
                return NextResponse.json(
                    { error: 'Nomor HP sudah terdaftar. Silakan masuk.' },
                    { status: 409 }
                );
            }
        }

        if (email) {
            const { data: existingEmail, error: emailErr } = await supabase
                .from('users')
                .select('user_id')
                .eq('email', email)
                .maybeSingle();

            if (emailErr) {
                return NextResponse.json({ error: emailErr.message }, { status: 500 });
            }
            if (existingEmail) {
                return NextResponse.json(
                    { error: 'Email sudah terdaftar. Silakan masuk.' },
                    { status: 409 }
                );
            }
        }

        const userId = crypto.randomUUID();
        const passwordHash = hashPassword(password);

        const { data: createdUser, error: insertErr } = await supabase
            .from('users')
            .insert({
                user_id: userId,
                nomor_hp: nomorHp,
                email,
                password_hash: passwordHash,
                status_akun: 'Aktif',
            })
            .select('user_id, nomor_hp, email, status_akun, created_at')
            .single();

        if (insertErr) {
            return NextResponse.json({ error: insertErr.message }, { status: 500 });
        }

        return NextResponse.json(
            {
                message: 'Akun berhasil dibuat.',
                user: createdUser,
            },
            { status: 201 }
        );
    } catch (err) {
        const message =
            err instanceof Error ? err.message : 'Terjadi kesalahan server.';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}