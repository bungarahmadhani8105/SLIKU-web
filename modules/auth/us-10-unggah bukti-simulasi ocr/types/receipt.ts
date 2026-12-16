import type {
  AccountCategory,
  PaymentMethod,
} from '@/lib/accounting/journalMapper';
import type { TransactionRecord } from '@/modules/auth/us-09-input daily closing/types/transaction';

export interface RawOcrItem {
  item: string;
  amount: number;
}

export interface EditableOcrItem {
  id: string;
  itemName: string;
  accountCategory: AccountCategory;
  paymentMethod: PaymentMethod;
  amountDigits: string;
}

export interface ReceiptOcrUploaderProps {
  defaultDate?: string;
  isClosed?: boolean;
  onBatchSaved?: (savedTransactions: TransactionRecord[]) => void;
  onSwitchToManual?: () => void;
}