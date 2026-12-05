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
import {
  ConfidenceLadderCode,
  CreditScoringViewModel,
} from '../types/confidence';
import {
  BASELINE_CREDIT_SCORING_VIEW_MODEL,
  buildCreditScoringViewModel,
  CONFIDENCE_LEVEL_MASTER,
} from '../utils/creditScoringViewModel';

interface UseCreditScoringDataResult {
  data: CreditScoringViewModel;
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

export function useCreditScoringData(): UseCreditScoringDataResult {
  const [data, setData] = useState<CreditScoringViewModel>(
    BASELINE_CREDIT_SCORING_VIEW_MODEL
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      const localVm = buildCreditScoringViewModel();
      setData(localVm);
      setError(null);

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
        gradeLabel?: string;
        confidenceLadder?: ConfidenceLadderCode;
        totalClosedDays?: number;
        factors?: Array<{ factor_code: string; raw_score: number }>;
      };

      const ladderCode = remote.confidenceLadder ?? localVm.confidenceCode;
      const master =
        CONFIDENCE_LEVEL_MASTER.find((m) => m.code === ladderCode) ??
        CONFIDENCE_LEVEL_MASTER[0];

      const factorScoreMap = new Map(
        (remote.factors ?? []).map((f) => [f.factor_code, f.raw_score])
      );

      setData((prev) => ({
        ...prev,
        isRated: remote.isRated ?? prev.isRated,
        healthScore:
          remote.healthScore !== undefined
            ? remote.healthScore
            : prev.healthScore,
        gradeCode: (remote.gradeCode as CreditScoringViewModel['gradeCode']) ?? prev.gradeCode,
        categoryLabel: remote.gradeLabel ?? prev.categoryLabel,
        confidenceCode: ladderCode,
        confidenceShortBadge: master.shortBadge,
        confidenceDescription:
          ladderCode === 'C3' || ladderCode === 'C4'
            ? 'Data Anda relatif lengkap dan didukung sumber data digital aktif.'
            : prev.confidenceDescription,
        totalClosedDays: remote.totalClosedDays ?? prev.totalClosedDays,
        radarFactors: prev.radarFactors.map((rf) => {
          if (rf.key === 'stabilitas_omzet' && factorScoreMap.has('REV_STABILITY')) {
            return { ...rf, score: factorScoreMap.get('REV_STABILITY')! };
          }
          if (rf.key === 'profitabilitas' && factorScoreMap.has('CASH_STRENGTH')) {
            return { ...rf, score: factorScoreMap.get('CASH_STRENGTH')! };
          }
          if (rf.key === 'disiplin_pencatatan' && factorScoreMap.has('DISCIPLINE')) {
            return { ...rf, score: factorScoreMap.get('DISCIPLINE')! };
          }
          if (rf.key === 'kesehatan_arus_kas' && factorScoreMap.has('LIQUIDITY')) {
            return { ...rf, score: factorScoreMap.get('LIQUIDITY')! };
          }
          return rf;
        }),
      }));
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
      void loadData();
    }, 30);

    const handleEvent = () => {
      void loadData();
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
        void loadData();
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
  }, [loadData]);

  const retry = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      void loadData();
    }, 60);
  }, [loadData]);

  return { data, isLoading, error, retry };
}