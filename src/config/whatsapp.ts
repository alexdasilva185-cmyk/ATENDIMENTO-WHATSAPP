/**
 * Configuração central do redirecionamento para o WhatsApp.
 * Para alterar o número, a mensagem ou o tempo de espera, edite apenas os valores abaixo.
 */
export const WHATSAPP_CONFIG = {
  /** Nome da marca exibido na página */
  brandName: 'Alex Contingência',

  /** Número do WhatsApp no formato internacional (DDI + DDD + número, somente dígitos) */
  phoneNumber: '5551997140970',

  /** Mensagem predefinida preenchida automaticamente ao abrir o WhatsApp */
  message: 'Olá! Vim pelo anúncio e gostaria de mais informações.',

  /** Tempo em segundos até o redirecionamento automático */
  redirectDelaySeconds: 15,
} as const;

/**
 * Monta a URL oficial do WhatsApp (wa.me) com o número sanitizado e a mensagem codificada.
 */
export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const sanitizedPhone = phoneNumber.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${sanitizedPhone}?text=${encodedMessage}`;
}
