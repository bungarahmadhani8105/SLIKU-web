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
import { BusinessEligibilitySummary } from '../types/scoring';
import {
  BASELINE_ELIGIBILITY_SUMMARY,
  calculateBusinessEligibility,
} from '../utils/scoreCalculator';

interface UseBusinessEligibilityResult {
  summary: BusinessEligibilitySummary;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useBusinessEligibility(): UseBusinessEligibilityResult {
  const [summary, setSummary] = useState<BusinessEligibilitySummary>(
    BASELINE_ELIGIBILITY_SUMMARY
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSummary = useCallback(() => {
    try {
      const next = calculateBusinessEligibility();
      setSummary(next);
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Data kelayakan usaha belum berhasil dimuat.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const timer = setTimeout(() => {
      loadSummary();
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
        loadSummary();
      }
    };

    window.addEventListener(DAILY_CLOSINGS_UPDATED_EVENT, loadSummary);
    window.addEventListener(CLOSING_UPDATED_EVENT, loadSummary);
    window.addEventListener(INTEGRATION_UPDATED_EVENT, loadSummary);
    window.addEventListener('storage', handleStorage);

    return () => {
      clearTimeout(timer);
      window.removeEventListener(DAILY_CLOSINGS_UPDATED_EVENT, loadSummary);
      window.removeEventListener(CLOSING_UPDATED_EVENT, loadSummary);
      window.removeEventListener(INTEGRATION_UPDATED_EVENT, loadSummary);
      window.removeEventListener('storage', handleStorage);
    };
  }, [loadSummary]);

  const retry = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      loadSummary();
    }, 60);
  }, [loadSummary]);

  return { summary, isLoading, error, retry };
}
