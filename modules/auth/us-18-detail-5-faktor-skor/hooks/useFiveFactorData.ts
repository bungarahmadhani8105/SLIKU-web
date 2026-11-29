'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  BASELINE_FIVE_FACTOR_VIEW_MODEL,
  buildFiveFactorViewModel,
} from '../utils/fiveFactorCalculator';
import { FiveFactorViewModel } from '../types/factorScore';

interface UseFiveFactorDataReturn {
  data: FiveFactorViewModel;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useFiveFactorData(): UseFiveFactorDataReturn {
  const [data, setData] = useState<FiveFactorViewModel>(
    BASELINE_FIVE_FACTOR_VIEW_MODEL
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setIsLoading(true);
    setError(null);
    try {
      const vm = buildFiveFactorViewModel();
      setData(vm);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat memuat data faktor skor.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Re-compute bila localStorage berubah (Daily Closing input di tab lain)
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (
        e.key === 'sliku_daily_closings' ||
        e.key === 'sliku_digital_integrations' ||
        e.key === 'sliku_user_profile' ||
        e.key === null
      ) {
        load();
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [load]);

  return { data, isLoading, error, retry: load };
}
