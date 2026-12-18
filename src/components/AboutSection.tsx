import React from 'react';
import { ABOUT_CONTENT } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="py-10 sm:py-12 bg-white border-b border-[#DDE5DE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Narrative Column */}
          <div className="lg:col-span-7">
            <p className="text-base font-medium text-[#1E7A50] mb-3">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-[2.5rem] font-bold tracking-tight text-[#111815] leading-[1.16] mb-8 text-balance">
              {ABOUT_CONTENT.title}
            </h2>

            <div className="space-y-5 text-[17px] sm:text-lg text-[#111815]/85 leading-[1.75] max-w-2xl">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right: Structured Analytical Pillars (hairline separated, no nested cards) */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#DDE5DE] bg-[#F5F7F3] p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-[#111815] pb-4 border-b border-[#DDE5DE]">
                Conexão entre negócio e tecnologia
              </h3>

              <div className="divide-y divide-[#DDE5DE]">
                {ABOUT_CONTENT.pillars.map((pillar) => (
                  <div key={pillar.number} className="py-5 first:pt-5 last:pb-0">
                    <div className="flex items-baseline gap-2.5 mb-1.5">
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#1E7A50]">
                        {pillar.number}
                      </span>
                      <h4 className="font-display text-[17px] font-semibold text-[#111815]">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="text-[15px] sm:text-base text-[#69756D] leading-relaxed pl-8">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
