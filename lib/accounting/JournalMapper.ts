export type AccountCategory =
  | 'PENDAPATAN_PENJUALAN'
  | 'PERSEDIAAN_STOK'
  | 'BEBAN_OPERASIONAL'
  | 'PEMBAYARAN_UTANG'
  | 'MODAL_PEMILIK'
  | 'PRIVE';

export type PaymentMethod = 'TUNAI' | 'BANK_EWALLET' | 'TEMPO_UTANG';

export interface AccountCategoryOption {
  value: AccountCategory;
  label: string;
  flowType: 'income' | 'expense' | 'neutral';
  allowTempo: boolean;
}

export interface PaymentMethodOption {
  value: PaymentMethod;
  label: string;
}

export interface JournalPair {
  debitAccount: string;
  creditAccount: string;
}

export const ACCOUNT_CATEGORY_OPTIONS: AccountCategoryOption[] = [
  {
    value: 'PENDAPATAN_PENJUALAN',
    label: 'Pendapatan Penjualan',
    flowType: 'income',
    allowTempo: false,
  },
  {
    value: 'PERSEDIAAN_STOK',
    label: 'Persediaan / Belanja Stok',
    flowType: 'expense',
    allowTempo: true,
  },
  {
    value: 'BEBAN_OPERASIONAL',
    label: 'Beban Operasional Harian',
    flowType: 'expense',
    allowTempo: true,
  },
  {
    value: 'PEMBAYARAN_UTANG',
    label: 'Pembayaran Utang Usaha',
    flowType: 'expense',
    allowTempo: false,
  },
  {
    value: 'MODAL_PEMILIK',
    label: 'Modal Pemilik',
    flowType: 'income',
    allowTempo: false,
  },
  {
    value: 'PRIVE',
    label: 'Prive',
    flowType: 'expense',
    allowTempo: false,
  },
];

export const PAYMENT_METHOD_OPTIONS: PaymentMethodOption[] = [
  { value: 'TUNAI', label: 'Tunai' },
  { value: 'BANK_EWALLET', label: 'Bank / E-Wallet' },
  { value: 'TEMPO_UTANG', label: 'Tempo / Utang' },
];

export function isTempoAllowed(category: AccountCategory): boolean {
  return category === 'PERSEDIAAN_STOK' || category === 'BEBAN_OPERASIONAL';
}

export function getAccountCategoryLabel(category: AccountCategory): string {
  return (
    ACCOUNT_CATEGORY_OPTIONS.find((item) => item.value === category)?.label ??
    category
  );
}

export function getPaymentMethodLabel(method: PaymentMethod): string {
  return (
    PAYMENT_METHOD_OPTIONS.find((item) => item.value === method)?.label ??
    method
  );
}

export function getAccountFlowType(
  category: AccountCategory
): 'income' | 'expense' | 'neutral' {
  return (
    ACCOUNT_CATEGORY_OPTIONS.find((item) => item.value === category)
      ?.flowType ?? 'neutral'
  );
}

/**
 * Pemetaan tunggal 6 Akun Dasar UMKM + 3 Metode Pembayaran ke pasangan Debit/Kredit.
 */
export function mapTransactionToJournal(
  category: AccountCategory,
  paymentMethod: PaymentMethod
): JournalPair {
  if (paymentMethod === 'TEMPO_UTANG' && !isTempoAllowed(category)) {
    throw new Error(
      'Metode Tempo / Utang hanya diperbolehkan untuk Persediaan / Belanja Stok atau Beban Operasional Harian.'
    );
  }

  switch (category) {
    case 'PENDAPATAN_PENJUALAN':
      return {
        debitAccount: 'Kas & Setara Kas',
        creditAccount: 'Pendapatan Penjualan',
      };

    case 'PERSEDIAAN_STOK':
      return {
        debitAccount: 'Persediaan Barang Dagang',
        creditAccount:
          paymentMethod === 'TEMPO_UTANG'
            ? 'Utang Usaha'
            : 'Kas & Setara Kas',
      };

    case 'BEBAN_OPERASIONAL':
      return {
        debitAccount: 'Beban Operasional',
        creditAccount:
          paymentMethod === 'TEMPO_UTANG'
            ? 'Utang Usaha'
            : 'Kas & Setara Kas',
      };

    case 'PEMBAYARAN_UTANG':
      return {
        debitAccount: 'Utang Usaha',
        creditAccount: 'Kas & Setara Kas',
      };

    case 'MODAL_PEMILIK':
      return {
        debitAccount: 'Kas & Setara Kas',
        creditAccount: 'Modal Pemilik',
      };

    case 'PRIVE':
      return {
        debitAccount: 'Prive',
        creditAccount: 'Kas & Setara Kas',
      };
  }
}

export function formatRupiah(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString('id-ID')}`;
}