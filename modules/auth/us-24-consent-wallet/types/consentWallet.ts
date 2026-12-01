/**
 * US-24: Manajemen Akses di Consent Wallet (Izin Akses Data) — Tipe & Konstanta
 */

export const SHARE_LINKS_STORAGE_KEY = 'sliku_passport_share_links';
export const REVOCATION_LOGS_STORAGE_KEY = 'sliku_consent_revocation_logs';
export const SHARE_LINKS_UPDATED_EVENT = 'sliku-share-links-updated';

export type ShareLinkStatus = 'ACTIVE' | 'REVOKED' | 'EXPIRED';

export interface ConsentWalletRecipientItem {
  shareId: string;
  passportId: string;
  recipientName: string;
  dataScope: string;
  dataScopeLabel: string;
  durationLabel: string;
  durationDays: number;
  shareUrl: string;
  linkStatus: ShareLinkStatus;
  createdAt: string;
  expiresAt: string;
  revokedAt?: string;
}

export interface ConsentRevocationLog {
  revocation_id: string;
  share_id: string;
  merchant_id: string;
  recipient_name: string;
  revocation_reason: string;
  device_user_agent: string;
  revoked_at: string; // ISO-8601 WIB (+07:00)
}
