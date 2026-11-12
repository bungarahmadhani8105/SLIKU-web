import React from "react";

export function SlikuLogoIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo SLIKU"
    >
      <rect x="6" y="8" width="34" height="34" rx="6" stroke="currentColor" strokeWidth="2.5" />
      <path d="M12 4L40 4C41.1 4 42 4.9 42 6V38" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M32 17C32 14.8 30.2 13 28 13H20C17.8 13 16 14.8 16 17C16 20.2 18.2 21.6 21 22.4L27 24C29.8 24.8 32 26.2 32 29.4C32 32.2 29.8 34 27 34H19C16.8 34 15 32.2 15 30"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="24" y1="9" x2="24" y2="13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="24" y1="34" x2="24" y2="38" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

// Fitur 1: Pencatatan Keuangan (Invoice / Receipt with coin)
export function InvoiceIcon({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className}>
      <rect x="8" y="6" width="24" height="34" rx="3" fill="#E8F2EB" stroke="#2D6A4F" strokeWidth="2.5" strokeDasharray="1 0" />
      <path d="M14 14H26M14 20H26M14 26H20" stroke="#2D6A4F" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="34" cy="32" r="8" fill="#FFF5D1" stroke="#B4BD62" strokeWidth="2.5" />
      <text x="34" y="36" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0D3243">$</text>
    </svg>
  );
}

// Fitur 2: Laporan Paspor SLIKU (Passport with checkmark badge)
export function PassportBadgeIcon({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className}>
      <rect x="8" y="8" width="26" height="32" rx="4" fill="#E8F2EB" stroke="#2D6A4F" strokeWidth="2.5" />
      <circle cx="21" cy="22" r="6" stroke="#2D6A4F" strokeWidth="2" strokeDasharray="2 2" />
      <path d="M14 32H28" stroke="#2D6A4F" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="34" cy="32" r="7" fill="#B4BD62" stroke="#0D3243" strokeWidth="2" />
      <path d="M31 32L33 34L37 30" stroke="#0D3243" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Fitur 3: Analisis Kesiapan Usaha (Bar chart with upward arrow)
export function GrowthChartIcon({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className}>
      <rect x="10" y="26" width="6" height="14" rx="1" fill="#8EBD9D" stroke="#2D6A4F" strokeWidth="2" />
      <rect x="20" y="20" width="6" height="20" rx="1" fill="#8EBD9D" stroke="#2D6A4F" strokeWidth="2" />
      <rect x="30" y="14" width="6" height="26" rx="1" fill="#B4BD62" stroke="#2D6A4F" strokeWidth="2" />
      <path d="M10 20L20 13L32 7M32 7H24M32 7V15" stroke="#2D6A4F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Fitur 4: Koneksi Lembaga Keuangan (Bank building with handshake)
export function BankHandshakeIcon({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className}>
      <path d="M8 18L24 8L40 18H8Z" fill="#FFF5D1" stroke="#0D3243" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="12" y="18" width="4" height="12" fill="#8EBD9D" stroke="#0D3243" strokeWidth="2" />
      <rect x="22" y="18" width="4" height="12" fill="#8EBD9D" stroke="#0D3243" strokeWidth="2" />
      <rect x="32" y="18" width="4" height="12" fill="#8EBD9D" stroke="#0D3243" strokeWidth="2" />
      <rect x="8" y="30" width="32" height="4" fill="#0D3243" rx="1" />
      <circle cx="24" cy="38" r="8" fill="#B4BD62" stroke="#0D3243" strokeWidth="2" />
      <path d="M19 38L23 40L25 36L29 38" stroke="#0D3243" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Generic icons
export function ShieldCheckIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

export function GiftIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13" />
      <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
    </svg>
  );
}

export function CheckCircleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

export function SparklesIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
    </svg>
  );
}

