export const DIGITAL_INTEGRATIONS_STORAGE_KEY = 'sliku_digital_integrations';
export const INTEGRATION_UPDATED_EVENT = 'sliku-integration-updated';

export type DigitalProviderType = 'QRIS' | 'POS' | 'BANK_MUTATION';
export type ConnectionStatus = 'INACTIVE' | 'ACTIVE' | 'REVOKED';
export type DataConfidenceLevel = 'V1' | 'V2' | 'V3';

export interface DigitalDataSourceRecord {
  source_id: string;
  merchant_id: string;
  provider_type: DigitalProviderType;
  provider_name: string;
  description: string;
  connection_status: ConnectionStatus;
  dummy_merchant_nmid: string | null;
  is_simulation: boolean;
  connected_at: string | null;
  disconnected_at: string | null;
}

export interface IntegrationSyncLogRecord {
  sync_id: string;
  source_id: string;
  action_type: 'CONNECT_APPROVED' | 'DISCONNECTED';
  granted_confidence_level: DataConfidenceLevel;
  action_timestamp: string;
}

export interface DigitalIntegrationsStore {
  merchant_id: string;
  sources: DigitalDataSourceRecord[];
  sync_logs: IntegrationSyncLogRecord[];
  highest_confidence_level: DataConfidenceLevel;
  updated_at?: string;
}

export const DEFAULT_MERCHANT_ID = 'umkm-warung-maju';

export const DEFAULT_DIGITAL_SOURCES: DigitalDataSourceRecord[] = [
  {
    source_id: 'src-qris-default',
    merchant_id: DEFAULT_MERCHANT_ID,
    provider_type: 'QRIS',
    provider_name: 'QRIS Merchant',
    description: 'Sinkronisasi transaksi QRIS usaha Anda',
    connection_status: 'INACTIVE',
    dummy_merchant_nmid: null,
    is_simulation: true,
    connected_at: null,
    disconnected_at: null,
  },
  {
    source_id: 'src-pos-default',
    merchant_id: DEFAULT_MERCHANT_ID,
    provider_type: 'POS',
    provider_name: 'Aplikasi Kasir / POS',
    description: 'Sinkronisasi data dari aplikasi kasir Anda',
    connection_status: 'INACTIVE',
    dummy_merchant_nmid: null,
    is_simulation: true,
    connected_at: null,
    disconnected_at: null,
  },
  {
    source_id: 'src-bank-default',
    merchant_id: DEFAULT_MERCHANT_ID,
    provider_type: 'BANK_MUTATION',
    provider_name: 'Mutasi Rekening',
    description: 'Hubungkan rekening bank usaha untuk data transaksi otomatis.',
    connection_status: 'INACTIVE',
    dummy_merchant_nmid: null,
    is_simulation: true,
    connected_at: null,
    disconnected_at: null,
  },
];

export const DEFAULT_INTEGRATIONS_STORE: DigitalIntegrationsStore = {
  merchant_id: DEFAULT_MERCHANT_ID,
  sources: DEFAULT_DIGITAL_SOURCES,
  sync_logs: [],
  highest_confidence_level: 'V1',
};

function safeParseJson<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function resolveFallbackConfidenceFromClosings(): 'V1' | 'V2' {
  if (typeof window === 'undefined') return 'V1';
  const receipts = safeParseJson<unknown[]>(
    localStorage.getItem('sliku_evidence_receipts')
  );
  if (Array.isArray(receipts) && receipts.length > 0) {
    return 'V2';
  }
  const closings = safeParseJson<Array<{ confidence_level?: unknown }>>(
    localStorage.getItem('sliku_daily_closings')
  );
  if (
    Array.isArray(closings) &&
    closings.some((item) => item?.confidence_level === 'V2')
  ) {
    return 'V2';
  }
  return 'V1';
}

function computeConfidenceLevel(
  sources: DigitalDataSourceRecord[]
): DataConfidenceLevel {
  const hasActive = sources.some((s) => s.connection_status === 'ACTIVE');
  if (hasActive) return 'V3';
  return resolveFallbackConfidenceFromClosings();
}

function normalizeSources(
  rawSources: unknown,
  merchantId: string
): DigitalDataSourceRecord[] {
  if (!Array.isArray(rawSources)) {
    return DEFAULT_DIGITAL_SOURCES.map((s) => ({
      ...s,
      merchant_id: merchantId,
    }));
  }

  return DEFAULT_DIGITAL_SOURCES.map((template) => {
    const matched = rawSources.find(
      (item): item is Partial<DigitalDataSourceRecord> =>
        typeof item === 'object' &&
        item !== null &&
        (item as { provider_type?: unknown }).provider_type ===
          template.provider_type
    );
    if (!matched) {
      return { ...template, merchant_id: merchantId };
    }

    const status: ConnectionStatus =
      matched.connection_status === 'ACTIVE' ||
      matched.connection_status === 'REVOKED'
        ? matched.connection_status
        : 'INACTIVE';

    return {
      source_id:
        typeof matched.source_id === 'string' && matched.source_id
          ? matched.source_id
          : template.source_id,
      merchant_id: merchantId,
      provider_type: template.provider_type,
      provider_name: template.provider_name,
      description: template.description,
      connection_status: status,
      dummy_merchant_nmid:
        typeof matched.dummy_merchant_nmid === 'string'
          ? matched.dummy_merchant_nmid
          : null,
      is_simulation: true,
      connected_at:
        typeof matched.connected_at === 'string' ? matched.connected_at : null,
      disconnected_at:
        typeof matched.disconnected_at === 'string'
          ? matched.disconnected_at
          : null,
    };
  });
}

export function readDigitalIntegrations(): DigitalIntegrationsStore {
  if (typeof window === 'undefined') {
    return DEFAULT_INTEGRATIONS_STORE;
  }

  const parsed = safeParseJson<Partial<DigitalIntegrationsStore>>(
    localStorage.getItem(DIGITAL_INTEGRATIONS_STORAGE_KEY)
  );

  const merchantId =
    typeof parsed?.merchant_id === 'string' && parsed.merchant_id.trim()
      ? parsed.merchant_id.trim()
      : DEFAULT_MERCHANT_ID;

  const sources = normalizeSources(parsed?.sources, merchantId);
  const syncLogs = Array.isArray(parsed?.sync_logs)
    ? (parsed.sync_logs as IntegrationSyncLogRecord[])
    : [];
  const highestConfidenceLevel = computeConfidenceLevel(sources);

  return {
    merchant_id: merchantId,
    sources,
    sync_logs: syncLogs,
    highest_confidence_level: highestConfidenceLevel,
    ...(typeof parsed?.updated_at === 'string'
      ? { updated_at: parsed.updated_at }
      : {}),
  };
}

export function dispatchIntegrationUpdatedEvent(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(INTEGRATION_UPDATED_EVENT));
}

function generateDummyNmid(provider: DigitalProviderType): string {
  const prefix =
    provider === 'QRIS' ? 'ID' : provider === 'POS' ? 'POS' : 'BNK';
  const suffix = String(Date.now()).slice(-11);
  return `${prefix}${suffix}`;
}

export function connectDigitalSource(
  providerType: DigitalProviderType
): DigitalIntegrationsStore {
  const current = readDigitalIntegrations();
  const nowIso = new Date().toISOString();

  let targetSourceId = '';
  const nextSources: DigitalDataSourceRecord[] = current.sources.map((src) => {
    if (src.provider_type !== providerType) return src;
    targetSourceId = src.source_id;
    return {
      ...src,
      connection_status: 'ACTIVE',
      dummy_merchant_nmid:
        src.dummy_merchant_nmid ?? generateDummyNmid(providerType),
      connected_at: nowIso,
      disconnected_at: null,
    };
  });

  const highestConfidence = computeConfidenceLevel(nextSources);

  const newLog: IntegrationSyncLogRecord = {
    sync_id: `sync-${Date.now()}`,
    source_id: targetSourceId || `src-${providerType.toLowerCase()}`,
    action_type: 'CONNECT_APPROVED',
    granted_confidence_level: highestConfidence,
    action_timestamp: nowIso,
  };

  const nextStore: DigitalIntegrationsStore = {
    merchant_id: current.merchant_id,
    sources: nextSources,
    sync_logs: [newLog, ...current.sync_logs].slice(0, 50),
    highest_confidence_level: highestConfidence,
    updated_at: nowIso,
  };

  if (typeof window !== 'undefined') {
    localStorage.setItem(
      DIGITAL_INTEGRATIONS_STORAGE_KEY,
      JSON.stringify(nextStore)
    );
    dispatchIntegrationUpdatedEvent();
  }

  return nextStore;
}

export function disconnectDigitalSource(
  providerType: DigitalProviderType
): DigitalIntegrationsStore {
  const current = readDigitalIntegrations();
  const nowIso = new Date().toISOString();

  let targetSourceId = '';
  const nextSources: DigitalDataSourceRecord[] = current.sources.map((src) => {
    if (src.provider_type !== providerType) return src;
    targetSourceId = src.source_id;
    return {
      ...src,
      connection_status: 'REVOKED',
      disconnected_at: nowIso,
    };
  });

  const highestConfidence = computeConfidenceLevel(nextSources);

  const newLog: IntegrationSyncLogRecord = {
    sync_id: `sync-${Date.now()}`,
    source_id: targetSourceId || `src-${providerType.toLowerCase()}`,
    action_type: 'DISCONNECTED',
    granted_confidence_level: highestConfidence,
    action_timestamp: nowIso,
  };

  const nextStore: DigitalIntegrationsStore = {
    merchant_id: current.merchant_id,
    sources: nextSources,
    sync_logs: [newLog, ...current.sync_logs].slice(0, 50),
    highest_confidence_level: highestConfidence,
    updated_at: nowIso,
  };

  if (typeof window !== 'undefined') {
    localStorage.setItem(
      DIGITAL_INTEGRATIONS_STORAGE_KEY,
      JSON.stringify(nextStore)
    );
    dispatchIntegrationUpdatedEvent();
  }

  return nextStore;
}

export function formatIntegrationTimestampWib(isoString?: string | null): string {
  if (!isoString) return '-';
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return '-';

  const datePart = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(parsed);

  const timePart = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Jakarta',
  })
    .format(parsed)
    .replace(':', '.');

  return `${datePart}, ${timePart} WIB`;
}
