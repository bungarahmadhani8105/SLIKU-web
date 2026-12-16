import type {
  AccountCategory,
  PaymentMethod,
} from '@/lib/accounting/journalMapper';
import type { EditableOcrItem, RawOcrItem } from '../types/receipt';

export interface MockOcrResult {
  success: boolean;
  receiptDate: string;
  rawItems: RawOcrItem[];
  editableItems: EditableOcrItem[];
  errorMessage?: string;
}

function createRowId(index: number): string {
  return `ocr-item-${Date.now()}-${index}`;
}

export function simulateMultiItemOcr(
  fileName: string,
  fallbackDate: string
): MockOcrResult {
  const lower = fileName.toLowerCase();

  // Simulasi foto buram / tidak terbaca sesuai Acceptance Criteria #4
  if (
    lower.includes('blur') ||
    lower.includes('gagal') ||
    lower.includes('rusak')
  ) {
    return {
      success: false,
      receiptDate: fallbackDate,
      rawItems: [],
      editableItems: [],
      errorMessage:
        'Foto nota tidak dapat dibaca karena tulisan buram atau terpotong. Silakan unggah foto lain yang lebih jelas atau lanjutkan lewat Input Manual (V1).',
    };
  }

  // Deteksi skenario nota penjualan vs belanja stok / operasional dari nama file
  let detectedItems: Array<{
    item: string;
    amount: number;
    category: AccountCategory;
    method: PaymentMethod;
  }>;

  if (
    lower.includes('jual') ||
    lower.includes('penjualan') ||
    lower.includes('kasir') ||
    lower.includes('omzet')
  ) {
    detectedItems = [
      {
        item: 'Paket Nasi Ayam Geprek (10 porsi)',
        amount: 180000,
        category: 'PENDAPATAN_PENJUALAN',
        method: 'TUNAI',
      },
      {
        item: 'Es Teh Manis & Minuman (12 cup)',
        amount: 60000,
        category: 'PENDAPATAN_PENJUALAN',
        method: 'BANK_EWALLET',
      },
      {
        item: 'Kerupuk & Sambal Tambahan',
        amount: 25000,
        category: 'PENDAPATAN_PENJUALAN',
        method: 'TUNAI',
      },
    ];
  } else if (
    lower.includes('listrik') ||
    lower.includes('operasional') ||
    lower.includes('plastik') ||
    lower.includes('gas')
  ) {
    detectedItems = [
      {
        item: 'Token Listrik & Air Usaha',
        amount: 100000,
        category: 'BEBAN_OPERASIONAL',
        method: 'BANK_EWALLET',
      },
      {
        item: 'Plastik Kemasan & Cup Takeaway',
        amount: 45000,
        category: 'BEBAN_OPERASIONAL',
        method: 'TUNAI',
      },
      {
        item: 'Isi Ulang Gas LPG 3kg (2 tabung)',
        amount: 44000,
        category: 'BEBAN_OPERASIONAL',
        method: 'TUNAI',
      },
    ];
  } else {
    // Default nota kulakan / belanja stok multi-item UMKM
    detectedItems = [
      {
        item: 'Beras Premium 5kg',
        amount: 72000,
        category: 'PERSEDIAAN_STOK',
        method: 'TUNAI',
      },
      {
        item: 'Minyak Goreng 2 Liter (2 pouch)',
        amount: 68000,
        category: 'PERSEDIAAN_STOK',
        method: 'TUNAI',
      },
      {
        item: 'Gula Pasir Kristal 2kg',
        amount: 34000,
        category: 'PERSEDIAAN_STOK',
        method: 'TUNAI',
      },
      {
        item: 'Kemasan Mika & Kantong Plastik',
        amount: 18000,
        category: 'BEBAN_OPERASIONAL',
        method: 'TUNAI',
      },
    ];
  }

  return {
    success: true,
    receiptDate: fallbackDate,
    rawItems: detectedItems.map((entry) => ({
      item: entry.item,
      amount: entry.amount,
    })),
    editableItems: detectedItems.map((entry, idx) => ({
      id: createRowId(idx),
      itemName: entry.item,
      accountCategory: entry.category,
      paymentMethod: entry.method,
      amountDigits: String(entry.amount),
    })),
  };
}