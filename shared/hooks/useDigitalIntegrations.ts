'use client';

import { useEffect, useSyncExternalStore } from 'react';
import {
  DIGITAL_INTEGRATIONS_STORAGE_KEY,
  DIGITAL_INTEGRATIONS_UPDATED_EVENT,
  DigitalIntegrationStore,
  createDefaultDigitalIntegrationStore,
  hydrateDigitalIntegrationsFromServer,
  readDigitalIntegrationStore,
} from '../utils/digitalIntegrationStorage';

const SERVER_STORE = createDefaultDigitalIntegrationStore();
let cachedKey: string | null = null;
let cachedStore: DigitalIntegrationStore = SERVER_STORE;
let lastHydratedUserId: string | null = null;

function getServerSnapshot(): DigitalIntegrationStore {
  return SERVER_STORE;
}

function getClientSnapshot(): DigitalIntegrationStore {
  if (typeof window === 'undefined') return SERVER_STORE;
  const raw = `${localStorage.getItem(DIGITAL_INTEGRATIONS_STORAGE_KEY) ?? ''}|${localStorage.getItem('sliku_user_profile') ?? ''
    }|${localStorage.getItem('sliku_daily_closings') ?? ''}`;
  if (raw !== cachedKey) {
    cachedKey = raw;
    cachedStore = readDigitalIntegrationStore();
  }
  return cachedStore;
}

function subscribeIntegrations(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => { };
  const handleStorage = (e: StorageEvent) => {
    if (
      e.key === null ||
      e.key === DIGITAL_INTEGRATIONS_STORAGE_KEY ||
      e.key === 'sliku_user_profile' ||
      e.key === 'sliku_daily_closings'
    ) {
      callback();
    }
  };
  window.addEventListener(DIGITAL_INTEGRATIONS_UPDATED_EVENT, callback);
  window.addEventListener('storage', handleStorage);
  return () => {
    window.removeEventListener(DIGITAL_INTEGRATIONS_UPDATED_EVENT, callback);
    window.removeEventListener('storage', handleStorage);
  };
}

export function useDigitalIntegrations(): DigitalIntegrationStore {
  const store = useSyncExternalStore(
    subscribeIntegrations,
    getClientSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const rawUser = localStorage.getItem('sliku_user');
      if (!rawUser) return;
      const parsed = JSON.parse(rawUser) as Record<string, unknown>;
      const uid =
        typeof parsed.user_id === 'string' && parsed.user_id.trim()
          ? parsed.user_id.trim()
          : null;
      if (!uid || lastHydratedUserId === uid) return;
      lastHydratedUserId = uid;
      void hydrateDigitalIntegrationsFromServer(store.merchant_id);
    } catch {
      // Abaikan
    }
  }, [store.merchant_id]);

  return store;
}