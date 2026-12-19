import { siteConfig } from '../config/siteConfig';
import { captureCampaignParams, getStoredCampaignParams, type CampaignParams } from './utm';

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: Window['fbq'];
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    pixelId?: string;
  }
}

interface TrackingState {
  initialized: boolean;
  metaInitialized: boolean;
  ga4Initialized: boolean;
  utmifyInitialized: boolean;
  pageViewTracked: boolean;
  viewContentTracked: boolean;
  autoRedirectTracked: boolean;
  manualClickTracked: boolean;
  lastWhatsAppClickAt: number;
}

const state: TrackingState = {
  initialized: false,
  metaInitialized: false,
  ga4Initialized: false,
  utmifyInitialized: false,
  pageViewTracked: false,
  viewContentTracked: false,
  autoRedirectTracked: false,
  manualClickTracked: false,
  lastWhatsAppClickAt: 0,
};

function isTrackingPermitted(): boolean {
  if (typeof window === 'undefined') return false;
  if (!siteConfig.tracking.respectDoNotTrack) return true;
  const dnt =
    navigator.doNotTrack ||
    (window as unknown as { doNotTrack?: string }).doNotTrack;
  return dnt !== '1' && dnt !== 'yes';
}

function injectExternalScript(
  id: string,
  src: string,
  attributes?: Record<string, string>
): void {
  if (document.getElementById(id)) return;
  const script = document.createElement('script');
  script.id = id;
  script.src = src;
  script.async = true;
  script.defer = true;

  if (attributes) {
    for (const [key, value] of Object.entries(attributes)) {
      script.setAttribute(key, value);
    }
  }

  document.head.appendChild(script);
}

function initMetaPixel(pixelId: string): void {
  if (!pixelId || state.metaInitialized) return;
  state.metaInitialized = true;

  if (!window.fbq) {
    const fbqFn = function (...args: unknown[]) {
      if (fbqFn.callMethod) {
        fbqFn.callMethod(...args);
      } else {
        fbqFn.queue?.push(args);
      }
    } as NonNullable<Window['fbq']>;

    fbqFn.push = fbqFn;
    fbqFn.loaded = true;
    fbqFn.version = '2.0';
    fbqFn.queue = [];
    window.fbq = fbqFn;
    if (!window._fbq) {
      window._fbq = fbqFn;
    }

    injectExternalScript('meta-pixel-script', 'https://connect.facebook.net/en_US/fbevents.js');
  }

  window.fbq('init', pixelId);
}

function initGA4(measurementId: string): void {
  if (!measurementId || state.ga4Initialized) return;
  state.ga4Initialized = true;

  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }

  injectExternalScript(
    'ga4-gtag-script',
    `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  );

  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false,
    anonymize_ip: true,
  });
}

function initUtmify(): void {
  const { utmify } = siteConfig.tracking;
  if (!utmify.enabled || state.utmifyInitialized) return;
  state.utmifyInitialized = true;

  if (utmify.pixelId) {
    window.pixelId = utmify.pixelId;
    injectExternalScript(
      'utmify-pixel-script',
      'https://cdn.utmify.com.br/scripts/pixel/pixel.js'
    );
  }

  if (utmify.enableUtmsScript) {
    const attrs: Record<string, string> = {};
    if (utmify.preventXcodSck) attrs['data-utmify-prevent-xcod-sck'] = '';
    if (utmify.preventSubids) attrs['data-utmify-prevent-subids'] = '';

    injectExternalScript(
      'utmify-utms-script',
      'https://cdn.utmify.com.br/scripts/utms/latest.js',
      attrs
    );
  }
}

function buildEventPayload(params: CampaignParams): Record<string, string> {
  const payload: Record<string, string> = {
    page_path: window.location.pathname,
    brand: siteConfig.companyName,
  };

  for (const [key, value] of Object.entries(params)) {
    if (value) {
      payload[key] = value;
    }
  }

  return payload;
}

/**
 * Inicializa captura de parâmetros e scripts de rastreamento configurados,
 * disparando PageView e ViewContent uma única vez sem duplicidade.
 */
export function initializeTracking(): CampaignParams {
  const capturedParams = captureCampaignParams();

  if (!isTrackingPermitted()) {
    return capturedParams;
  }

  if (!state.initialized) {
    state.initialized = true;
    initMetaPixel(siteConfig.tracking.metaPixelId.trim());
    initGA4(siteConfig.tracking.ga4MeasurementId.trim());
    initUtmify();
  }

  trackPageView(capturedParams);
  trackViewContent(capturedParams);

  return capturedParams;
}

export function trackPageView(params?: CampaignParams): void {
  if (!isTrackingPermitted() || state.pageViewTracked) return;
  state.pageViewTracked = true;

  const attribution = params ?? getStoredCampaignParams();
  const payload = buildEventPayload(attribution);

  if (siteConfig.tracking.metaPixelId && window.fbq) {
    window.fbq('track', 'PageView');
  }

  if (siteConfig.tracking.ga4MeasurementId && window.gtag) {
    window.gtag('event', 'page_view', {
      page_title: document.title,
      page_location: window.location.href,
      ...payload,
    });
  }
}

export function trackViewContent(params?: CampaignParams): void {
  if (!isTrackingPermitted() || state.viewContentTracked) return;
  state.viewContentTracked = true;

  const attribution = params ?? getStoredCampaignParams();
  const payload = {
    content_name: `${siteConfig.companyName} — Atendimento Comercial WhatsApp`,
    content_category: 'Atendimento Comercial',
    ...buildEventPayload(attribution),
  };

  if (siteConfig.tracking.metaPixelId && window.fbq) {
    window.fbq('track', 'ViewContent', payload);
  }

  if (siteConfig.tracking.ga4MeasurementId && window.gtag) {
    window.gtag('event', 'view_content', payload);
  }
}

/**
 * Dispara o evento personalizado WhatsAppClick quando o visitante clica manualmente no CTA.
 * Protegido contra duplo clique acidental e nunca dispara Purchase, Lead ou conversa iniciada.
 */
export function trackWhatsAppClick(): void {
  if (!isTrackingPermitted()) return;

  const now = Date.now();
  if (now - state.lastWhatsAppClickAt < 1500) {
    return;
  }
  state.lastWhatsAppClickAt = now;
  state.manualClickTracked = true;

  const attribution = getStoredCampaignParams();
  const payload = {
    channel: 'whatsapp',
    trigger_type: 'manual',
    cta_label: siteConfig.content.ctaLabel,
    ...buildEventPayload(attribution),
  };

  if (siteConfig.tracking.metaPixelId && window.fbq) {
    window.fbq('trackCustom', 'WhatsAppClick', payload);
  }

  if (siteConfig.tracking.ga4MeasurementId && window.gtag) {
    window.gtag('event', 'WhatsAppClick', {
      ...payload,
      transport_type: 'beacon',
    });
  }
}

/**
 * Dispara o evento personalizado WhatsAppAutoRedirect distinto do clique manual.
 * Executado no máximo uma vez por visita e ignorado caso o visitante já tenha clicado manualmente.
 * Nunca contabiliza como venda, lead confirmado ou conversa iniciada.
 */
export function trackWhatsAppAutoRedirect(delaySeconds: number): void {
  if (!isTrackingPermitted()) return;
  if (state.autoRedirectTracked || state.manualClickTracked) return;
  state.autoRedirectTracked = true;

  const attribution = getStoredCampaignParams();
  const payload = {
    channel: 'whatsapp',
    trigger_type: 'auto',
    delay_seconds: String(delaySeconds),
    ...buildEventPayload(attribution),
  };

  if (siteConfig.tracking.metaPixelId && window.fbq) {
    window.fbq('trackCustom', 'WhatsAppAutoRedirect', payload);
  }

  if (siteConfig.tracking.ga4MeasurementId && window.gtag) {
    window.gtag('event', 'WhatsAppAutoRedirect', {
      ...payload,
      transport_type: 'beacon',
    });
  }
}
