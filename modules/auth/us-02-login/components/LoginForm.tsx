'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function LoginForm() {
    const router = useRouter();

    const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone');
    const [contactValue, setContactValue] = useState('');
    const [passwordValue, setPasswordValue] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSwitchMethod = (method: 'phone' | 'email') => {
        setLoginMethod(method);
        setContactValue('');
        setErrorMessage('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');

        const trimmedContact = contactValue.trim();
        const trimmedPassword = passwordValue.trim();

        // Validasi wajib isi di sisi klien
        if (!trimmedContact || !trimmedPassword) {
            setErrorMessage(
                loginMethod === 'phone'
                    ? 'Kredensial tidak cocok. Periksa nomor HP dan kata sandimu.'
                    : 'Kredensial tidak cocok. Periksa email dan kata sandimu.'
            );
            return;
        }

        // Validasi format dasar sesuai metode login
        if (loginMethod === 'phone') {
            const cleanPhone = trimmedContact.replace(/\D/g, '').replace(/^0+/, '');
            if (cleanPhone.length < 9 || cleanPhone.length > 13) {
                setErrorMessage(
                    'Kredensial tidak cocok. Periksa nomor HP dan kata sandimu.'
                );
                return;
            }
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(trimmedContact)) {
                setErrorMessage(
                    'Kredensial tidak cocok. Periksa email dan kata sandimu.'
                );
                return;
            }
        }

        setIsLoading(true);

        // Simulasi pengecekan tabel users (email/nomor_hp, password, status_akun)
        setTimeout(() => {
            const normalizedPhone = trimmedContact
                .replace(/\D/g, '')
                .replace(/^0+/, '');
            const normalizedEmail = trimmedContact.toLowerCase();

            // Simulasi akun dinonaktifkan (sesuai User Flow US-02)
            const isInactiveAccount =
                (loginMethod === 'phone' && normalizedPhone === '89999999999') ||
                (loginMethod === 'email' && normalizedEmail === 'nonaktif@sliku.id');

            if (isInactiveAccount) {
                setIsLoading(false);
                setErrorMessage(
                    'Akun Dinonaktifkan. Silakan hubungi layanan bantuan SLIKU.'
                );
                return;
            }

            // Simulasi kredensial valid untuk demo
            const isValidUser =
                (loginMethod === 'phone' && normalizedPhone === '81234567890') ||
                (loginMethod === 'email' && normalizedEmail === 'umkm@sliku.id');

            const isValidPassword =
                trimmedPassword === 'Password123' || trimmedPassword === '12345678';

            if (!isValidUser || !isValidPassword) {
                setIsLoading(false);
                setErrorMessage(
                    loginMethod === 'phone'
                        ? 'Kredensial tidak cocok. Periksa nomor HP dan kata sandimu.'
                        : 'Kredensial tidak cocok. Periksa email dan kata sandimu.'
                );
                return;
            }

            // Reset status logout, simpan token sesi dummy, dan arahkan ke Dashboard
            localStorage.removeItem('sliku_logged_out');
            localStorage.setItem('sliku_session_token', 'demo-jwt-token-sliku');
            router.push('/dashboard');
        }, 400);
    };

    return (
        <div className="min-h-screen bg-[#FFF5D1] flex flex-col relative overflow-hidden">
            {/* HEADER BAR */}
            <header className="w-full bg-[#0D3243] text-white px-6 sm:px-12 py-4 flex items-center justify-between relative overflow-hidden z-10">
                <div className="flex items-center gap-4">
                    <Link href="/" className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center font-black text-lg tracking-tighter text-white">
                            S
                        </div>
                        <span className="text-xl sm:text-2xl font-black tracking-wide">
                            SLIKU
                        </span>
                    </Link>
                    <div className="h-6 w-[1px] bg-white/30" />
                    <p className="text-xs sm:text-sm italic text-white/90 font-light">
                        Know Your Limits. Unlock your growth.
                    </p>
                </div>

                {/* Dekorasi bentuk organik kanan atas */}
                <div className="hidden sm:block pointer-events-none">
                    <div className="w-40 h-20 bg-[#8EBD9D]/40 rounded-tl-full absolute -bottom-6 right-16" />
                    <div className="w-32 h-24 bg-[#B4BD62]/50 rounded-tl-full absolute -bottom-4 -right-4" />
                </div>
            </header>

            {/* KONTEN UTAMA (2 KOLOM DESKTOP) */}
            <main className="flex-1 w-full max-w-6xl mx-auto px-6 sm:px-10 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
                {/* PANEL KIRI: SAMBUTAN & MASKOT CIKU */}
                <div className="lg:col-span-6 flex flex-col justify-between">
                    <div className="max-w-md">
                        <h1 className="text-3xl sm:text-4xl font-black text-[#0D3243] tracking-tight leading-tight mb-3">
                            Selamat Datang <br />
                            di SLIKU
                        </h1>
                        <p className="text-zinc-600 text-base sm:text-lg leading-relaxed">
                            Masuk ke akun Anda untuk mulai mencatat keuangan usaha Anda.
                        </p>
                    </div>

                    {/* Ilustrasi Ciku + Laptop */}
                    <div className="my-6 sm:my-8 flex justify-center lg:justify-start">
                        <div className="relative w-64 h-64 sm:w-80 sm:h-80">
                            <img
                                src="/images/ciku-login.png"
                                alt="Maskot Ciku SLIKU menggunakan laptop"
                                onError={(e) => {
                                    e.currentTarget.src = '/images/ciku-register-phone.png';
                                }}
                                className="w-full h-full object-contain drop-shadow-xl"
                            />
                        </div>
                    </div>

                    {/* Panduan kredensial demo untuk presentasi sprint */}
                    <div className="bg-white/75 backdrop-blur-sm border border-[#E8E2D2] rounded-2xl p-3.5 text-xs text-zinc-600 max-w-md">
                        <p className="font-bold text-[#0D3243] mb-1">💡 Akun Demo Sprint:</p>
                        <p>
                            No. HP: <span className="font-semibold text-[#0D3243]">81234567890</span>{' '}
                            atau Email:{' '}
                            <span className="font-semibold text-[#0D3243]">umkm@sliku.id</span>
                        </p>
                        <p>
                            Kata Sandi:{' '}
                            <span className="font-semibold text-[#0D3243]">Password123</span>
                        </p>
                    </div>
                </div>

                {/* PANEL KANAN: KARTU LOGIN */}
                <div className="lg:col-span-6 w-full">
                    <div className="bg-white rounded-3xl shadow-xl border border-[#E8E2D2]/80 p-6 sm:p-10 max-w-lg mx-auto">
                        <h2 className="text-2xl sm:text-3xl font-black text-[#0D3243] mb-1">
                            Masuk ke SLIKU
                        </h2>
                        <p className="text-sm text-zinc-500 mb-6">
                            Pakai nomor HP atau email yang terdaftar.
                        </p>

                        {/* TAB METODE LOGIN */}
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <button
                                type="button"
                                onClick={() => handleSwitchMethod('phone')}
                                className={`py-2.5 px-4 rounded-full text-sm font-bold transition-all cursor-pointer ${loginMethod === 'phone'
                                        ? 'bg-[#0D3243] text-white shadow-sm'
                                        : 'bg-white text-[#0D3243] border border-[#0D3243]/40 hover:bg-zinc-50'
                                    }`}
                            >
                                Nomor HP
                            </button>
                            <button
                                type="button"
                                onClick={() => handleSwitchMethod('email')}
                                className={`py-2.5 px-4 rounded-full text-sm font-bold transition-all cursor-pointer ${loginMethod === 'email'
                                        ? 'bg-[#0D3243] text-white shadow-sm'
                                        : 'bg-white text-[#0D3243] border border-[#0D3243]/40 hover:bg-zinc-50'
                                    }`}
                            >
                                Email
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                            {/* INPUT KONTAK (NOMOR HP / EMAIL) */}
                            <div>
                                <label
                                    htmlFor="login-contact"
                                    className="block text-sm font-bold text-[#0D3243] mb-2"
                                >
                                    {loginMethod === 'phone' ? 'Nomor HP' : 'Email'}
                                </label>

                                {loginMethod === 'phone' ? (
                                    <div className="flex items-center rounded-full border border-zinc-300 bg-white px-4 py-3 focus-within:border-[#0D3243] focus-within:ring-2 focus-within:ring-[#0D3243]/15 transition-all">
                                        <span className="text-sm font-bold text-[#0D3243] pr-3 border-r border-zinc-300 select-none">
                                            +62
                                        </span>
                                        <input
                                            id="login-contact"
                                            type="tel"
                                            inputMode="numeric"
                                            value={contactValue}
                                            onChange={(e) => {
                                                setContactValue(e.target.value);
                                                if (errorMessage) setErrorMessage('');
                                            }}
                                            placeholder="812 3456 7890"
                                            className="w-full pl-3 text-sm text-zinc-800 placeholder:text-zinc-400 outline-none bg-transparent"
                                        />
                                    </div>
                                ) : (
                                    <input
                                        id="login-contact"
                                        type="email"
                                        value={contactValue}
                                        onChange={(e) => {
                                            setContactValue(e.target.value);
                                            if (errorMessage) setErrorMessage('');
                                        }}
                                        placeholder="nama@email.com"
                                        className="w-full rounded-full border border-zinc-300 bg-white px-5 py-3 text-sm text-zinc-800 placeholder:text-zinc-400 outline-none focus:border-[#0D3243] focus:ring-2 focus:ring-[#0D3243]/15 transition-all"
                                    />
                                )}
                            </div>

                            {/* INPUT KATA SANDI */}
                            <div>
                                <label
                                    htmlFor="login-password"
                                    className="block text-sm font-bold text-[#0D3243] mb-2"
                                >
                                    Kata Sandi
                                </label>
                                <div className="flex items-center rounded-full border border-zinc-300 bg-white px-5 py-3 focus-within:border-[#0D3243] focus-within:ring-2 focus-within:ring-[#0D3243]/15 transition-all">
                                    <input
                                        id="login-password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={passwordValue}
                                        onChange={(e) => {
                                            setPasswordValue(e.target.value);
                                            if (errorMessage) setErrorMessage('');
                                        }}
                                        placeholder="••••••••"
                                        className="w-full text-sm text-zinc-800 placeholder:text-zinc-400 outline-none bg-transparent"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={
                                            showPassword
                                                ? 'Sembunyikan kata sandi'
                                                : 'Lihat kata sandi'
                                        }
                                        className="text-zinc-500 hover:text-[#0D3243] ml-2 cursor-pointer"
                                    >
                                        {showPassword ? (
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                                                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                                                <line x1="1" y1="1" x2="23" y2="23" />
                                            </svg>
                                        ) : (
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                <circle cx="12" cy="12" r="3" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* PESAN ERROR (STATE 2 WIREFRAME) */}
                            {errorMessage && (
                                <div
                                    role="alert"
                                    className="rounded-2xl bg-[#FDF2F0] border border-[#B4472F]/30 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#B4472F] font-semibold"
                                >
                                    <span className="mt-0.5 shrink-0">⚠️</span>
                                    <span>{errorMessage}</span>
                                </div>
                            )}

                            {/* LUPA KATA SANDI & TOMBOL MASUK */}
                            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <Link
                                    href="/forgot-password"
                                    className="text-xs sm:text-sm font-semibold text-[#0D3243] underline hover:text-[#2D6A4F] transition-colors"
                                >
                                    Lupa kata sandi?
                                </Link>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full sm:w-auto min-w-[180px] min-h-[46px] px-8 py-3 rounded-full text-sm sm:text-base font-bold bg-[#0D3243] text-white hover:bg-[#092230] active:scale-95 disabled:opacity-60 transition-all shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    <span>{isLoading ? 'Memproses...' : 'Masuk'}</span>
                                    {!isLoading && (
                                        <svg
                                            className="w-4 h-4"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2.5"
                                            viewBox="0 0 24 24"
                                        >
                                            <line x1="5" y1="12" x2="19" y2="12" />
                                            <polyline points="12 5 19 12 12 19" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </form>

                        {/* FOOTER LINK DAFTAR */}
                        <div className="mt-6 pt-4 border-t border-zinc-100 text-center sm:text-right">
                            <p className="text-xs sm:text-sm text-zinc-600">
                                Belum punya akun?{' '}
                                <Link
                                    href="/register"
                                    className="font-bold text-[#0D3243] underline hover:text-[#2D6A4F]"
                                >
                                    Daftar
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            {/* DEKORASI ORGANIK BAWAH */}
            <div className="pointer-events-none fixed bottom-0 left-0 w-48 h-24 bg-[#8EBD9D]/25 rounded-tr-full -z-0" />
            <div className="pointer-events-none fixed bottom-0 right-0 w-56 h-28 bg-[#8EBD9D]/25 rounded-tl-full -z-0" />
        </div>
    );
}