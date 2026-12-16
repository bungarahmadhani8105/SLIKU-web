import type {
  AccountCategory,
  PaymentMethod,
} from '@/lib/accounting/journalMapper';

export interface ProfileCompletionStatus {
  isComplete: boolean;
  percentage: number;
  missingFields: string[];
  hasLegalDoc: boolean;
}

export interface DailyCashSummary {
  openingCash: number;
  todayCashIn: number;
  todayCashOut: number;
  remainingCash: number;
}

export interface RunningDebtSummary {
  totalTempoPurchases: number;
  totalDebtPayments: number;
  outstandingDebt: number;
}

export interface TodayClosingStatus {
  closingDate: string;
  status: 'OPEN' | 'CLOSED';
  dataConfidence: 'V1' | 'V2';
  transactionCount: number;
}

export interface WeeklyActivityPoint {
  date: string;
  dayLabel: string;
  shortDateLabel: string;
  income: number;
  expense: number;
  totalVolume: number;
  transactionCount: number;
  closingStatus: 'OPEN' | 'CLOSED';
}

export interface DashboardRecentTransaction {
  id: string;
  transaction_date: string;
  account_category: AccountCategory;
  payment_method: PaymentMethod;
  item_name: string;
  amount: number;
  created_at?: string;
}

export interface DashboardHomeData {
  merchantName: string;
  todayDate: string;
  profileCompletion: ProfileCompletionStatus;
  cashSummary: DailyCashSummary;
  debtSummary: RunningDebtSummary;
  todayClosing: TodayClosingStatus;
  weeklyActivity: WeeklyActivityPoint[];
  recentTransactions: DashboardRecentTransaction[];
}