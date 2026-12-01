export { ConsentWalletModal } from './components/ConsentWalletModal';
export type { ConsentWalletModalProps } from './components/ConsentWalletModal';
export {
  REVOCATION_LOGS_STORAGE_KEY,
  SHARE_LINKS_STORAGE_KEY,
  SHARE_LINKS_UPDATED_EVENT,
} from './types/consentWallet';
export type {
  ConsentRevocationLog,
  ConsentWalletRecipientItem,
  ShareLinkStatus,
} from './types/consentWallet';
export {
  mapDataScopeToLabel,
  readConsentWalletLinks,
  revokeShareLinkById,
} from './utils/consentWalletStorage';
