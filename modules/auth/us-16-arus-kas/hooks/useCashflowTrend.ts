'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CLOSING_UPDATED_EVENT,
  DAILY_CLOSINGS_STORAGE_KEY,
  DAILY_CLOSINGS_UPDATED_EVENT,
  RECONCILIATION_AUDITS_STORAGE_KEY,
} from '../../../../shared/utils/dailyClosingStorage';
import {
  CashflowPeriod,
  CashflowTrendResult,
  DailyCashflowPoint,
} from '../types/cashflow';
import {
  buildCashflowTrendResult,
  readAllDailyCashflowPoints,
} from '../utils/cashflowCalculator';

interface UseCashflowTrendResult {
  data: CashflowTrendResult;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useCashflowTrend(period: CashflowPeriod): UseCashflowTrendResult {
  const [allPoints, setAllPoints] = useState<DailyCashflowPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPoints = useCallback(() => {
    try {
      const points = readAllDailyCashflowPoints();
      setAllPoints(points);
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Data ringkasan arus kas belum berhasil dimuat.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const timer = setTimeout(() => {
      loadPoints();
    }, 30);

    const handleStorage = (event: StorageEvent) => {
      if (
        event.key === null ||
        event.key === DAILY_CLOSINGS_STORAGE_KEY ||
        event.key === RECONCILIATION_AUDITS_STORAGE_KEY ||
        event.key === 'sliku_user'
      ) {
        loadPoints();
      }
    };

    window.addEventListener(DAILY_CLOSINGS_UPDATED_EVENT, loadPoints);
    window.addEventListener(CLOSING_UPDATED_EVENT, loadPoints);
    window.addEventListener('storage', handleStorage);

    return () => {
      clearTimeout(timer);
      window.removeEventListener(DAILY_CLOSINGS_UPDATED_EVENT, loadPoints);
      window.removeEventListener(CLOSING_UPDATED_EVENT, loadPoints);
      window.removeEventListener('storage', handleStorage);
    };
  }, [loadPoints]);

  const retry = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      loadPoints();
    }, 60);
  }, [loadPoints]);

  const data = useMemo(
    () => buildCashflowTrendResult(allPoints, period),
    [allPoints, period]
  );

  return { data, isLoading, error, retry };
}
