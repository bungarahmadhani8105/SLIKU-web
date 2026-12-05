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

function normalizeProviderKey(channel: unknown): string | null {
  const raw = String(channel ?? '').trim().toUpperCase();
  if (!raw) return null;
  if (raw === 'QRIS_MERCHANT' || raw.includes('QRIS')) return 'QRIS';
  if (raw === 'POS_SYSTEM' || raw.includes('POS')) return 'POS';
  if (
    raw === 'BANK_MUTATION' ||
    raw.includes('BANK') ||
    raw.includes('MUTASI')
  ) {
    return 'BANK';
  }
  return raw;
}

function getActiveUserIdFromStorage(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem('sliku_user');
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { id?: string; user_id?: string };
    return (parsed.id || parsed.user_id || '').trim() || null;
  } catch {
    return null;
  }
}

export function useBusinessEligibility(): UseBusinessEligibilityResult {
  const [summary, setSummary] = useState<BusinessEligibilitySummary>(
    BASELINE_ELIGIBILITY_SUMMARY
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSummary = useCallback(async () => {
    try {
      const localSummary = calculateBusinessEligibility();
      setSummary(localSummary);
      setError(null);

      const userId = getActiveUserIdFromStorage();
      if (userId) {
        const res = await fetch(
          `/api/digital-integrations?user_id=${encodeURIComponent(userId)}`,
          { cache: 'no-store' }
        );
        if (res.ok) {
          const payload = (await res.json()) as {
            sources?: Array<{
              channel_type?: string;
              provider_type?: string;
              connections_status?: string;
              connection_status?: string;
            }>;
          };
          const remoteActive = (payload.sources ?? [])
            .filter(
              (src) =>
                (src.connections_status ?? src.connection_status) === 'ACTIVE'
            )
            .map((src) =>
              normalizeProviderKey(src.channel_type ?? src.provider_type)
            )
            .filter((p): p is string => p !== null);

          setSummary(
            calculateBusinessEligibility({ activeProviders: remoteActive })
          );
        }
      }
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
      void loadSummary();
    }, 30);

    const handleEvent = () => {
      void loadSummary();
    };

    const handleStorage = (event: StorageEvent) => {
      if (
        event.key === null ||
        event.key === DAILY_CLOSINGS_STORAGE_KEY ||
        event.key === EVIDENCE_RECEIPTS_STORAGE_KEY ||
        event.key === RECONCILIATION_AUDITS_STORAGE_KEY ||
        event.key === DIGITAL_INTEGRATIONS_STORAGE_KEY ||
        event.key === 'sliku_user'
      ) {
        void loadSummary();
      }
    };

    window.addEventListener(DAILY_CLOSINGS_UPDATED_EVENT, handleEvent);
    window.addEventListener(CLOSING_UPDATED_EVENT, handleEvent);
    window.addEventListener(INTEGRATION_UPDATED_EVENT, handleEvent);
    window.addEventListener('storage', handleStorage);

    return () => {
      clearTimeout(timer);
      window.removeEventListener(DAILY_CLOSINGS_UPDATED_EVENT, handleEvent);
      window.removeEventListener(CLOSING_UPDATED_EVENT, handleEvent);
      window.removeEventListener(INTEGRATION_UPDATED_EVENT, handleEvent);
      window.removeEventListener('storage', handleStorage);
    };
  }, [loadSummary]);

  const retry = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      void loadSummary();
    }, 60);
  }, [loadSummary]);

  return { summary, isLoading, error, retry };
}