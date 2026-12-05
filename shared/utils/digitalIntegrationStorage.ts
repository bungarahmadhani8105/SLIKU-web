export const DIGITAL_INTEGRATIONS_STORAGE_KEY = 'sliku_digital_integrations';
export const DIGITAL_INTEGRATIONS_UPDATED_EVENT =
  'sliku-digital-integrations-updated';
export const INTEGRATION_UPDATED_EVENT = DIGITAL_INTEGRATIONS_UPDATED_EVENT;
export const DEFAULT_INTEGRATION_MERCHANT_ID = 'umkm-warung-maju';

export type DigitalProviderType = 'QRIS' | 'POS' | 'BANK_MUTATION';
export type DigitalConnectionStatus = 'ACTIVE' | 'DISCONNECTED';
export type ConfidenceLevelBadge = 'V1' | 'V2' | 'V3' | 'V4';

export interface DigitalDataSourceRecord {
  source_id: string;
  merchant_id: string;
  provider_type: DigitalProviderType;
  provider_name: string;
  description: string;
  connection_status: DigitalConnectionStatus;
  dummy_merchant_nmid: string | null;
  connected_at: string | null;
  disconnected_at: string | null;
  last_synced_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface DigitalIntegrationStore {
  merchant_id: string;
  highest_confidence_level: ConfidenceLevelBadge;
  sources: DigitalDataSourceRecord[];
  updated_at: string;
}

function getUserId(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem('sliku_user');
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return typeof parsed.user_id === 'string' && parsed.user_id.trim()
      ? parsed.user_id.trim()
      : null;
  } catch {
    return null;
  }
}

export function getIntegrationMerchantId(): string {
  if (typeof window === 'undefined') return DEFAULT_INTEGRATION_MERCHANT_ID;
  try {
    const profileRaw = localStorage.getItem('sliku_user_profile');
    if (profileRaw) {
      const p = JSON.parse(profileRaw) as Record<string, unknown>;
      if (typeof p.merchantId === 'string' && p.merchantId.trim()) {
        return p.merchantId.trim();
      }
    }
    const bizRaw = localStorage.getItem('sliku_business_profile');
    if (bizRaw) {
      const b = JSON.parse(bizRaw) as Record<string, unknown>;
      if (typeof b.merchant_id === 'string' && b.merchant_id.trim()) {
        return b.merchant_id.trim();
      }
    }
  } catch {
    // Abaikan error parse
  }
  return DEFAULT_INTEGRATION_MERCHANT_ID;
}

export function createDefaultDigitalIntegrationStore(
  merchantId = getIntegrationMerchantId()
): DigitalIntegrationStore {
  const now = new Date().toISOString();
  return {
    merchant_id: merchantId,
    highest_confidence_level: 'V1',
    updated_at: now,
    sources: [
      {
        source_id: `src-qris-${merchantId}`,
        merchant_id: merchantId,
        provider_type: 'QRIS',
        provider_name: 'QRIS Merchant',
        description:
          'Sinkronisasi otomatis transaksi pembayaran QRIS harian usaha Anda.',
        connection_status: 'DISCONNECTED',
        dummy_merchant_nmid: null,
        connected_at: null,
        disconnected_at: null,
        last_synced_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        source_id: `src-pos-${merchantId}`,
        merchant_id: merchantId,
        provider_type: 'POS',
        provider_name: 'Aplikasi Kasir / POS',
        description:
          'Hubungkan catatan penjualan dan struk kasir digital secara berkala.',
        connection_status: 'DISCONNECTED',
        dummy_merchant_nmid: null,
        connected_at: null,
        disconnected_at: null,
        last_synced_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        source_id: `src-bank-${merchantId}`,
        merchant_id: merchantId,
        provider_type: 'BANK_MUTATION',
        provider_name: 'Mutasi Rekening',
        description:
          'Verifikasi arus kas masuk dan keluar melalui mutasi rekening usaha.',
        connection_status: 'DISCONNECTED',
        dummy_merchant_nmid: null,
        connected_at: null,
        disconnected_at: null,
        last_synced_at: null,
        created_at: now,
        updated_at: now,
      },
    ],
  };
}

function computeFallbackConfidenceLevel(
  sources: DigitalDataSourceRecord[]
): ConfidenceLevelBadge {
  const hasActive = sources.some((s) => s.connection_status === 'ACTIVE');
  if (hasActive) return 'V3';

  if (typeof window !== 'undefined') {
    try {
      const rawClosings = localStorage.getItem('sliku_daily_closings');
      if (rawClosings) {
        const parsed = JSON.parse(rawClosings);
        if (Array.isArray(parsed)) {
          const hasV2 = parsed.some(
            (c) =>
              c &&
              typeof c === 'object' &&
              ((c as Record<string, unknown>).confidence_data_achieved === 'V2' ||
                (c as Record<string, unknown>).confidence_level === 'V2' ||
                Boolean((c as Record<string, unknown>).receipt_file))
          );
          if (hasV2) return 'V2';
        }
      }
    } catch {
      // Abaikan error parse
    }
  }

  return 'V1';
}

export function readDigitalIntegrationStore(
  merchantId = getIntegrationMerchantId()
): DigitalIntegrationStore {
  if (typeof window === 'undefined') {
    return createDefaultDigitalIntegrationStore(merchantId);
  }

  const base = createDefaultDigitalIntegrationStore(merchantId);
  try {
    const raw = localStorage.getItem(DIGITAL_INTEGRATIONS_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<DigitalIntegrationStore>;
    if (!Array.isArray(parsed.sources)) return base;

    const mergedSources = base.sources.map((def) => {
      const found = parsed.sources!.find(
        (s) => s && s.provider_type === def.provider_type
      );
      if (!found) return def;
      return {
        ...def,
        ...found,
        merchant_id: merchantId,
        connection_status:
          found.connection_status === 'ACTIVE' ? 'ACTIVE' : 'DISCONNECTED',
      } as DigitalDataSourceRecord;
    });

    const confidence: ConfidenceLevelBadge =
      parsed.highest_confidence_level === 'V3' ||
        parsed.highest_confidence_level === 'V4'
        ? mergedSources.some((s) => s.connection_status === 'ACTIVE')
          ? (parsed.highest_confidence_level as ConfidenceLevelBadge)
          : computeFallbackConfidenceLevel(mergedSources)
        : computeFallbackConfidenceLevel(mergedSources);

    return {
      merchant_id: merchantId,
      highest_confidence_level: confidence,
      sources: mergedSources,
      updated_at:
        typeof parsed.updated_at === 'string'
          ? parsed.updated_at
          : new Date().toISOString(),
    };
  } catch {
    return base;
  }
}

// Alias kompatibilitas untuk modul scoring / confidence
export const readDigitalIntegrations = readDigitalIntegrationStore;

export function dispatchDigitalIntegrationsUpdatedEvent(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(DIGITAL_INTEGRATIONS_UPDATED_EVENT));
}

async function persistSourceToSupabase(
  source: DigitalDataSourceRecord,
  highestConfidenceLevel: ConfidenceLevelBadge
): Promise<void> {
  const userId = getUserId();
  if (!userId) return;

  try {
    const res = await fetch('/api/digital-integrations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: userId,
        provider_type: source.provider_type,
        provider_name: source.provider_name,
        connection_status: source.connection_status,
        dummy_merchant_nmid: source.dummy_merchant_nmid,
        connected_at: source.connected_at,
        disconnected_at: source.disconnected_at,
        last_synced_at: source.last_synced_at,
        highest_confidence_level: highestConfidenceLevel,
      }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data?.merchant?.merchant_id && typeof window !== 'undefined') {
        const mId = String(data.merchant.merchant_id);
        try {
          const prof = JSON.parse(
            localStorage.getItem('sliku_user_profile') || '{}'
          );
          localStorage.setItem(
            'sliku_user_profile',
            JSON.stringify({ ...prof, merchantId: mId })
          );
        } catch {
          // Abaikan
        }
      }
    }
  } catch {
    // Tetap tersimpan di cache lokal bila jaringan bermasalah
  }
}

export function connectDigitalSource(
  providerType: DigitalProviderType
): DigitalIntegrationStore {
  const merchantId = getIntegrationMerchantId();
  const current = readDigitalIntegrationStore(merchantId);
  const nowIso = new Date().toISOString();
  const suffix = Math.floor(100000 + Math.random() * 900000);

  let updatedTarget: DigitalDataSourceRecord | null = null;
  const nextSources = current.sources.map((src) => {
    if (src.provider_type !== providerType) return src;
    const nextSrc: DigitalDataSourceRecord = {
      ...src,
      merchant_id: merchantId,
      connection_status: 'ACTIVE',
      dummy_merchant_nmid: src.dummy_merchant_nmid || `SLIKU-${providerType}-${suffix}`,
      connected_at: nowIso,
      disconnected_at: null,
      last_synced_at: nowIso,
      updated_at: nowIso,
    };
    updatedTarget = nextSrc;
    return nextSrc;
  });

  const nextConfidence = computeFallbackConfidenceLevel(nextSources);
  const nextStore: DigitalIntegrationStore = {
    merchant_id: merchantId,
    highest_confidence_level: nextConfidence,
    sources: nextSources,
    updated_at: nowIso,
  };

  if (typeof window !== 'undefined') {
    localStorage.setItem(
      DIGITAL_INTEGRATIONS_STORAGE_KEY,
      JSON.stringify(nextStore)
    );
    dispatchDigitalIntegrationsUpdatedEvent();
  }

  if (updatedTarget) {
    void persistSourceToSupabase(updatedTarget, nextConfidence);
  }

  return nextStore;
}

export function disconnectDigitalSource(
  providerType: DigitalProviderType
): DigitalIntegrationStore {
  const merchantId = getIntegrationMerchantId();
  const current = readDigitalIntegrationStore(merchantId);
  const nowIso = new Date().toISOString();

  let updatedTarget: DigitalDataSourceRecord | null = null;
  const nextSources = current.sources.map((src) => {
    if (src.provider_type !== providerType) return src;
    const nextSrc: DigitalDataSourceRecord = {
      ...src,
      merchant_id: merchantId,
      connection_status: 'DISCONNECTED',
      disconnected_at: nowIso,
      updated_at: nowIso,
    };
    updatedTarget = nextSrc;
    return nextSrc;
  });

  const nextConfidence = computeFallbackConfidenceLevel(nextSources);
  const nextStore: DigitalIntegrationStore = {
    merchant_id: merchantId,
    highest_confidence_level: nextConfidence,
    sources: nextSources,
    updated_at: nowIso,
  };

  if (typeof window !== 'undefined') {
    localStorage.setItem(
      DIGITAL_INTEGRATIONS_STORAGE_KEY,
      JSON.stringify(nextStore)
    );
    dispatchDigitalIntegrationsUpdatedEvent();
  }

  if (updatedTarget) {
    void persistSourceToSupabase(updatedTarget, nextConfidence);
  }

  return nextStore;
}

export async function hydrateDigitalIntegrationsFromServer(
  merchantId = getIntegrationMerchantId()
): Promise<void> {
  const userId = getUserId();
  if (!userId || typeof window === 'undefined') return;

  try {
    const res = await fetch(
      `/api/digital-integrations?user_id=${encodeURIComponent(userId)}`
    );
    if (!res.ok) return;
    const data = await res.json();

    const activeMerchantId = data?.merchant?.merchant_id
      ? String(data.merchant.merchant_id)
      : merchantId;
    const current = readDigitalIntegrationStore(activeMerchantId);
    const srvSources: Record<string, unknown>[] = Array.isArray(data?.sources)
      ? data.sources
      : [];

    const mergedSources = current.sources.map((src) => {
      const match = srvSources.find(
        (s) => String(s.provider_type || '') === src.provider_type
      );
      if (!match) return src;
      return {
        ...src,
        merchant_id: activeMerchantId,
        connection_status:
          match.connection_status === 'ACTIVE' ? 'ACTIVE' : 'DISCONNECTED',
        dummy_merchant_nmid:
          typeof match.dummy_merchant_nmid === 'string'
            ? match.dummy_merchant_nmid
            : src.dummy_merchant_nmid,
        connected_at:
          typeof match.connected_at === 'string'
            ? match.connected_at
            : src.connected_at,
        disconnected_at:
          typeof match.disconnected_at === 'string'
            ? match.disconnected_at
            : src.disconnected_at,
        last_synced_at:
          typeof match.last_synced_at === 'string'
            ? match.last_synced_at
            : src.last_synced_at,
        updated_at:
          typeof match.updated_at === 'string'
            ? match.updated_at
            : src.updated_at,
      } as DigitalDataSourceRecord;
    });

    const srvConfidence =
      typeof data?.merchant?.highest_confidence_level === 'string'
        ? (data.merchant.highest_confidence_level as ConfidenceLevelBadge)
        : computeFallbackConfidenceLevel(mergedSources);

    const nextStore: DigitalIntegrationStore = {
      merchant_id: activeMerchantId,
      highest_confidence_level: srvConfidence,
      sources: mergedSources,
      updated_at: new Date().toISOString(),
    };

    localStorage.setItem(
      DIGITAL_INTEGRATIONS_STORAGE_KEY,
      JSON.stringify(nextStore)
    );
    dispatchDigitalIntegrationsUpdatedEvent();
  } catch {
    // Abaikan error jaringan
  }
}

export function formatIntegrationTimestampWib(iso: string | null): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return (
    d.toLocaleString('id-ID', {
      timeZone: 'Asia/Jakarta',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }) + ' WIB'
  );
}