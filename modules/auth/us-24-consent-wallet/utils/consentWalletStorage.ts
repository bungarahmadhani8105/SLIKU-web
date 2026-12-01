import { getActiveMerchantId } from '../../../../shared/utils/dailyClosingStorage';
import { formatWibIsoTimestamp } from '../../us-22-izin-berbagi-data';
import {
  ConsentRevocationLog,
  ConsentWalletRecipientItem,
  REVOCATION_LOGS_STORAGE_KEY,
  SHARE_LINKS_STORAGE_KEY,
  SHARE_LINKS_UPDATED_EVENT,
  ShareLinkStatus,
} from '../types/consentWallet';

interface RawShareLinkRecord {
  shareId?: unknown;
  share_id?: unknown;
  passportId?: unknown;
  passport_id?: unknown;
  recipientName?: unknown;
  recipient_name?: unknown;
  dataScope?: unknown;
  data_scope?: unknown;
  data_scope_label?: unknown;
  durationLabel?: unknown;
  durationDays?: unknown;
  duration_days?: unknown;
  shareUrl?: unknown;
  share_url?: unknown;
  linkStatus?: unknown;
  link_status?: unknown;
  createdAt?: unknown;
  created_at?: unknown;
  expiresAt?: unknown;
  expires_at?: unknown;
  revokedAt?: unknown;
  revoked_at?: unknown;
  [key: string]: unknown;
}

function toStringOrEmpty(val: unknown): string {
  return typeof val === 'string' ? val.trim() : '';
}

function toNumberOrDefault(val: unknown, fallback: number): number {
  return typeof val === 'number' && Number.isFinite(val) ? val : fallback;
}

export function mapDataScopeToLabel(scope: string): string {
  switch (scope) {
    case 'SCORE_ONLY':
      return 'Hanya Skor';
    case 'SCORE_AND_FACTORS':
      return 'Ringkasan Data';
    case 'FULL_REPORT':
      return 'Lengkap';
    default:
      return scope || 'Hanya Skor';
  }
}

function resolveLinkStatus(
  rawStatus: string,
  expiresAt: string
): ShareLinkStatus {
  const upper = rawStatus.toUpperCase();
  if (upper === 'REVOKED') return 'REVOKED';
  if (upper === 'EXPIRED') return 'EXPIRED';

  if (expiresAt) {
    const expiryMs = new Date(expiresAt).getTime();
    if (!Number.isNaN(expiryMs) && expiryMs <= Date.now()) {
      return 'EXPIRED';
    }
  }

  return 'ACTIVE';
}

function normalizeShareLink(
  raw: RawShareLinkRecord,
  index: number
): ConsentWalletRecipientItem {
  const shareId =
    toStringOrEmpty(raw.shareId) ||
    toStringOrEmpty(raw.share_id) ||
    `shr-item-${index}`;
  const passportId =
    toStringOrEmpty(raw.passportId) || toStringOrEmpty(raw.passport_id);
  const recipientName =
    toStringOrEmpty(raw.recipientName) ||
    toStringOrEmpty(raw.recipient_name) ||
    'Penerima Tidak Diketahui';
  const dataScope =
    toStringOrEmpty(raw.dataScope) ||
    toStringOrEmpty(raw.data_scope) ||
    'SCORE_ONLY';
  const explicitScopeLabel = toStringOrEmpty(raw.data_scope_label);
  const dataScopeLabel = explicitScopeLabel || mapDataScopeToLabel(dataScope);

  const durationDays = toNumberOrDefault(
    raw.durationDays ?? raw.duration_days,
    7
  );
  const rawDurationLabel = toStringOrEmpty(raw.durationLabel);
  const durationLabel =
    rawDurationLabel ||
    (durationDays === 1 ? '24 Jam' : `${durationDays} Hari`);

  const shareUrl =
    toStringOrEmpty(raw.shareUrl) || toStringOrEmpty(raw.share_url);
  const createdAt =
    toStringOrEmpty(raw.createdAt) || toStringOrEmpty(raw.created_at);
  const expiresAt =
    toStringOrEmpty(raw.expiresAt) || toStringOrEmpty(raw.expires_at);
  const revokedAt =
    toStringOrEmpty(raw.revokedAt) ||
    toStringOrEmpty(raw.revoked_at) ||
    undefined;

  const rawStatus =
    toStringOrEmpty(raw.link_status) || toStringOrEmpty(raw.linkStatus);
  const linkStatus = resolveLinkStatus(rawStatus, expiresAt);

  return {
    shareId,
    passportId,
    recipientName,
    dataScope,
    dataScopeLabel,
    durationLabel,
    durationDays,
    shareUrl,
    linkStatus,
    createdAt,
    expiresAt,
    revokedAt,
  };
}

function sortWalletItems(
  items: ConsentWalletRecipientItem[]
): ConsentWalletRecipientItem[] {
  const priority: Record<ShareLinkStatus, number> = {
    ACTIVE: 0,
    EXPIRED: 1,
    REVOKED: 2,
  };
  return [...items].sort((a, b) => {
    const pDiff = priority[a.linkStatus] - priority[b.linkStatus];
    if (pDiff !== 0) return pDiff;
    const tA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const tB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return tB - tA;
  });
}

export function readConsentWalletLinks(): ConsentWalletRecipientItem[] {
  if (typeof window === 'undefined') return [];

  try {
    const raw = window.localStorage.getItem(SHARE_LINKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const normalized = parsed
      .filter(
        (item): item is RawShareLinkRecord =>
          typeof item === 'object' && item !== null
      )
      .map((item, idx) => normalizeShareLink(item, idx));

    return sortWalletItems(normalized);
  } catch {
    return [];
  }
}

function generateRevocationId(date: Date): string {
  const wibDate = formatWibIsoTimestamp(date).slice(0, 10).replace(/-/g, '');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `rev-${wibDate}-${rand}`;
}

export function revokeShareLinkById(
  shareId: string,
  recipientName: string
): {
  updatedLinks: ConsentWalletRecipientItem[];
  revocationLog: ConsentRevocationLog;
} {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    throw new Error('Penyimpanan browser tidak tersedia.');
  }

  const rawLinksStr = window.localStorage.getItem(SHARE_LINKS_STORAGE_KEY);
  const parsedLinks: unknown = rawLinksStr ? JSON.parse(rawLinksStr) : [];
  if (!Array.isArray(parsedLinks)) {
    throw new Error('Format daftar tautan berbagi tidak valid.');
  }

  let matchFound = false;
  const now = new Date();
  const revokedAtWib = formatWibIsoTimestamp(now);

  const nextRawLinks = parsedLinks.map((entry) => {
    if (typeof entry !== 'object' || entry === null) return entry;
    const record = entry as RawShareLinkRecord;
    const id = toStringOrEmpty(record.shareId) || toStringOrEmpty(record.share_id);
    if (id !== shareId) return entry;

    matchFound = true;
    return {
      ...record,
      link_status: 'REVOKED',
      revoked_at: revokedAtWib,
    };
  });

  if (!matchFound) {
    throw new Error('Data tautan penerima yang dipilih tidak ditemukan.');
  }

  const userAgent =
    typeof navigator !== 'undefined' && navigator.userAgent
      ? navigator.userAgent
      : 'unknown';

  const revocationLog: ConsentRevocationLog = {
    revocation_id: generateRevocationId(now),
    share_id: shareId,
    merchant_id: getActiveMerchantId(),
    recipient_name: recipientName,
    revocation_reason:
      'Dicabut oleh pemilik data melalui Izin Akses Data (Consent Wallet)',
    device_user_agent: userAgent,
    revoked_at: revokedAtWib,
  };

  const rawLogsStr = window.localStorage.getItem(REVOCATION_LOGS_STORAGE_KEY);
  const existingLogs: unknown = rawLogsStr ? JSON.parse(rawLogsStr) : [];
  const nextLogs = Array.isArray(existingLogs)
    ? [...existingLogs, revocationLog]
    : [revocationLog];

  // Simpan pembaruan status tautan dan log audit pencabutan secara atomik
  const prevLinksSnapshot = rawLinksStr;
  window.localStorage.setItem(
    SHARE_LINKS_STORAGE_KEY,
    JSON.stringify(nextRawLinks)
  );

  try {
    window.localStorage.setItem(
      REVOCATION_LOGS_STORAGE_KEY,
      JSON.stringify(nextLogs)
    );
  } catch (err) {
    // Rollback status tautan jika pencatatan audit log gagal
    if (prevLinksSnapshot !== null) {
      window.localStorage.setItem(SHARE_LINKS_STORAGE_KEY, prevLinksSnapshot);
    } else {
      window.localStorage.removeItem(SHARE_LINKS_STORAGE_KEY);
    }
    throw err;
  }

  window.dispatchEvent(new Event(SHARE_LINKS_UPDATED_EVENT));

  const updatedLinks = sortWalletItems(
    nextRawLinks
      .filter(
        (item): item is RawShareLinkRecord =>
          typeof item === 'object' && item !== null
      )
      .map((item, idx) => normalizeShareLink(item, idx))
  );

  return { updatedLinks, revocationLog };
}
