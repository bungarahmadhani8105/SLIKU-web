import { getActiveMerchantId } from '../../../../shared/utils/dailyClosingStorage';
import {
  CONSENT_AUDIT_LOGS_STORAGE_KEY,
  CONSENT_POLICY_VERSION_ID,
  CONSENT_STATEMENT_TEXT,
  ConsentAuditLog,
  SaveConsentAuditInput,
} from '../types/consent';

/**
 * Format Date menjadi string ISO-8601 zona waktu WIB (+07:00),
 * contoh: "2026-11-23T15:45:12+07:00".
 */
export function formatWibIsoTimestamp(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const lookup: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      lookup[part.type] = part.value;
    }
  }

  const hour = lookup.hour === '24' ? '00' : lookup.hour;
  return `${lookup.year}-${lookup.month}-${lookup.day}T${hour}:${lookup.minute}:${lookup.second}+07:00`;
}

/**
 * Buat ID unik catatan log audit consent, contoh: "csl-20261201-8812".
 */
export function generateConsentLogId(date: Date = new Date()): string {
  const wibDate = formatWibIsoTimestamp(date).slice(0, 10).replace(/-/g, '');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `csl-${wibDate}-${rand}`;
}

export function readConsentAuditLogs(): ConsentAuditLog[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(CONSENT_AUDIT_LOGS_STORAGE_KEY);
  if (!raw) return [];

  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error('Format log audit consent tidak valid.');
  }
  return parsed as ConsentAuditLog[];
}

/**
 * Validasi ganda & simpan catatan persetujuan eksplisit ke localStorage
 * ('sliku_data_sharing_consent_logs'). Melempar error jika persetujuan
 * tidak eksplisit atau penyimpanan localStorage gagal.
 */
export function saveConsentAuditLog(
  input: SaveConsentAuditInput
): ConsentAuditLog {
  if (input.isConsented !== true) {
    throw new Error('Persetujuan eksplisit wajib dicentang sebelum melanjutkan.');
  }

  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    throw new Error('Penyimpanan browser tidak tersedia.');
  }

  const now = new Date();
  const userAgent =
    typeof navigator !== 'undefined' && navigator.userAgent
      ? navigator.userAgent
      : 'unknown';

  const record: ConsentAuditLog = {
    consent_log_id: generateConsentLogId(now),
    merchant_id: getActiveMerchantId(),
    policy_version_id: CONSENT_POLICY_VERSION_ID,
    statement_agreed: CONSENT_STATEMENT_TEXT,
    target_entity_type: input.targetEntityType,
    target_entity_id: input.targetEntityId,
    is_consented: true,
    device_user_agent: userAgent,
    consented_at: formatWibIsoTimestamp(now),
    ...(input.passportId ? { passport_id: input.passportId } : {}),
    ...(input.shareScope ? { share_scope: input.shareScope } : {}),
  };

  let existing: ConsentAuditLog[] = [];
  const raw = window.localStorage.getItem(CONSENT_AUDIT_LOGS_STORAGE_KEY);
  if (raw) {
    const parsed: unknown = JSON.parse(raw);
    existing = Array.isArray(parsed) ? (parsed as ConsentAuditLog[]) : [];
  }

  existing.push(record);
  window.localStorage.setItem(
    CONSENT_AUDIT_LOGS_STORAGE_KEY,
    JSON.stringify(existing)
  );

  return record;
}
