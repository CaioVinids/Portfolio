import React from 'react';
import { Calendar } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experiencia"
      className="py-10 sm:py-12 bg-[#F5F7F3] border-b border-[#DDE5DE]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Summary Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-base font-medium text-[#1E7A50] mb-3">
              Experiência profissional
            </p>
            <h2 className="font-display text-3xl sm:text-[2.5rem] font-bold tracking-tight text-[#111815] leading-[1.16] mb-4 text-balance">
              Minha trajetória profissional
            </h2>
            <p className="text-[17px] text-[#69756D] leading-relaxed">
              Aproximadamente seis anos de vivência na área comercial, construindo uma base prática em sistemas corporativos, integridade cadastral e melhoria contínua de processos.
            </p>
          </div>

          {/* Right Chronological Vertical Timeline */}
          <div className="lg:col-span-8">
            <div className="relative pl-6 sm:pl-8 space-y-8 before:content-[''] before:absolute before:left-[9px] before:top-3 before:bottom-3 before:w-[1px] before:bg-[#DDE5DE]">
              {EXPERIENCES.map((exp, idx) => (
                <article
                  key={exp.id}
                  className="relative rounded-xl border border-[#DDE5DE] bg-white p-6 sm:p-8"
                >
                  {/* Timeline Node Marker (clean geometric ring, no pulsing animation) */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] sm:-left-[30px] top-8 flex items-center justify-center w-4 h-4 rounded-full border-2 bg-[#F5F7F3] ${
                      idx === 0 ? 'border-[#1E7A50]' : 'border-[#69756D]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        idx === 0 ? 'bg-[#1E7A50]' : 'bg-[#69756D]'
                      }`}
                    />
                  </span>

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-4 mb-5 border-b border-[#DDE5DE]">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-medium text-[#1E7A50] mb-1.5">
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        <span>{exp.highlight}</span>
                      </div>
                      <h3 className="font-display text-[22px] font-bold text-[#111815]">
                        {exp.role}
                      </h3>
                      <p className="text-[17px] font-medium text-[#69756D]">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[15px] sm:text-base text-[#111815]/85 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#36A875] mt-2.5 shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-[#DDE5DE]">
                    <span className="text-sm font-medium text-[#69756D] mr-2">
                      Sistemas e competências:
                    </span>
                    <span className="text-sm font-mono text-[#111815]">
                      {exp.tools.join(' · ')}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
