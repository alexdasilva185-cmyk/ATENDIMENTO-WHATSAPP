import { siteConfig } from '../config/siteConfig';

export interface AvailabilityResult {
  isOpen: boolean;
  message: string;
  scheduleSummary: string;
}

const WEEKDAY_MAP: Record<string, 0 | 1 | 2 | 3 | 4 | 5 | 6> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function parseMinutes(hhmm: string): number {
  const [hoursStr, minutesStr] = hhmm.split(':');
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  return hours * 60 + minutes;
}

/**
 * Avalia se o atendimento comercial está aberto no momento atual
 * considerando o fuso horário real configurado (padrão: America/Sao_Paulo).
 */
export function getBusinessAvailability(now: Date = new Date()): AvailabilityResult {
  const { timezone, schedule, openMessage, closedMessage, scheduleSummary } =
    siteConfig.businessHours;

  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });

    const parts = formatter.formatToParts(now);
    const weekdayToken = parts.find((part) => part.type === 'weekday')?.value ?? 'Mon';
    const hourToken = parts.find((part) => part.type === 'hour')?.value ?? '0';
    const minuteToken = parts.find((part) => part.type === 'minute')?.value ?? '0';

    const dayIndex = WEEKDAY_MAP[weekdayToken] ?? 1;
    const daySchedule = schedule[dayIndex];

    if (!daySchedule) {
      return {
        isOpen: false,
        message: closedMessage,
        scheduleSummary,
      };
    }

    const currentMinutes = Number(hourToken) * 60 + Number(minuteToken);
    const startMinutes = parseMinutes(daySchedule.start);
    const endMinutes = parseMinutes(daySchedule.end);
    const isOpen = currentMinutes >= startMinutes && currentMinutes < endMinutes;

    return {
      isOpen,
      message: isOpen ? openMessage : closedMessage,
      scheduleSummary,
    };
  } catch {
    return {
      isOpen: false,
      message: closedMessage,
      scheduleSummary,
    };
  }
}
