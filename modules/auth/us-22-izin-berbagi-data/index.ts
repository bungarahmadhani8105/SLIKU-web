export { ConsentModal } from './components/ConsentModal';
export type { ConsentModalProps } from './components/ConsentModal';
export {
  CONSENT_AUDIT_LOGS_STORAGE_KEY,
  CONSENT_POLICY_VERSION_ID,
  CONSENT_STATEMENT_TEXT,
} from './types/consent';
export type {
  ConsentAuditLog,
  ConsentContextType,
  ConsentTargetEntityType,
  SaveConsentAuditInput,
} from './types/consent';
export {
  formatWibIsoTimestamp,
  generateConsentLogId,
  readConsentAuditLogs,
  saveConsentAuditLog,
} from './utils/consentStorage';
