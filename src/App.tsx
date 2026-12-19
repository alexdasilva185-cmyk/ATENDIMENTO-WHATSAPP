import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { buildWhatsAppUrl, WHATSAPP_CONFIG } from './config/whatsapp';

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

function BrandMonogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="0.75"
        y="0.75"
        width="34.5"
        height="34.5"
        rx="8.25"
        fill="#131316"
        stroke="rgba(220, 38, 38, 0.35)"
        strokeWidth="1.5"
      />
      <path
        d="M18 8.5L26.5 26.5H22.4L20.65 22.5H15.35L13.6 26.5H9.5L18 8.5ZM18 14.35L16.35 19.25H19.65L18 14.35Z"
        fill="#FFFFFF"
      />
      <rect x="13.5" y="21.25" width="9" height="2" rx="1" fill="#EF4444" />
    </svg>
  );
}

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

export default function App() {
  const { brandName, phoneNumber, message, redirectDelaySeconds } = WHATSAPP_CONFIG;

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(phoneNumber, message),
    [phoneNumber, message]
  );

  const [secondsLeft, setSecondsLeft] = useState<number>(redirectDelaySeconds);
  const [isRedirecting, setIsRedirecting] = useState<boolean>(false);
  const hasRedirectedRef = useRef<boolean>(false);

  const executeRedirect = useCallback(() => {
    if (hasRedirectedRef.current) return;
    hasRedirectedRef.current = true;
    setIsRedirecting(true);
    window.location.replace(whatsappUrl);
  }, [whatsappUrl]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    const timeoutId = window.setTimeout(() => {
      setSecondsLeft(0);
      executeRedirect();
    }, redirectDelaySeconds * 1000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  }, [executeRedirect, redirectDelaySeconds]);

  const handleManualRedirect = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    executeRedirect();
  };

  const progressDurationClass =
    PROGRESS_DURATION_CLASSES[redirectDelaySeconds] ?? '[animation-duration:3000ms]';

  const currentYear = new Date().getFullYear();

  return (
    <div className="relative flex min-h-dvh flex-col bg-[#050505] text-white overflow-x-hidden">
      {/* Top architectural crimson hairline */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-red-600 to-transparent"
        aria-hidden="true"
      />

      {/* Subtle atmospheric dark-crimson top vignette */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(220,38,38,0.14),transparent_72%)]"
        aria-hidden="true"
      />

      {/* Main centered viewport content */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-8 sm:py-16">
        <section
          aria-labelledby="redirect-heading"
          className="w-full max-w-[440px] rounded-2xl border border-white/[0.08] bg-[#0C0C0E] p-7 text-center sm:p-10"
        >
          {/* Brand lockup */}
          <div className="flex items-center justify-center gap-3">
            <BrandMonogram className="h-9 w-9 shrink-0" />
            <span className="text-base font-semibold tracking-tight text-white sm:text-lg">
              {brandName}
            </span>
          </div>

          {/* Primary message */}
          <div className="mt-7">
            <h1
              id="redirect-heading"
              className="text-[1.5rem] leading-[1.22] font-semibold tracking-tight text-white [text-wrap:balance] sm:text-[1.75rem]"
            >
              Redirecionando para o WhatsApp
            </h1>
            <p className="mx-auto mt-2.5 max-w-[34ch] text-sm leading-relaxed text-neutral-400 sm:text-[15px]">
              Aguarde um instante. Você será direcionado automaticamente para o nosso atendimento
              oficial.
            </p>
          </div>

          {/* Countdown & animated progress section */}
          <div className="mt-8 border-t border-white/[0.08] pt-7">
            <div className="flex flex-col items-center justify-center text-center" aria-live="polite">
              <span className="text-sm font-medium text-neutral-300">
                {isRedirecting || secondsLeft === 0
                  ? 'Abrindo conversa no WhatsApp...'
                  : 'Redirecionamento automático em'}
              </span>

              {!isRedirecting && secondsLeft > 0 ? (
                <div className="mt-3 flex items-baseline justify-center gap-2">
                  <span
                    key={secondsLeft}
                    className="animate-countdown-tick text-5xl leading-none font-bold tabular-nums tracking-tight text-red-500 sm:text-[3.25rem]"
                  >
                    {secondsLeft}
                  </span>
                  <span className="text-sm font-medium text-neutral-400">
                    {secondsLeft === 1 ? 'segundo' : 'segundos'}
                  </span>
                </div>
              ) : (
                <div className="mt-3 flex items-baseline justify-center">
                  <span className="text-4xl leading-none font-bold tabular-nums text-red-500">
                    0s
                  </span>
                </div>
              )}
            </div>

            {/* Smooth GPU-composited progress bar */}
            <div
              role="progressbar"
              aria-label="Progresso do redirecionamento automático"
              aria-valuemin={0}
              aria-valuemax={redirectDelaySeconds}
              aria-valuenow={Math.max(0, redirectDelaySeconds - secondsLeft)}
              className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]"
            >
              <div
                className={`h-full w-full rounded-full bg-gradient-to-r from-red-700 via-red-600 to-red-500 animate-progress-fill ${progressDurationClass}`}
              />
            </div>
          </div>

          {/* Manual WhatsApp CTA */}
          <div className="mt-8">
            <a
              href={whatsappUrl}
              onClick={handleManualRedirect}
              className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-[15px] font-semibold text-[#041A0C] transition-all duration-150 hover:bg-[#22C55E] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0E] whitespace-nowrap"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Ir para o WhatsApp agora</span>
            </a>

            <p className="mt-3.5 text-center text-xs leading-relaxed text-neutral-500">
              Caso o redirecionamento automático não funcione, toque no botão acima.
            </p>
          </div>
        </section>
      </main>

      {/* Quiet minimal footer */}
      <footer className="relative z-10 px-5 pb-7 text-center text-xs text-neutral-500">
        <span>© {currentYear} {brandName}</span>
        <span className="mx-2 text-neutral-700" aria-hidden="true">
          ·
        </span>
        <span>Atendimento Oficial</span>
      </footer>
    </div>
  );
}
