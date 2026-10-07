import React, { useState } from 'react';
import { ProjectItem, ProjectTypology } from '../types/architecture';
import { PROJECTS } from '../data/mockData';
import { ArrowUpRight, Search, SlidersHorizontal, MapPin, Maximize2 } from 'lucide-react';

interface ProjectPortfolioProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenConfigurator: () => void;
}

export const ProjectPortfolio: React.FC<ProjectPortfolioProps> = ({
  onSelectProject,
  onOpenConfigurator
}) => {
  const [selectedTypology, setSelectedTypology] = useState<ProjectTypology>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const typologyFilters: { id: ProjectTypology; label: string }[] = [
    { id: 'todos', label: 'Todos los Retiros' },
    { id: 'villas-ecuestres', label: 'Villas Ecuestres' },
    { id: 'pabellones-madera', label: 'Pabellones de Madera' },
    { id: 'refugios-rio', label: 'Refugios de Río & Selva' },
    { id: 'cabanas-autor', label: 'Cabañas de Autor' }
  ];

  const filteredProjects = PROJECTS.filter((proj) => {
    const matchesTypology = selectedTypology === 'todos' || proj.typology === selectedTypology;
    const matchesSearch = 
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.locationDisplay.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.specs.timberSpecies.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTypology && matchesSearch;
  });

  return (
    <section id="collection" className="py-20 bg-[#0e1511] border-b border-[#c2b8a3]/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#c2b8a3]/15">
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-tech flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-[#d4af37]" />
              <span>Portafolio de Obras Construidas & En Curso</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#f9f8f6]">
              Colección de Retiros & Villas de Sabana
            </h2>
          </div>
          <p className="text-sm text-[#c2b8a3] max-w-md mt-4 md:mt-0 font-light leading-relaxed">
            Cada volumen arquitectónico responde a la topografía del predio, la trayectoria solar del Casanare y las corrientes de aire del piedemonte andino.
          </p>
        </div>

        {/* Filter Controls & Search Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
          
          {/* Typology Segmented Tabs (Functional Buttons) */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#161d19] border border-[#c2b8a3]/20">
            {typologyFilters.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTypology(tab.id)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-tech transition-colors focus:outline-none whitespace-nowrap ${
                  selectedTypology === tab.id
                    ? 'bg-[#d4af37] text-[#0e1511] font-semibold'
                    : 'text-[#c2b8a3] hover:text-[#f9f8f6] hover:bg-[#1b2820]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Bar in Architectural Ledger Style */}
          <div className="relative min-w-[280px]">
            <Search className="w-4 h-4 text-[#c2b8a3] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por vereda, especie maderera..."
              className="w-full bg-[#161d19] border border-[#c2b8a3]/25 focus:border-[#d4af37] text-xs text-[#f9f8f6] pl-10 pr-4 py-2.5 font-tech placeholder-[#c2b8a3]/50 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Projects Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer bg-[#1b2820] border border-[#c2b8a3]/20 hover:border-[#d4af37]/80 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* 16:10 Architectural Image Aperture */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#161d19]">
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // Fallback gracefully without breaking layout
                      e.currentTarget.style.display = 'none';
                    }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[10%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e1511]/90 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity" />

                  {/* Status Indicator (Rectangular 0px) */}
                  <div className="absolute top-3 left-3 bg-[#0e1511]/90 border border-[#c2b8a3]/30 px-2.5 py-1 text-[10px] tracking-widest uppercase font-tech text-[#d4af37]">
                    {project.specs.status}
                  </div>

                  {/* Quick Expand Icon */}
                  <div className="absolute top-3 right-3 bg-[#0e1511]/80 p-1.5 text-[#c2b8a3] group-hover:text-[#d4af37] border border-[#c2b8a3]/20 transition-colors">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>

                  {/* Area and Location Overlay on Image */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-tech text-[#f9f8f6]">
                    <div className="flex items-center space-x-1.5 text-[#dde4dd]">
                      <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span className="truncate max-w-[180px]">{project.specs.location}</span>
                    </div>
                    <div className="bg-[#1b2820]/90 px-2 py-0.5 border border-[#d4af37]/30 text-[#d4af37] font-semibold">
                      {project.specs.areaM2} M²
                    </div>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 space-y-3">
                  <div className="text-[11px] uppercase tracking-wider text-[#d4af37] font-tech">
                    {project.subtitle}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[#f9f8f6] group-hover:text-[#d4af37] transition-colors leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-xs text-[#c2b8a3] line-clamp-2 font-light leading-relaxed">
                    {project.narrative}
                  </p>
                </div>
              </div>

              {/* Integrated Spec Strip at Card Foot (Space Grotesk) */}
              <div className="border-t border-[#c2b8a3]/15 bg-[#161d19]/80 px-6 py-3.5 space-y-2">
                <div className="grid grid-cols-2 gap-2 text-[10px] uppercase font-tech text-[#c2b8a3]">
                  <div>
                    <span className="text-[#8d928d] block text-[9px]">MADERAS:</span>
                    <span className="truncate block text-[#dde4dd]">{project.specs.timberSpecies}</span>
                  </div>
                  <div>
                    <span className="text-[#8d928d] block text-[9px]">ESTRUCTURA:</span>
                    <span className="truncate block text-[#dde4dd]">{project.specs.structuralSteel}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#c2b8a3]/10 flex items-center justify-between text-xs font-tech text-[#d4af37] group-hover:text-[#e5c460]">
                  <span className="tracking-widest uppercase">Expediente & Planos</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty Search State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-[#161d19] border border-[#c2b8a3]/20 p-8 space-y-4">
            <p className="text-[#f9f8f6] font-display text-xl">No se encontraron proyectos con ese criterio</p>
            <p className="text-xs text-[#c2b8a3] font-tech uppercase tracking-wider">
              Pruebe buscando por "Teca", "Sirivana" o elija otra tipología de retiro.
            </p>
            <button
              onClick={() => { setSelectedTypology('todos'); setSearchQuery(''); }}
              className="px-6 py-2 bg-[#d4af37] text-[#0e1511] text-xs font-tech font-semibold uppercase tracking-wider"
            >
              Restablecer Filtros
            </button>
          </div>
        )}

        {/* Custom Tailored Project CTA */}
        <div className="mt-16 bg-[#161d19] border border-[#d4af37]/40 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative">
          <div className="space-y-2">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#d4af37] font-tech block">
              ESTUDIO ARQUITECTÓNICO A LA MEDIDA
            </span>
            <h4 className="font-display text-2xl sm:text-3xl text-[#f9f8f6]">
              ¿Tiene un predio o finca en el Casanare y desea proyectar su obra?
            </h4>
            <p className="text-xs text-[#c2b8a3] max-w-xl leading-relaxed">
              Realizamos estudios de asoleamiento, rosa de vientos, resistencia de suelo y anteproyecto formal para fincas familiares y complejos ecuestres.
            </p>
          </div>
          <button
            onClick={onOpenConfigurator}
            className="shrink-0 px-8 py-3.5 bg-[#d4af37] hover:bg-[#e5c460] text-[#0e1511] text-xs uppercase tracking-[0.16em] font-semibold font-tech transition-colors"
          >
            Configurar en Simulador
          </button>
        </div>

      </div>
    </section>
  );
};
