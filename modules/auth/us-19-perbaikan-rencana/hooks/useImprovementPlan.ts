'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  buildImprovementPlanViewModel,
  saveReceiptTarget,
} from '../utils/improvementPlanCalculator';
import {
  ImprovementPlanViewModel,
  MissionItem,
  MissionStatus,
  PlanStatus,
} from '../types/improvementPlan';

interface UseImprovementPlanReturn {
  data: ImprovementPlanViewModel | null;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
  updateReceiptTarget: (newTarget: number) => void;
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

function toMissionStatus(current: number, target: number): MissionStatus {
  if (current <= 0) return 'PENDING';
  if (current >= target) return 'COMPLETED';
  return 'IN_PROGRESS';
}

export function useImprovementPlan(): UseImprovementPlanReturn {
  const [data, setData] = useState<ImprovementPlanViewModel | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const localVm = buildImprovementPlanViewModel();
      setData(localVm);

      const userId = getActiveUserId();
      if (!userId) return;

      const res = await fetch(
        `/api/credit-scoring?user_id=${encodeURIComponent(userId)}`,
        { cache: 'no-store' }
      );
      if (!res.ok) return;

      const remote = (await res.json()) as {
        plan?: {
          startDate: string;
          completedActions: number;
          overallStatus: PlanStatus;
          receiptTarget: number;
          receiptActual: number;
          closingActual: number;
          qrisActual: number;
        };
      };

      if (!remote.plan) return;
      const p = remote.plan;
      saveReceiptTarget(p.receiptTarget);

      setData((prev) => {
        const base = prev ?? localVm;
        const m1Done = p.receiptActual >= p.receiptTarget;
        const m2Done = p.closingActual >= 7;
        const m3Done = p.qrisActual >= 1;
        const completedCount = [m1Done, m2Done, m3Done].filter(Boolean).length;

        const missions: [MissionItem, MissionItem, MissionItem] = [
          {
            ...base.missions[0],
            currentCount: p.receiptActual,
            targetCount: p.receiptTarget,
            isCompleted: m1Done,
            status: toMissionStatus(p.receiptActual, p.receiptTarget),
          },
          {
            ...base.missions[1],
            currentCount: p.closingActual,
            isCompleted: m2Done,
            status: toMissionStatus(p.closingActual, 7),
          },
          {
            ...base.missions[2],
            currentCount: p.qrisActual,
            isCompleted: m3Done,
            status: toMissionStatus(p.qrisActual, 1),
          },
        ];

        return {
          ...base,
          startDate: p.startDate || base.startDate,
          completedCount,
          missions,
          overallStatus: p.overallStatus ?? base.overallStatus,
          overallProgressPct: Math.round((completedCount / 3) * 100),
        };
      });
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
    void load();
  }, [load]);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (
        e.key === 'sliku_daily_closings' ||
        e.key === 'sliku_digital_integrations' ||
        e.key === 'sliku_us19_plan_start' ||
        e.key === 'sliku_us19_receipt_target' ||
        e.key === 'sliku_user' ||
        e.key === null
      ) {
        void load();
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [load]);

  const updateReceiptTarget = useCallback(
    (newTarget: number) => {
      saveReceiptTarget(newTarget);
      void load();

      const userId = getActiveUserId();
      if (userId) {
        void fetch('/api/credit-scoring', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            user_id: userId,
            receipt_target: newTarget,
          }),
        }).then(() => {
          void load();
        });
      }
    },
    [load]
  );

  return {
    data,
    isLoading,
    error,
    retry: () => {
      void load();
    },
    updateReceiptTarget,
  };
}