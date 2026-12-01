/**
 * US-22: Setujui Izin Berbagi Data (Consent) — Tipe & Konstanta
 */

export const CONSENT_AUDIT_LOGS_STORAGE_KEY = 'sliku_data_sharing_consent_logs';
export const CONSENT_POLICY_VERSION_ID = 'CONSENT-PASSPORT-V1.0';
export const CONSENT_STATEMENT_TEXT =
  'Saya telah membaca dan menyetujui penggunaan data sesuai pernyataan di atas.';

export type ConsentContextType = 'GENERATE_PASSPORT' | 'SHARE_LINK';
export type ConsentTargetEntityType = 'PASSPORT' | 'SHARE_LINK';

export interface ConsentAuditLog {
  consent_log_id: string;
  merchant_id: string;
  policy_version_id: string;
  statement_agreed: string;
  target_entity_type: ConsentTargetEntityType;
  target_entity_id: string;
  is_consented: true;
  device_user_agent: string;
  consented_at: string; // ISO-8601 WIB (+07:00)
  passport_id?: string;
  share_scope?: {
    recipient_name: string;
    data_scope: string;
    duration_label: string;
    duration_days: number;
  };
}

export interface SaveConsentAuditInput {
  targetEntityType: ConsentTargetEntityType;
  targetEntityId: string;
  isConsented: boolean;
  passportId?: string;
  shareScope?: {
    recipient_name: string;
    data_scope: string;
    duration_label: string;
    duration_days: number;
  };
}
