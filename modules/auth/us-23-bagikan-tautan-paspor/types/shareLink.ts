/**
 * US-23: Bagikan Tautan Paspor — Tipe & Konstanta
 */

export const SHARE_ACTIVITY_LOGS_STORAGE_KEY =
  'sliku_passport_share_activity_logs';

export type ShareActionType = 'COPY_LINK' | 'NATIVE_SHARE';
export type ShareChannelHint = 'CLIPBOARD' | 'OS_SHARE_SHEET';
export type ActiveShareLinkStatus = 'ACTIVE' | 'EXPIRED' | 'REVOKED';

export interface PassportShareActivityLog {
  log_id: string;
  share_id: string;
  merchant_id: string;
  action_type: ShareActionType;
  channel_hint: ShareChannelHint;
  logged_at: string; // ISO-8601 WIB (+07:00)
}

export interface ActiveShareLinkDetails {
  shareId: string;
  passportId: string;
  shareToken: string;
  shareUrl: string;
  linkStatus: ActiveShareLinkStatus;
  recipientName: string;
  dataScope: string;
  durationLabel: string;
  expiresAt: string;
  copyCount: number;
  lastCopiedAt: string | null;
}
