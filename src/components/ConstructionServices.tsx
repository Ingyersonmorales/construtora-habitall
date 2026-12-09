import React, { useState } from 'react';
import { CONSTRUCTION_SERVICES_DATA } from '../data/services';
import { ConstructionService } from '../types';
import { 
  HardHat, 
  Building2, 
  Hammer, 
  FileCheck, 
  Compass, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  ChevronRight, 
  MessageCircle,
  Sparkles,
  Layers
} from 'lucide-react';

export const ConstructionServices: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ConstructionService>(
    CONSTRUCTION_SERVICES_DATA[0]
  );

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2':
        return <Building2 className="w-6 h-6 text-[#C8A77B]" />;
      case 'Hammer':
        return <Hammer className="w-6 h-6 text-[#C8A77B]" />;
      case 'FileCheck':
        return <FileCheck className="w-6 h-6 text-[#C8A77B]" />;
      case 'Compass':
        return <Compass className="w-6 h-6 text-[#C8A77B]" />;
      default:
        return <HardHat className="w-6 h-6 text-[#C8A77B]" />;
    }
  };

  const handleWhatsAppConsult = (service: ConstructionService) => {
    const message = encodeURIComponent(
      `¡Hola HABITALL Ingeniería! Estoy interesado en contratar el servicio de: "${service.title}".
Deseo recibir asesoría técnica y cotización para mi proyecto en el Llano (Yopal / Villavicencio).`
    );
    window.open(`https://wa.me/573104567890?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="servicios" className="py-16 md:py-24 bg-[#141715] text-white relative overflow-hidden border-b border-white/10">
      
      {/* Background accents */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#9C794D]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#3D4E3F]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#9C794D]/15 border border-[#9C794D]/35 text-[#E5C9A3] text-xs font-semibold">
            <HardHat className="w-3.5 h-3.5 text-[#C8A77B]" />
            <span>División de Ingeniería Civil & Construcción</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight">
            Construimos con Rigor Técnico en Casanare y Meta
          </h2>
          <p className="text-sm sm:text-base text-stone-300">
            Olvídate de la informalidad y los sobrecostos. En HABITALL combinamos diseño bioclimático para el calor llanero con cálculo estructural sismorresistente NSR-10.
          </p>
        </div>

        {/* 4 Pillars Interactive Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONSTRUCTION_SERVICES_DATA.map((service) => {
            const isSelected = selectedService.id === service.id;
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                onClick={() => setSelectedService(service)}
                className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#1C201D] border-[#9C794D] shadow-xl shadow-black/40 ring-2 ring-[#9C794D]/35'
                    : 'bg-[#1C201D]/60 border-white/10 hover:border-white/25 hover:bg-[#1C201D]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#9C794D]/20 text-[#E5C9A3] border border-[#9C794D]/30">
                      {service.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif-editorial text-lg font-normal text-white">
                      {service.title}
                    </h3>
                    <p className="text-xs text-stone-400 mt-1 line-clamp-2">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-end">
                  <span className={`text-xs flex items-center gap-1 font-semibold ${
                    isSelected ? 'text-[#E5C9A3]' : 'text-stone-400'
                  }`}>
                    <span>Ver alcance</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Service Detailed Showcase */}
        <div className="bg-[#1C201D]/95 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Scope & Features */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#9C794D]/20 text-[#E5C9A3] text-xs font-semibold">
                  <span>Alcance Técnico Detallado</span>
                </div>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-white">
                  {selectedService.title}
                </h3>
                <p className="text-sm text-stone-300 leading-relaxed">
                  {selectedService.detailedScope}
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Ventajas & Especificaciones de Ingeniería
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedService.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-stone-200 bg-[#121413]/80 p-3 rounded-xl border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-[#C8A77B] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables Checklist */}
              <div className="p-4 rounded-xl bg-[#121413] border border-white/10 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#E5C9A3] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#C8A77B]" />
                  <span>Entregables con Validez Jurídica & Curaduría</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-stone-300">
                  {selectedService.deliverables.map((deliv, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A77B]" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => handleWhatsAppConsult(selectedService)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#9C794D] hover:bg-[#B08A5A] text-white font-semibold text-sm shadow-xl shadow-black/30 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Solicitar Cotización por WhatsApp</span>
                </button>
              </div>

            </div>

            {/* Right Column: Visual Photo & Metadata */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#E5C9A3] font-semibold">
                    <Clock className="w-4 h-4" />
                    <span>Tiempo promedio: {selectedService.timeline}</span>
                  </div>
                  <div className="text-sm font-semibold">
                    Proyectos ejecutados en Yopal y Villavicencio
                  </div>
                </div>
              </div>

              {/* Technical guarantee highlight */}
              <div className="p-4 bg-[#121413] rounded-2xl border border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1B5E20]/25 text-emerald-400 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="text-xs">
                  <strong className="text-white block font-bold">Póliza de Estabilidad de Obra</strong>
                  <span className="text-stone-400">
                    Contratos con acta de inicio, bitácora de obra y pólizas de cumplimiento ante aseguradora.
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
