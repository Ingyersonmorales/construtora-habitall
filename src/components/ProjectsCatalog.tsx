import React, { useState } from 'react';
import { SKETCHUP_PROJECTS, SketchupProject, ProjectCategory } from '../data/sketchupProjects';
import {
  Compass,
  Layers,
  Maximize2,
  CheckCircle2,
  MessageCircle,
  FileText,
  Hammer,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export const ProjectsCatalog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProjectCategory>('all');
  const [activeProject, setActiveProject] = useState<SketchupProject | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);

  const filteredProjects =
    selectedCategory === 'all'
      ? SKETCHUP_PROJECTS
      : SKETCHUP_PROJECTS.filter((p) => p.category === selectedCategory);

  const handleOpenProject = (project: SketchupProject) => {
    setActiveProject(project);
    setActiveImageIdx(0);
  };

  const handleWhatsAppProject = (
    project: SketchupProject,
    modality: 'Planos Digitales' | 'Construcción Llave en Mano'
  ) => {
    const msg = encodeURIComponent(
      `¡Hola HABITALL by Artemisa! Me interesa el proyecto "${project.title}" (${project.code}) en modalidad: ${modality}. ¿Me pueden brindar información y alcance?`
    );
    window.open(`https://wa.me/573104829180?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="proyectos"
      className="py-16 md:py-24 bg-[#FCF9F4] text-[#171716] border-b border-[#E8E3DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Encabezado de sección */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9C794D]/12 text-[#7A5C36] text-xs font-semibold border border-[#9C794D]/25">
              <Compass className="w-3.5 h-3.5 text-[#9C794D]" />
              <span>Diseños Propios &amp; Arquitectura 3D • Planos o Construcción</span>
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-normal tracking-tight text-[#1A211B]">
              Planos y Proyectos Arquitectónicos
            </h2>
            <p className="text-sm sm:text-base text-[#585D57] max-w-2xl">
              Cabañas modulares y viviendas diseñadas por nuestro equipo. Adquiere únicamente el paquete de planos para construir por tu cuenta o contrata la ejecución llave en mano.
            </p>
          </div>

          {/* Filtros de categoría */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white rounded-xl border border-[#E8E3DC] shadow-sm self-start md:self-auto">
            {[
              { id: 'all', label: 'Todos' },
              { id: 'cabanas', label: 'Cabañas & Glamping' },
              { id: 'vivienda', label: 'Casas & Vivienda' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id as 'all' | ProjectCategory)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-[#1A211B] text-[#FCF9F4] shadow-sm'
                    : 'text-[#585D57] hover:text-[#171716] hover:bg-[#F8F5EE]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid de proyectos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-white rounded-2xl border border-[#E8E3DC] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Imagen principal del proyecto */}
              <div
                onClick={() => handleOpenProject(project)}
                className="relative aspect-[16/10] bg-[#1A211B] overflow-hidden cursor-pointer"
              >
                <img
                  src={project.images[0]}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#1A211B]/85 text-[#E5C9A3] text-[11px] font-semibold backdrop-blur-sm border border-white/15">
                    {project.badge}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/90 text-[#171716] text-[11px] font-semibold">
                    {project.categoryLabel}
                  </span>
                </div>

                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <div className="text-[11px] text-white/80 font-medium">{project.code}</div>
                    <h3 className="font-serif-editorial text-xl sm:text-2xl font-normal">
                      {project.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/50 text-xs font-medium backdrop-blur-sm">
                    <Maximize2 className="w-3.5 h-3.5 text-[#E5C9A3]" />
                    <span>{project.areaM2} m²</span>
                  </span>
                </div>
              </div>

              {/* Información y acciones */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#585D57]">
                    <span className="px-2.5 py-1 rounded-md bg-[#F8F5EE] border border-[#E8E3DC] font-medium">
                      Dimensiones: {project.dimensions}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#F8F5EE] border border-[#E8E3DC] font-medium">
                      {project.levels}
                    </span>
                  </div>

                  <p className="text-sm text-[#585D57] leading-relaxed">{project.summary}</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.spaces.map((space, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 text-[11px] text-[#3D4E3F] bg-[#E8F5E9]/70 px-2.5 py-0.5 rounded-full font-medium"
                      >
                        <CheckCircle2 className="w-3 h-3 text-[#1B5E20]" />
                        {space}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modalidades de adquisición */}
                <div className="pt-4 border-t border-[#E8E3DC] flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleWhatsAppProject(project, 'Planos Digitales')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F8F5EE] hover:bg-[#E9DFD1] text-[#1A211B] border border-[#D4CDC2] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#9C794D]" />
                    <span>Adquirir Planos</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleWhatsAppProject(project, 'Construcción Llave en Mano')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#1A211B] hover:bg-[#2C382E] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Hammer className="w-3.5 h-3.5 text-[#E5C9A3]" />
                    <span>Construir en mi Lote</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenProject(project)}
                    className="inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#F8F5EE] text-[#585D57] border border-[#E8E3DC] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Ver Renders</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal de detalle y galería de renders */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
        >
          <div className="bg-[#FCF9F4] text-[#171716] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-[#E8E3DC] shadow-2xl">
            <div className="sticky top-0 z-10 bg-[#FCF9F4]/95 backdrop-blur-md px-6 py-4 border-b border-[#E8E3DC] flex items-center justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9C794D]">
                  {activeProject.code} • {activeProject.categoryLabel}
                </span>
                <h3 className="font-serif-editorial text-xl sm:text-2xl text-[#1A211B]">
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Cerrar detalle del proyecto"
                className="p-2 rounded-full hover:bg-[#E9DFD1] text-[#585D57] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Visor de render */}
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#1A211B]">
                <img
                  src={activeProject.images[activeImageIdx]}
                  alt={`${activeProject.title} - vista ${activeImageIdx + 1}`}
                  className="w-full h-full object-cover"
                />

                {activeProject.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((prev) =>
                          prev === 0 ? activeProject.images.length - 1 : prev - 1
                        )
                      }
                      aria-label="Vista anterior"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 text-white hover:bg-black/75 cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((prev) =>
                          prev === activeProject.images.length - 1 ? 0 : prev + 1
                        )
                      }
                      aria-label="Siguiente vista"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 text-white hover:bg-black/75 cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Miniaturas */}
              {activeProject.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {activeProject.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-20 h-14 rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer ${
                        activeImageIdx === idx ? 'border-[#9C794D]' : 'border-transparent opacity-70'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Entregables */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-[#E8E3DC] space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#9C794D]">
                    Qué incluye el proyecto
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#585D57]">
                    {activeProject.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1B5E20] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-4 rounded-xl border border-[#E8E3DC] flex flex-col justify-between space-y-4">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#9C794D] mb-1">
                      Modalidades disponibles
                    </h4>
                    <p className="text-sm text-[#585D57]">
                      Puedes adquirir el paquete completo de planos o solicitar cotización de construcción llave en mano en Casanare y Meta.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleWhatsAppProject(activeProject, 'Planos Digitales')}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#9C794D] hover:bg-[#B08A5A] text-white text-xs font-semibold cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Solicitar Planos</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleWhatsAppProject(activeProject, 'Construcción Llave en Mano')
                      }
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1A211B] hover:bg-[#2C382E] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Hammer className="w-4 h-4 text-[#E5C9A3]" />
                      <span>Cotizar Construcción</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
