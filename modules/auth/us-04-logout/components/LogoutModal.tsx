'use client';

import React, { useEffect } from 'react';

interface LogoutModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function LogoutModal({ isOpen, onConfirm, onCancel }: LogoutModalProps) {
  // Tutup modal jika pengguna menekan tombol Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2B3C]/65 backdrop-blur-[2px] animate-fadeIn"
      onClick={onCancel}
    >
      {/* Kontainer Modal Kuning Lembut (#FAF3D3) */}
      <div
        className="w-full max-w-[380px] rounded-[24px] bg-[#FAF3D3] p-7 sm:p-8 text-center shadow-2xl border border-[#EDE3B8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ilustrasi Maskot Ciku */}
        <div className="w-24 h-24 mx-auto mb-5 rounded-2xl bg-[#EFE6C0]/75 flex items-center justify-center overflow-hidden p-1.5">
          <img
            src="/images/ciku-logout.png"
            alt="Maskot Ciku SLIKU"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.src.endsWith('/images/ciku-logout.png')) {
                target.src = '/images/ciku-dashboard.png';
              } else if (target.src.endsWith('/images/ciku-dashboard.png')) {
                target.src = '/images/ciku-login.png';
              }
            }}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Judul Utama */}
        <h2
          id="logout-modal-title"
          className="text-xl sm:text-2xl font-extrabold text-[#0B2B3C] tracking-tight mb-2.5"
        >
          Keluar dari SLIKU?
        </h2>

        {/* Teks Deskripsi */}
        <p className="text-sm text-[#2C4756] leading-relaxed max-w-[260px] mx-auto mb-7">
          Datamu tetap tersimpan aman. Kamu bisa masuk lagi kapan saja.
        </p>

        {/* Tombol Aksi */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={onConfirm}
            className="w-full py-3.5 px-6 rounded-xl bg-[#0B2B3C] hover:bg-[#08202D] active:scale-[0.99] text-white text-sm font-bold transition shadow-sm cursor-pointer"
          >
            Ya, Logout
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="w-full py-3.5 px-6 rounded-xl bg-[#FAF3D3] hover:bg-[#F2E9C2] active:scale-[0.99] text-[#0B2B3C] text-sm font-bold border-[1.5px] border-[#0B2B3C] transition cursor-pointer"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  );
}