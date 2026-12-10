'use client';

import React, { useCallback, useEffect, useId, useState } from 'react';
import { ConsentAuditLog, ConsentModal } from '../us-22-izin-berbagi-data';
import { BagikanTautanPasporModal } from '../us-23-bagikan-tautan-paspor';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type DataScope = 'SCORE_ONLY' | 'SCORE_AND_FACTORS' | 'FULL_REPORT';
export type AccessDuration = '24_HOURS' | '7_DAYS' | '30_DAYS';

export interface ShareConfig {
  shareId: string;
  passportId: string;
  recipientName: string;
  dataScope: DataScope;
  durationLabel: string;
  durationDays: number;
  share_token?: string;
  shareUrl: string;
  link_status?: 'ACTIVE' | 'REVOKED' | 'EXPIRED';
  copy_count?: number;
  last_copied_at?: string | null;
  merchant_id?: string;
  createdAt: string;
  expiresAt: string;
  consentLogId?: string;
  policyVersionId?: string;
}

interface BagikanPasporModalProps {
  isOpen: boolean;
  passportId: string;
  passportSerial: string;
  storeName: string;
  onClose: () => void;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const RECIPIENTS = [
  { value: 'BANK_LENDER', label: 'Bank / Lembaga Pembiayaan' },
  { value: 'SUPPLIER', label: 'Pemasok / Distributor' },
  { value: 'PARTNER', label: 'Mitra Usaha / Partner' },
  { value: 'GOVERNMENT', label: 'Lembaga Pemerintah' },
  { value: 'OTHER', label: 'Lainnya' },
];

const DATA_SCOPE_OPTIONS: { value: DataScope; label: string; desc: string; icon: string }[] = [
  {
    value: 'SCORE_ONLY',
    label: 'Hanya Skor',
    desc: 'Skor & Level Confidence saja',
    icon: 'chart',
  },
  {
    value: 'SCORE_AND_FACTORS',
    label: 'Ringkasan Data',
    desc: 'Skor + Ringkasan 5 Faktor',
    icon: 'list',
  },
  {
    value: 'FULL_REPORT',
    label: 'Lengkap',
    desc: 'Laporan Penuh Paspor SLIKU',
    icon: 'file',
  },
];

const DURATION_OPTIONS: { value: AccessDuration; label: string; days: number }[] = [
  { value: '24_HOURS', label: '24 Jam', days: 1 },
  { value: '7_DAYS', label: '7 Hari', days: 7 },
  { value: '30_DAYS', label: '30 Hari', days: 30 },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function generateShareId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  const ts = Date.now().toString(36);
  return `shr-${ts}-${rand}`;
}

function generateToken(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let token = 'tok_';
  for (let i = 0; i < 16; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
}

function addDaysToDate(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function addHoursToDate(date: Date, hours: number): Date {
  const result = new Date(date);
  result.setHours(result.getHours() + hours);
  return result;
}

function saveToLocalStorage(config: ShareConfig): void {
  try {
    const existing: ShareConfig[] = JSON.parse(
      localStorage.getItem('sliku_passport_share_links') ?? '[]'
    );
    existing.push(config);
    localStorage.setItem('sliku_passport_share_links', JSON.stringify(existing));
  } catch {
    /* silent */
  }
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function IconChart() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

function IconList() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  );
}

function IconFile() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function IconShare() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}

function IconCopy() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconInfo() {
  return (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Main modal component
// ---------------------------------------------------------------------------

export function BagikanPasporModal({
  isOpen,
  passportId,
  passportSerial,
  storeName,
  onClose,
}: BagikanPasporModalProps) {
  const selectId = useId();

  const [recipient, setRecipient] = useState('');
  const [dataScope, setDataScope] = useState<DataScope>('SCORE_ONLY');
  const [duration, setDuration] = useState<AccessDuration>('7_DAYS');

  // Result, consent gate (US-22) & share link modal (US-23) state
  const [shareResult, setShareResult] = useState<ShareConfig | null>(null);
  const [copied, setCopied] = useState(false);
  const [isConsentOpen, setIsConsentOpen] = useState(false);
  const [isShareLinkModalOpen, setIsShareLinkModalOpen] = useState(false);
  const [pendingShareId, setPendingShareId] = useState('');

  // Reset every time modal opens
  useEffect(() => {
    if (isOpen) {
      setRecipient('');
      setDataScope('SCORE_ONLY');
      setDuration('7_DAYS');
      setShareResult(null);
      setCopied(false);
      setIsConsentOpen(false);
      setIsShareLinkModalOpen(false);
      setPendingShareId('');
    }
  }, [isOpen]);

  // Lock body scroll while open
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [isOpen]);

  // Tombol Bagikan membuka modal Consent US-22 terlebih dahulu
  const handleBagikan = useCallback(() => {
    if (!recipient) return;
    setPendingShareId(generateShareId());
    setIsConsentOpen(true);
  }, [recipient]);

  // Lanjutkan pembuatan & penyimpanan tautan berbagi setelah Consent US-22 tersimpan,
  // lalu langsung buka modal Bagikan Tautan Paspor (US-23)
  const handleConsentConfirmed = useCallback(
    (auditLog: ConsentAuditLog) => {
      if (!recipient) return;

      const durationOpt = DURATION_OPTIONS.find(d => d.value === duration)!;
      const now = new Date();
      const expiresAt =
        duration === '24_HOURS'
          ? addHoursToDate(now, 24)
          : addDaysToDate(now, durationOpt.days);

      const token = generateToken();
      const shareUrl = `https://sliku-web.vercel.app/s/${token}`;
      const shareId = pendingShareId || generateShareId();

      const recipientLabel =
        RECIPIENTS.find(r => r.value === recipient)?.label ?? recipient;

      const config: ShareConfig = {
        shareId,
        passportId,
        recipientName: recipientLabel,
        dataScope,
        durationLabel: durationOpt.label,
        durationDays: durationOpt.days,
        share_token: token,
        shareUrl,
        link_status: 'ACTIVE',
        copy_count: 0,
        last_copied_at: null,
        merchant_id: auditLog.merchant_id,
        createdAt: now.toISOString(),
        expiresAt: expiresAt.toISOString(),
        consentLogId: auditLog.consent_log_id,
        policyVersionId: auditLog.policy_version_id,
      };

      saveToLocalStorage(config);
      setShareResult(config);
      setIsConsentOpen(false);
      setIsShareLinkModalOpen(true);
    },
    [recipient, dataScope, duration, passportId, pendingShareId]
  );

  const handleCopy = useCallback(() => {
    if (!shareResult) return;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareResult.shareUrl).catch(() => {/* silent */ });
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }, [shareResult]);

  // Escape key (hanya tutup US-21 jika US-22 dan US-23 tidak sedang terbuka)
  useEffect(() => {
    if (!isOpen || isConsentOpen || isShareLinkModalOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, isConsentOpen, isShareLinkModalOpen, onClose]);

  if (!isOpen) return null;

  const canShare = recipient.length > 0;
  const selectedDurationLabel = DURATION_OPTIONS.find(d => d.value === duration)?.label ?? '';
  const selectedDurationDays = DURATION_OPTIONS.find(d => d.value === duration)?.days ?? 7;
  const selectedRecipientLabel = RECIPIENTS.find(r => r.value === recipient)?.label ?? recipient;

  return (
    <>
      {!isConsentOpen && !isShareLinkModalOpen && (
        // Overlay US-21
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Bagikan Paspor SLIKU"
        >
          {/* Dimmed backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal card */}
          <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-[0_25px_50px_-12px_rgba(10,45,57,0.35)] overflow-hidden animate-in fade-in zoom-in-95 duration-200">

            {/* ---- Header ---- */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-[#E9EFEA]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#D8F1C4] flex items-center justify-center text-[#177A57]">
                  <IconShare />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-[#0B3844] leading-tight">Bagikan Paspor SLIKU</h2>
                  <p className="text-xs text-[#5A7178] mt-0.5">Atur penerima, jenis data, dan batas waktu akses</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal"
                className="w-8 h-8 flex items-center justify-center rounded-full text-[#5A7178] hover:bg-[#F0F4F0] hover:text-[#0B3844] transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* ---- Body ---- */}
            <div className="px-6 py-5 space-y-5 max-h-[70vh] overflow-y-auto">

              {!shareResult ? (
                <>
                  {/* Penerima */}
                  <div className="space-y-1.5">
                    <label htmlFor={`${selectId}-penerima`} className="block text-xs font-bold text-[#0B3844]">
                      Penerima <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id={`${selectId}-penerima`}
                        value={recipient}
                        onChange={e => setRecipient(e.target.value)}
                        className="w-full appearance-none bg-white border border-[#D8DDD7] rounded-xl px-4 py-3 pr-10 text-sm font-medium text-[#10343E] focus:outline-none focus:ring-2 focus:ring-[#177A57]/30 focus:border-[#177A57] transition cursor-pointer"
                      >
                        <option value="" disabled>Pilih penerima</option>
                        {RECIPIENTS.map(r => (
                          <option key={r.value} value={r.value}>{r.label}</option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#5A7178]">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Jenis Data */}
                  <div className="space-y-2">
                    <span className="block text-xs font-bold text-[#0B3844]">Jenis Data</span>
                    <div className="grid grid-cols-3 gap-2">
                      {DATA_SCOPE_OPTIONS.map(opt => {
                        const isSelected = dataScope === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setDataScope(opt.value)}
                            className={[
                              'flex flex-col items-center gap-1.5 px-2 py-3 rounded-xl border-2 text-center transition cursor-pointer',
                              isSelected
                                ? 'border-[#177A57] bg-[#F0FAF5] text-[#0B3844]'
                                : 'border-[#D8DDD7] bg-white text-[#5A7178] hover:border-[#9AC798] hover:bg-[#F8FCF8]',
                            ].join(' ')}
                            aria-pressed={isSelected}
                          >
                            <span className={isSelected ? 'text-[#177A57]' : 'text-[#5A7178]'}>
                              {opt.icon === 'chart' && <IconChart />}
                              {opt.icon === 'list' && <IconList />}
                              {opt.icon === 'file' && <IconFile />}
                            </span>
                            <span className="text-[11px] font-bold leading-tight">{opt.label}</span>
                            <span className="text-[9px] font-medium leading-tight text-[#5A7178]">{opt.desc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Batas Waktu Akses */}
                  <div className="space-y-1.5">
                    <label htmlFor={`${selectId}-durasi`} className="block text-xs font-bold text-[#0B3844]">
                      Batas Waktu Akses
                    </label>
                    <div className="relative">
                      <select
                        id={`${selectId}-durasi`}
                        value={duration}
                        onChange={e => setDuration(e.target.value as AccessDuration)}
                        className="w-full appearance-none bg-white border border-[#D8DDD7] rounded-xl px-4 py-3 pr-10 text-sm font-medium text-[#10343E] focus:outline-none focus:ring-2 focus:ring-[#177A57]/30 focus:border-[#177A57] transition cursor-pointer"
                      >
                        {DURATION_OPTIONS.map(d => (
                          <option key={d.value} value={d.value}>{d.label}</option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#5A7178]">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Info box */}
                  <div className="flex items-start gap-2.5 rounded-xl bg-[#EDFCF2] border border-[#9AC798] px-4 py-3">
                    <span className="text-[#177A57] mt-0.5">
                      <IconInfo />
                    </span>
                    <p className="text-xs text-[#156A3C] font-medium leading-relaxed">
                      Tautan berbagi bersifat unik dan terenkripsi. Hanya data yang Anda pilih yang dapat dilihat oleh penerima, dan akses otomatis berakhir setelah <strong>{selectedDurationLabel}</strong>.
                    </p>
                  </div>
                </>
              ) : (
                /* ---- Hasil: Tautan Berbagi ---- */
                <div className="space-y-4">
                  {/* Success banner */}
                  <div className="rounded-xl bg-[#EDFCF2] border border-[#9AC798] px-4 py-4 space-y-1">
                    <div className="flex items-center gap-2 text-[#177A57]">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      <span className="text-xs font-bold text-[#156A3C]">Tautan Berhasil Dibuat!</span>
                    </div>
                    <p className="text-xs text-[#156A3C] font-medium">
                      Berlaku selama <strong>{shareResult.durationLabel}</strong> · Kedaluwarsa: {new Date(shareResult.expiresAt).toLocaleString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>

                  {/* Info ringkasan */}
                  <div className="rounded-xl bg-[#F6F4E1] border border-[#EAE6D7] px-4 py-3 space-y-1 text-xs font-medium text-[#5A7178]">
                    <p><span className="font-bold text-[#0B3844]">Penerima:</span> {shareResult.recipientName}</p>
                    <p><span className="font-bold text-[#0B3844]">Jenis Data:</span> {DATA_SCOPE_OPTIONS.find(d => d.value === shareResult.dataScope)?.label}</p>
                    <p><span className="font-bold text-[#0B3844]">Paspor:</span> {passportSerial}</p>
                  </div>

                  {/* URL box + copy */}
                  <div className="space-y-2">
                    <span className="block text-xs font-bold text-[#0B3844]">Tautan Berbagi</span>
                    <div className="flex gap-2">
                      <div className="flex-1 min-w-0 bg-[#F0F4F0] border border-[#D8DDD7] rounded-xl px-3 py-2.5 text-xs font-mono text-[#0B3844] overflow-hidden text-ellipsis whitespace-nowrap">
                        {shareResult.shareUrl}
                      </div>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className={[
                          'shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition',
                          copied
                            ? 'bg-[#D8F1C4] text-[#177A57] border border-[#9AC798]'
                            : 'bg-[#0B3844] text-white hover:bg-[#082A33]',
                        ].join(' ')}
                      >
                        {copied ? <IconCheck /> : <IconCopy />}
                        <span>{copied ? 'Disalin!' : 'Salin Tautan'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ---- Footer ---- */}
            <div className="px-6 py-4 border-t border-[#E9EFEA] flex gap-3">
              {!shareResult ? (
                <>
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-3 rounded-full border border-[#D8DDD7] text-sm font-bold text-[#5A7178] hover:bg-[#F0F4F0] hover:text-[#0B3844] transition"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={handleBagikan}
                    disabled={!canShare}
                    className="flex-1 py-3 rounded-full text-sm font-bold text-white transition disabled:opacity-40 disabled:cursor-not-allowed bg-[#177A57] hover:bg-[#115E43] disabled:bg-[#177A57]"
                  >
                    Bagikan
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-full text-sm font-bold text-[#0B3844] border border-[#D8DDD7] hover:bg-[#F0F4F0] transition"
                >
                  Selesai
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Consent US-22 */}
      <ConsentModal
        isOpen={isConsentOpen}
        targetEntityType="SHARE_LINK"
        targetEntityId={pendingShareId}
        passportId={passportId}
        shareScope={{
          recipient_name: selectedRecipientLabel,
          data_scope: dataScope,
          duration_label: selectedDurationLabel,
          duration_days: selectedDurationDays,
        }}
        onConfirmSuccess={handleConsentConfirmed}
        onCancel={() => setIsConsentOpen(false)}
      />

      {/* Modal Bagikan Tautan Paspor US-23 */}
      <BagikanTautanPasporModal
        isOpen={isShareLinkModalOpen}
        shareId={shareResult?.shareId}
        storeName={storeName}
        onClose={() => {
          setIsShareLinkModalOpen(false);
          onClose();
        }}
      />
    </>
  );
}
