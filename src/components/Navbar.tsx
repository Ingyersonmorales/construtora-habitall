import React, { useState } from 'react';
import { Menu, X, Compass, PhoneCall } from 'lucide-react';

interface NavbarProps {
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeScreen,
  setActiveScreen,
  onOpenConsultation
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'collection', label: 'Colección de Retiros' },
    { id: 'blueprint', label: 'Blueprint Técnico' },
    { id: 'configurator', label: 'Configurador' },
    { id: 'materials', label: 'Materiales Tectónicos' },
    { id: 'consultation', label: 'Visita & Lote' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0e1511]/95 backdrop-blur-md border-b border-[#c2b8a3]/15">
      {/* Strict 3-Zone Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Zone 1: Brand Wordmark (Single Text Element) */}
        <div className="flex items-center">
          <button
            onClick={() => {
              setActiveScreen('collection');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group text-left focus:outline-none"
          >
            <span className="font-display text-2xl tracking-[0.24em] font-semibold text-[#f9f8f6] group-hover:text-[#d4af37] transition-colors">
              HABITALL
            </span>
          </button>
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveScreen(item.id);
                  const el = document.getElementById(item.id);
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`text-sm tracking-wider uppercase transition-colors relative py-1 focus:outline-none ${
                  isActive 
                    ? 'text-[#d4af37] font-medium' 
                    : 'text-[#c2b8a3] hover:text-[#f9f8f6]'
                }`}
                style={{ fontFamily: 'var(--font-tech)' }}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#d4af37]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Mobile Menu Toggle */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenConsultation}
            className="hidden sm:inline-flex items-center px-6 py-2.5 bg-[#d4af37] hover:bg-[#e5c460] text-[#0e1511] text-xs font-semibold uppercase tracking-[0.16em] transition-colors focus:outline-none"
            style={{ fontFamily: 'var(--font-tech)' }}
          >
            <Compass className="w-3.5 h-3.5 mr-2" />
            <span>Estudio de Lote</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#c2b8a3] hover:text-[#f9f8f6] focus:outline-none border border-[#c2b8a3]/20"
            aria-label="Alternar menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu (Capped height < 15% mobile viewport or compact drawer) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#161d19] border-b border-[#c2b8a3]/20 px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveScreen(item.id);
                setMobileMenuOpen(false);
                const el = document.getElementById(item.id);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`block w-full text-left py-2.5 px-3 text-xs uppercase tracking-widest ${
                activeScreen === item.id 
                  ? 'bg-[#1b2820] text-[#d4af37] font-semibold border-l-2 border-[#d4af37]' 
                  : 'text-[#c2b8a3] hover:text-[#f9f8f6]'
              }`}
              style={{ fontFamily: 'var(--font-tech)' }}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-[#c2b8a3]/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3 bg-[#d4af37] text-[#0e1511] text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center space-x-2"
              style={{ fontFamily: 'var(--font-tech)' }}
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Solicitar Análisis de Lote</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
