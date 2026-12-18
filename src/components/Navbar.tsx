import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection?: string;
  onNavigateSection?: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection = 'inicio',
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (href: string) => {
    const sectionId = href.replace('#', '');
    onNavigateSection?.(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F5F7F3]/95 backdrop-blur-md'
          : 'bg-[#F5F7F3]/85 backdrop-blur-sm'
      }`}
    >
      <style>{`
        @keyframes navbarBorderBeam {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
      `}</style>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-6">
        {/* Left: Single-element brand wordmark */}
        <a
          href="#inicio"
          onClick={() => handleLinkClick('#inicio')}
          className="md:justify-self-start font-display text-xl font-bold tracking-tight text-[#111815] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E7A50] rounded"
        >
          {PROFILE.name}
        </a>

        {/* Center: Clean single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex md:justify-self-center items-center gap-6 lg:gap-8 text-base lg:text-[17px] font-medium text-[#69756D]"
        >
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#1E7A50] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E7A50] rounded-sm ${
                  isActive
                    ? 'text-[#111815] after:w-full'
                    : 'hover:text-[#111815] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Spacer on desktop for true centering, mobile menu button on small screens */}
        <div className="md:justify-self-end flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DDE5DE] bg-white text-[#111815] hover:border-[#1E7A50] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A50]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegação mobile"
          className="md:hidden bg-white border-t border-[#DDE5DE] px-5 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#DDE5DE]/70">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between py-3 text-[17px] font-medium transition-colors ${
                      isActive
                        ? 'text-[#1E7A50]'
                        : 'text-[#111815] hover:text-[#1E7A50]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {/* Animated green border beam separating Section 01 from the other sections */}
      <div
        aria-hidden="true"
        className="relative w-full h-[2.5px] bg-[#DDE5DE] overflow-visible pointer-events-none"
      >
        <div className="relative w-full h-full overflow-hidden">
          {/* Crisp travelling emerald beam */}
          <div
            className="absolute inset-y-0 left-0 w-[200%] will-change-transform"
            style={{
              animation: 'navbarBorderBeam 6s linear infinite',
              background:
                'linear-gradient(90deg, transparent 0%, #1E7A50 12%, #36A875 22%, #86EFAC 27%, #FFFFFF 30%, #36A875 33%, transparent 45%, transparent 50%, #1E7A50 62%, #36A875 72%, #86EFAC 77%, #FFFFFF 80%, #36A875 83%, transparent 95%, transparent 100%)',
            }}
          />
        </div>
        {/* Soft emerald aura glow */}
        <div className="absolute -bottom-[2px] inset-x-0 h-[6px] overflow-hidden opacity-60 blur-[3px] pointer-events-none">
          <div
            className="h-full w-[200%] will-change-transform"
            style={{
              animation: 'navbarBorderBeam 6s linear infinite',
              background:
                'linear-gradient(90deg, transparent 0%, #1E7A50 12%, #36A875 22%, #86EFAC 27%, #FFFFFF 30%, #36A875 33%, transparent 45%, transparent 50%, #1E7A50 62%, #36A875 72%, #86EFAC 77%, #FFFFFF 80%, #36A875 83%, transparent 95%, transparent 100%)',
            }}
          />
        </div>
      </div>
    </header>
  );
};
