import React from 'react';
import { Logo } from './Logo';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  ShieldCheck, 
  HardHat, 
  Clock, 
  ArrowUp,
  Instagram,
  Facebook,
  Linkedin
} from 'lucide-react';

import { LegalTab } from './LegalModal';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenLegalModal?: (tab: LegalTab) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenLegalModal,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsAppGeneral = () => {
    const message = encodeURIComponent(
      '¡Hola HABITALL! Me comunico desde la plataforma web para solicitar asesoría integral.'
    );
    window.open(`https://wa.me/573104567890?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer id="main-footer" className="bg-[#121413] text-stone-400 text-xs border-t border-white/10">
      
      {/* Top Banner with Direct Action */}
      <div className="bg-[#1A211B] text-[#FCF9F4] py-8 px-4 sm:px-6 lg:px-8 border-b border-[#9C794D]/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="space-y-1">
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal tracking-tight text-white">
              ¿Tienes un lote o proyecto en Casanare o Meta?
            </h3>
            <p className="text-xs sm:text-sm font-normal text-stone-300 max-w-xl">
              Agenda hoy mismo una visita técnica con un Ingeniero Civil colegiado y cotiza tu obra llave en mano.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleWhatsAppGeneral}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#9C794D] hover:bg-[#B08A5A] text-white font-semibold text-xs shadow-md transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Directo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Offices Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="light" size="md" />
            <p className="text-stone-400 text-xs leading-relaxed max-w-sm">
              Plataforma inmobiliaria y constructora líder en los Llanos Orientales. Garantizamos legalidad en títulos y calidad sismorresistente NSR-10 en cada proyecto ejecutado.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-stone-300 font-semibold">Registro:</span>
              <span className="bg-white/5 px-2.5 py-1 rounded text-[11px] text-[#E5C9A3] border border-white/10">
                NIT 901.582.490-3
              </span>
              <span className="bg-white/5 px-2.5 py-1 rounded text-[11px] text-emerald-400 border border-white/10">
                RNC COPNIA
              </span>
            </div>
          </div>

          {/* Col 2: Sede Yopal (Casanare) */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-heading uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#C8A77B]" />
              <span>Sede Yopal</span>
            </h4>
            <div className="space-y-2 text-xs text-stone-400">
              <p className="text-stone-200 font-medium">Calle 38A # 23-37</p>
              <p>Yopal, Casanare</p>
              <p className="text-stone-300">Colombia</p>
              <p className="text-[#E5C9A3] font-semibold pt-1">Tel: +57 (608) 635-4420</p>
              <p className="text-[#E5C9A3] font-semibold">Móvil: +57 310 456 7890</p>
            </div>
          </div>

          {/* Col 3: Sede Villavicencio (Meta) */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-heading uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#C8A77B]" />
              <span>Sede Villavicencio</span>
            </h4>
            <div className="space-y-2 text-xs text-stone-400">
              <p className="text-stone-200 font-medium">Calle 38 # 32-15, Barrio El Barzal</p>
              <p>Sector Primavera Urbana / Llanocentro</p>
              <p className="text-stone-300">Meta, Colombia</p>
              <p className="text-[#E5C9A3] font-semibold pt-1">Tel: +57 (608) 662-8810</p>
              <p className="text-[#E5C9A3] font-semibold">Móvil: +57 320 890 1234</p>
            </div>
          </div>

          {/* Col 4: Navigation Quicklinks */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-heading uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('proyectos')} className="hover:text-[#E5C9A3] transition-colors cursor-pointer">
                  Planos y Proyectos
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('propiedades')} className="hover:text-[#E5C9A3] transition-colors cursor-pointer">
                  Alquiler y Ventas
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('servicios')} className="hover:text-[#E5C9A3] transition-colors cursor-pointer">
                  Obras Llave en Mano
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('guia-cabanas')} className="hover:text-[#E5C9A3] transition-colors cursor-pointer">
                  Guía Práctica de Cabañas
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('sectores')} className="hover:text-[#E5C9A3] transition-colors cursor-pointer">
                  Guía de Inversión Llanera
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('nosotros')} className="hover:text-[#E5C9A3] transition-colors cursor-pointer">
                  Garantía & Equipo Técnico
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Etiqueta institucional en pie de página */}
        <div className="flex justify-center pt-6 border-t border-white/10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-[#F8F5EE] text-xs tracking-[0.12em] uppercase font-medium">
            <ShieldCheck className="w-4 h-4 text-[#C8A77B]" />
            <span>Ingeniería, Arquitectura y Propiedades • Yopal &amp; Villavicencio</span>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Scroll to Top */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
          <p>© {new Date().getFullYear()} HABITALL SAS. Todos los derechos reservados. Yopal (Casanare) & Villavicencio (Meta).</p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegalModal?.('habeas-data')}
              className="hover:text-[#E5C9A3] transition-colors cursor-pointer"
            >
              Política de Privacidad
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => onOpenLegalModal?.('terms')}
              className="hover:text-[#E5C9A3] transition-colors cursor-pointer"
            >
              Términos de Servicio
            </button>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#E5C9A3] hover:text-white font-bold transition-colors ml-2 cursor-pointer"
            >
              <span>Subir</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
