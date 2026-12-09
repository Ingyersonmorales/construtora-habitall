import React, { useState, useEffect } from 'react';
import { City, QuoteRequest } from '../types';
import { saveQuote } from '../lib/supabase';
import { sanitizeInput, validateColombianPhone, isHoneypotTriggered, checkRateLimit } from '../lib/security';
import { 
  Calculator, 
  HardHat, 
  Building2, 
  Hammer, 
  FileCheck, 
  Compass, 
  MapPin, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  MessageCircle, 
  Droplets, 
  Zap, 
  Sun, 
  Flame, 
  ShieldCheck,
  Check,
  RefreshCw,
  Printer,
  ChevronRight
} from 'lucide-react';

interface CostCalculatorProps {
  initialServiceId?: string;
  defaultCity?: City;
  onCloseModal?: () => void;
}

export const CostCalculator: React.FC<CostCalculatorProps> = ({
  initialServiceId = 'obra-nueva',
  defaultCity = 'Yopal',
  onCloseModal,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [serviceType, setServiceType] = useState<string>(initialServiceId);
  const [city, setCity] = useState<string>(defaultCity === 'Todos' ? 'Yopal' : defaultCity);
  const [sector, setSector] = useState<string>('');
  const [topography, setTopography] = useState<'Terreno Plano' | 'Terreno Inclinado / Ondulado' | 'Requiere Relleno / Nivelación'>('Terreno Plano');
  
  // Area and finishes
  const [areaM2, setAreaM2] = useState<number>(180);
  const [finishQuality, setFinishQuality] = useState<'Económico Funcional' | 'Bioclimático Llanero' | 'Premium Arquitectónico'>('Bioclimático Llanero');
  
  // Add-ons
  const [addPool, setAddPool] = useState<boolean>(false);
  const [addKiosk, setAddKiosk] = useState<boolean>(false);
  const [addSolar, setAddSolar] = useState<boolean>(false);
  const [addFence, setAddFence] = useState<boolean>(false);

  // Client Details & Visit Scheduling
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [visitDate, setVisitDate] = useState<string>('');
  const [visitTime, setVisitTime] = useState<string>('09:00 AM');
  const [engineerPreference, setEngineerPreference] = useState<string>('Cualquier Ingeniero Disponible');
  const [notes, setNotes] = useState<string>('');

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [generatedQuoteCode, setGeneratedQuoteCode] = useState<string>('');
  const [showProformaModal, setShowProformaModal] = useState<boolean>(false);
  const [honeypot, setHoneypot] = useState<string>('');
  const [securityError, setSecurityError] = useState<string | null>(null);
  const [acceptedDataPolicy, setAcceptedDataPolicy] = useState<boolean>(false);

  // Base pricing logic per m² in Colombian Pesos
  const getBaseRatePerM2 = () => {
    let rate = 0;
    if (serviceType === 'obra-nueva') {
      if (finishQuality === 'Económico Funcional') rate = 1850000;
      else if (finishQuality === 'Bioclimático Llanero') rate = 2450000;
      else rate = 3200000;
    } else if (serviceType === 'remodelaciones') {
      if (finishQuality === 'Económico Funcional') rate = 950000;
      else if (finishQuality === 'Bioclimático Llanero') rate = 1450000;
      else rate = 2100000;
    } else if (serviceType === 'licencias-curaduria') {
      return 3500000; // Flat fee base + minor area scale
    } else if (serviceType === 'topografia-legal') {
      return 1500000; // Flat base
    } else {
      rate = 2200000;
    }
    return rate;
  };

  // Topography adjustment factor
  const getTopographyFactor = () => {
    if (topography === 'Terreno Plano') return 1.0;
    if (topography === 'Terreno Inclinado / Ondulado') return 1.08;
    return 1.15;
  };

  // Calculate totals
  const calculateEstimate = () => {
    if (serviceType === 'licencias-curaduria') {
      return 3500000 + (areaM2 * 8000);
    }
    if (serviceType === 'topografia-legal') {
      return 1200000 + (areaM2 > 2000 ? (areaM2 / 1000) * 150000 : 0);
    }

    const baseCost = areaM2 * getBaseRatePerM2() * getTopographyFactor();
    let addOnsTotal = 0;
    if (addPool) addOnsTotal += 48000000;
    if (addKiosk) addOnsTotal += 28000000;
    if (addSolar) addOnsTotal += 22000000;
    if (addFence) addOnsTotal += 14000000;

    return Math.round(baseCost + addOnsTotal);
  };

  const totalEstimateCop = calculateEstimate();

  // Breakdown percentages
  const structuralCost = Math.round(totalEstimateCop * 0.40);
  const masonryCost = Math.round(totalEstimateCop * 0.25);
  const finishesCost = Math.round(totalEstimateCop * 0.25);
  const managementAndPermits = Math.round(totalEstimateCop * 0.10);

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleFinishAndSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityError(null);

    // 1. Honeypot check
    if (isHoneypotTriggered(honeypot)) {
      console.warn('Bot detected by honeypot.');
      setIsSubmitted(true);
      return;
    }

    // 2. Rate limit check
    const rate = checkRateLimit('quote_submit', 3, 60);
    if (!rate.allowed) {
      setSecurityError(`Por seguridad, espera ${rate.remainingSeconds} segundos antes de solicitar otra cotización.`);
      return;
    }

    // 3. Colombian phone validation
    const phoneCheck = validateColombianPhone(phone);
    if (!phoneCheck.isValid) {
      setSecurityError(phoneCheck.error || 'Por favor ingresa un número de WhatsApp válido.');
      return;
    }

    // 4. Habeas Data consent check (Ley 1581 de 2012)
    if (!acceptedDataPolicy) {
      setSecurityError('Debes autorizar el tratamiento de datos personales (Ley 1581 de 2012) para continuar.');
      return;
    }

    const saved = await saveQuote({
      serviceType,
      city: city as any,
      sector: sanitizeInput(sector) || 'Sector Llanos',
      areaM2,
      finishQuality: finishQuality as any,
      topography: topography as any,
      fullName: sanitizeInput(fullName),
      phone: phoneCheck.cleanPhone,
      email: email ? sanitizeInput(email) : undefined,
      preferredDate: visitDate,
      notes: sanitizeInput(notes),
      estimatedTotalCop: totalEstimateCop
    });
    if (!saved.success) {
      setSecurityError(saved.error || 'No se pudo enviar la cotización. Intenta nuevamente.');
      return;
    }

    setIsSubmitted(true);
    if (saved.quoteCode) {
      setGeneratedQuoteCode(saved.quoteCode);
    }

    const serviceName = 
      serviceType === 'obra-nueva' ? 'Obra Nueva Llave en Mano' :
      serviceType === 'remodelaciones' ? 'Remodelación / Ampliación' :
      serviceType === 'licencias-curaduria' ? 'Licencia de Curaduría' :
      'Topografía Dron & Estudio Legal';

    const addOnsList = [
      addPool ? '• Piscina estructural' : '',
      addKiosk ? '• Kiosko / BBQ Llanero' : '',
      addSolar ? '• Paneles Solares 4kW' : '',
      addFence ? '• Cerramiento perimetral' : '',
    ].filter(Boolean).join('\n');

    const whatsappMessage = encodeURIComponent(
      `¡Hola HABITALL Ingeniería! He generado una cotización y agendamiento de visita técnica desde la web:
      
📋 DATOS DEL PROYECTO:
• Servicio: ${serviceName}
• Ciudad: ${city} ${sector ? `(Sector: ${sector})` : ''}
• Área Estimada: ${areaM2} m²
• Nivel de Acabado: ${finishQuality}
• Topografía: ${topography}
${addOnsList ? `• Adicionales:\n${addOnsList}\n` : ''}
💰 ESTIMACIÓN TOTAL: $ ${totalEstimateCop.toLocaleString('es-CO')} COP

👷 SOLICITUD DE VISITA TÉCNICA:
• Cliente: ${fullName || 'Cliente Interesado'}
• Teléfono: ${phone || 'Por definir'}
• Fecha Preferida: ${visitDate || 'A coordinar'} - ${visitTime}
• Ingeniero: ${engineerPreference}
${notes ? `• Notas: ${notes}` : ''}

Por favor confirmar disponibilidad del Ingeniero para la visita.`
    );

    // Open WhatsApp
    window.open(`https://wa.me/573104567890?text=${whatsappMessage}`, '_blank', 'noopener,noreferrer');
  };

  const resetForm = () => {
    setCurrentStep(1);
    setIsSubmitted(false);
    setFullName('');
    setPhone('');
    setEmail('');
    setVisitDate('');
  };

  return (
    <section id="cotizador" className="py-16 md:py-24 bg-slate-900 text-white relative bg-blueprint overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
            <Calculator className="w-3.5 h-3.5 text-amber-400" />
            <span>Simulador de Presupuesto & Visita Técnica</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Calculadora de Construcción en m² (Yopal & Villavicencio)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            Configura tu proyecto en 5 pasos. Conoce el valor aproximado de obra sismorresistente NSR-10 y agenda visita técnica con un Ingeniero Civil en tu predio.
          </p>
        </div>

        {/* Wizard Progress Stepper */}
        <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 backdrop-blur-sm">
          <div className="flex items-center justify-between relative">
            
            {/* Step Progress Line */}
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-0.5 bg-slate-800 z-0">
              <div 
                className="h-full bg-amber-500 transition-all duration-300"
                style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
              />
            </div>

            {[
              { num: 1, label: 'Servicio' },
              { num: 2, label: 'Ubicación' },
              { num: 3, label: 'Área & Acabado' },
              { num: 4, label: 'Presupuesto' },
              { num: 5, label: 'Agendar Visita' },
            ].map((step) => {
              const isCompleted = currentStep > step.num;
              const isCurrent = currentStep === step.num;
              return (
                <div 
                  key={step.num} 
                  className="flex flex-col items-center gap-1.5 relative z-10 cursor-pointer"
                  onClick={() => {
                    if (step.num < currentStep || isSubmitted) {
                      setCurrentStep(step.num);
                    }
                  }}
                >
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all ${
                    isCompleted 
                      ? 'bg-amber-500 text-slate-950 ring-4 ring-amber-500/20' 
                      : isCurrent 
                        ? 'bg-amber-500 text-slate-950 ring-4 ring-amber-500/40 font-black' 
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}>
                    {isCompleted ? <Check className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]" /> : step.num}
                  </div>
                  <span className={`text-[10px] sm:text-xs font-semibold hidden md:block ${
                    isCurrent ? 'text-amber-400 font-bold' : 'text-slate-400'
                  }`}>
                    {step.label}
                  </span>
                </div>
              );
            })}

          </div>
        </div>

        {/* Main Wizard Form Container */}
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-5 sm:p-8 shadow-2xl">
          
          {/* STEP 1: Select Service */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
                  Paso 1: ¿Qué tipo de proyecto deseas realizar?
                </h3>
                <p className="text-xs text-slate-400">
                  Selecciona la tipología para calibrar las tablas de costos de ingeniería.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    id: 'obra-nueva',
                    title: 'Obra Nueva Llave en Mano',
                    desc: 'Construcción integral de casa campestre, quinta o residencia desde cimientos hasta acabados.',
                    icon: Building2,
                    tag: 'Más popular',
                  },
                  {
                    id: 'remodelaciones',
                    title: 'Remodelación & Ampliación',
                    desc: 'Adecuación de fincas, modernización de espacios, quioscos y piscinas.',
                    icon: Hammer,
                    tag: 'Revalorización',
                  },
                  {
                    id: 'licencias-curaduria',
                    title: 'Licencia de Curaduría & Planos',
                    desc: 'Estudios de suelos, memorias de cálculo NSR-10 y radicación en curadurías de Yopal y Villavicencio.',
                    icon: FileCheck,
                    tag: '100% Legal',
                  },
                  {
                    id: 'topografia-legal',
                    title: 'Topografía Dron & Estudio Legal',
                    desc: 'Vuelo con dron RTK, curvas de nivel y verificación jurídica de linderos e historial notarial.',
                    icon: Compass,
                    tag: 'Seguridad',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = serviceType === item.id;
                  return (
                    <div
                      key={item.id}
                      id={`calc-service-${item.id}`}
                      onClick={() => setServiceType(item.id)}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-slate-900 border-amber-500 shadow-lg shadow-amber-500/10'
                          : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-amber-400'}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-amber-400 border border-slate-700">
                          {item.tag}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white font-heading">
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: Location & Terrain */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
                  Paso 2: Ubicación y Condiciones del Terreno
                </h3>
                <p className="text-xs text-slate-400">
                  La topografía y la ciudad influyen en el costo de transporte de agregados y cálculo de cimientos.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* City */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" />
                    <span>Municipio / Ciudad</span>
                  </label>
                  <select
                    id="calc-city-select"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-amber-500 font-semibold"
                  >
                    <option value="Yopal">Yopal (Casanare)</option>
                    <option value="Villavicencio">Villavicencio (Meta)</option>
                    <option value="Restrepo">Restrepo (Meta)</option>
                    <option value="Aguazul">Aguazul (Casanare)</option>
                    <option value="Tauramena">Tauramena (Casanare)</option>
                    <option value="Cumaral">Cumaral (Meta)</option>
                    <option value="Otro">Otro municipio en los Llanos</option>
                  </select>
                </div>

                {/* Sector / Vereda */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <span>Vereda / Sector / Condominio</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Sirivana, Morichal, Vanguardia, El Buque..."
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                </div>

              </div>

              {/* Topography selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-amber-500" />
                  <span>Topografía del Lote</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'Terreno Plano', title: 'Terreno Plano (0% - 3%)', desc: 'Suelo aluvial nivelado. Cimentación estándar.' },
                    { id: 'Terreno Inclinado / Ondulado', title: 'Ondulado / Ladera (3% - 15%)', desc: 'Requiere terraceo y muros de gavión/contención.' },
                    { id: 'Requiere Relleno / Nivelación', title: 'Nivelación / Relleno Especial', desc: 'Zona baja que necesita pedraplén o recebo compactado.' },
                  ].map((top) => (
                    <div
                      key={top.id}
                      onClick={() => setTopography(top.id as any)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                        topography === top.id
                          ? 'bg-slate-900 border-amber-500 text-white'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-xs font-bold block mb-1 text-white">{top.title}</span>
                      <span className="text-[11px] text-slate-400">{top.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Area m² and Finish Quality */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
                  Paso 3: Metros Cuadrados (m²) y Nivel de Acabados
                </h3>
                <p className="text-xs text-slate-400">
                  Ajusta el área de construcción y los estándares bioclimáticos deseados.
                </p>
              </div>

              {/* Area Slider */}
              <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Área Total de Construcción:
                  </span>
                  <span className="text-2xl font-black text-amber-400 font-heading">
                    {areaM2} m²
                  </span>
                </div>

                <input
                  type="range"
                  min="30"
                  max="800"
                  step="10"
                  value={areaM2}
                  onChange={(e) => setAreaM2(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="text-[11px] text-slate-400 font-medium mr-1">Preajustes rápidos:</span>
                  {[60, 120, 180, 250, 350, 500].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAreaM2(preset)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                        areaM2 === preset
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {preset} m²
                    </button>
                  ))}
                </div>
              </div>

              {/* Finish Quality Tier Cards */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Estándar de Acabados & Aislamiento Bioclimático
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      id: 'Económico Funcional',
                      title: 'Estándar Funcional',
                      rate: '$ 1.850.000 / m²',
                      desc: 'Pisos en porcelanato nacional, ventanería aluminio natural, cubierta tradicional teja de fibrocemento.',
                    },
                    {
                      id: 'Bioclimático Llanero',
                      title: 'Bioclimático Llanero',
                      rate: '$ 2.450.000 / m²',
                      desc: 'Techos altos con aislamiento termoacústico, ventilación cruzada, mesones en granito y carpintería fina.',
                      recommended: true,
                    },
                    {
                      id: 'Premium Arquitectónico',
                      title: 'Premium Luxury',
                      rate: '$ 3.200.000 / m²',
                      desc: 'Acabados en cuarzo y mármol, ventanería termo-acústica serie europea, iluminación domótica y baños de lujo.',
                    },
                  ].map((tier) => (
                    <div
                      key={tier.id}
                      onClick={() => setFinishQuality(tier.id as any)}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                        finishQuality === tier.id
                          ? 'bg-slate-900 border-amber-500 shadow-md'
                          : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {tier.recommended && (
                        <span className="absolute -top-2.5 right-3 text-[10px] font-black uppercase bg-amber-500 text-slate-950 px-2 py-0.5 rounded shadow">
                          Recomendado en Llano
                        </span>
                      )}
                      <h4 className="text-sm font-bold text-white mb-0.5">{tier.title}</h4>
                      <span className="text-xs font-extrabold text-amber-400 block mb-2">{tier.rate}</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{tier.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Optional Add-ons */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Módulos Opcionales Campestres
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={addPool}
                        onChange={(e) => setAddPool(e.target.checked)}
                        className="w-4 h-4 rounded text-amber-500 bg-slate-950 border-slate-700"
                      />
                      <span className="text-xs font-semibold text-slate-200">Piscina en concreto 8x4m + Equipo</span>
                    </div>
                    <span className="text-xs font-bold text-amber-400">+$ 48M</span>
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={addKiosk}
                        onChange={(e) => setAddKiosk(e.target.checked)}
                        className="w-4 h-4 rounded text-amber-500 bg-slate-950 border-slate-700"
                      />
                      <span className="text-xs font-semibold text-slate-200">Kiosko Tradicional & Asador Llanero</span>
                    </div>
                    <span className="text-xs font-bold text-amber-400">+$ 28M</span>
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={addSolar}
                        onChange={(e) => setAddSolar(e.target.checked)}
                        className="w-4 h-4 rounded text-amber-500 bg-slate-950 border-slate-700"
                      />
                      <span className="text-xs font-semibold text-slate-200">Sistema Solar Fotovoltaico 4kW</span>
                    </div>
                    <span className="text-xs font-bold text-amber-400">+$ 22M</span>
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={addFence}
                        onChange={(e) => setAddFence(e.target.checked)}
                        className="w-4 h-4 rounded text-amber-500 bg-slate-950 border-slate-700"
                      />
                      <span className="text-xs font-semibold text-slate-200">Cerramiento Perimetral en Malla</span>
                    </div>
                    <span className="text-xs font-bold text-amber-400">+$ 14M</span>
                  </label>
                </div>
              </div>

            </div>
          )}

          {/* STEP 4: Budget Breakdown & Engineering Analysis */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
                  Paso 4: Presupuesto Estimado & Desglose de Rubros
                </h3>
                <p className="text-xs text-slate-400">
                  Cálculo referencial bajo normas NSR-10 y rendimientos de mano de obra en los Llanos Orientales.
                </p>
              </div>

              {/* Big Grand Total Box */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-amber-500/50 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left space-y-1">
                  <span className="text-xs uppercase tracking-widest font-extrabold text-amber-400 block">
                    Presupuesto Global Estimado
                  </span>
                  <div className="text-3xl sm:text-4xl font-black text-white font-heading">
                    $ {totalEstimateCop.toLocaleString('es-CO')} <span className="text-lg text-amber-400">COP</span>
                  </div>
                  <span className="text-xs text-slate-400 block">
                    Para {areaM2} m² en {city} ({finishQuality})
                  </span>
                </div>

                <div className="text-center sm:text-right">
                  <span className="text-[11px] text-emerald-400 font-bold bg-emerald-950/80 border border-emerald-500/40 px-3 py-1 rounded-full inline-block">
                    ✓ Incluye Dirección de Obra & Póliza
                  </span>
                </div>
              </div>

              {/* Itemized Breakdown Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-300">1. Cimentación & Estructura NSR-10 (40%)</span>
                    <span className="text-amber-400">$ {structuralCost.toLocaleString('es-CO')}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Zapatas, vigas de amarre, columnas en concreto de 3000 PSI y cubierta.</p>
                </div>

                <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-300">2. Mampostería & Redes RETIE (25%)</span>
                    <span className="text-amber-400">$ {masonryCost.toLocaleString('es-CO')}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Muros, pañetes, instalaciones hidrosanitarias y cuadro de cargas eléctrico.</p>
                </div>

                <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-300">3. Acabados, Ventanería & Baños (25%)</span>
                    <span className="text-amber-400">$ {finishesCost.toLocaleString('es-CO')}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Pisos, enchapes, carpintería en madera, cocina integral y pintura lavable.</p>
                </div>

                <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-300">4. Dirección de Obra & Pólizas (10%)</span>
                    <span className="text-amber-400">$ {managementAndPermits.toLocaleString('es-CO')}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Honorarios de Ingeniero Residente, seguridad social y pólizas de estabilidad.</p>
                </div>
              </div>

              {/* Callout to Step 5 */}
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 font-bold">
                  <HardHat className="w-6 h-6" />
                </div>
                <div className="text-xs text-slate-300">
                  <strong className="text-white block font-bold">Siguiente paso: Visita técnica en tu predio</strong>
                  Un Ingeniero Civil de HABITALL inspeccionará el suelo, medirá los niveles del terreno y ajustará el presupuesto definitivo sin costo inicial.
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Schedule Technical Visit & Client Details */}
          {currentStep === 5 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {!isSubmitted ? (
                <form onSubmit={handleFinishAndSend} className="space-y-5">
                  
                  {/* Invisible Honeypot Field */}
                  <input
                    type="text"
                    name="hp_company_field"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden opacity-0 absolute -z-50 pointer-events-none"
                    aria-hidden="true"
                  />

                  {securityError && (
                    <div className="p-3 bg-red-500/15 border border-red-500/30 rounded-xl text-red-300 text-xs flex items-center gap-2">
                      <span>⚠️ {securityError}</span>
                    </div>
                  )}
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
                      Paso 5: Agendar Visita Técnica en Terreno con Ingeniero
                    </h3>
                    <p className="text-xs text-slate-400">
                      Ingresa tus datos de contacto para asignar el profesional y coordinar la cita en Yopal o Villavicencio.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-amber-500" />
                        <span>Nombre Completo *</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Ing. Jorge Suárez"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    {/* Phone / WhatsApp */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-amber-500" />
                        <span>Teléfono / WhatsApp *</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Ej: 310 456 7890"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-amber-500" />
                        <span>Correo Electrónico</span>
                      </label>
                      <input
                        type="email"
                        placeholder="ejemplo@correo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    {/* Preferred Date */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-amber-500" />
                        <span>Fecha Tentativa de Visita</span>
                      </label>
                      <input
                        type="date"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  {/* Engineer Selection & Notes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        Ingeniero Asignado (Sede Llanos)
                      </label>
                      <select
                        value={engineerPreference}
                        onChange={(e) => setEngineerPreference(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-amber-500"
                      >
                        <option value="Ing. Carlos E. Moreno (Sede Yopal - Casanare)">Ing. Carlos E. Moreno (Sede Yopal - Casanare)</option>
                        <option value="Ing. Laura M. Cárdenas (Sede Villavicencio - Meta)">Ing. Laura M. Cárdenas (Sede Villavicencio - Meta)</option>
                        <option value="Cualquier Ingeniero Disponible">Cualquier Ingeniero Disponible (Más rápido)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        Observaciones Adicionales
                      </label>
                      <input
                        type="text"
                        maxLength={500}
                        placeholder="Ej: Tengo escritura, el lote tiene pozo de agua..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  {/* Ley 1581 de 2012 / Habeas Data Authorization */}
                  <div className="flex items-start gap-2.5 p-3 bg-slate-900/70 rounded-xl border border-slate-800">
                    <input
                      type="checkbox"
                      id="chk-quote-habeas"
                      required
                      checked={acceptedDataPolicy}
                      onChange={(e) => setAcceptedDataPolicy(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded text-amber-500 bg-slate-800 border-slate-700 focus:ring-amber-500 cursor-pointer"
                    />
                    <label htmlFor="chk-quote-habeas" className="text-[11px] sm:text-xs text-slate-300 leading-relaxed cursor-pointer">
                      Autorizo de manera previa, expresa e informada el tratamiento de mis datos personales conforme a la <strong>Ley 1581 de 2012</strong> (Política de Tratamiento de Datos Personales de HABITALL). *
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3">
                    <button
                      id="btn-confirm-visit"
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm sm:text-base shadow-2xl shadow-amber-500/30 transition-all transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5 fill-slate-950" />
                      <span>Confirmar y Enviar Solicitud a WhatsApp de Ingenieros</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Success Screen */
                <div className="text-center py-8 space-y-5">
                  <div className="w-16 h-16 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                    <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-extrabold text-white font-heading">
                      ¡Cotización Generada & Solicitud Registrada!
                    </h4>
                    <p className="text-sm text-slate-300 max-w-md mx-auto">
                      Se ha preparado la orden de visita técnica para <strong>{fullName || 'Cliente'}</strong> en {city}. Nuestro equipo de ingenieros te contactará por WhatsApp para coordinar la hora exacta.
                    </p>
                  </div>

                  <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 max-w-lg mx-auto text-left text-xs space-y-2">
                    <div className="flex justify-between border-b border-slate-800 pb-1.5">
                      <span className="text-slate-400">Total Estimado de Obra:</span>
                      <strong className="text-amber-400 font-bold">$ {totalEstimateCop.toLocaleString('es-CO')} COP</strong>
                    </div>
                    <div className="flex justify-between border-b border-slate-800 pb-1.5">
                      <span className="text-slate-400">Área Proyectada:</span>
                      <strong className="text-white">{areaM2} m² ({finishQuality})</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Sede a Cargo:</span>
                      <strong className="text-white">{city} ({engineerPreference})</strong>
                    </div>
                  </div>

                  <div className="flex justify-center gap-3 pt-2">
                    <button
                      onClick={resetForm}
                      className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Calcular otro proyecto</span>
                    </button>

                    <button
                      onClick={() => setShowProformaModal(true)}
                      className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold flex items-center gap-2"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Ver Proforma & Descargar PDF</span>
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* Stepper Navigation Buttons */}
          {!isSubmitted && (
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-800">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentStep === 1}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  currentStep === 1
                    ? 'text-slate-600 opacity-50 cursor-not-allowed'
                    : 'text-slate-300 bg-slate-900 hover:bg-slate-800'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              <div className="text-xs text-slate-500 font-semibold">
                Paso {currentStep} de 5
              </div>

              {currentStep < 5 ? (
                <button
                  type="button"
                  id={`calc-btn-next-step-${currentStep}`}
                  onClick={handleNext}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 transition-transform active:scale-95 cursor-pointer"
                >
                  <span>Siguiente Paso</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div />
              )}
            </div>
          )}

        </div>

      </div>

      {/* Proforma Modal */}
      {showProformaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/85 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="font-extrabold text-lg text-white">HABITALL INGENIERÍA</h3>
                <p className="text-xs text-slate-400">Proforma Técnica de Cotización Llanos Orientales</p>
              </div>
              <button 
                onClick={() => setShowProformaModal(false)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2 text-xs bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
              <div className="flex justify-between"><span className="text-slate-400">Código:</span><span className="font-mono font-bold text-amber-400">{generatedQuoteCode || 'COT-HAB-2026-ONLINE'}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Cliente:</span><span className="font-bold text-white">{fullName || 'Cliente Interesado'} ({phone || 'WhatsApp'})</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Ubicación:</span><span>{city} {sector ? ' - ' + sector : ''}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Área:</span><span>{areaM2} m² ({finishQuality})</span></div>
              <div className="flex justify-between pt-2 border-t border-slate-800 text-sm font-bold text-amber-400">
                <span>TOTAL ESTIMADO:</span>
                <span>$ {totalEstimateCop.toLocaleString('es-CO')} COP</span>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button 
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                Imprimir / Guardar en PDF
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
