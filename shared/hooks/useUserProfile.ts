'use client';

import { useEffect, useSyncExternalStore } from 'react';
import {
  BUSINESS_PROFILE_STORAGE_KEY,
  DEFAULT_USER_PROFILE,
  PROFILE_UPDATED_EVENT,
  SlikuUserProfile,
  USER_PREFERENCES_STORAGE_KEY,
  USER_PROFILE_STORAGE_KEY,
  getLoggedInUserId,
  hydrateUserProfileFromServer,
  readUserProfile,
} from '../utils/profileStorage';

let cachedRawKey: string | null = null;
let cachedSnapshot: SlikuUserProfile = DEFAULT_USER_PROFILE;
let lastSyncedUserId: string | null = null;
let isSyncingInFlight = false;

function getServerSnapshot(): SlikuUserProfile {
  return DEFAULT_USER_PROFILE;
}

function getClientSnapshot(): SlikuUserProfile {
  if (typeof window === 'undefined') {
    return DEFAULT_USER_PROFILE;
  }

  const rawKey = `${localStorage.getItem('sliku_user') ?? ''}|${localStorage.getItem(USER_PROFILE_STORAGE_KEY) ?? ''
    }|${localStorage.getItem(BUSINESS_PROFILE_STORAGE_KEY) ?? ''}|${localStorage.getItem(USER_PREFERENCES_STORAGE_KEY) ?? ''
    }`;

  if (rawKey !== cachedRawKey) {
    cachedRawKey = rawKey;
    cachedSnapshot = readUserProfile();
  }

  return cachedSnapshot;
}

function subscribeProfileStore(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => { };
  }

  const handleStorage = (event: StorageEvent) => {
    if (
      event.key === null ||
      event.key === 'sliku_user' ||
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
  const snapshot = useSyncExternalStore(
    subscribeProfileStore,
    getClientSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    const userId = getLoggedInUserId();
    if (!userId) {
      lastSyncedUserId = null;
      return;
    }

    if (lastSyncedUserId === userId || isSyncingInFlight) {
      return;
    }

    isSyncingInFlight = true;
    fetch(`/api/profile?user_id=${encodeURIComponent(userId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          lastSyncedUserId = userId;
          hydrateUserProfileFromServer(data);
        }
      })
      .catch(() => {
        // Abaikan jika jaringan sedang offline
      })
      .finally(() => {
        isSyncingInFlight = false;
      });
  }, [snapshot.email, snapshot.phone]);

  return snapshot;
}