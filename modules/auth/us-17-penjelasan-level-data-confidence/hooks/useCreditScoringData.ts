'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  CLOSING_UPDATED_EVENT,
  DAILY_CLOSINGS_STORAGE_KEY,
  DAILY_CLOSINGS_UPDATED_EVENT,
  EVIDENCE_RECEIPTS_STORAGE_KEY,
  RECONCILIATION_AUDITS_STORAGE_KEY,
} from '../../../../shared/utils/dailyClosingStorage';
import {
  DIGITAL_INTEGRATIONS_STORAGE_KEY,
  INTEGRATION_UPDATED_EVENT,
} from '../../../../shared/utils/digitalIntegrationStorage';
import { CreditScoringViewModel } from '../types/confidence';
import {
  BASELINE_CREDIT_SCORING_VIEW_MODEL,
  buildCreditScoringViewModel,
} from '../utils/creditScoringViewModel';

interface UseCreditScoringDataResult {
  data: CreditScoringViewModel;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useCreditScoringData(): UseCreditScoringDataResult {
  const [data, setData] = useState<CreditScoringViewModel>(
    BASELINE_CREDIT_SCORING_VIEW_MODEL
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(() => {
    try {
      const next = buildCreditScoringViewModel();
      setData(next);
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Data Credit Scoring belum berhasil dimuat.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const timer = setTimeout(() => {
      loadData();
    }, 30);

    const handleStorage = (event: StorageEvent) => {
      if (
        event.key === null ||
        event.key === DAILY_CLOSINGS_STORAGE_KEY ||
        event.key === EVIDENCE_RECEIPTS_STORAGE_KEY ||
        event.key === RECONCILIATION_AUDITS_STORAGE_KEY ||
        event.key === DIGITAL_INTEGRATIONS_STORAGE_KEY ||
        event.key === 'sliku_user'
      ) {
        loadData();
      }
    };

    window.addEventListener(DAILY_CLOSINGS_UPDATED_EVENT, loadData);
    window.addEventListener(CLOSING_UPDATED_EVENT, loadData);
    window.addEventListener(INTEGRATION_UPDATED_EVENT, loadData);
    window.addEventListener('storage', handleStorage);

    return () => {
      clearTimeout(timer);
      window.removeEventListener(DAILY_CLOSINGS_UPDATED_EVENT, loadData);
      window.removeEventListener(CLOSING_UPDATED_EVENT, loadData);
      window.removeEventListener(INTEGRATION_UPDATED_EVENT, loadData);
      window.removeEventListener('storage', handleStorage);
    };
  }, [loadData]);

  const retry = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      loadData();
    }, 60);
  }, [loadData]);

  return { data, isLoading, error, retry };
}
