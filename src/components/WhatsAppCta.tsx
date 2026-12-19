import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { siteConfig } from '../config/siteConfig';
import { trackWhatsAppAutoRedirect, trackWhatsAppClick } from '../lib/tracking';
import { buildWhatsAppDirectUrl } from '../lib/utm';

const PROGRESS_DURATION_CLASSES: Record<number, string> = {
  1: '[animation-duration:1000ms]',
  2: '[animation-duration:2000ms]',
  3: '[animation-duration:3000ms]',
  4: '[animation-duration:4000ms]',
  5: '[animation-duration:5000ms]',
  6: '[animation-duration:6000ms]',
  7: '[animation-duration:7000ms]',
  8: '[animation-duration:8000ms]',
  9: '[animation-duration:9000ms]',
  10: '[animation-duration:10000ms]',
  12: '[animation-duration:12000ms]',
  15: '[animation-duration:15000ms]',
  20: '[animation-duration:20000ms]',
  30: '[animation-duration:30000ms]',
};

type AutoRedirectStatus = 'disabled' | 'counting' | 'cancelled' | 'triggered';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.766.462 3.49 1.339 5.01L2 22l5.106-1.339a9.978 9.978 0 0 0 4.925 1.298h.004c5.524 0 10.018-4.494 10.018-10.019C22.053 6.416 17.556 2 12.031 2Zm5.847 14.132c-.246.693-1.448 1.326-2.005 1.404-.516.073-1.186.104-1.914-.127-.443-.141-1.01-.328-1.737-.642-3.056-1.32-5.052-4.414-5.204-4.618-.152-.204-1.242-1.653-1.242-3.153 0-1.5.785-2.238 1.063-2.543.278-.305.607-.382.81-.382.203 0 .405.002.582.011.187.009.437-.071.684.522.253.608.861 2.104.937 2.257.076.152.126.33.025.533-.101.203-.152.33-.304.508-.152.178-.32.397-.456.533-.152.152-.31.317-.133.622.177.304.788 1.3 1.693 2.107 1.163 1.037 2.143 1.359 2.447 1.511.304.152.482.127.659-.076.178-.203.76-.888.963-1.193.203-.304.405-.254.684-.152.279.101 1.773.836 2.077.988.304.152.507.228.583.355.076.127.076.736-.17 1.429Z" />
    </svg>
  );
}

export function WhatsAppCta() {
  const { phoneNumber, defaultMessage } = siteConfig.whatsapp;
  const { ctaLabel, ctaRedirectingLabel } = siteConfig.content;
  const { enabled: autoEnabled, delaySeconds } = siteConfig.autoRedirect;

  const isAutoActive = autoEnabled && delaySeconds > 0;

  const [isClicking, setIsClicking] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(isAutoActive ? delaySeconds : 0);
  const [autoStatus, setAutoStatus] = useState<AutoRedirectStatus>(
    isAutoActive ? 'counting' : 'disabled'
  );

  const intervalRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const navigationStartedRef = useRef(false);

  const whatsappUrl = useMemo(
    () => buildWhatsAppDirectUrl(phoneNumber, defaultMessage),
    [phoneNumber, defaultMessage]
  );

  const clearTimers = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const cancelAutoRedirect = useCallback(() => {
    clearTimers();
    setAutoStatus((prev) => (prev === 'counting' ? 'cancelled' : prev));
  }, [clearTimers]);

  useEffect(() => {
    if (!isAutoActive) return;

    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    timeoutRef.current = window.setTimeout(() => {
      clearTimers();
      if (navigationStartedRef.current) return;

      navigationStartedRef.current = true;
      setSecondsLeft(0);
      setAutoStatus('triggered');
      trackWhatsAppAutoRedirect(delaySeconds);

      // Pequeno intervalo de 120ms para garantir envio dos eventos de rastreamento
      window.setTimeout(() => {
        try {
          window.location.assign(whatsappUrl);
        } catch {
          // Mantém o botão manual disponível caso o navegador bloqueie o redirecionamento
        }
      }, 120);
    }, delaySeconds * 1000);

    return clearTimers;
  }, [clearTimers, delaySeconds, isAutoActive, whatsappUrl]);

  const handleManualClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Cancela imediatamente qualquer contagem automática em andamento
    clearTimers();
    navigationStartedRef.current = true;
    setAutoStatus((prev) => (prev === 'counting' ? 'cancelled' : prev));

    // Permite abrir em nova aba caso o usuário segure Ctrl/Cmd/Shift no desktop
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      trackWhatsAppClick();
      return;
    }

    event.preventDefault();
    setIsClicking(true);
    trackWhatsAppClick();

    // Pequeno intervalo de 120ms para garantir envio do evento manual
    window.setTimeout(() => {
      window.location.assign(whatsappUrl);
      window.setTimeout(() => setIsClicking(false), 2500);
    }, 120);
  };

  const progressDurationClass =
    PROGRESS_DURATION_CLASSES[delaySeconds] ?? '[animation-duration:3000ms]';

  return (
    <div className="w-full">
      <div className="relative w-full">
        {/* Anel externo de pulsação extremamente discreta */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl border border-brand-whatsapp/60 animate-cta-pulse"
        />

        <a
          href={whatsappUrl}
          onClick={handleManualClick}
          aria-busy={isClicking}
          className="relative flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-xl bg-brand-whatsapp px-6 py-3.5 text-[14px] font-bold tracking-[0.03em] text-[#041A0C] transition-all duration-150 hover:brightness-95 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-whatsapp focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D10] sm:text-[15px] whitespace-nowrap"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span>{isClicking ? ctaRedirectingLabel : ctaLabel}</span>
        </a>
      </div>

      {/* Temporizador discreto abaixo do botão principal */}
      {autoStatus === 'counting' && secondsLeft > 0 ? (
        <div className="mt-3 px-1" aria-live="polite">
          <div className="flex items-center justify-between gap-2 text-xs text-[#C4C4CC]">
            <span>
              Redirecionando em{' '}
              <strong className="font-semibold tabular-nums text-white">
                {secondsLeft}
              </strong>{' '}
              {secondsLeft === 1 ? 'segundo' : 'segundos'}
            </span>

            <button
              type="button"
              onClick={cancelAutoRedirect}
              className="cursor-pointer text-[11.5px] font-medium text-[#A8A8B3] underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:text-white whitespace-nowrap shrink-0"
            >
              Cancelar
            </button>
          </div>

          <div
            role="progressbar"
            aria-label="Tempo para redirecionamento automático ao WhatsApp"
            aria-valuemin={0}
            aria-valuemax={delaySeconds}
            aria-valuenow={Math.max(0, delaySeconds - secondsLeft)}
            className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-white/[0.08]"
          >
            <div
              className={`h-full w-full rounded-full bg-brand-red animate-redirect-progress ${progressDurationClass}`}
            />
          </div>
        </div>
      ) : null}

      {autoStatus === 'cancelled' ? (
        <p className="mt-2.5 text-center text-[11.5px] text-[#A8A8B3]">
          Redirecionamento automático cancelado. Clique no botão acima quando preferir.
        </p>
      ) : null}

      {autoStatus === 'triggered' ? (
        <p className="mt-2.5 text-center text-[11.5px] text-[#C4C4CC]" aria-live="polite">
          Abrindo o WhatsApp. Caso não abra automaticamente, toque no botão acima.
        </p>
      ) : null}
    </div>
  );
}
