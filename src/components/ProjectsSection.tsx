import React, { useState } from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  ProjectFilterCategory,
  ProjectItem,
} from '../data/portfolioData';
import { ProjectCoverVisual } from './ProjectCoverVisual';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: ProjectFilterCategory[] = [
  'Todos',
  'BI & Data Analytics',
  'Inteligência Artificial',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('Todos');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeFilter === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroup === activeFilter);

  return (
    <section id="projetos" className="py-10 sm:py-12 bg-white border-b border-[#DDE5DE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-base font-medium text-[#1E7A50] mb-3">
              Portfólio analítico
            </p>
            <h2 className="font-display text-3xl sm:text-[2.5rem] font-bold tracking-tight text-[#111815] leading-[1.16] mb-3 text-balance">
              Meus Projetos
            </h2>
            <p className="text-[17px] sm:text-lg text-[#69756D] leading-relaxed">
              Aplicando tecnologia, análise e conhecimento de negócio para resolver problemas reais.
            </p>
          </div>

          {/* Interactive segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Filtrar projetos por categoria"
            className="inline-flex flex-nowrap items-center gap-1 p-1 rounded-lg bg-[#F5F7F3] border border-[#DDE5DE] self-start lg:self-auto shrink-0 max-w-full overflow-x-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`px-3 sm:px-4 py-2 text-sm font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1E7A50] ${
                    isActive
                      ? 'bg-white text-[#1E7A50] border-[#1E7A50] shadow-xs'
                      : 'border-transparent text-[#69756D] hover:text-[#111815]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid (8 cards -> 4 rows of 2 wide cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group rounded-xl border border-[#DDE5DE] bg-[#F5F7F3]/55 hover:bg-white hover:border-[#1E7A50]/50 transition-colors duration-200 overflow-hidden flex flex-col"
            >
              {/* 16:9 Cover Image or Bespoke SVG Visual */}
              <div className="relative aspect-video bg-[#F5F7F3] border-b border-[#DDE5DE] overflow-hidden">
                {project.coverImage && !failedImages[project.id] ? (
                  <img
                    src={project.coverImage}
                    alt={project.coverAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <ProjectCoverVisual
                    projectId={project.id}
                    indexLabel={project.indexLabel}
                    title={project.title}
                  />
                )}
              </div>

              {/* Card Body — Zero-Pill metadata & direct title lead */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[13px] font-medium text-[#1E7A50] mb-2">
                    <span>{project.indexLabel}</span>
                    <span className="text-[#DDE5DE] mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#69756D]">{project.filterGroup}</span>
                  </p>

                  <h3 className="font-display text-xl sm:text-[22px] font-bold text-[#111815] mb-3 leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-[15px] sm:text-base text-[#69756D] leading-relaxed mb-5">
                    {project.shortDescription}
                  </p>
                </div>

                <div>
                  {/* Technologies rendered as clean unboxed inline typography */}
                  <div className="pt-4 pb-5 border-t border-[#DDE5DE]">
                    <span className="block text-xs font-medium text-[#69756D] mb-1.5">
                      Tecnologias
                    </span>
                    <p className="text-sm font-mono text-[#111815] leading-relaxed">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[15px] font-medium text-white bg-[#1E7A50] hover:bg-[#17613f] active:bg-[#134f33] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A50]"
                    >
                      <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Ver detalhes</span>
                    </button>

                    <a
                      href={project.githubUrl || PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Acessar ${project.title} no GitHub`}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[15px] font-medium text-[#111815] bg-white border border-[#DDE5DE] hover:border-[#1E7A50] hover:text-[#1E7A50] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A50]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="w-4 h-4 shrink-0"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        />
                      </svg>
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
