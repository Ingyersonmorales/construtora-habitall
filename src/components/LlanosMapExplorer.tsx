import React, { useState } from 'react';
import { City } from '../types';
import { 
  MapPin, 
  TrendingUp, 
  Compass, 
  Droplets, 
  ShieldCheck, 
  Building, 
  Layers, 
  Navigation, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

interface SectorInfo {
  id: string;
  name: string;
  city: 'Yopal' | 'Villavicencio';
  type: 'Campestre Exclusivo' | 'Urbano Alta Gama' | 'Corredor Agro-Turístico' | 'Expansión Residencial';
  plusvalia: string;
  topographyTypical: string;
  waterSource: string;
  accessTime: string;
  description: string;
  pros: string[];
}

const SECTORS_DATA: SectorInfo[] = [
  {
    id: 'sirivana',
    name: 'Condominios Sirivana (Yopal)',
    city: 'Yopal',
    type: 'Campestre Exclusivo',
    plusvalia: '+18% Anual',
    topographyTypical: 'Plano 100% (Suelo Aluvial Firme)',
    waterSource: 'Pozos profundos comunales (40m - 60m)',
    accessTime: '10 min del centro de Yopal',
    description: 'El polo campestre de mayor valorización y desarrollo residencial de Yopal. Ideal para casas quintas de lujo con amplios jardines y piscinas.',
    pros: ['Seguridad privada 24h', 'Vía 100% pavimentada', 'Alta demanda de alquiler vacacional'],
  },
  {
    id: 'vanguardia',
    name: 'Vanguardia - Vía Restrepo (Villavicencio)',
    city: 'Villavicencio',
    type: 'Campestre Exclusivo',
    plusvalia: '+16% Anual',
    topographyTypical: 'Ondulado suave con vista a cordillera',
    waterSource: 'Nacederos protegidos y acueducto veredal',
    accessTime: '12 min de Primavera Urbana',
    description: 'Corredor campestre por excelencia entre Villavicencio y Restrepo. Microclima fresco y brisa permanente del piedemonte llanero.',
    pros: ['Entorno ecológico', 'Cercanía al Aeropuerto Vanguardia', 'Excelente gastronomía local'],
  },
  {
    id: 'morichal',
    name: 'Vía Morichal (Yopal)',
    city: 'Yopal',
    type: 'Corredor Agro-Turístico',
    plusvalia: '+14% Anual',
    topographyTypical: 'Sabana plana con morichales naturales',
    waterSource: 'Abundante nivel freático y nacederos',
    accessTime: '15 min de Yopal',
    description: 'Perfecto para parcelas productivas, fincas de recreo, cultivos de frutales y proyectos agroturísticos con flora y fauna nativa.',
    pros: ['Excelente fertilidad de suelo', 'Gran extensión por metro cuadrado', 'Conexión eléctrica Enerca'],
  },
  {
    id: 'el-buque',
    name: 'Barrio El Buque & Trapiche (Villavo)',
    city: 'Villavicencio',
    type: 'Urbano Alta Gama',
    plusvalia: '+12% Anual',
    topographyTypical: 'Urbano plano consolidado',
    waterSource: 'Acueducto Municipal EAAV continuo',
    accessTime: 'Sector céntrico premium',
    description: 'El barrio residencial de mayor estatus en Villavicencio. Cercano a los mejores centros comerciales, colegios y clínicas de la región.',
    pros: ['Infraestructura urbana completa', 'Máxima seguridad', 'Plusvalía comercial constante'],
  },
];

interface LlanosMapExplorerProps {
  selectedCity: City;
  onFilterByCity: (city: City) => void;
}

export const LlanosMapExplorer: React.FC<LlanosMapExplorerProps> = ({
  selectedCity,
  onFilterByCity,
}) => {
  const [activeSector, setActiveSector] = useState<SectorInfo>(SECTORS_DATA[0]);

  const filteredSectors = SECTORS_DATA.filter((sec) => 
    selectedCity === 'Todos' ? true : sec.city === selectedCity
  );

  return (
    <section id="sectores" className="py-16 md:py-24 bg-[#FCF9F4] text-[#171716] border-b border-[#E8E3DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9C794D]/12 text-[#7A5C36] text-xs font-semibold border border-[#9C794D]/25">
              <Compass className="w-3.5 h-3.5 text-[#9C794D]" />
              <span>Inteligencia de Territorio & Plusvalía</span>
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#1A211B] tracking-tight">
              Guía de Inversión en los Llanos Orientales
            </h2>
            <p className="text-sm sm:text-base text-[#585D57] max-w-2xl">
              Conoce los sectores de mayor crecimiento en Yopal y Villavicencio. Nuestros ingenieros analizan fuentes de agua, vías de acceso y valorización proyectada.
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1.5 bg-white rounded-xl border border-[#E8E3DC] shadow-sm self-start md:self-auto">
            {(['Todos', 'Yopal', 'Villavicencio'] as City[]).map((c) => (
              <button
                key={c}
                onClick={() => onFilterByCity(c)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCity === c
                    ? 'bg-[#1A211B] text-[#FCF9F4]'
                    : 'text-[#585D57] hover:text-[#171716] hover:bg-[#F8F5EE]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Grid: List of sectors & Detailed radar card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Sectors List Column */}
          <div className="lg:col-span-5 space-y-3">
            {filteredSectors.map((sector) => {
              const isSelected = activeSector.id === sector.id;
              return (
                <div
                  key={sector.id}
                  onClick={() => setActiveSector(sector)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#F8F5EE] border-[#9C794D] ring-2 ring-[#9C794D]/25 shadow-md'
                      : 'bg-white border-[#E8E3DC] hover:border-[#D4CDC2]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-[#9C794D]">
                      {sector.city} • {sector.type}
                    </span>
                    <span className="text-[11px] font-semibold text-[#1B5E20] bg-[#E8F5E9] px-2 py-0.5 rounded border border-[#1B5E20]/20 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      <span>{sector.plusvalia}</span>
                    </span>
                  </div>

                  <h3 className="font-serif-editorial text-lg font-normal text-[#1A211B]">
                    {sector.name}
                  </h3>

                  <p className="text-xs text-[#585D57] mt-1 line-clamp-2">
                    {sector.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Detailed Sector Dossier Card */}
          <div className="lg:col-span-7 bg-[#1A211B] text-[#FCF9F4] border border-[#2C382E] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#E5C9A3] uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#C8A77B]" />
                  <span>Análisis de Ingeniería del Sector</span>
                </span>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-white">
                  {activeSector.name}
                </h3>
              </div>

              <span className="px-3 py-1 rounded-xl bg-[#9C794D] text-white font-semibold text-xs">
                {activeSector.plusvalia} Plusvalía
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              {activeSector.description}
            </p>

            {/* Engineering Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/10">
                <span className="text-[10px] uppercase font-bold text-stone-400 block">Suelo & Topografía</span>
                <span className="text-xs font-semibold text-white block mt-1">{activeSector.topographyTypical}</span>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/10">
                <span className="text-[10px] uppercase font-bold text-stone-400 block">Recursos Hídricos</span>
                <span className="text-xs font-semibold text-white block mt-1">{activeSector.waterSource}</span>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/10">
                <span className="text-[10px] uppercase font-bold text-stone-400 block">Acceso & Vías</span>
                <span className="text-xs font-semibold text-white block mt-1">{activeSector.accessTime}</span>
              </div>
            </div>

            {/* Sector Highlights */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-400 block">
                Puntos a Favor para Inversionistas y Constructores
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {activeSector.pros.map((pro, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2.5 rounded-lg bg-white/5 text-xs text-stone-200 border border-white/10">
                    <CheckCircle2 className="w-4 h-4 text-[#E5C9A3] shrink-0" />
                    <span>{pro}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Call to Action */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10">
              <span className="text-xs text-stone-300">
                ¿Buscas lote o deseas construir en {activeSector.name}?
              </span>
              <button
                onClick={() => {
                  const message = encodeURIComponent(
                    `¡Hola HABITALL! Deseo información de terrenos y proyectos en ${activeSector.name}.`
                  );
                  window.open(`https://wa.me/573104567890?text=${message}`, '_blank', 'noopener,noreferrer');
                }}
                className="px-4 py-2 rounded-xl bg-[#9C794D] hover:bg-[#B08A5A] text-white font-semibold text-xs shadow-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Consultar Predios en este Sector
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
