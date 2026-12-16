import type {
  AccountCategory,
  PaymentMethod,
} from '@/lib/accounting/journalMapper';

export interface TransactionRecord {
  id: string;
  transaction_date: string;
  account_category: AccountCategory;
  payment_method: PaymentMethod;
  item_name: string;
  amount: number;
  receipt_image_url: string | null;
  created_at: string;
}

export interface DailySummaryMetrics {
  totalIncome: number;
  totalExpense: number;
  totalCount: number;
}

export interface DailyClosingFormProps {
  merchantName: string;
  initialDate: string;
  initialTransactions: TransactionRecord[];
  initialClosingStatus?: 'OPEN' | 'CLOSED';
  /** Slot opsional untuk menghubungkan tab Unggah Foto Nota ke modul US-10 */
  receiptUploadSlot?: React.ReactNode;
}