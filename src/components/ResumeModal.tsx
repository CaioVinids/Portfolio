import React, { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_PAGES = [
  {
    pageNumber: 1,
    imageSrc: '/assets/aistudio/curriculo_v2_p01.png',
    alt: 'Currículo Caio Vinicius dos Santos - Página 1 de 2',
  },
  {
    pageNumber: 2,
    imageSrc: '/assets/aistudio/curriculo_v2_p02.png',
    alt: 'Currículo Caio Vinicius dos Santos - Página 2 de 2',
  },
];

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pdfUrl = PROFILE.resumePdfUrl || '/Caio_Vinicius_Dados.pdf';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-resume-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-[#111815]/80 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl h-[92vh] sm:h-[94vh] rounded-xl bg-[#222725] border border-[#3b423e] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <header className="bg-[#1a1f1d] text-white px-4 sm:px-6 py-3.5 flex items-center justify-between border-b border-[#2e3531] shrink-0 gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#1E7A50]/20 text-[#36A875] flex items-center justify-center shrink-0 border border-[#1E7A50]/30">
              <FileText className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="modal-resume-title"
                className="text-sm sm:text-base font-semibold tracking-tight text-white truncate font-mono sm:font-sans"
              >
                Caio_Vinicius_Dados
              </h2>
              <p className="text-xs text-[#9aa49e] hidden sm:block">
                Documento · 2 páginas
              </p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Abrir arquivo PDF em nova aba"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#2b332f] hover:bg-[#38433e] border border-[#3c4641] rounded-lg transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Abrir PDF</span>
            </a>

            <a
              href={pdfUrl}
              download="Caio_Vinicius_Dados.pdf"
              title="Baixar arquivo PDF"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#1E7A50] hover:bg-[#17613f] rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Baixar</span>
            </a>

            <div className="h-4 w-px bg-[#3c4641] mx-0.5" aria-hidden="true" />

            <button
              type="button"
              onClick={onClose}
              title="Fechar visualizador"
              aria-label="Fechar visualizador"
              className="p-1.5 sm:p-2 text-[#bdc7c0] hover:text-white bg-[#2b332f] hover:bg-[#d93025] border border-[#3c4641] hover:border-[#d93025] rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Modal Scrollable Canvas */}
        <main
          tabIndex={0}
          aria-label="Páginas do currículo"
          className="flex-1 overflow-y-auto p-3 sm:p-6 md:p-8 bg-[#181c1a] flex flex-col items-center gap-6 focus:outline-hidden"
        >
          {RESUME_PAGES.map((page) => (
            <div
              key={page.pageNumber}
              className="w-full max-w-[760px] flex flex-col items-center"
            >
              {/* Page Indicator Tag */}
              <div className="self-center mb-2 px-3 py-0.5 rounded-full bg-[#272e2a] border border-[#38433e] text-[11px] font-medium text-[#9aa49e] select-none">
                Página {page.pageNumber} de {RESUME_PAGES.length}
              </div>

              {/* Page Document Container */}
              <div className="w-full bg-white rounded-md shadow-2xl overflow-hidden border border-[#2e3531]">
                <img
                  src={page.imageSrc}
                  alt={page.alt}
                  className="w-full h-auto block select-text"
                />
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
};
