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