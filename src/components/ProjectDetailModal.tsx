import React, { useState } from 'react';
import { ProjectItem } from '../types/architecture';
import { X, MapPin, Compass, ShieldCheck, Download, Calendar, Layers, Check, ArrowRight } from 'lucide-react';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onOpenConsultation
}) => {
  if (!project) return null;

  const [activeImage, setActiveImage] = useState(project.heroImage);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#09100c]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      
      {/* Modal Dialog Card (Zero radius, strict 1px border) */}
      <div className="relative w-full max-w-5xl bg-[#161d19] border border-[#d4af37]/60 shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Top Header Bar */}
        <div className="bg-[#1b2820] border-b border-[#c2b8a3]/20 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3 text-xs font-tech">
            <span className="w-2 h-2 bg-[#d4af37]" />
            <span className="text-[#d4af37] tracking-widest uppercase font-semibold">EXPEDIENTE ARQUITECTÓNICO</span>
            <span className="text-[#c2b8a3]/40">/</span>
            <span className="text-[#c2b8a3] uppercase">{project.specs.status}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#c2b8a3] hover:text-[#f9f8f6] hover:bg-[#0e1511] border border-transparent hover:border-[#c2b8a3]/30 transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
          
          {/* Main Visual Aperture & Gallery Thumbnails */}
          <div className="space-y-3">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0e1511] border border-[#c2b8a3]/20">
              <img
                src={activeImage}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter contrast-[105%]"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-tech text-[#f9f8f6]">
                <div className="bg-[#0e1511]/90 px-3 py-1.5 border border-[#d4af37]/40">
                  <MapPin className="w-3.5 h-3.5 text-[#d4af37] inline mr-1.5" />
                  <span>{project.locationDisplay}</span>
                </div>
                <div className="bg-[#1b2820]/90 px-3 py-1.5 border border-[#c2b8a3]/30">
                  <span>COORDENADAS: {project.coordinates}</span>
                </div>
              </div>
            </div>

            {/* Gallery Thumbnails */}
            {project.galleryImages.length > 1 && (
              <div className="flex items-center space-x-3 overflow-x-auto pb-1">
                {project.galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`relative w-24 h-16 shrink-0 overflow-hidden border transition-all ${
                      activeImage === img ? 'border-[#d4af37] opacity-100' : 'border-[#c2b8a3]/20 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Miniatura" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Title & Narrative */}
          <div className="space-y-3 border-b border-[#c2b8a3]/15 pb-6">
            <span className="text-xs uppercase tracking-widest font-tech text-[#d4af37] block">
              {project.subtitle}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#f9f8f6]">
              {project.title}
            </h2>
            <p className="text-sm text-[#c2b8a3] font-light leading-relaxed">
              {project.narrative}
            </p>
          </div>

          {/* Architectural Concept */}
          <div className="bg-[#1b2820] border-l-2 border-[#d4af37] p-5 space-y-1.5">
            <span className="text-[10px] uppercase tracking-widest font-tech text-[#d4af37] block">
              CONCEPTO BIOCLIMÁTICO
            </span>
            <p className="text-xs sm:text-sm text-[#dde4dd] font-light leading-relaxed italic">
              "{project.architecturalConcept}"
            </p>
          </div>

          {/* Exhaustive Technical Specs Matrix */}
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-tech text-[#f9f8f6] font-semibold block">
              FICHA TÉCNICA ESTRUCTURAL
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-tech">
              <div className="bg-[#0e1511] p-3.5 border border-[#c2b8a3]/15 space-y-1">
                <span className="text-[10px] text-[#8d928d] block uppercase">ÁREA CUBIERTA:</span>
                <span className="text-[#f9f8f6] font-semibold text-sm">{project.specs.areaM2} m²</span>
              </div>
              <div className="bg-[#0e1511] p-3.5 border border-[#c2b8a3]/15 space-y-1">
                <span className="text-[10px] text-[#8d928d] block uppercase">EXTENSIÓN DE PREDIO:</span>
                <span className="text-[#f9f8f6] font-semibold text-sm">{project.specs.lotHectares} Hectáreas</span>
              </div>
              <div className="bg-[#0e1511] p-3.5 border border-[#c2b8a3]/15 space-y-1">
                <span className="text-[10px] text-[#8d928d] block uppercase">ESPECIE MADERERA:</span>
                <span className="text-[#d4af37] font-semibold text-sm">{project.specs.timberSpecies}</span>
              </div>
              <div className="bg-[#0e1511] p-3.5 border border-[#c2b8a3]/15 space-y-1">
                <span className="text-[10px] text-[#8d928d] block uppercase">ACERO ESTRUCTURAL:</span>
                <span className="text-[#f9f8f6] font-semibold text-sm">{project.specs.structuralSteel}</span>
              </div>
              <div className="bg-[#0e1511] p-3.5 border border-[#c2b8a3]/15 space-y-1">
                <span className="text-[10px] text-[#8d928d] block uppercase">ORIENTACIÓN SOLAR & VIENTOS:</span>
                <span className="text-[#f9f8f6] font-semibold text-sm">{project.specs.bioclimaticOrientation}</span>
              </div>
              <div className="bg-[#0e1511] p-3.5 border border-[#c2b8a3]/15 space-y-1">
                <span className="text-[10px] text-[#8d928d] block uppercase">AUTONOMÍA ENERGÉTICA:</span>
                <span className="text-[#f9f8f6] font-semibold text-sm">{project.specs.energySystem}</span>
              </div>
            </div>
          </div>

          {/* Key Architectural Features */}
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-tech text-[#f9f8f6] font-semibold block">
              ELEMENTOS CONSTRUCTIVOS DESTACADOS
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-tech">
              {project.features.map((feat, idx) => (
                <div key={idx} className="flex items-start space-x-2.5 text-[#c2b8a3]">
                  <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Materials Matrix */}
          <div className="space-y-3 pt-4 border-t border-[#c2b8a3]/15">
            <span className="text-[11px] uppercase tracking-wider font-tech text-[#8d928d] block">
              MATERIALES INTEGRADOS:
            </span>
            <div className="flex flex-wrap gap-2 text-xs font-tech">
              {project.materialsUsed.map((mat, idx) => (
                <span key={idx} className="px-3 py-1 bg-[#1b2820] border border-[#c2b8a3]/20 text-[#dde4dd]">
                  {mat}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Bottom Actions */}
        <div className="bg-[#1b2820] border-t border-[#c2b8a3]/20 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <button
            onClick={() => window.print()}
            className="text-xs font-tech text-[#c2b8a3] hover:text-[#f9f8f6] flex items-center space-x-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Descargar / Imprimir Ficha Completa</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="w-full sm:w-auto px-6 py-3 bg-[#d4af37] hover:bg-[#e5c460] text-[#0e1511] text-xs font-tech font-semibold uppercase tracking-wider transition-colors"
          >
            Cotizar Retiro Similar en Mi Predio
          </button>
        </div>

      </div>
    </div>
  );
};
