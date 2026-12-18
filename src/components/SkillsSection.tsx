import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { TechIcon } from './TechIcon';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-10 sm:py-12 bg-[#F5F7F3] border-b border-[#DDE5DE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-base font-medium text-[#1E7A50] mb-3">
            Skills
          </p>
          <h2 className="font-display text-3xl sm:text-[2.5rem] font-bold tracking-tight text-[#111815] leading-[1.16] mb-4 text-balance">
            Ferramentas e conhecimentos
          </h2>
          <p className="text-[17px] sm:text-lg text-[#69756D] leading-relaxed">
            Tecnologias e ferramentas que utilizo para dar vida aos projetos.
          </p>
        </div>

        {/* 2x2 Architectural Grid — clean single-elevation cards, no percentage bars, no pill badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SKILL_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group rounded-xl border border-[#DDE5DE] bg-white p-6 sm:p-8 flex flex-col transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#1E7A50]/60 hover:shadow-sm motion-reduce:hover:translate-y-0"
            >
              <div className="pb-5 mb-5 border-b border-[#DDE5DE] transition-colors duration-200 group-hover:border-[#1E7A50]/25">
                <h3 className="font-display text-[22px] font-semibold text-[#111815] mb-1.5 transition-colors duration-200 group-hover:text-[#1E7A50]">
                  {category.title}
                </h3>
                <p className="text-[15px] text-[#69756D]">
                  {category.subtitle}
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="group/item flex items-center gap-3 py-1 text-[15px] sm:text-base font-medium text-[#111815]"
                  >
                    <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#F5F7F3] border border-[#DDE5DE] shrink-0 transition-colors duration-150 group-hover/item:border-[#1E7A50]/50 group-hover/item:bg-[#1E7A50]/10">
                      <TechIcon iconKey={item.iconKey} className="w-[18px] h-[18px] text-[#1E7A50]" />
                    </span>
                    <span className="leading-snug transition-colors duration-150 group-hover/item:text-[#1E7A50]">
                      {item.name}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
