'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  buildImprovementPlanViewModel,
  saveReceiptTarget,
} from '../utils/improvementPlanCalculator';
import { ImprovementPlanViewModel } from '../types/improvementPlan';

interface UseImprovementPlanReturn {
  data: ImprovementPlanViewModel | null;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
  /** Simpan target nota baru untuk Misi 1 lalu reload */
  updateReceiptTarget: (newTarget: number) => void;
}

export function useImprovementPlan(): UseImprovementPlanReturn {
  const [data, setData] = useState<ImprovementPlanViewModel | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setIsLoading(true);
    setError(null);
    try {
      const vm = buildImprovementPlanViewModel();
      setData(vm);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat memuat Jalur Perbaikan.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Reaktif terhadap perubahan localStorage (tab lain / fitur lain)
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (
        e.key === 'sliku_daily_closings' ||
        e.key === 'sliku_digital_integrations' ||
        e.key === 'sliku_us19_plan_start' ||
        e.key === 'sliku_us19_receipt_target' ||
        e.key === null
      ) {
        load();
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [load]);

  const updateReceiptTarget = useCallback(
    (newTarget: number) => {
      saveReceiptTarget(newTarget);
      load();
    },
    [load]
  );

  return { data, isLoading, error, retry: load, updateReceiptTarget };
}
