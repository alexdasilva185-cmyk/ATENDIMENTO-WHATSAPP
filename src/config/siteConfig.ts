/**
 * Central de Configurações — Alex Contingência
 *
 * Altere os campos abaixo para personalizar marca, textos, número do WhatsApp,
 * rastreamento (Meta Pixel, GA4, UTMify), horários reais de atendimento,
 * paleta de cores e informações legais sem precisar mexer nos componentes.
 *
 * IMPORTANTE: Nunca insira tokens privados ou chaves secretas neste arquivo.
 * Apenas IDs públicos de rastreamento no navegador podem ser definidos aqui
 * ou via variáveis de ambiente VITE_*.
 */

export interface DaySchedule {
  /** Horário de abertura no formato 24h (ex: "09:00") */
  start: string;
  /** Horário de encerramento no formato 24h (ex: "18:00") */
  end: string;
}

export interface SiteConfig {
  companyName: string;
  logo: {
    /** URL ou caminho da imagem da logo (ex: "/logo.svg"). Se vazio, exibe o monograma vetorial oficial. */
    imageUrl: string;
    alt: string;
  };
  whatsapp: {
    /** Número completo com DDI + DDD (somente dígitos) */
    phoneNumber: string;
    /** Formato amigável exibido no rodapé */
    displayPhone: string;
    /** Mensagem inicial preenchida automaticamente no WhatsApp */
    defaultMessage: string;
  };
  autoRedirect: {
    /** Ativa ou desativa o redirecionamento automático ao WhatsApp */
    enabled: boolean;
    /** Tempo em segundos até o redirecionamento automático (ex: 3) */
    delaySeconds: number;
  };
  content: {
    headline: string;
    subheadline: string;
    /** Apresentação transparente dos serviços comercializados pela empresa */
    companyOverview: string;
    benefits: readonly string[];
    ctaLabel: string;
    ctaRedirectingLabel: string;
  };
  tracking: {
    /** ID público do Meta Pixel */
    metaPixelId: string;
    /** ID de medição do Google Analytics 4 (ex: "G-XXXXXXXXXX") */
    ga4MeasurementId: string;
    /** Configuração pública da UTMify */
    utmify: {
      enabled: boolean;
      pixelId: string;
      enableUtmsScript: boolean;
      preventXcodSck: boolean;
      preventSubids: boolean;
    };
    /** Se true, respeita sinal Do Not Track (DNT) do navegador */
    respectDoNotTrack: boolean;
  };
  businessHours: {
    /** Fuso horário IANA utilizado para cálculo real do expediente */
    timezone: string;
    /** Resumo legível do expediente comercial */
    scheduleSummary: string;
    openMessage: string;
    closedMessage: string;
    /** 0 = Domingo, 1 = Segunda, ..., 6 = Sábado. Use null para dias sem expediente. */
    schedule: Record<0 | 1 | 2 | 3 | 4 | 5 | 6, DaySchedule | null>;
  };
  theme: {
    background: string;
    primaryRed: string;
    textWhite: string;
    textSecondary: string;
    whatsappGreen: string;
  };
  legal: {
    /** Se preenchido com URL externa (https://...), abre o link externo; se vazio, abre o texto legal integrado. */
    privacyPolicyUrl: string;
    termsOfUseUrl: string;
    contactEmail: string;
    businessLocation: string;
  };
}

const env = import.meta.env;

export const siteConfig: SiteConfig = {
  companyName: 'Alex Contingência',

  logo: {
    imageUrl: '',
    alt: 'Alex Contingência',
  },

  whatsapp: {
    phoneNumber: (env.VITE_WHATSAPP_NUMBER as string | undefined) || '5551997140970',
    displayPhone: '(51) 99714-0970',
    defaultMessage:
      'Olá! Vim pelo anúncio e gostaria de conhecer as soluções e os valores disponíveis.',
  },

  autoRedirect: {
    enabled: (env.VITE_AUTO_REDIRECT_ENABLED as string | undefined) !== 'false',
    delaySeconds: Number(env.VITE_AUTO_REDIRECT_SECONDS) || 3,
  },

  content: {
    headline: 'Atendimento especializado para sua operação digital.',
    subheadline:
      'Consulte nossas soluções, valores e condições comerciais diretamente com nossa equipe pelo WhatsApp.',
    companyOverview:
      'A Alex Contingência atua com consultoria, estruturação técnica e suporte operacional para empresas e gestores que buscam continuidade e organização em suas operações digitais.',
    benefits: [
      'Atendimento humano e especializado.',
      'Informações claras antes da compra.',
      'Suporte e orientação ao cliente.',
    ],
    ctaLabel: 'FALAR PELO WHATSAPP',
    ctaRedirectingLabel: 'ABRINDO WHATSAPP...',
  },

  tracking: {
    metaPixelId: (env.VITE_META_PIXEL_ID as string | undefined) || '1187163430935240',
    ga4MeasurementId: (env.VITE_GA4_MEASUREMENT_ID as string | undefined) || '',
    utmify: {
      enabled: Boolean(env.VITE_UTMIFY_PIXEL_ID),
      pixelId: (env.VITE_UTMIFY_PIXEL_ID as string | undefined) || '',
      enableUtmsScript: (env.VITE_UTMIFY_ENABLE_UTMS as string | undefined) === 'true',
      preventXcodSck: false,
      preventSubids: false,
    },
    respectDoNotTrack: false,
  },

  businessHours: {
    timezone: 'America/Sao_Paulo',
    scheduleSummary: 'Seg a Sex, 09h às 18h · Sáb, 09h às 13h (Brasília)',
    openMessage: 'Atendimento disponível',
    closedMessage: 'Envie sua mensagem e retornaremos no próximo horário de atendimento.',
    schedule: {
      0: null,
      1: { start: '09:00', end: '18:00' },
      2: { start: '09:00', end: '18:00' },
      3: { start: '09:00', end: '18:00' },
      4: { start: '09:00', end: '18:00' },
      5: { start: '09:00', end: '18:00' },
      6: { start: '09:00', end: '13:00' },
    },
  },

  theme: {
    background: '#080808',
    primaryRed: '#FF2020',
    textWhite: '#FFFFFF',
    textSecondary: '#A1A1AA',
    whatsappGreen: '#25D366',
  },

  legal: {
    privacyPolicyUrl: '',
    termsOfUseUrl: '',
    contactEmail: 'contato@alexcontingencia.com.br',
    businessLocation: 'Brasil',
  },
};
