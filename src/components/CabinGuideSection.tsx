import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  MessageCircle,
  Layers,
  ShieldCheck,
  Compass,
  Hammer,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

const GUIDE_CHAPTERS = [
  {
    number: '01',
    title: 'Planeación, Lote y Normativa en Colombia',
    summary: 'Evaluación del terreno, orientación solar/vientos, licencias rurales o urbanas y criterios básicos NSR-10.',
  },
  {
    number: '02',
    title: 'Cimentación, Zapatas y Pedestales',
    summary: 'Trazado en campo, excavación, armadura de refuerzo, nivelación y protección contra humedad del suelo.',
  },
  {
    number: '03',
    title: 'Estructura Principal (Acero & Madera)',
    summary: 'Armado de pórticos A-Frame o cubierta a un agua, uniones empernadas, correas y arriostramiento.',
  },
  {
    number: '04',
    title: 'Cubierta Termoacústica y Cerramientos',
    summary: 'Instalación de tejas aislantes, ventanería panorámica, impermeabilización y sellos perimetrales.',
  },
  {
    number: '05',
    title: 'Redes, Acabados y Lista de Materiales',
    summary: 'Esquema hidrosanitario y eléctrico básico, deck exterior, acabados interiores y control de presupuesto.',
  },
];

export const CabinGuideSection: React.FC = () => {
  const [showSyllabus, setShowSyllabus] = useState(false);

  const handleAcquireGuide = () => {
    const message = encodeURIComponent(
      '¡Hola HABITALL by Artemisa! Quiero adquirir la "Guía Práctica para Construir Cabañas en Colombia" (libro + tutorial paso a paso). ¿Me indican cómo obtenerla?'
    );
    window.open(`https://wa.me/573104829180?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="guia-cabanas"
      className="py-16 md:py-24 bg-[#1A211B] text-[#FCF9F4] border-b border-[#9C794D]/25 relative overflow-hidden"
    >
      {/* Brillo ambiental sutil */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#9C794D]/12 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna izquierda: Presentación visual del libro */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              {/* Sombra / lomo decorativo de libro */}
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-[#9C794D]/25 border border-[#9C794D]/40 pointer-events-none" />

              <div className="relative rounded-2xl overflow-hidden bg-[#121413] border border-[#9C794D]/50 shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src="/projects/cabana-4x6/cabana_4x6_portada.jpg"
                    alt="Portada Guía Práctica para Construir Cabañas en Colombia"
                    loading="lazy"
                    className="w-full h-full object-cover brightness-[0.88]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121413] via-[#121413]/25 to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#9C794D] text-white text-[11px] font-semibold tracking-wider uppercase shadow">
                    Libro + Tutorial
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[#E5C9A3] font-semibold">
                    HABITALL <span className="lowercase italic font-normal">by</span> Artemisa
                  </div>
                  <h3 className="font-serif-editorial text-2xl font-normal text-white leading-snug">
                    Guía Práctica para Construir Cabañas en Colombia
                  </h3>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    Manual técnico ilustrado con el paso a paso constructivo de cabañas modulares, adaptado a suelos, materiales y clima colombiano.
                  </p>
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-stone-400">
                    <span>Formato Digital (PDF + Guías)</span>
                    <span className="text-[#E5C9A3] font-semibold">Acceso Inmediato</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha: Beneficios, temario y CTA */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#9C794D]/15 border border-[#9C794D]/35 text-[#E5C9A3] text-xs font-semibold">
              <BookOpen className="w-3.5 h-3.5 text-[#C8A77B]" />
              <span>Publicación Técnica • Aprende y Construye</span>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-white tracking-tight leading-tight">
                Aprende paso a paso cómo construir tu propia cabaña en Colombia
              </h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                Reunimos nuestra experiencia real en diseño y obra en un libro práctico con tutorial claro para propietarios, constructores e inversionistas que quieren evitar errores costosos desde la cimentación hasta los acabados.
              </p>
            </div>

            {/* Puntos clave */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  icon: Hammer,
                  title: 'Proceso Constructivo Real',
                  desc: 'Desde zapatas y estructura hasta cubierta, deck y acabados.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Criterios Técnicos Locales',
                  desc: 'Materiales, anclajes y soluciones térmicas para clima colombiano.',
                },
                {
                  icon: Layers,
                  title: 'Listas y Cantidades Base',
                  desc: 'Cómo organizar materiales, tiempos y evitar desperdicios en obra.',
                },
                {
                  icon: Compass,
                  title: 'Ideal para Cabañas & Glamping',
                  desc: 'Aplicable a modelos A-Frame, modulares y cubiertas a un agua.',
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3"
                  >
                    <div className="p-2 rounded-lg bg-[#9C794D]/20 text-[#E5C9A3] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{item.title}</h4>
                      <p className="text-xs text-stone-300 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Botones de acción */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                id="btn-adquirir-guia-cabanas"
                onClick={handleAcquireGuide}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#9C794D] hover:bg-[#B08A5A] text-white font-semibold text-sm shadow-lg shadow-black/30 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Adquirir la Guía Práctica</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSyllabus((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-[#FCF9F4] font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <span>{showSyllabus ? 'Ocultar Contenido' : 'Ver Contenido del Libro'}</span>
                {showSyllabus ? (
                  <ChevronUp className="w-4 h-4 text-[#E5C9A3]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#E5C9A3]" />
                )}
              </button>
            </div>

            {/* Temario desplegable */}
            {showSyllabus && (
              <div className="p-5 rounded-2xl bg-[#121413]/90 border border-white/10 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#E5C9A3]">
                  Capítulos incluidos en el libro
                </h4>
                <div className="space-y-2.5">
                  {GUIDE_CHAPTERS.map((cap) => (
                    <div key={cap.number} className="flex items-start gap-3 text-xs">
                      <span className="px-2 py-0.5 rounded bg-[#9C794D]/25 text-[#E5C9A3] font-bold shrink-0">
                        {cap.number}
                      </span>
                      <div>
                        <span className="font-semibold text-white block">{cap.title}</span>
                        <span className="text-stone-400">{cap.summary}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-white/10 flex items-center gap-2 text-[11px] text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Incluye orientación para elegir entre construir por etapas o llave en mano.</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
