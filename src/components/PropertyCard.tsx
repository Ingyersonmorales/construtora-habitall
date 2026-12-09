import React, { useState } from 'react';
import { Property } from '../types';
import { 
  MapPin, 
  ShieldCheck, 
  Video, 
  Eye, 
  Maximize2, 
  ChevronLeft, 
  ChevronRight, 
  Droplets, 
  Zap, 
  Flame, 
  Car, 
  Layers, 
  FileText, 
  MessageCircle,
  Sparkles,
  BedDouble,
  Bath,
  CheckCircle2,
  Compass
} from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onOpenDetails: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onOpenDetails,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const handleWhatsAppInquiry = (e: React.MouseEvent) => {
    e.stopPropagation();
    const message = encodeURIComponent(
      `¡Hola HABITALL! Me interesa recibir información técnica y agendar visita para el inmueble:
• Referencia: ${property.code}
• Título: ${property.title}
• Ubicación: ${property.city} (${property.sector})
• Precio: ${property.priceFormatted}
¿Me podrían enviar la ficha técnica y coordenadas?`
    );
    window.open(`https://wa.me/573104567890?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div 
      id={`property-card-${property.id}`}
      onClick={() => onOpenDetails(property)}
      className="group bg-white rounded-2xl border border-[#E8E3DC] hover:border-[#9C794D]/70 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
    >
      {/* Top Media Carousel */}
      <div className="relative aspect-[16/10] bg-[#1A211B] overflow-hidden select-none">
        
        {/* Main Image */}
        <img
          src={property.images[currentImageIndex]}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Top Badges Overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none">
          {/* City & Department Badge */}
          <div className="flex flex-col gap-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-[#1A211B]/90 text-[#E5C9A3] border border-white/15 shadow-md backdrop-blur-sm">
              <MapPin className="w-3 h-3 text-[#C8A77B]" />
              <span>{property.city}</span>
              <span className="text-stone-300 font-medium">({property.department})</span>
            </span>

            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-[#121413]/80 text-white border border-white/15 backdrop-blur-sm w-fit">
              {property.type}
            </span>
          </div>

          {/* Reference Code Badge */}
          <span className="px-2.5 py-1 rounded text-[11px] font-bold tracking-wider bg-[#9C794D] text-white shadow-md">
            {property.code}
          </span>
        </div>

        {/* Civil Engineering Verification Ribbon Badge */}
        {property.civilEngineeringVerified && (
          <div className="absolute bottom-3 left-3 right-3 pointer-events-none">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 text-[11px] font-bold shadow-lg backdrop-blur-md">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>✓ Verificación por Ingeniero Civil & Títulos</span>
            </div>
          </div>
        )}

        {/* Media Type Indicators (HD Video, Drone, 360) */}
        <div className="absolute top-3 right-3 mt-8 flex flex-col gap-1 items-end pointer-events-none">
          {property.hasVideoHD && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-950/80 text-white text-[10px] font-bold border border-slate-700 backdrop-blur-sm">
              <Video className="w-3 h-3 text-amber-400" />
              <span>Video HD</span>
            </span>
          )}
          {property.hasDroneView && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-950/80 text-white text-[10px] font-bold border border-slate-700 backdrop-blur-sm">
              <Compass className="w-3 h-3 text-sky-400" />
              <span>Dron 4K</span>
            </span>
          )}
          {property.hasVirtualTour && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-950/80 text-white text-[10px] font-bold border border-slate-700 backdrop-blur-sm">
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Tour 360°</span>
            </span>
          )}
        </div>

        {/* Image Navigation Controls (if multiple images) */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/70 text-white hover:bg-[#9C794D] flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 shadow-md cursor-pointer"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/70 text-white hover:bg-[#9C794D] flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 shadow-md cursor-pointer"
              aria-label="Siguiente imagen"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-2 right-3 flex items-center gap-1 bg-black/70 px-2 py-0.5 rounded-full pointer-events-none">
              {property.images.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    idx === currentImageIndex ? 'bg-[#E5C9A3] w-3' : 'bg-stone-400/60'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        
        {/* Title & Price Section */}
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <span className="text-xs font-semibold text-[#585D57] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#9C794D] shrink-0" />
              <span className="truncate">{property.sector}</span>
            </span>
            <span className="text-xs font-semibold text-[#7A5C36] bg-[#F8F5EE] px-2 py-0.5 rounded border border-[#E8E3DC] shrink-0">
              {property.transaction}
            </span>
          </div>

          <h3 className="font-serif-editorial text-lg font-normal text-[#1A211B] line-clamp-1 group-hover:text-[#9C794D] transition-colors">
            {property.title}
          </h3>

          <div className="mt-2 text-xl font-bold text-[#171716] flex items-baseline gap-1">
            <span>{property.priceFormatted}</span>
          </div>
        </div>

        {/* Key Technical Grid: Area, Topography, Bedrooms, etc. */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 py-2.5 px-3 bg-[#F8F5EE] rounded-xl border border-[#E8E3DC] text-xs">
          <div className="space-y-0.5">
            <span className="text-[10px] text-[#585D57] block font-medium uppercase">Área Total</span>
            <span className="font-bold text-[#171716] flex items-center gap-1">
              <Maximize2 className="w-3 h-3 text-[#9C794D]" />
              <span>{property.area.toLocaleString('es-CO')} m²</span>
            </span>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] text-[#585D57] block font-medium uppercase">Topografía</span>
            <span className="font-bold text-[#171716] flex items-center gap-1 truncate" title={property.topography}>
              <Layers className="w-3 h-3 text-[#9C794D] shrink-0" />
              <span className="truncate">{property.topography}</span>
            </span>
          </div>

          {property.builtArea ? (
            <div className="space-y-0.5">
              <span className="text-[10px] text-[#585D57] block font-medium uppercase">Construido</span>
              <span className="font-bold text-[#171716] flex items-center gap-1">
                <span>{property.builtArea} m²</span>
              </span>
            </div>
          ) : (
            <div className="space-y-0.5">
              <span className="text-[10px] text-[#585D57] block font-medium uppercase">Apto para</span>
              <span className="font-bold text-[#1B5E20] flex items-center gap-1">
                <span>Construir</span>
              </span>
            </div>
          )}
        </div>

        {/* Services & Infrastructure Feasibility Pills */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
            <span>Factibilidad de Servicios</span>
            <span className="text-emerald-600 text-[10px] font-bold">Verificado en Sitio</span>
          </div>
          <div className="flex flex-wrap gap-1.5 text-[11px]">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200" title={property.services.water}>
              <Droplets className="w-3 h-3 text-blue-500" />
              <span className="truncate max-w-[120px]">{property.services.water.split('+')[0]}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200" title={property.services.power}>
              <Zap className="w-3 h-3 text-amber-500" />
              <span className="truncate max-w-[120px]">Energía Activa</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200" title={property.services.access}>
              <Car className="w-3 h-3 text-emerald-600" />
              <span className="truncate max-w-[120px]">{property.services.access.split('+')[0]}</span>
            </span>
          </div>
        </div>

        {/* Engineer Note Excerpt */}
        <div className="p-2.5 bg-[#1A211B] text-[#F8F5EE] rounded-lg text-[11px] border border-[#2C382E] flex items-start gap-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#E5C9A3] shrink-0 mt-0.5" />
          <p className="line-clamp-2 text-stone-300 italic">
            "{property.engineerNotes}"
          </p>
        </div>

        {/* Action Buttons: Ficha Técnica + Direct WhatsApp */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E8E3DC]">
          <button
            id={`btn-ficha-${property.id}`}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(property);
            }}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#F8F5EE] hover:bg-[#E9DFD1] text-[#1A211B] border border-[#D4CDC2] text-xs font-semibold transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#9C794D]" />
            <span>Ficha Técnica</span>
          </button>

          <button
            id={`btn-whatsapp-${property.id}`}
            type="button"
            onClick={handleWhatsAppInquiry}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#9C794D] hover:bg-[#B08A5A] text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Consultar</span>
          </button>
        </div>

      </div>
    </div>
  );
};
