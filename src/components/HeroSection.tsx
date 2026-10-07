import React, { useState } from 'react';
import { Compass, ArrowRight, ShieldCheck, SunMedium, Wind, Layers } from 'lucide-react';
import { CASANARE_LOCATION_COORDINATES } from '../data/mockData';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onOpenConfigurator: () => void;
  onOpenBlueprint: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onOpenConfigurator,
  onOpenBlueprint
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="relative w-full border-b border-[#c2b8a3]/15 bg-[#0e1511] overflow-hidden">
      {/* Blueprint grid ambient layer */}
      <div className="absolute inset-0 bg-blueprint-grid opacity-60 pointer-events-none" />

      {/* Coordinate & Regional Trust Strip */}
      <div className="border-b border-[#c2b8a3]/10 bg-[#161d19]/80 py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#c2b8a3] font-tech">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 bg-[#d4af37]" />
            <span>YOPAL, CASANARE</span>
            <span className="text-[#c2b8a3]/40">/</span>
            <span>{CASANARE_LOCATION_COORDINATES}</span>
          </div>
          <div className="hidden md:flex items-center space-x-6 text-[#c2b8a3]/80">
            <span>NORMA NSR-10 SISMO-RESISTENTE</span>
            <span>·</span>
            <span>MADERA CERTIFICADA FSC</span>
            <span>·</span>
            <span className="text-[#d4af37]">HABITALL HIGH CONSTRUCTION</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Proposition & Hierarchy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center space-x-3 text-xs uppercase tracking-[0.22em] text-[#d4af37] font-tech border-b border-[#d4af37]/30 pb-2">
              <span className="w-2 h-2 border border-[#d4af37]" />
              <span>Estudio de Arquitectura & Ejecución Integral</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#f9f8f6] leading-[1.12]" style={{ textWrap: 'balance' }}>
              Arquitectura de Retiro & Alta Construcción en los Llanos Orientales.
            </h1>

            <p className="text-base sm:text-lg text-[#c2b8a3] font-light leading-relaxed max-w-2xl">
              Diseñamos y construimos haciendas campestres, villas ecuestres y pabellones de contemplación en Yopal y Casanare. La calidez noble de la teca de 35 años articulada con pórticos de acero estructural negro y ventilación bioclimática pasiva.
            </p>

            {/* Action Buttons: Strict Sharp 0px Radius */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
              <button
                onClick={onOpenConfigurator}
                className="px-8 py-4 bg-[#d4af37] hover:bg-[#e5c460] text-[#0e1511] text-xs font-semibold uppercase tracking-[0.18em] transition-all flex items-center justify-center space-x-3 shadow-md focus:outline-none"
                style={{ fontFamily: 'var(--font-tech)' }}
              >
                <span>Configurar Proyecto de Finca</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenBlueprint}
                className="px-8 py-4 bg-transparent hover:bg-[#d4af37]/10 text-[#f9f8f6] border border-[#d4af37]/70 hover:border-[#d4af37] text-xs font-medium uppercase tracking-[0.18em] transition-all flex items-center justify-center space-x-3 focus:outline-none"
                style={{ fontFamily: 'var(--font-tech)' }}
              >
                <Layers className="w-4 h-4 text-[#d4af37]" />
                <span>Explorar Blueprint CAD</span>
              </button>
            </div>

            {/* Quantitative & Editorial Pillars */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#c2b8a3]/15">
              <div>
                <span className="font-display text-2xl lg:text-3xl text-[#f9f8f6] block">35 Años</span>
                <span className="text-[11px] tracking-wider uppercase text-[#c2b8a3]/80 font-tech block mt-1">Madera Teca Seleccionada</span>
              </div>
              <div>
                <span className="font-display text-2xl lg:text-3xl text-[#d4af37] block">18 Metros</span>
                <span className="text-[11px] tracking-wider uppercase text-[#c2b8a3]/80 font-tech block mt-1">Luces Estructurales Libres</span>
              </div>
              <div>
                <span className="font-display text-2xl lg:text-3xl text-[#f9f8f6] block">100%</span>
                <span className="text-[11px] tracking-wider uppercase text-[#c2b8a3]/80 font-tech block mt-1">Autonomía Solar & Hídrica</span>
              </div>
            </div>
          </div>

          {/* Right Column: Monumental Focal Visual Frame */}
          <div className="lg:col-span-5">
            <div className="relative border border-[#c2b8a3]/25 bg-[#1b2820] p-2.5 shadow-2xl">
              
              {/* Corner crosshairs for architectural drafting feel */}
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#d4af37]" />
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#d4af37]" />
              <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#d4af37]" />
              <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#d4af37]" />

              <div className="relative aspect-[16/11] overflow-hidden bg-[#161d19]">
                {!imageError ? (
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                    alt="Pabellón Bioclimático en el Valle del Río Cravo"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover grayscale-[15%] contrast-[105%] transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  /* Zero-broken-image resilient SVG schematic fallback */
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#161d19] text-[#c2b8a3] space-y-4">
                    <Compass className="w-12 h-12 text-[#d4af37] animate-pulse" />
                    <span className="font-tech text-xs tracking-widest uppercase text-center text-[#f9f8f6]">
                      ESTUDIO DE PROYECTO · VALLE DEL RÍO CRAVO
                    </span>
                    <span className="text-xs text-center text-[#c2b8a3]/70 font-mono">
                      05°21'12" N, 72°24'05" W · COTA ELV 318M
                    </span>
                  </div>
                )}

                {/* Overlaid atmospheric scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1511] via-transparent to-transparent opacity-80" />

                {/* Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-tech">
                  <div className="bg-[#0e1511]/90 border border-[#d4af37]/40 px-3 py-1.5 text-[#f9f8f6]">
                    <span className="text-[#d4af37] font-semibold">CASO DESTACADO</span> · LOS MORICHALES (740 M²)
                  </div>
                  <button
                    onClick={onExploreProjects}
                    className="bg-[#1b2820]/90 border border-[#c2b8a3]/30 px-3 py-1.5 text-[#c2b8a3] hover:text-[#f9f8f6] hover:border-[#d4af37] transition-colors"
                  >
                    FICHA TÉCNICA →
                  </button>
                </div>
              </div>

              {/* Integrated Spec Strip at Card Foot */}
              <div className="mt-2.5 pt-2 border-t border-[#c2b8a3]/15 grid grid-cols-2 text-[11px] font-tech text-[#c2b8a3] px-2 py-1">
                <div>
                  <span className="text-[#8d928d]">ESTRUCTURA:</span> TECA CLASE A & ACERO HEB
                </div>
                <div className="text-right">
                  <span className="text-[#8d928d]">VIENTOS:</span> ALISIOS NORESTES 18 KM/H
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Architectural Attributes Banner */}
      <div className="border-t border-[#c2b8a3]/15 bg-[#161d19]/40 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start space-x-3.5">
            <SunMedium className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold tracking-wider text-[#f9f8f6] uppercase font-tech">
                Aleros Bioclimáticos de 3.4m
              </h2>
              <p className="text-xs text-[#c2b8a3] mt-1 leading-relaxed">
                Protección perimetral total contra la radiación directa del sol llanero y lluvias monzónicas.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <Wind className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold tracking-wider text-[#f9f8f6] uppercase font-tech">
                Ventilación Convectiva Pasiva
              </h2>
              <p className="text-xs text-[#c2b8a3] mt-1 leading-relaxed">
                Orientación a 14° Nororiente para canalizar los vientos alisios y expulsar el aire caliente cenital.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <ShieldCheck className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold tracking-wider text-[#f9f8f6] uppercase font-tech">
                Durabilidad de Maderas &gt; 50 Años
              </h2>
              <p className="text-xs text-[#c2b8a3] mt-1 leading-relaxed">
                Teca y Guayacán seleccionados con tratamientos de sales de boro y aceites vegetales profundos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
