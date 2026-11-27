'use client';

import { useEffect, useState } from 'react';
import {
  BUSINESS_PROFILE_STORAGE_KEY,
  DEFAULT_USER_PROFILE,
  PROFILE_UPDATED_EVENT,
  SlikuUserProfile,
  USER_PROFILE_STORAGE_KEY,
  readUserProfile,
} from '../utils/profileStorage';

export function useUserProfile(): SlikuUserProfile {
  const [profile, setProfile] = useState<SlikuUserProfile>(
    DEFAULT_USER_PROFILE
  );

  useEffect(() => {
    const syncProfile = () => {
      setProfile(readUserProfile());
    };

    syncProfile();

    const handleStorage = (event: StorageEvent) => {
      if (
        event.key === null ||
        event.key === USER_PROFILE_STORAGE_KEY ||
        event.key === BUSINESS_PROFILE_STORAGE_KEY
      ) {
        syncProfile();
      }
    };

    window.addEventListener(PROFILE_UPDATED_EVENT, syncProfile);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener(PROFILE_UPDATED_EVENT, syncProfile);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  return profile;
}
