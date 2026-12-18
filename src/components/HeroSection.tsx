import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="inicio"
      className="pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 border-b border-[#DDE5DE]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-base font-medium text-[#1E7A50] tracking-normal mb-4">
                {PROFILE.role}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.55rem] font-bold tracking-tight text-[#111815] leading-[1.08] mb-5 text-balance">
                {PROFILE.name}
              </h1>

              <p className="text-xl sm:text-[1.6rem] font-medium text-[#111815]/90 leading-[1.38] mb-5 max-w-2xl text-balance">
                {PROFILE.headline}
              </p>

              <p className="text-[17px] sm:text-lg text-[#69756D] leading-relaxed max-w-xl mb-8">
                {PROFILE.subheadline}
              </p>
            </div>

            <div>
              {/* Action Buttons with Brand Logos: GitHub, LinkedIn, Currículo */}
              <div className="flex flex-wrap items-center gap-3.5">
                {/* 1. GitHub */}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3.5 text-base font-medium text-[#111815] bg-white border border-[#DDE5DE] hover:border-[#1E7A50] hover:text-[#1E7A50] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A50]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="w-5 h-5 shrink-0"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  <span>GitHub</span>
                </a>

                {/* 2. LinkedIn */}
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3.5 text-base font-medium text-[#111815] bg-white border border-[#DDE5DE] hover:border-[#1E7A50] hover:text-[#1E7A50] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A50]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="w-5 h-5 shrink-0"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>

                {/* 3. Currículo: abre o modal de visualização */}
                <div>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-3 px-6 py-3.5 text-base font-medium text-white bg-[#1E7A50] hover:bg-[#17613f] active:bg-[#134f33] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A50]"
                  >
                    <FileText className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Currículo</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Image / Portrait Frame with animated green border beam */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative group p-[3.5px] rounded-2xl overflow-hidden bg-[#DDE5DE] shadow-xl shadow-[#1E7A50]/10 hover:shadow-2xl hover:shadow-[#1E7A50]/20 transition-all duration-300">
              {/* Embedded keyframe definition ensures animation runs in all browsers without being stripped */}
              <style>{`
                @keyframes borderBeamSpin {
                  0% {
                    transform: translate(-50%, -50%) rotate(0deg);
                  }
                  100% {
                    transform: translate(-50%, -50%) rotate(360deg);
                  }
                }
              `}</style>

              {/* Outer soft emerald aura */}
              <div
                className="absolute top-1/2 left-1/2 w-[240%] aspect-square pointer-events-none opacity-75 blur-md will-change-transform"
                style={{
                  animation: 'borderBeamSpin 6s linear infinite',
                  background:
                    'conic-gradient(from 0deg, transparent 0deg, transparent 200deg, #1E7A50 260deg, #36A875 320deg, #86EFAC 350deg, #FFFFFF 358deg, transparent 360deg)',
                }}
              />

              {/* Crisp rotating border beam */}
              <div
                className="absolute top-1/2 left-1/2 w-[240%] aspect-square pointer-events-none will-change-transform"
                style={{
                  animation: 'borderBeamSpin 6s linear infinite',
                  background:
                    'conic-gradient(from 0deg, transparent 0deg, transparent 200deg, #1E7A50 260deg, #36A875 320deg, #86EFAC 350deg, #FFFFFF 358deg, transparent 360deg)',
                }}
              />

              {/* Inner portrait card */}
              <div className="relative h-full min-h-[280px] sm:min-h-[340px] rounded-[13px] bg-white overflow-hidden">
                {!imageFailed ? (
                  <img
                    src={PROFILE.heroImage}
                    alt={PROFILE.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full min-h-[300px] bg-[#EEF2EC] flex flex-col items-center justify-center p-8 text-center">
                    <svg
                      viewBox="0 0 120 80"
                      className="w-28 h-20 text-[#1E7A50] mb-4"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect x="12" y="44" width="16" height="24" rx="2" fill="currentColor" opacity="0.25" />
                      <rect x="38" y="30" width="16" height="38" rx="2" fill="currentColor" opacity="0.55" />
                      <rect x="64" y="18" width="16" height="50" rx="2" fill="currentColor" opacity="0.8" />
                      <rect x="90" y="10" width="16" height="58" rx="2" fill="currentColor" />
                    </svg>
                    <p className="text-sm font-medium text-[#111815]">
                      {PROFILE.name}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
