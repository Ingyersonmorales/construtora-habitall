import React from 'react';
import { Compass, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import { CASANARE_LOCATION_COORDINATES } from '../data/mockData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#09100c] border-t border-[#c2b8a3]/20 pt-16 pb-12 font-tech text-xs text-[#c2b8a3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Tier: Wordmark & Core Coordinates */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-12 border-b border-[#c2b8a3]/15">
          
          <div className="md:col-span-5 space-y-4">
            <span className="font-display text-2xl tracking-[0.24em] font-semibold text-[#f9f8f6] block">
              HABITALL
            </span>
            <p className="text-xs text-[#c2b8a3] font-light max-w-sm leading-relaxed">
              Alta construcción y arquitectura de retiro para propietarios de tierras, fincas ecuestres y reservas naturales en Yopal y la Orinoquía colombiana.
            </p>
            <div className="flex items-center space-x-2 text-[11px] text-[#d4af37]">
              <Compass className="w-3.5 h-3.5" />
              <span>{CASANARE_LOCATION_COORDINATES}</span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <span className="text-[10px] uppercase tracking-widest text-[#f9f8f6] font-semibold block">
              SECCIONES DE PROYECTO
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('collection')}
                  className="hover:text-[#d4af37] transition-colors"
                >
                  Colección de Retiros
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('blueprint')}
                  className="hover:text-[#d4af37] transition-colors"
                >
                  Blueprint Técnico CAD
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('configurator')}
                  className="hover:text-[#d4af37] transition-colors"
                >
                  Configurador & Cotizador
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('materials')}
                  className="hover:text-[#d4af37] transition-colors"
                >
                  Materiales Tectónicos & Teca
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('consultation')}
                  className="hover:text-[#d4af37] transition-colors"
                >
                  Agendar Visita a Finca
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <span className="text-[10px] uppercase tracking-widest text-[#f9f8f6] font-semibold block">
              CENTRO TÉCNICO & TALLER RESIDENTE
            </span>
            <div className="space-y-2 text-xs">
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37] shrink-0 mt-0.5" />
                <span>Sector Sirivana, Vereda Morichal · Yopal, Casanare</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span>Línea Directa: +57 (310) 840-2020</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span>proyectos@habitall.co</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Tier: Regulatory Disclosures & Scroll-to-Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#8d928d]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {new Date().getFullYear()} HABITALL High Construction S.A.S.</span>
            <span>·</span>
            <span>Cumplimiento Norma NSR-10</span>
            <span>·</span>
            <span>Madera Teca FSC Certificada</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1 text-[#c2b8a3] hover:text-[#d4af37] transition-colors"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
