import { useEffect, useState } from 'react';
import { AvailabilityStatus } from './components/AvailabilityStatus';
import { BenefitsList } from './components/BenefitsList';
import { BrandLogo } from './components/BrandLogo';
import { Footer } from './components/Footer';
import { LegalModal, type LegalDocumentType } from './components/LegalModal';
import { WhatsAppCta } from './components/WhatsAppCta';
import { siteConfig } from './config/siteConfig';
import { initializeTracking } from './lib/tracking';

export default function App() {
  const { headline, subheadline, companyOverview } = siteConfig.content;
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocumentType | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-bg', siteConfig.theme.background);
    root.style.setProperty('--brand-red', siteConfig.theme.primaryRed);
    root.style.setProperty('--brand-white', siteConfig.theme.textWhite);
    root.style.setProperty('--brand-muted', siteConfig.theme.textSecondary);
    root.style.setProperty('--brand-whatsapp', siteConfig.theme.whatsappGreen);

    initializeTracking();
  }, []);

  return (
    <div className="relative flex min-h-dvh flex-col bg-brand-bg text-brand-white overflow-x-hidden">
      {/* Linha superior discreta em vermelho institucional */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-brand-red/80 to-transparent"
        aria-hidden="true"
      />

      {/* Área principal perfeitamente centralizada (16px de margem lateral no mobile, máx. 480px no desktop) */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-5 sm:px-6 sm:py-8">
        <main className="relative w-full max-w-[480px]">
          {/* Iluminação radial vermelha extremamente suave atrás do card principal */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,32,32,0.12)_0%,rgba(255,32,32,0.045)_42%,transparent_72%)] sm:h-[560px] sm:w-[560px]"
            aria-hidden="true"
          />

          <section
            aria-labelledby="main-headline"
            className="w-full rounded-2xl border border-white/[0.09] bg-[#0D0D10]/95 px-5 py-5 text-center sm:px-7 sm:py-7"
          >
            {/* Cabeçalho com logo centralizada (+30%) */}
            <BrandLogo />

            {/* Headline principal com hierarquia reforçada e textos secundários mais legíveis */}
            <div className="mt-4 sm:mt-5">
              <h1
                id="main-headline"
                className="text-[1.55rem] leading-[1.16] font-bold tracking-[-0.02em] text-brand-white [text-wrap:balance] sm:text-[1.85rem]"
              >
                {headline}
              </h1>

              <p className="mx-auto mt-2.5 max-w-[39ch] text-[14px] leading-[1.55] font-normal text-[#C8C8D0] sm:text-[15px]">
                {subheadline}
              </p>

              <p className="mx-auto mt-2.5 max-w-[42ch] border-t border-white/[0.07] pt-2.5 text-[12.5px] leading-[1.55] text-[#B4B4BE] sm:text-[13px]">
                {companyOverview}
              </p>
            </div>

            {/* Três benefícios comerciais com ícones vermelhos discretos */}
            <div className="mt-4">
              <BenefitsList />
            </div>

            {/* CTA principal de conversão visível na primeira dobra */}
            <div className="mt-4">
              <WhatsAppCta />
            </div>

            {/* Indicador real de atendimento baseado no horário comercial */}
            <div className="mt-3.5">
              <AvailabilityStatus />
            </div>
          </section>
        </main>

        {/* Rodapé aproximado do conteúdo principal */}
        <Footer onOpenLegal={setActiveLegalDoc} />
      </div>

      {/* Visualizador legal sob demanda (nunca abre automaticamente) */}
      <LegalModal documentType={activeLegalDoc} onClose={() => setActiveLegalDoc(null)} />
    </div>
  );
}
