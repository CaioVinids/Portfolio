import React from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATES, EDUCATION_ITEMS } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="formacao"
      className="py-10 sm:py-12 bg-white border-b border-[#DDE5DE]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-base font-medium text-[#1E7A50] mb-3">
            Base acadêmica e certificados
          </p>
          <h2 className="font-display text-3xl sm:text-[2.5rem] font-bold tracking-tight text-[#111815] leading-[1.16] text-balance">
            Formação e desenvolvimento
          </h2>
        </div>

        {/* Academic Formation: 3 clean cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {EDUCATION_ITEMS.map((edu) => (
            <article
              key={edu.id}
              className="rounded-xl border border-[#DDE5DE] bg-[#F5F7F3] p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#DDE5DE]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-[#DDE5DE] text-[#1E7A50] shrink-0">
                      <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-[#69756D] whitespace-nowrap">
                      {edu.type}
                    </span>
                  </div>

                  <span className="text-[13px] font-medium text-[#1E7A50] whitespace-nowrap shrink-0">
                    {edu.status}
                  </span>
                </div>

                <h3 className="font-display text-[17px] xl:text-[18px] font-bold tracking-tight text-[#111815] leading-snug mb-2">
                  {edu.title}
                </h3>
                <p className="text-[15px] font-medium text-[#69756D]">
                  {edu.institution}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Certificates Directory */}
        <div className="rounded-xl border border-[#DDE5DE] bg-[#F5F7F3] p-6 sm:p-8">
          <div className="flex items-center gap-3 pb-4 mb-2 border-b border-[#DDE5DE]">
            <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-[#DDE5DE] text-[#1E7A50] shrink-0">
              <Award className="w-4 h-4" aria-hidden="true" />
            </span>
            <h3 className="font-display text-xl font-bold text-[#111815]">
              Certificados
            </h3>
          </div>

          <ul className="divide-y divide-[#DDE5DE]">
            {CERTIFICATES.map((cert) => (
              <li
                key={cert.id}
                className="py-4 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6"
              >
                <div className="text-base leading-snug">
                  <span className="font-semibold text-[#111815]">
                    {cert.title}
                  </span>
                  <span className="text-[#69756D]">
                    {' '}
                    — {cert.issuer}
                  </span>
                </div>

                <span className="text-sm font-mono font-medium text-[#1E7A50] whitespace-nowrap shrink-0">
                  {cert.date}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
