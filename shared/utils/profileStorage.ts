export const USER_PROFILE_STORAGE_KEY = 'sliku_user_profile';
export const BUSINESS_PROFILE_STORAGE_KEY = 'sliku_business_profile';
export const PROFILE_UPDATED_EVENT = 'sliku-profile-updated';

export const DEFAULT_OWNER_NAME = 'Bu Rina';
export const DEFAULT_STORE_NAME = 'Warung Maju';

export interface SlikuUserProfile {
  ownerName: string;
  storeName: string;
  logoUrl: string | null;
  updatedAt?: string;
}

export const DEFAULT_USER_PROFILE: SlikuUserProfile = {
  ownerName: DEFAULT_OWNER_NAME,
  storeName: DEFAULT_STORE_NAME,
  logoUrl: null,
};

interface LegacyBusinessProfileShape {
  nama_usaha?: unknown;
  nama_pemilik?: unknown;
  owner_name?: unknown;
  ownerName?: unknown;
  storeName?: unknown;
  logo_url?: unknown;
  logoUrl?: unknown;
  updated_at?: unknown;
  updatedAt?: unknown;
}

function safeParseJson<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function nonEmptyString(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function validLogoUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function readUserProfile(): SlikuUserProfile {
  if (typeof window === 'undefined') {
    return DEFAULT_USER_PROFILE;
  }

  const userProfile = safeParseJson<Partial<SlikuUserProfile> & LegacyBusinessProfileShape>(
    localStorage.getItem(USER_PROFILE_STORAGE_KEY)
  );
  const businessProfile = safeParseJson<LegacyBusinessProfileShape>(
    localStorage.getItem(BUSINESS_PROFILE_STORAGE_KEY)
  );

  const ownerName =
    nonEmptyString(userProfile?.ownerName) ??
    nonEmptyString(userProfile?.nama_pemilik) ??
    nonEmptyString(userProfile?.owner_name) ??
    nonEmptyString(businessProfile?.nama_pemilik) ??
    nonEmptyString(businessProfile?.ownerName) ??
    nonEmptyString(businessProfile?.owner_name) ??
    DEFAULT_OWNER_NAME;

  const storeName =
    nonEmptyString(userProfile?.storeName) ??
    nonEmptyString(userProfile?.nama_usaha) ??
    nonEmptyString(businessProfile?.nama_usaha) ??
    nonEmptyString(businessProfile?.storeName) ??
    DEFAULT_STORE_NAME;

  const hasExplicitUserLogo =
    userProfile !== null &&
    ('logoUrl' in userProfile || 'logo_url' in userProfile);

  const logoUrl = hasExplicitUserLogo
    ? validLogoUrl(userProfile?.logoUrl ?? userProfile?.logo_url)
    : validLogoUrl(businessProfile?.logo_url ?? businessProfile?.logoUrl);

  const updatedAt =
    nonEmptyString(userProfile?.updatedAt) ??
    nonEmptyString(businessProfile?.updated_at) ??
    undefined;

  return {
    ownerName,
    storeName,
    logoUrl,
    ...(updatedAt ? { updatedAt } : {}),
  };
}

export function dispatchProfileUpdatedEvent(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(PROFILE_UPDATED_EVENT));
}

export function saveUserProfile(
  profilePatch: Partial<SlikuUserProfile>,
  businessProfilePatch?: Record<string, unknown>
): SlikuUserProfile {
  const current = readUserProfile();

  const nextProfile: SlikuUserProfile = {
    ownerName:
      profilePatch.ownerName !== undefined
        ? nonEmptyString(profilePatch.ownerName) ?? DEFAULT_OWNER_NAME
        : current.ownerName,
    storeName:
      profilePatch.storeName !== undefined
        ? nonEmptyString(profilePatch.storeName) ?? DEFAULT_STORE_NAME
        : current.storeName,
    logoUrl:
      profilePatch.logoUrl !== undefined
        ? validLogoUrl(profilePatch.logoUrl)
        : current.logoUrl,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(
        USER_PROFILE_STORAGE_KEY,
        JSON.stringify(nextProfile)
      );
    } catch {
      // Fallback jika kuota localStorage penuh akibat ukuran data URL foto
      localStorage.setItem(
        USER_PROFILE_STORAGE_KEY,
        JSON.stringify({ ...nextProfile, logoUrl: null })
      );
    }

    const existingBusiness =
      safeParseJson<Record<string, unknown>>(
        localStorage.getItem(BUSINESS_PROFILE_STORAGE_KEY)
      ) ?? {};

    const mergedBusiness: Record<string, unknown> = {
      ...existingBusiness,
      ...(businessProfilePatch ?? {}),
      nama_pemilik: nextProfile.ownerName,
      nama_usaha: nextProfile.storeName,
      logo_url: nextProfile.logoUrl,
      updated_at: nextProfile.updatedAt,
    };

    try {
      localStorage.setItem(
        BUSINESS_PROFILE_STORAGE_KEY,
        JSON.stringify(mergedBusiness)
      );
    } catch {
      localStorage.setItem(
        BUSINESS_PROFILE_STORAGE_KEY,
        JSON.stringify({ ...mergedBusiness, logo_url: null })
      );
    }

    dispatchProfileUpdatedEvent();
  }

  return nextProfile;
}

export function fileToProfileLogoDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawDataUrl) {
        reject(new Error('Hasil pembacaan gambar kosong.'));
        return;
      }

      // Jika ukuran sudah kecil, gunakan langsung tanpa kompresi ulang
      if (rawDataUrl.length <= 200_000) {
        resolve(rawDataUrl);
        return;
      }

      const img = new Image();
      img.onload = () => {
        const maxSide = 320;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const outputType =
          file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outputType, 0.85));
      };
      img.onerror = () => resolve(rawDataUrl);
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}
