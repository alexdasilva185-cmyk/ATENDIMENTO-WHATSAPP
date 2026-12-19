import { CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function BenefitsList() {
  const { benefits } = siteConfig.content;

  return (
    <ul aria-label="Diferenciais do atendimento" className="space-y-2 text-left">
      {benefits.map((benefit) => (
        <li
          key={benefit}
          className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#111115] px-3.5 py-2.5 transition-colors duration-150 hover:border-white/[0.14]"
        >
          <CheckCircle2
            className="h-[17px] w-[17px] shrink-0 text-brand-red/90"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="text-[13.5px] leading-snug font-medium text-white/95 sm:text-sm">
            {benefit}
          </span>
        </li>
      ))}
    </ul>
  );
}
