import React, { useState } from 'react';
import { Property } from '../types';
import { 
  X, 
  MapPin, 
  ShieldCheck, 
  Maximize2, 
  CheckCircle2, 
  Droplets, 
  Zap, 
  Flame, 
  Car, 
  Wifi, 
  FileCheck, 
  HardHat, 
  Building2, 
  MessageCircle, 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Calculator, 
  Info,
  DollarSign,
  Share2,
  Compass,
  AlertCircle
} from 'lucide-react';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({
  property,
  onClose,
}) => {
  if (!property) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'ingenieria' | 'financiero' | 'descripcion'>('ingenieria');
  
  // Financial calculator state
  const [downPaymentPercent, setDownPaymentPercent] = useState(30);
  const [loanTermYears, setLoanTermYears] = useState(15);
  const interestRateYearly = 0.135; // 13.5% EA standard Colombian mortgage rate

  const propertyPrice = property.price;
  const downPayment = (propertyPrice * downPaymentPercent) / 100;
  const loanAmount = propertyPrice - downPayment;
  const monthlyRate = Math.pow(1 + interestRateYearly, 1 / 12) - 1;
  const totalMonths = loanTermYears * 12;
  const estimatedMonthlyPayment = loanAmount > 0
    ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1)
    : 0;

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      `¡Hola HABITALL! Solicito ficha técnica completa y certificado de tradición para el inmueble:
• Referencia: ${property.code}
• Título: ${property.title}
• Ciudad: ${property.city} - Sector: ${property.sector}
• Valor: ${property.priceFormatted}
Deseo agendar visita técnica en terreno.`
    );
    window.open(`https://wa.me/573104567890?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div 
      id="property-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-6 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header bar */}
        <div className="flex items-center justify-between px-5 py-4 bg-slate-950 text-white border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-amber-500 text-slate-950 font-black text-xs">
              {property.code}
            </span>
            <div className="flex flex-col">
              <h2 className="text-base sm:text-lg font-bold text-white font-heading truncate max-w-md sm:max-w-xl">
                {property.title}
              </h2>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-amber-500" />
                <span>{property.sector}, {property.city} ({property.department})</span>
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Cerrar ventana"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-5 space-y-6">
          
          {/* Main Gallery Section */}
          <div className="space-y-3">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] bg-slate-900 rounded-xl overflow-hidden shadow-inner">
              <img
                src={property.images[activeImageIndex]}
                alt={property.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />

              {property.images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/80 text-white hover:bg-amber-500 hover:text-slate-950 flex items-center justify-center transition-colors shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev + 1) % property.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/80 text-white hover:bg-amber-500 hover:text-slate-950 flex items-center justify-center transition-colors shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Badges on image */}
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="px-3 py-1 rounded-md bg-slate-950/90 text-amber-400 font-bold text-xs border border-slate-800">
                  {property.type}
                </span>
                <span className="px-3 py-1 rounded-md bg-emerald-900/90 text-emerald-300 font-bold text-xs border border-emerald-500/50">
                  {property.legalStatus}
                </span>
              </div>
            </div>

            {/* Thumbnail selector */}
            {property.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {property.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                      idx === activeImageIndex ? 'border-amber-500 scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-slate-900 text-white rounded-xl border border-slate-800">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Precio de Inversión</span>
              <span className="text-xl sm:text-2xl font-black text-amber-400 font-heading">
                {property.priceFormatted}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Área de Lote</span>
              <span className="text-base sm:text-lg font-bold text-white flex items-center gap-1">
                <Maximize2 className="w-4 h-4 text-amber-400" />
                <span>{property.area.toLocaleString('es-CO')} m²</span>
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Topografía</span>
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                {property.topography}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Auditoría Técnica</span>
              <span className="text-xs sm:text-sm font-semibold text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Aprobada 100%</span>
              </span>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="flex border-b border-slate-200 gap-4 text-sm font-bold">
            <button
              onClick={() => setActiveTab('ingenieria')}
              className={`pb-3 border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'ingenieria'
                  ? 'border-amber-500 text-slate-950'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <HardHat className="w-4 h-4 text-amber-500" />
              <span>Ficha Técnica de Ingeniería Civil & Jurídica</span>
            </button>
            <button
              onClick={() => setActiveTab('descripcion')}
              className={`pb-3 border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'descripcion'
                  ? 'border-amber-500 text-slate-950'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <FileCheck className="w-4 h-4 text-amber-500" />
              <span>Detalles & Entorno</span>
            </button>
            <button
              onClick={() => setActiveTab('financiero')}
              className={`pb-3 border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'financiero'
                  ? 'border-amber-500 text-slate-950'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <Calculator className="w-4 h-4 text-amber-500" />
              <span>Simulador Hipotecario</span>
            </button>
          </div>

          {/* Tab 1: Engineering & Legal Dossier */}
          {activeTab === 'ingenieria' && (
            <div className="space-y-5">
              
              {/* Engineer Official Stamp Box */}
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 font-bold">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Dictamen Técnico de Ingeniería Civil
                    </h4>
                    <p className="text-xs text-slate-600">
                      Auditado por: <strong className="text-slate-900">{property.civilEngineerName}</strong> • {property.engineeringVerificationDate}
                    </p>
                  </div>
                </div>

                <div className="px-3 py-1 rounded bg-emerald-600 text-white text-xs font-bold shrink-0">
                  Concepto: VIABLE PARA CONSTRUIR
                </div>
              </div>

              {/* Technical Grid: Suelos, POT, Cimentación */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Soil & Foundation Box */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-amber-500" />
                    <span>Estudio de Suelos & Cimentación</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {property.soilStudySummary}
                  </p>
                  <div className="pt-2 border-t border-slate-200/80 text-[11px] text-slate-500">
                    <strong>Norma técnica:</strong> Diseño estructural aplicable bajo NSR-10 (Sismoresistencia Colombia).
                  </div>
                </div>

                {/* Urban Planning & Legal Box */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-emerald-600" />
                    <span>Norma Urbanística (POT) & Títulos</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong>Zonificación POT:</strong> {property.potZoning}
                  </p>
                  <p className="text-xs text-slate-600">
                    <strong>Estado Jurídico:</strong> {property.legalStatus} (Sin afectación vial, sin falsa tradición).
                  </p>
                </div>

              </div>

              {/* Public Services Feasibility Checklist */}
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Factibilidad y Disponibilidad de Servicios en Sitio
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50">
                    <Droplets className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-800 block">Suministro de Agua:</strong>
                      <span className="text-slate-600">{property.services.water}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50">
                    <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-800 block">Red de Energía Eléctrica:</strong>
                      <span className="text-slate-600">{property.services.power}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50">
                    <Flame className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-800 block">Gas Domiciliario:</strong>
                      <span className="text-slate-600">{property.services.gas}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50">
                    <Car className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-800 block">Acceso Vial:</strong>
                      <span className="text-slate-600">{property.services.access}</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Tab 2: Description & Highlights */}
          {activeTab === 'descripcion' && (
            <div className="space-y-4">
              <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p>{property.description}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Puntos Destacados del Inmueble
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {property.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200/70">
                      <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Condiciones Climáticas & Bioclimáticas:</strong> {property.climateDetails}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Mortgage & Credit Simulator */}
          {activeTab === 'financiero' && (
            <div className="space-y-5 p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 font-heading">
                    Simulador de Crédito Hipotecario / Constructor
                  </h4>
                  <p className="text-xs text-slate-500">
                    Bancos aliados: Bancolombia, Davivienda, Banco de Bogotá y FNA en Yopal y Villavicencio.
                  </p>
                </div>
                <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                  Tasa est: 13.5% E.A.
                </span>
              </div>

              {/* Slider for Down Payment */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Cuota Inicial ({downPaymentPercent}%):</span>
                  <span className="text-amber-600 font-bold">
                    $ {Math.round(downPayment).toLocaleString('es-CO')} COP
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="70"
                  step="5"
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              {/* Slider for Term */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Plazo de Financiación:</span>
                  <span className="text-slate-900 font-bold">{loanTermYears} Años ({loanTermYears * 12} meses)</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="25"
                  step="5"
                  value={loanTermYears}
                  onChange={(e) => setLoanTermYears(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              {/* Result Summary Box */}
              <div className="p-4 bg-slate-900 text-white rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Cuota Mensual Estimada (Capital + Intereses)
                  </span>
                  <span className="text-2xl font-black text-amber-400 font-heading">
                    $ {Math.round(estimatedMonthlyPayment).toLocaleString('es-CO')} COP / mes
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    Monto a financiar: $ {Math.round(loanAmount).toLocaleString('es-CO')} COP
                  </span>
                </div>

                <button
                  onClick={handleWhatsAppContact}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg shadow-md transition-colors"
                >
                  Solicitar Pre-aprobación
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 bg-slate-100 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-600 text-center sm:text-left">
            ¿Deseas visitar este inmueble con un Ingeniero Civil de HABITALL?
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-bold"
            >
              Cerrar
            </button>
            <button
              onClick={handleWhatsAppContact}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-lg shadow-amber-500/20 transition-transform active:scale-95 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>Contactar por WhatsApp</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
