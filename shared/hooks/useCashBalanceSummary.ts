'use client';

import { useEffect, useSyncExternalStore } from 'react';
import {
  CLOSING_UPDATED_EVENT,
  CashBalanceSummary,
  DAILY_CLOSINGS_STORAGE_KEY,
  DAILY_CLOSINGS_UPDATED_EVENT,
  DEFAULT_CASH_BALANCE_SUMMARY,
  EVIDENCE_RECEIPTS_STORAGE_KEY,
  RECONCILIATION_AUDITS_STORAGE_KEY,
  getLocalTodayYmd,
  getLoggedInUserIdForClosing,
  hydrateDailyClosingsFromServer,
  readCashBalanceSummary,
} from '../utils/dailyClosingStorage';

let cachedRawKey: string | null = null;
let cachedSnapshot: CashBalanceSummary = DEFAULT_CASH_BALANCE_SUMMARY;
let lastSyncedClosingUserId: string | null = null;
let isClosingSyncInFlight = false;

function getServerSnapshot(): CashBalanceSummary {
  return DEFAULT_CASH_BALANCE_SUMMARY;
}

function getClientSnapshot(): CashBalanceSummary {
  if (typeof window === 'undefined') {
    return DEFAULT_CASH_BALANCE_SUMMARY;
  }

  const todayYmd = getLocalTodayYmd();
  const rawKey = `${todayYmd}|${localStorage.getItem(DAILY_CLOSINGS_STORAGE_KEY) ?? ''
    }|${localStorage.getItem(EVIDENCE_RECEIPTS_STORAGE_KEY) ?? ''}|${localStorage.getItem(RECONCILIATION_AUDITS_STORAGE_KEY) ?? ''
    }|${localStorage.getItem('sliku_user_profile') ?? ''}|${localStorage.getItem('sliku_user') ?? ''
    }`;

  if (rawKey !== cachedRawKey) {
    cachedRawKey = rawKey;
    cachedSnapshot = readCashBalanceSummary();
  }

  return cachedSnapshot;
}

function subscribeCashSummary(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => { };
  }

  const handleStorage = (event: StorageEvent) => {
    if (
      event.key === null ||
      event.key === DAILY_CLOSINGS_STORAGE_KEY ||
      event.key === EVIDENCE_RECEIPTS_STORAGE_KEY ||
      event.key === RECONCILIATION_AUDITS_STORAGE_KEY ||
      event.key === 'sliku_user_profile' ||
      event.key === 'sliku_user'
    ) {
      callback();
    }
  };

  window.addEventListener(CLOSING_UPDATED_EVENT, callback);
  window.addEventListener(DAILY_CLOSINGS_UPDATED_EVENT, callback);
  window.addEventListener('storage', handleStorage);

  return () => {
    window.removeEventListener(CLOSING_UPDATED_EVENT, callback);
    window.removeEventListener(DAILY_CLOSINGS_UPDATED_EVENT, callback);
    window.removeEventListener('storage', handleStorage);
  };
}

export function useCashBalanceSummary(): CashBalanceSummary {
  const snapshot = useSyncExternalStore(
    subscribeCashSummary,
    getClientSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    const userId = getLoggedInUserIdForClosing();
    if (!userId) {
      lastSyncedClosingUserId = null;
      return;
    }

    if (lastSyncedClosingUserId === userId || isClosingSyncInFlight) {
      return;
    }

    isClosingSyncInFlight = true;
    fetch(`/api/daily-closing?user_id=${encodeURIComponent(userId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          lastSyncedClosingUserId = userId;
          hydrateDailyClosingsFromServer(data);
        }
      })
      .catch(() => {
        // Tetap gunakan data lokal bila jaringan sedang offline
      })
      .finally(() => {
        isClosingSyncInFlight = false;
      });
  }, [snapshot.lastClosingDate]);

  return snapshot;
}