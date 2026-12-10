import { getActiveMerchantId } from '../../../../shared/utils/dailyClosingStorage';
import { formatWibIsoTimestamp } from '../../us-22-izin-berbagi-data';
import {
  SHARE_LINKS_STORAGE_KEY,
  SHARE_LINKS_UPDATED_EVENT,
} from '../../us-24-consent-wallet';
import {
  ActiveShareLinkDetails,
  ActiveShareLinkStatus,
  PassportShareActivityLog,
  SHARE_ACTIVITY_LOGS_STORAGE_KEY,
  ShareActionType,
  ShareChannelHint,
} from '../types/shareLink';

interface RawShareLinkEntry {
  shareId?: unknown;
  share_id?: unknown;
  passportId?: unknown;
  passport_id?: unknown;
  share_token?: unknown;
  shareToken?: unknown;
  shareUrl?: unknown;
  share_url?: unknown;
  recipientName?: unknown;
  recipient_name?: unknown;
  dataScope?: unknown;
  data_scope?: unknown;
  durationLabel?: unknown;
  durationDays?: unknown;
  duration_days?: unknown;
  link_status?: unknown;
  linkStatus?: unknown;
  expiresAt?: unknown;
  expires_at?: unknown;
  createdAt?: unknown;
  created_at?: unknown;
  copy_count?: unknown;
  last_copied_at?: unknown;
  [key: string]: unknown;
}

function toStr(val: unknown): string {
  return typeof val === 'string' ? val.trim() : '';
}

function extractShareToken(raw: RawShareLinkEntry): string {
  const explicitToken = toStr(raw.share_token) || toStr(raw.shareToken);
  if (explicitToken) return explicitToken;

  const rawUrl = toStr(raw.shareUrl) || toStr(raw.share_url);
  if (rawUrl) {
    const parts = rawUrl.split('/').filter(Boolean);
    const last = parts[parts.length - 1];
    if (last) return last;
  }

  return '';
}

function resolveStatus(
  rawStatus: string,
  expiresAt: string
): ActiveShareLinkStatus {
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

/**
 * Muat detail tautan berbagi berdasarkan shareId (atau entri terbaru)
 * dari localStorage ('sliku_passport_share_links').
 */
export function readActiveShareLink(
  targetShareId?: string
): ActiveShareLinkDetails {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    throw new Error('Penyimpanan browser tidak tersedia.');
  }

  const rawStr = window.localStorage.getItem(SHARE_LINKS_STORAGE_KEY);
  if (!rawStr) {
    throw new Error('Data tautan berbagi tidak ditemukan.');
  }

  const parsed: unknown = JSON.parse(rawStr);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error('Daftar tautan berbagi kosong atau tidak valid.');
  }

  const entries = parsed.filter(
    (item): item is RawShareLinkEntry =>
      typeof item === 'object' && item !== null
  );

  let matched: RawShareLinkEntry | undefined;
  if (targetShareId) {
    matched = entries.find(
      (item) => (toStr(item.shareId) || toStr(item.share_id)) === targetShareId
    );
  }
  if (!matched) {
    matched = entries[entries.length - 1];
  }

  if (!matched) {
    throw new Error('Tautan berbagi tidak ditemukan.');
  }

  const shareId = toStr(matched.shareId) || toStr(matched.share_id);
  const shareToken = extractShareToken(matched);
  if (!shareId || !shareToken) {
    throw new Error('Token tautan berbagi tidak valid.');
  }

  // Bangun URL dinamis berbasis token tanpa data finansial/pribadi di URL
  const shareUrl = `https://sliku-web.vercel.app/s/${encodeURIComponent(shareToken)}`;
  const expiresAt = toStr(matched.expiresAt) || toStr(matched.expires_at);
  const rawStatus = toStr(matched.link_status) || toStr(matched.linkStatus);
  const linkStatus = resolveStatus(rawStatus, expiresAt);

  const durationDays =
    typeof (matched.durationDays ?? matched.duration_days) === 'number'
      ? Number(matched.durationDays ?? matched.duration_days)
      : 7;
  const durationLabel =
    toStr(matched.durationLabel) ||
    (durationDays === 1 ? '24 Jam' : `${durationDays} Hari`);

  return {
    shareId,
    passportId: toStr(matched.passportId) || toStr(matched.passport_id),
    shareToken,
    shareUrl,
    linkStatus,
    recipientName:
      toStr(matched.recipientName) || toStr(matched.recipient_name),
    dataScope: toStr(matched.dataScope) || toStr(matched.data_scope),
    durationLabel,
    expiresAt,
    copyCount:
      typeof matched.copy_count === 'number' && Number.isFinite(matched.copy_count)
        ? matched.copy_count
        : 0,
    lastCopiedAt: toStr(matched.last_copied_at) || null,
  };
}

function generateActivityLogId(date: Date): string {
  const wibDate = formatWibIsoTimestamp(date).slice(0, 10).replace(/-/g, '');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `act-${wibDate}-${rand}`;
}

/**
 * Perbarui copy_count & last_copied_at (WIB) pada 'sliku_passport_share_links'
 * serta simpan log aktivitas ke 'sliku_passport_share_activity_logs'.
 */
export function recordShareActivity(input: {
  shareId: string;
  actionType: ShareActionType;
  channelHint: ShareChannelHint;
}): {
  copyCount: number;
  lastCopiedAt: string;
  activityLog: PassportShareActivityLog;
} {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    return {
      copyCount: 0,
      lastCopiedAt: '',
      activityLog: {
        log_id: '',
        share_id: input.shareId,
        merchant_id: '',
        action_type: input.actionType,
        channel_hint: input.channelHint,
        logged_at: '',
      },
    };
  }

  const now = new Date();
  const nowWib = formatWibIsoTimestamp(now);
  let nextCopyCount = 1;

  try {
    const rawLinksStr = window.localStorage.getItem(SHARE_LINKS_STORAGE_KEY);
    if (rawLinksStr) {
      const parsedLinks: unknown = JSON.parse(rawLinksStr);
      if (Array.isArray(parsedLinks)) {
        const updatedLinks = parsedLinks.map((entry) => {
          if (typeof entry !== 'object' || entry === null) return entry;
          const record = entry as RawShareLinkEntry;
          const id = toStr(record.shareId) || toStr(record.share_id);
          if (id !== input.shareId) return entry;

          const prevCount =
            typeof record.copy_count === 'number' &&
              Number.isFinite(record.copy_count)
              ? record.copy_count
              : 0;
          nextCopyCount = prevCount + 1;

          return {
            ...record,
            copy_count: nextCopyCount,
            last_copied_at: nowWib,
          };
        });

        window.localStorage.setItem(
          SHARE_LINKS_STORAGE_KEY,
          JSON.stringify(updatedLinks)
        );
        window.dispatchEvent(new Event(SHARE_LINKS_UPDATED_EVENT));
      }
    }
  } catch {
    /* keep clipboard action resilient */
  }

  const activityLog: PassportShareActivityLog = {
    log_id: generateActivityLogId(now),
    share_id: input.shareId,
    merchant_id: getActiveMerchantId(),
    action_type: input.actionType,
    channel_hint: input.channelHint,
    logged_at: nowWib,
  };

  try {
    const rawLogsStr = window.localStorage.getItem(
      SHARE_ACTIVITY_LOGS_STORAGE_KEY
    );
    const existingLogs: unknown = rawLogsStr ? JSON.parse(rawLogsStr) : [];
    const nextLogs = Array.isArray(existingLogs)
      ? [...existingLogs, activityLog]
      : [activityLog];
    window.localStorage.setItem(
      SHARE_ACTIVITY_LOGS_STORAGE_KEY,
      JSON.stringify(nextLogs)
    );
  } catch {
    /* keep clipboard action resilient */
  }

  return {
    copyCount: nextCopyCount,
    lastCopiedAt: nowWib,
    activityLog,
  };
}