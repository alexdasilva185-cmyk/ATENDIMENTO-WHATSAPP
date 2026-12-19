import { useEffect } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export type LegalDocumentType = 'privacy' | 'terms';

interface LegalModalProps {
  documentType: LegalDocumentType | null;
  onClose: () => void;
}

export function LegalModal({ documentType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!documentType) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [documentType, onClose]);

  if (!documentType) return null;

  const isPrivacy = documentType === 'privacy';
  const { companyName, legal, whatsapp } = siteConfig;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="max-h-[82dvh] w-full max-w-[480px] overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#101013] p-6 text-left text-white"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <h2 id="legal-modal-title" className="text-base font-semibold text-white sm:text-lg">
            {isPrivacy ? 'Política de Privacidade' : 'Termos de Uso'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-[13px]">
          {isPrivacy ? (
            <>
              <p>
                A <strong className="font-medium text-white">{companyName}</strong> respeita a
                privacidade dos visitantes em conformidade com a Lei Geral de Proteção de Dados
                (LGPD — Lei nº 13.709/2018).
              </p>
              <p>
                Esta página não solicita cadastro, formulários ou dados pessoais sensíveis. Ao
                acessar o site, parâmetros técnicos de origem de campanha (como UTMs) e eventos de
                navegação podem ser registrados exclusivamente para mensuração de anúncios e
                melhoria do atendimento comercial.
              </p>
              <p>
                Ao clicar no botão de atendimento, o visitante é direcionado voluntariamente ao
                aplicativo oficial do WhatsApp, sujeito também às políticas de privacidade da
                plataforma WhatsApp/Meta.
              </p>
              <p>
                Para dúvidas ou solicitações relacionadas aos seus dados, entre em contato pelo
                e-mail <span className="text-white">{legal.contactEmail}</span> ou pelo WhatsApp{' '}
                <span className="text-white">{whatsapp.displayPhone}</span>.
              </p>
            </>
          ) : (
            <>
              <p>
                Este site tem caráter informativo e comercial, destinado a apresentar os canais
                oficiais de atendimento da{' '}
                <strong className="font-medium text-white">{companyName}</strong>.
              </p>
              <p>
                Todas as condições comerciais, escopos de serviço, prazos e valores são apresentados
                de forma clara e individualizada durante o atendimento humano via WhatsApp, antes de
                qualquer contratação.
              </p>
              <p>
                O atendimento ocorre dentro do expediente comercial divulgado na página. Mensagens
                enviadas fora do horário comercial são respondidas por ordem de chegada no próximo
                período útil.
              </p>
              <p>
                Em caso de dúvidas sobre estes termos, fale com nossa equipe em{' '}
                <span className="text-white">{legal.contactEmail}</span>.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
