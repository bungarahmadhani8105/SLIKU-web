'use client';

import { useSyncExternalStore } from 'react';
import {
  BUSINESS_PROFILE_STORAGE_KEY,
  DEFAULT_USER_PROFILE,
  PROFILE_UPDATED_EVENT,
  SlikuUserProfile,
  USER_PREFERENCES_STORAGE_KEY,
  USER_PROFILE_STORAGE_KEY,
  readUserProfile,
} from '../utils/profileStorage';

let cachedRawKey: string | null = null;
let cachedSnapshot: SlikuUserProfile = DEFAULT_USER_PROFILE;

function getServerSnapshot(): SlikuUserProfile {
  return DEFAULT_USER_PROFILE;
}

function getClientSnapshot(): SlikuUserProfile {
  if (typeof window === 'undefined') {
    return DEFAULT_USER_PROFILE;
  }

  const rawKey = `${localStorage.getItem(USER_PROFILE_STORAGE_KEY) ?? ''}|${
    localStorage.getItem(BUSINESS_PROFILE_STORAGE_KEY) ?? ''
  }|${localStorage.getItem(USER_PREFERENCES_STORAGE_KEY) ?? ''}`;

  if (rawKey !== cachedRawKey) {
    cachedRawKey = rawKey;
    cachedSnapshot = readUserProfile();
  }

  return cachedSnapshot;
}

function subscribeProfileStore(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (
      event.key === null ||
      event.key === USER_PROFILE_STORAGE_KEY ||
      event.key === BUSINESS_PROFILE_STORAGE_KEY ||
      event.key === USER_PREFERENCES_STORAGE_KEY
    ) {
      callback();
    }
  };

  window.addEventListener(PROFILE_UPDATED_EVENT, callback);
  window.addEventListener('storage', handleStorage);

  return () => {
    window.removeEventListener(PROFILE_UPDATED_EVENT, callback);
    window.removeEventListener('storage', handleStorage);
  };
}

export function useUserProfile(): SlikuUserProfile {
  return useSyncExternalStore(
    subscribeProfileStore,
    getClientSnapshot,
    getServerSnapshot
  );
}
