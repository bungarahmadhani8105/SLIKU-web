'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  BASELINE_FIVE_FACTOR_VIEW_MODEL,
  buildFiveFactorViewModel,
} from '../utils/fiveFactorCalculator';
import {
  FactorCode,
  FiveFactorViewModel,
  StatusCategory,
} from '../types/factorScore';

interface UseFiveFactorDataReturn {
  data: FiveFactorViewModel;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

function getActiveUserId(): string | null {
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

export function useFiveFactorData(): UseFiveFactorDataReturn {
  const [data, setData] = useState<FiveFactorViewModel>(
    BASELINE_FIVE_FACTOR_VIEW_MODEL
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const localVm = buildFiveFactorViewModel();
      setData(localVm);

      const userId = getActiveUserId();
      if (!userId) return;

      const res = await fetch(
        `/api/credit-scoring?user_id=${encodeURIComponent(userId)}`,
        { cache: 'no-store' }
      );
      if (!res.ok) return;

      const remote = (await res.json()) as {
        isRated?: boolean;
        healthScore?: number | null;
        gradeCode?: string;
        factors?: Array<{
          factor_code: FactorCode;
          raw_score: number;
          weighted_contribution: number;
          status_category: StatusCategory;
          diagnostic_note: string;
        }>;
      };

      if (!remote.factors || remote.factors.length === 0) return;

      const remoteMap = new Map(
        remote.factors.map((f) => [f.factor_code, f])
      );

      setData((prev) => {
        const updatedFactors = prev.factors.map((item) => {
          const rf = remoteMap.get(item.factorCode);
          if (!rf) return item;
          return {
            ...item,
            rawScore: rf.raw_score,
            weightedContribution: rf.weighted_contribution,
            statusCategory: rf.status_category,
            diagnosticNote: rf.diagnostic_note || item.diagnosticNote,
          };
        });

        const weakestFactors = [...updatedFactors]
          .sort((a, b) => a.rawScore - b.rawScore)
          .slice(0, 2);

        const weakest = weakestFactors[0];
        const dynamicTip = weakest
          ? `Fokus pada ${weakest.factorName} (${weakest.rawScore}%) lalu lanjutkan ke Rencana Perbaikan 30 Hari (US-19).`
          : prev.dynamicTip;

        return {
          ...prev,
          isRated: remote.isRated ?? prev.isRated,
          overallHealthScore:
            typeof remote.healthScore === 'number'
              ? remote.healthScore
              : prev.overallHealthScore,
          gradeCode: remote.gradeCode ?? prev.gradeCode,
          factors: updatedFactors,
          weakestFactors,
          dynamicTip,
        };
      });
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
    void load();
  }, [load]);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (
        e.key === 'sliku_daily_closings' ||
        e.key === 'sliku_digital_integrations' ||
        e.key === 'sliku_user_profile' ||
        e.key === 'sliku_user' ||
        e.key === null
      ) {
        void load();
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [load]);

  return {
    data,
    isLoading,
    error,
    retry: () => {
      void load();
    },
  };
}