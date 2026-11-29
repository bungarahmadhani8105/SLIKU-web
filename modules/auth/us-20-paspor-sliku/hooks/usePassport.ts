'use client';

import { useCallback, useEffect, useState } from 'react';
import { buildPassportViewModel } from '../utils/passportCalculator';
import { PassportViewModel } from '../types/passport';

interface UsePassportReturn {
  data: PassportViewModel | null;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function usePassport(): UsePassportReturn {
  const [data, setData] = useState<PassportViewModel | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setIsLoading(true);
    setError(null);
    try {
      const vm = buildPassportViewModel();
      setData(vm);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat memuat Paspor SLIKU.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Reaktif terhadap perubahan localStorage (tab lain)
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
