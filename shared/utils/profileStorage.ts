export const USER_PROFILE_STORAGE_KEY = 'sliku_user_profile';
export const BUSINESS_PROFILE_STORAGE_KEY = 'sliku_business_profile';
export const USER_PREFERENCES_STORAGE_KEY = 'sliku_user_preferences';
export const DRAFT_TUJUAN_SESSION_KEY = 'sliku_draft_tujuan_penggunaan';
export const PROFILE_UPDATED_EVENT = 'sliku-profile-updated';
export const PROFILE_SYNC_ERROR_EVENT = 'sliku-profile-sync-error';

export const DEFAULT_OWNER_NAME = 'Bu Rina';
export const DEFAULT_STORE_NAME = 'Warung Maju';
export const DEFAULT_EMAIL = 'user@email.com';
export const DEFAULT_PHONE = '0812 3456 7890';
export const DEFAULT_UPDATED_LABEL = '20 Nov 2026, 14.30 WIB';

export type JenisDokumenLegalitas = 'NIB' | 'SKU';

export type TujuanOptionId =
  | 'pencatatan_keuangan'
  | 'pengajuan_kredit'
  | 'manajemen_stok';

export interface SlikuUserProfile {
  ownerName: string;
  storeName: string;
  logoUrl: string | null;
  email: string;
  phone: string;
  isVerified: boolean;
  jenisDokumen: JenisDokumenLegalitas;
  nomorLegalitas: string;
  dokumenNama: string;
  dokumenUkuran: string;
  tujuanPenggunaan: TujuanOptionId[];
  updatedAt?: string;
  merchantId?: string;
  completionFlags?: {
    hasStoreOrOwner: boolean;
    hasEmailAndPhone: boolean;
  };
}

export const DEFAULT_USER_PROFILE: SlikuUserProfile = {
  ownerName: DEFAULT_OWNER_NAME,
  storeName: DEFAULT_STORE_NAME,
  logoUrl: null,
  email: DEFAULT_EMAIL,
  phone: DEFAULT_PHONE,
  isVerified: true,
  jenisDokumen: 'NIB',
  nomorLegalitas: '',
  dokumenNama: '',
  dokumenUkuran: '',
  tujuanPenggunaan: [],
  completionFlags: {
    hasStoreOrOwner: false,
    hasEmailAndPhone: false,
  },
};

interface LegacyBusinessProfileShape {
  merchant_id?: unknown;
  nama_usaha?: unknown;
  business_name?: unknown;
  nama_pemilik?: unknown;
  owner_name?: unknown;
  ownerName?: unknown;
  storeName?: unknown;
  logo_url?: unknown;
  logoUrl?: unknown;
  email?: unknown;
  phone?: unknown;
  nomor_telepon?: unknown;
  nomor_hp?: unknown;
  is_verified?: unknown;
  isVerified?: unknown;
  jenis_dokumen?: unknown;
  document_type?: unknown;
  jenisDokumen?: unknown;
  nomor_legalitas?: unknown;
  nib_number?: unknown;
  nomorLegalitas?: unknown;
  dokumen_nama?: unknown;
  document_url?: unknown;
  dokumenNama?: unknown;
  dokumen_ukuran?: unknown;
  dokumenUkuran?: unknown;
  tujuan_penggunaan?: unknown;
  tujuanPenggunaan?: unknown;
  updated_at?: unknown;
  updatedAt?: unknown;
}

interface LegacyPreferencesShape {
  tujuan_penggunaan?: unknown;
}

const VALID_TUJUAN_IDS: TujuanOptionId[] = [
  'pencatatan_keuangan',
  'pengajuan_kredit',
  'manajemen_stok',
];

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

function stringOrEmpty(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.trim();
}

function validLogoUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function sanitizeTujuanArray(value: unknown): TujuanOptionId[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is TujuanOptionId =>
      typeof item === 'string' &&
      VALID_TUJUAN_IDS.includes(item as TujuanOptionId)
  );
}

function parseStoredDocumentLabel(rawDoc: string): {
  name: string;
  size: string;
} {
  const trimmed = rawDoc.trim();
  if (!trimmed) return { name: '', size: '' };
  const match = trimmed.match(/^(.*)\s+\(([^()]+)\)$/);
  if (match) {
    return { name: match[1].trim(), size: match[2].trim() };
  }
  return { name: trimmed, size: 'Tersimpan' };
}

export function getLoggedInUserId(): string | null {
  if (typeof window === 'undefined') return null;
  const parsed = safeParseJson<{ user_id?: unknown }>(
    localStorage.getItem('sliku_user')
  );
  return nonEmptyString(parsed?.user_id);
}

export function formatUpdatedAtWib(isoString?: string): string {
  if (!isoString) return DEFAULT_UPDATED_LABEL;
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return DEFAULT_UPDATED_LABEL;

  const datePart = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(parsed);

  const timeParts = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Jakarta',
  })
    .format(parsed)
    .replace(':', '.');

  return `${datePart}, ${timeParts} WIB`;
}

export function readUserProfile(): SlikuUserProfile {
  if (typeof window === 'undefined') {
    return DEFAULT_USER_PROFILE;
  }

  const loggedInUser = safeParseJson<{
    user_id?: unknown;
    email?: unknown;
    nomor_hp?: unknown;
  }>(localStorage.getItem('sliku_user'));

  const userProfile = safeParseJson<
    Partial<SlikuUserProfile> & LegacyBusinessProfileShape
  >(localStorage.getItem(USER_PROFILE_STORAGE_KEY));

  const businessProfile = safeParseJson<LegacyBusinessProfileShape>(
    localStorage.getItem(BUSINESS_PROFILE_STORAGE_KEY)
  );

  const preferences = safeParseJson<LegacyPreferencesShape>(
    localStorage.getItem(USER_PREFERENCES_STORAGE_KEY)
  );

  const storeName =
    nonEmptyString(userProfile?.storeName) ??
    nonEmptyString(userProfile?.business_name) ??
    nonEmptyString(userProfile?.nama_usaha) ??
    nonEmptyString(businessProfile?.business_name) ??
    nonEmptyString(businessProfile?.nama_usaha) ??
    nonEmptyString(businessProfile?.storeName) ??
    DEFAULT_STORE_NAME;

  const ownerName =
    nonEmptyString(userProfile?.ownerName) ??
    nonEmptyString(userProfile?.nama_pemilik) ??
    nonEmptyString(userProfile?.owner_name) ??
    nonEmptyString(businessProfile?.nama_pemilik) ??
    nonEmptyString(businessProfile?.ownerName) ??
    nonEmptyString(businessProfile?.owner_name) ??
    (storeName !== DEFAULT_STORE_NAME ? storeName : DEFAULT_OWNER_NAME);

  const hasExplicitUserLogo =
    userProfile !== null &&
    ('logoUrl' in userProfile || 'logo_url' in userProfile);

  const logoUrl = hasExplicitUserLogo
    ? validLogoUrl(userProfile?.logoUrl ?? userProfile?.logo_url)
    : validLogoUrl(businessProfile?.logo_url ?? businessProfile?.logoUrl);

  const email =
    nonEmptyString(userProfile?.email) ??
    nonEmptyString(businessProfile?.email) ??
    nonEmptyString(loggedInUser?.email) ??
    DEFAULT_EMAIL;

  const phone =
    nonEmptyString(userProfile?.phone) ??
    nonEmptyString(userProfile?.nomor_telepon) ??
    nonEmptyString(userProfile?.nomor_hp) ??
    nonEmptyString(businessProfile?.phone) ??
    nonEmptyString(businessProfile?.nomor_telepon) ??
    nonEmptyString(businessProfile?.nomor_hp) ??
    nonEmptyString(loggedInUser?.nomor_hp) ??
    DEFAULT_PHONE;

  const isVerified =
    typeof userProfile?.isVerified === 'boolean'
      ? userProfile.isVerified
      : typeof businessProfile?.is_verified === 'boolean'
        ? businessProfile.is_verified
        : true;

  const rawJenis =
    userProfile?.jenisDokumen ??
    userProfile?.document_type ??
    userProfile?.jenis_dokumen ??
    businessProfile?.document_type ??
    businessProfile?.jenis_dokumen ??
    businessProfile?.jenisDokumen;
  const jenisDokumen: JenisDokumenLegalitas =
    rawJenis === 'SKU' ? 'SKU' : 'NIB';

  const hasExplicitNomor =
    userProfile !== null &&
    ('nomorLegalitas' in userProfile ||
      'nib_number' in userProfile ||
      'nomor_legalitas' in userProfile);
  const nomorLegalitas = hasExplicitNomor
    ? stringOrEmpty(
      userProfile?.nomorLegalitas ??
      userProfile?.nib_number ??
      userProfile?.nomor_legalitas
    )
    : stringOrEmpty(
      businessProfile?.nib_number ??
      businessProfile?.nomor_legalitas ??
      businessProfile?.nomorLegalitas
    );

  const rawDocUrl = stringOrEmpty(
    businessProfile?.document_url ?? userProfile?.document_url
  );
  const parsedDocUrl = parseStoredDocumentLabel(rawDocUrl);

  const hasExplicitDocName =
    userProfile !== null &&
    ('dokumenNama' in userProfile || 'dokumen_nama' in userProfile);
  const dokumenNama = hasExplicitDocName
    ? stringOrEmpty(userProfile?.dokumenNama ?? userProfile?.dokumen_nama)
    : stringOrEmpty(
      businessProfile?.dokumen_nama ?? businessProfile?.dokumenNama
    ) || parsedDocUrl.name;

  const hasExplicitDocSize =
    userProfile !== null &&
    ('dokumenUkuran' in userProfile || 'dokumen_ukuran' in userProfile);
  const dokumenUkuran = hasExplicitDocSize
    ? stringOrEmpty(userProfile?.dokumenUkuran ?? userProfile?.dokumen_ukuran)
    : stringOrEmpty(
      businessProfile?.dokumen_ukuran ?? businessProfile?.dokumenUkuran
    ) || parsedDocUrl.size;

  const hasExplicitTujuan =
    userProfile !== null &&
    ('tujuanPenggunaan' in userProfile || 'tujuan_penggunaan' in userProfile);
  const tujuanPenggunaan = hasExplicitTujuan
    ? sanitizeTujuanArray(
      userProfile?.tujuanPenggunaan ?? userProfile?.tujuan_penggunaan
    )
    : sanitizeTujuanArray(preferences?.tujuan_penggunaan);

  const updatedAt =
    nonEmptyString(userProfile?.updatedAt) ??
    nonEmptyString(businessProfile?.updated_at) ??
    undefined;

  const merchantId =
    nonEmptyString(userProfile?.merchantId) ??
    nonEmptyString(businessProfile?.merchant_id) ??
    undefined;

  const hasStoredStoreOrOwner = Boolean(
    nonEmptyString(userProfile?.storeName) ??
    nonEmptyString(userProfile?.business_name) ??
    nonEmptyString(userProfile?.nama_usaha) ??
    nonEmptyString(businessProfile?.business_name) ??
    nonEmptyString(businessProfile?.nama_usaha) ??
    nonEmptyString(businessProfile?.storeName)
  );

  const hasStoredEmail = Boolean(
    nonEmptyString(userProfile?.email) ??
    nonEmptyString(businessProfile?.email) ??
    nonEmptyString(loggedInUser?.email)
  );

  const hasStoredPhone = Boolean(
    nonEmptyString(userProfile?.phone) ??
    nonEmptyString(userProfile?.nomor_telepon) ??
    nonEmptyString(businessProfile?.phone) ??
    nonEmptyString(businessProfile?.nomor_telepon) ??
    nonEmptyString(loggedInUser?.nomor_hp)
  );

  return {
    ownerName,
    storeName,
    logoUrl,
    email,
    phone,
    isVerified,
    jenisDokumen,
    nomorLegalitas,
    dokumenNama,
    dokumenUkuran,
    tujuanPenggunaan,
    ...(updatedAt ? { updatedAt } : {}),
    ...(merchantId ? { merchantId } : {}),
    completionFlags: {
      hasStoreOrOwner: hasStoredStoreOrOwner,
      hasEmailAndPhone: hasStoredEmail && hasStoredPhone,
    },
  };
}

export function dispatchProfileUpdatedEvent(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(PROFILE_UPDATED_EVENT));
}

function dispatchSyncErrorEvent(message: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(PROFILE_SYNC_ERROR_EVENT, { detail: message })
  );
}

export function calculateProfileCompletion(profile: SlikuUserProfile): number {
  let score = 0;

  const hasStoreOrOwner = profile.completionFlags
    ? profile.completionFlags.hasStoreOrOwner
    : profile.storeName.trim().length > 0 ||
    profile.ownerName.trim().length > 0;

  if (hasStoreOrOwner) {
    score += 20;
  }

  const hasEmailAndPhone = profile.completionFlags
    ? profile.completionFlags.hasEmailAndPhone
    : profile.email.trim().length > 0 && profile.phone.trim().length > 0;

  if (hasEmailAndPhone) {
    score += 20;
  }

  if (profile.logoUrl && profile.logoUrl.trim().length > 0) {
    score += 15;
  }

  const hasValidDocType =
    profile.jenisDokumen === 'NIB' || profile.jenisDokumen === 'SKU';
  if (
    hasValidDocType &&
    profile.nomorLegalitas.trim().length > 0 &&
    profile.dokumenNama.trim().length > 0
  ) {
    score += 25;
  }

  if (
    Array.isArray(profile.tujuanPenggunaan) &&
    profile.tujuanPenggunaan.length > 0
  ) {
    score += 20;
  }

  return Math.round(Math.min(100, Math.max(0, score)));
}

export function hydrateUserProfileFromServer(serverData: {
  user?: {
    user_id?: string;
    email?: string | null;
    nomor_hp?: string | null;
  } | null;
  merchant?: Record<string, unknown> | null;
}): void {
  if (typeof window === 'undefined') return;

  const current = readUserProfile();
  const srvUser = serverData?.user;
  const srvMerchant = serverData?.merchant;

  const parsedDoc = parseStoredDocumentLabel(
    stringOrEmpty(srvMerchant?.document_url)
  );

  const serverStoreName = nonEmptyString(srvMerchant?.business_name);
  const serverEmail = nonEmptyString(srvUser?.email);
  const serverPhone = nonEmptyString(srvUser?.nomor_hp);

  const nextProfile: SlikuUserProfile = {
    ...current,
    ...(srvMerchant?.merchant_id
      ? { merchantId: String(srvMerchant.merchant_id) }
      : {}),
    storeName: serverStoreName ?? current.storeName,
    ownerName:
      serverStoreName && current.ownerName === DEFAULT_OWNER_NAME
        ? serverStoreName
        : current.ownerName,
    logoUrl:
      srvMerchant && 'logo_url' in srvMerchant
        ? validLogoUrl(srvMerchant.logo_url)
        : current.logoUrl,
    email: serverEmail ?? current.email,
    phone: serverPhone ?? current.phone,
    jenisDokumen:
      srvMerchant?.document_type === 'SKU'
        ? 'SKU'
        : srvMerchant?.document_type === 'NIB'
          ? 'NIB'
          : current.jenisDokumen,
    nomorLegalitas:
      srvMerchant && 'nib_number' in srvMerchant
        ? stringOrEmpty(srvMerchant.nib_number)
        : current.nomorLegalitas,
    dokumenNama: parsedDoc.name || current.dokumenNama,
    dokumenUkuran: parsedDoc.size || current.dokumenUkuran,
    updatedAt:
      nonEmptyString(srvMerchant?.updated_at) ?? current.updatedAt,
  };

  try {
    localStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
  } catch {
    localStorage.setItem(
      USER_PROFILE_STORAGE_KEY,
      JSON.stringify({ ...nextProfile, logoUrl: null })
    );
  }

  if (srvMerchant) {
    try {
      localStorage.setItem(
        BUSINESS_PROFILE_STORAGE_KEY,
        JSON.stringify(srvMerchant)
      );
    } catch {
      localStorage.setItem(
        BUSINESS_PROFILE_STORAGE_KEY,
        JSON.stringify({ ...srvMerchant, logo_url: null })
      );
    }
  }

  dispatchProfileUpdatedEvent();
}

export async function syncProfileToSupabase(
  profile: SlikuUserProfile
): Promise<{ ok: boolean; error?: string }> {
  const userId = getLoggedInUserId();
  if (!userId) {
    const msg =
      'Sesi login lama terdeteksi. Klik Keluar lalu Masuk ulang agar profil tersimpan ke Supabase.';
    dispatchSyncErrorEvent(msg);
    return { ok: false, error: msg };
  }

  try {
    const res = await fetch('/api/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: userId,
        storeName: profile.storeName,
        email: profile.email,
        phone: profile.phone,
        logoUrl: profile.logoUrl,
        jenisDokumen: profile.jenisDokumen,
        nomorLegalitas: profile.nomorLegalitas,
        dokumenNama: profile.dokumenNama,
        dokumenUkuran: profile.dokumenUkuran,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      const errMsg =
        data?.error || 'Gagal menyimpan profil usaha ke Supabase.';
      dispatchSyncErrorEvent(errMsg);
      return { ok: false, error: errMsg };
    }

    if (data?.merchant) {
      hydrateUserProfileFromServer({
        user: data.user,
        merchant: data.merchant,
      });
    }

    return { ok: true };
  } catch {
    const netErr = 'Gangguan jaringan saat menghubungi Supabase.';
    dispatchSyncErrorEvent(netErr);
    return { ok: false, error: netErr };
  }
}

export function saveUserProfile(
  profilePatch: Partial<SlikuUserProfile>,
  businessProfilePatch?: Record<string, unknown>,
  skipAutoSync = false
): SlikuUserProfile {
  const current = readUserProfile();

  const nextProfile: SlikuUserProfile = {
    ...(current.merchantId ? { merchantId: current.merchantId } : {}),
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
    email:
      profilePatch.email !== undefined
        ? nonEmptyString(profilePatch.email) ?? DEFAULT_EMAIL
        : current.email,
    phone:
      profilePatch.phone !== undefined
        ? nonEmptyString(profilePatch.phone) ?? DEFAULT_PHONE
        : current.phone,
    isVerified:
      profilePatch.isVerified !== undefined
        ? profilePatch.isVerified
        : current.isVerified,
    jenisDokumen:
      profilePatch.jenisDokumen !== undefined
        ? profilePatch.jenisDokumen
        : current.jenisDokumen,
    nomorLegalitas:
      profilePatch.nomorLegalitas !== undefined
        ? stringOrEmpty(profilePatch.nomorLegalitas)
        : current.nomorLegalitas,
    dokumenNama:
      profilePatch.dokumenNama !== undefined
        ? stringOrEmpty(profilePatch.dokumenNama)
        : current.dokumenNama,
    dokumenUkuran:
      profilePatch.dokumenUkuran !== undefined
        ? stringOrEmpty(profilePatch.dokumenUkuran)
        : current.dokumenUkuran,
    tujuanPenggunaan:
      profilePatch.tujuanPenggunaan !== undefined
        ? sanitizeTujuanArray(profilePatch.tujuanPenggunaan)
        : current.tujuanPenggunaan,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(
        USER_PROFILE_STORAGE_KEY,
        JSON.stringify(nextProfile)
      );
    } catch {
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
      business_name: nextProfile.storeName,
      logo_url: nextProfile.logoUrl,
      email: nextProfile.email,
      nomor_telepon: nextProfile.phone,
      is_verified: nextProfile.isVerified,
      jenis_dokumen: nextProfile.jenisDokumen,
      document_type: nextProfile.jenisDokumen,
      nomor_legalitas: nextProfile.nomorLegalitas,
      nib_number: nextProfile.nomorLegalitas,
      dokumen_nama: nextProfile.dokumenNama,
      dokumen_ukuran: nextProfile.dokumenUkuran,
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

    if (profilePatch.tujuanPenggunaan !== undefined) {
      localStorage.setItem(
        USER_PREFERENCES_STORAGE_KEY,
        JSON.stringify({
          tujuan_penggunaan: nextProfile.tujuanPenggunaan,
          updated_at: nextProfile.updatedAt,
        })
      );
    }

    dispatchProfileUpdatedEvent();

    if (!skipAutoSync) {
      void syncProfileToSupabase(nextProfile);
    }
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