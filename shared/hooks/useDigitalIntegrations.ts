'use client';

import { useSyncExternalStore } from 'react';
import {
  DEFAULT_INTEGRATIONS_STORE,
  DIGITAL_INTEGRATIONS_STORAGE_KEY,
  DigitalIntegrationsStore,
  INTEGRATION_UPDATED_EVENT,
  readDigitalIntegrations,
} from '../utils/digitalIntegrationStorage';

let cachedRawKey: string | null = null;
let cachedSnapshot: DigitalIntegrationsStore = DEFAULT_INTEGRATIONS_STORE;

function getServerSnapshot(): DigitalIntegrationsStore {
  return DEFAULT_INTEGRATIONS_STORE;
}

function getClientSnapshot(): DigitalIntegrationsStore {
  if (typeof window === 'undefined') {
    return DEFAULT_INTEGRATIONS_STORE;
  }

  const rawKey = `${
    localStorage.getItem(DIGITAL_INTEGRATIONS_STORAGE_KEY) ?? ''
  }|${localStorage.getItem('sliku_daily_closings') ?? ''}|${
    localStorage.getItem('sliku_evidence_receipts') ?? ''
  }`;

  if (rawKey !== cachedRawKey) {
    cachedRawKey = rawKey;
    cachedSnapshot = readDigitalIntegrations();
  }

  return cachedSnapshot;
}

function subscribeIntegrations(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (
      event.key === null ||
      event.key === DIGITAL_INTEGRATIONS_STORAGE_KEY ||
      event.key === 'sliku_daily_closings' ||
      event.key === 'sliku_evidence_receipts'
    ) {
      callback();
    }
  };

  window.addEventListener(INTEGRATION_UPDATED_EVENT, callback);
  window.addEventListener('storage', handleStorage);

  return () => {
    window.removeEventListener(INTEGRATION_UPDATED_EVENT, callback);
    window.removeEventListener('storage', handleStorage);
  };
}

export function useDigitalIntegrations(): DigitalIntegrationsStore {
  return useSyncExternalStore(
    subscribeIntegrations,
    getClientSnapshot,
    getServerSnapshot
  );
}
