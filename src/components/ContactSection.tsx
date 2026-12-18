import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback caso o navegador bloqueie clipboard em iframe
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contato"
      className="py-10 sm:py-12 bg-[#F5F7F3] border-b border-[#DDE5DE]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-2xl border border-[#DDE5DE] bg-white p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Direct Call to Action */}
            <div className="lg:col-span-7">
              <p className="text-lg sm:text-[1.15rem] font-semibold text-[#1E7A50] mb-3">
                Contato
              </p>
              <h2 className="font-display text-2xl sm:text-[2rem] font-bold tracking-tight text-[#111815] leading-[1.15] mb-3 text-balance">
                Vamos conversar?
              </h2>
              <p className="text-base sm:text-lg text-[#69756D] leading-relaxed max-w-xl">
                Estou aberto a oportunidades, conexões e projetos relacionados a Dados, Business Intelligence e Tecnologia.
              </p>
            </div>

            {/* Right: Clean Channel Directory */}
            <div className="lg:col-span-5 divide-y divide-[#DDE5DE] border-t lg:border-t-0 lg:border-l border-[#DDE5DE] pt-6 lg:pt-0 lg:pl-10">
              {/* Email with copy feedback */}
              <div className="py-4 first:pt-0">
                <span className="block text-sm font-medium text-[#69756D] mb-1">
                  E-mail
                </span>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-base sm:text-[17px] font-medium text-[#111815] hover:text-[#1E7A50] transition-colors truncate"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copiar endereço de e-mail"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#111815] bg-[#F5F7F3] border border-[#DDE5DE] hover:border-[#1E7A50] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1E7A50]" aria-hidden="true" />
                        <span className="text-[#1E7A50]">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#69756D]" aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="py-4">
                <span className="block text-sm font-medium text-[#69756D] mb-1">
                  Rede profissional
                </span>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-base sm:text-[17px] font-medium text-[#111815] hover:text-[#1E7A50] transition-colors"
                >
                  <span>LinkedIn — Caio Vinicius</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              {/* GitHub */}
              <div className="py-4 last:pb-0">
                <span className="block text-sm font-medium text-[#69756D] mb-1">
                  Repositórios e código
                </span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-base sm:text-[17px] font-medium text-[#111815] hover:text-[#1E7A50] transition-colors"
                >
                  <span>GitHub — Projetos</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
