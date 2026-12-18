import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  ExternalLink,
  Layers,
  Target,
  X,
} from 'lucide-react';
import { PROFILE, ProjectItem } from '../data/portfolioData';
import { ProjectCoverVisual } from './ProjectCoverVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111815]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-[#DDE5DE] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-white/95 backdrop-blur-sm border-b border-[#DDE5DE]">
          <span className="text-sm font-medium text-[#69756D]">
            {project.indexLabel} · Detalhes do projeto
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do projeto"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#DDE5DE] bg-[#F5F7F3] text-[#111815] hover:border-[#1E7A50] hover:text-[#1E7A50] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A50]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Main Content Matching Reference Structure */}
        <div className="p-6 sm:p-10 space-y-10">
          {/* Top 2-Column Split: Enlarged Preview Media (Left) + Project Overview & Actions (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Image Frame matching exact image aspect ratio */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#DDE5DE] bg-[#F5F7F3] overflow-hidden">
                {project.coverImage && !imageFailed ? (
                  <img
                    src={project.coverImage}
                    alt={project.coverAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="block w-full h-auto"
                  />
                ) : (
                  <div className="aspect-16/10">
                    <ProjectCoverVisual
                      projectId={project.id}
                      indexLabel={project.indexLabel}
                      title={project.title}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Kicker, Title, Subtitle, Summary, Techs, Action Button */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-sm font-mono font-medium text-[#1E7A50] tracking-wide mb-2">
                  {project.indexLabel} · {project.filterGroup}
                </p>

                <h3
                  id="project-modal-title"
                  className="font-display text-3xl sm:text-[2.35rem] font-bold tracking-tight text-[#111815] leading-[1.12] mb-2"
                >
                  {project.title}
                </h3>

                <p className="text-base font-medium text-[#69756D] mb-4">
                  {project.category}
                </p>

                <p className="text-[17px] text-[#111815]/85 leading-relaxed mb-6">
                  {project.shortDescription}
                </p>
              </div>

              <div>
                {/* Technologies List (clean unboxed monospace typography) */}
                <div className="mb-6 pt-4 border-t border-[#DDE5DE]">
                  <span className="block text-sm font-medium text-[#69756D] mb-1.5">
                    Tecnologias utilizadas
                  </span>
                  <p className="font-mono text-[15px] font-medium text-[#111815] leading-relaxed">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                {/* Action Button(s): Código (GitHub) + optional live demo */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={project.githubUrl || PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-3 text-[15px] font-medium text-[#111815] bg-[#F5F7F3] border border-[#DDE5DE] hover:border-[#1E7A50] hover:text-[#1E7A50] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A50]"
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
                    <span>Código</span>
                  </a>

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-[15px] font-medium text-white bg-[#1E7A50] hover:bg-[#17613f] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Ver demonstração</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Section 1: Objetivo */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <Target className="w-4 h-4 text-[#1E7A50] shrink-0" aria-hidden="true" />
              <h4 className="font-display text-base font-bold tracking-wide text-[#1E7A50] whitespace-nowrap">
                Objetivo
              </h4>
              <div className="h-px flex-1 bg-[#DDE5DE]" aria-hidden="true" />
            </div>
            <p className="text-base text-[#111815]/85 leading-relaxed">
              {project.problemOrObjective}
            </p>
          </section>

          {/* Full-Width Section 2: Solução Desenvolvida */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <Layers className="w-4 h-4 text-[#1E7A50] shrink-0" aria-hidden="true" />
              <h4 className="font-display text-base font-bold tracking-wide text-[#1E7A50] whitespace-nowrap">
                Solução desenvolvida
              </h4>
              <div className="h-px flex-1 bg-[#DDE5DE]" aria-hidden="true" />
            </div>
            <p className="text-base text-[#111815]/85 leading-relaxed">
              {project.solutionDeveloped}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {project.deliverablesChecklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] text-[#69756D]"
                >
                  <Check
                    className="w-4 h-4 text-[#1E7A50] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Full-Width Section 3: Aprendizados & Documentação */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <BookOpen className="w-4 h-4 text-[#1E7A50] shrink-0" aria-hidden="true" />
              <h4 className="font-display text-base font-bold tracking-wide text-[#1E7A50] whitespace-nowrap">
                Aprendizados e resultados
              </h4>
              <div className="h-px flex-1 bg-[#DDE5DE]" aria-hidden="true" />
            </div>
            <p className="text-base text-[#111815]/85 leading-relaxed">
              {project.learningsOrResults}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
