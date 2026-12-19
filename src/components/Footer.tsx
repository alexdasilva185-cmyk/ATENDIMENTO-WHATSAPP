import { siteConfig } from '../config/siteConfig';
import type { LegalDocumentType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (type: LegalDocumentType) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const { companyName, legal, whatsapp } = siteConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full max-w-[480px] pt-4 pb-2 text-center text-xs leading-relaxed text-[#B4B4BC]">
      <p className="font-medium text-white/90">{companyName}</p>
      <p className="mt-0.5 text-[11.5px] text-[#A8A8B3]">
        © {currentYear} {companyName}. Todos os direitos reservados.
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11.5px]">
        {legal.privacyPolicyUrl ? (
          <a
            href={legal.privacyPolicyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C4C4CC] underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Política de Privacidade
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="cursor-pointer text-[#C4C4CC] underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:text-white"
          >
            Política de Privacidade
          </button>
        )}

        <span aria-hidden="true" className="text-white/30">
          ·
        </span>

        {legal.termsOfUseUrl ? (
          <a
            href={legal.termsOfUseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C4C4CC] underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Termos de Uso
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onOpenLegal('terms')}
            className="cursor-pointer text-[#C4C4CC] underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:text-white"
          >
            Termos de Uso
          </button>
        )}
      </div>

      <address className="mt-1.5 not-italic text-[11.5px] text-[#A8A8B3]">
        <span>WhatsApp: {whatsapp.displayPhone}</span>
        {legal.contactEmail ? (
          <>
            <span aria-hidden="true" className="mx-1.5 text-white/30">
              ·
            </span>
            <a
              href={`mailto:${legal.contactEmail}`}
              className="transition-colors hover:text-white"
            >
              {legal.contactEmail}
            </a>
          </>
        ) : null}
      </address>
    </footer>
  );
}
