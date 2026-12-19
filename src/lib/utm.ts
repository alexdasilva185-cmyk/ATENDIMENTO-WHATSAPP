export const TRACKED_PARAM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'gclid',
  'src',
  'sck',
] as const;

export type TrackedParamKey = (typeof TRACKED_PARAM_KEYS)[number];

export type CampaignParams = Partial<Record<TrackedParamKey, string>>;

interface StoredAttribution {
  params: CampaignParams;
  landingUrl: string;
  referrer: string;
  capturedAt: string;
}

const STORAGE_KEY = 'alex_contingencia_attribution_v1';

function safeStorageGet(storage: Storage): StoredAttribution | null {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredAttribution;
  } catch {
    return null;
  }
}

function safeStorageSet(storage: Storage, data: StoredAttribution): void {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota or private browsing restrictions in in-app browsers
  }
}

/**
 * Captura os parâmetros de campanha da URL atual e faz merge seguro
 * com valores previamente armazenados na sessão/dispositivo.
 */
export function captureCampaignParams(): CampaignParams {
  if (typeof window === 'undefined') {
    return {};
  }

  const searchParams = new URLSearchParams(window.location.search);
  const currentParams: CampaignParams = {};

  for (const key of TRACKED_PARAM_KEYS) {
    const value = searchParams.get(key)?.trim();
    if (value) {
      currentParams[key] = value.slice(0, 200);
    }
  }

  const existing =
    safeStorageGet(window.sessionStorage) ?? safeStorageGet(window.localStorage);

  const mergedParams: CampaignParams = {
    ...(existing?.params ?? {}),
    ...currentParams,
  };

  if (Object.keys(currentParams).length > 0 || !existing) {
    const record: StoredAttribution = {
      params: mergedParams,
      landingUrl: window.location.href,
      referrer: document.referrer || '',
      capturedAt: new Date().toISOString(),
    };
    safeStorageSet(window.sessionStorage, record);
    safeStorageSet(window.localStorage, record);
  }

  return mergedParams;
}

/**
 * Recupera os parâmetros de campanha capturados anteriormente.
 */
export function getStoredCampaignParams(): CampaignParams {
  if (typeof window === 'undefined') {
    return {};
  }

  const stored =
    safeStorageGet(window.sessionStorage) ?? safeStorageGet(window.localStorage);

  return stored?.params ?? {};
}

/**
 * Monta a URL direta do WhatsApp (wa.me) compatível com iOS, Android,
 * desktop e navegadores internos do Facebook e Instagram.
 */
export function buildWhatsAppDirectUrl(phoneNumber: string, message: string): string {
  const sanitizedPhone = phoneNumber.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${sanitizedPhone}?text=${encodedMessage}`;
}
