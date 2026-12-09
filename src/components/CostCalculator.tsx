import React, { useState, useEffect } from 'react';
import { City, QuoteRequest } from '../types';
import { saveQuote } from '../lib/supabase';
import { sanitizeInput, validateColombianPhone, isHoneypotTriggered, checkRateLimit } from '../lib/security';
import { TurnstileWidget } from './TurnstileWidget';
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
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [generatedQuoteCode, setGeneratedQuoteCode] = useState<string>('');
  const [showProformaModal, setShowProformaModal] = useState<boolean>(false);
  const [honeypot, setHoneypot] = useState<string>('');
  const [securityError, setSecurityError] = useState<string | null>(null);
  const [acceptedDataPolicy, setAcceptedDataPolicy] = useState<boolean>(false);
  const [turnstileToken, setTurnstileToken] = useState<string>('');
  const [turnstileResetTrigger, setTurnstileResetTrigger] = useState<number>(0);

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

    // 5. Turnstile anti-bot token check
    if (!turnstileToken) {
      setSecurityError('Completa la verificación anti-bot antes de enviar tu cotización.');
      return;
    }

    setIsSubmitting(true);

    const saved = await saveQuote({
      serviceType,
      city: city as any,
      sector: sanitizeInput(sector) || 'Sector Llanos',
      areaM2,
      finishQuality: finishQuality as any,
      topography: topography as any,
      fullName: sanitizeInput(fullName),
      phone: phoneCheck.cleanPhone,
      email: email ? sanitizeInput(email) : '',
      preferredDate: visitDate,
      notes: sanitizeInput(notes),
      estimatedTotalCop: totalEstimateCop,
      turnstileToken,
      acceptedDataPolicy: true,
      honeypot
    });

    setIsSubmitting(false);
    setTurnstileToken('');
    setTurnstileResetTrigger((prev) => prev + 1);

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
    setAcceptedDataPolicy(false);
    setTurnstileToken('');
    setTurnstileResetTrigger((prev) => prev + 1);
  };

  return (
    <section id="cotizador" className="py-16 md:py-24 bg-[#141715] text-white relative overflow-hidden border-b border-white/10">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#9C794D]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#9C794D]/15 text-[#E5C9A3] text-xs font-semibold border border-[#9C794D]/35">
            <Calculator className="w-3.5 h-3.5 text-[#E5C9A3]" />
            <span>Simulador de Presupuesto & Visita Técnica</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-white tracking-tight">
            Calculadora de Construcción en m² (Yopal & Villavicencio)
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 max-w-2xl mx-auto">
            Configura tu proyecto en 5 pasos. Conoce el valor aproximado de obra sismorresistente NSR-10 y agenda visita técnica con un Ingeniero Civil en tu predio.
          </p>
        </div>

        {/* Wizard Progress Stepper */}
        <div className="bg-[#1C201D]/90 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
          <div className="flex items-center justify-between relative">
            
            {/* Step Progress Line */}
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-0.5 bg-white/10 z-0">
              <div 
                className="h-full bg-[#9C794D] transition-all duration-300"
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
                      ? 'bg-[#9C794D] text-white ring-4 ring-[#9C794D]/25' 
                      : isCurrent 
                        ? 'bg-[#E5C9A3] text-[#141715] ring-4 ring-[#9C794D]/40 font-black' 
                        : 'bg-[#141715] text-stone-400 border border-white/15'
                  }`}>
                    {isCompleted ? <Check className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]" /> : step.num}
                  </div>
                  <span className={`text-[10px] sm:text-xs font-semibold hidden md:block ${
                    isCurrent ? 'text-[#E5C9A3] font-bold' : 'text-stone-400'
                  }`}>
                    {step.label}
                  </span>
                </div>
              );
            })}

          </div>
        </div>

        {/* Main Wizard Form Container */}
        <div className="bg-[#181C19] border border-white/10 rounded-3xl p-5 sm:p-8 shadow-2xl">
          
          {/* STEP 1: Select Service */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="space-y-1">
                <h3 className="font-serif-editorial text-xl sm:text-2xl font-normal text-white">
                  Paso 1: ¿Qué tipo de proyecto deseas realizar?
                </h3>
                <p className="text-xs text-stone-400">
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
                          ? 'bg-[#1F2420] border-[#9C794D] shadow-lg shadow-black/40 ring-1 ring-[#9C794D]/40'
                          : 'bg-[#1C201D]/60 border-white/10 hover:border-[#9C794D]/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-[#9C794D] text-white' : 'bg-[#141715] text-[#E5C9A3] border border-white/10'}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#9C794D]/20 text-[#E5C9A3] border border-[#9C794D]/30">
                          {item.tag}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-serif-editorial text-base font-normal text-white">
                          {item.title}
                        </h4>
                        <p className="text-xs text-stone-400 leading-relaxed">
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
                <h3 className="font-serif-editorial text-xl sm:text-2xl font-normal text-white">
                  Paso 2: Ubicación y Condiciones del Terreno
                </h3>
                <p className="text-xs text-stone-400">
                  La topografía y la ciudad influyen en el costo de transporte de agregados y cálculo de cimientos.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* City */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-stone-300 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E5C9A3]" />
                    <span>Municipio / Ciudad</span>
                  </label>
                  <select
                    id="calc-city-select"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-[#1C201D] border border-white/15 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-[#9C794D] font-semibold"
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
                  <label className="text-xs font-bold uppercase tracking-wider text-stone-300 flex items-center gap-1.5">
                    <span>Vereda / Sector / Condominio</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Sirivana, Morichal, Vanguardia, El Buque..."
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full bg-[#1C201D] border border-white/15 rounded-xl p-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#9C794D]"
                  />
                </div>

              </div>

              {/* Topography selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-300 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#E5C9A3]" />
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
                          ? 'bg-[#1F2420] border-[#9C794D] text-white'
                          : 'bg-[#1C201D]/60 border-white/10 text-stone-400 hover:border-[#9C794D]/40'
                      }`}
                    >
                      <span className="text-xs font-bold block mb-1 text-white">{top.title}</span>
                      <span className="text-[11px] text-stone-400">{top.desc}</span>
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
                <h3 className="font-serif-editorial text-xl sm:text-2xl font-normal text-white">
                  Paso 3: Metros Cuadrados (m²) y Nivel de Acabados
                </h3>
                <p className="text-xs text-stone-400">
                  Ajusta el área de construcción y los estándares bioclimáticos deseados.
                </p>
              </div>

              {/* Area Slider */}
              <div className="p-4 bg-[#1C201D] rounded-2xl border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-300">
                    Área Total de Construcción:
                  </span>
                  <span className="text-2xl font-black text-[#E5C9A3] font-heading">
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
                  className="w-full accent-[#9C794D] cursor-pointer h-2 bg-[#141715] rounded-lg"
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="text-[11px] text-stone-400 font-medium mr-1">Preajustes rápidos:</span>
                  {[60, 120, 180, 250, 350, 500].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAreaM2(preset)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        areaM2 === preset
                          ? 'bg-[#E5C9A3] text-[#141715]'
                          : 'bg-[#141715] text-stone-300 border border-white/10 hover:border-[#9C794D]/50'
                      }`}
                    >
                      {preset} m²
                    </button>
                  ))}
                </div>
              </div>

              {/* Finish Quality Tier Cards */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-300">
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
                          ? 'bg-[#1F2420] border-[#9C794D] shadow-md'
                          : 'bg-[#1C201D]/60 border-white/10 hover:border-[#9C794D]/40'
                      }`}
                    >
                      {tier.recommended && (
                        <span className="absolute -top-2.5 right-3 text-[10px] font-bold uppercase bg-[#9C794D] text-white px-2 py-0.5 rounded shadow">
                          Recomendado en Llano
                        </span>
                      )}
                      <h4 className="font-serif-editorial text-base font-normal text-white mb-0.5">{tier.title}</h4>
                      <span className="text-xs font-extrabold text-[#E5C9A3] block mb-2">{tier.rate}</span>
                      <p className="text-[11px] text-stone-400 leading-relaxed">{tier.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Optional Add-ons */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-300">
                  Módulos Opcionales Campestres
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <label className="flex items-center justify-between p-3 rounded-xl bg-[#1C201D] border border-white/10 cursor-pointer hover:border-[#9C794D]/45">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={addPool}
                        onChange={(e) => setAddPool(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#9C794D] bg-[#141715] border-white/20"
                      />
                      <span className="text-xs font-semibold text-stone-200">Piscina en concreto 8x4m + Equipo</span>
                    </div>
                    <span className="text-xs font-bold text-[#E5C9A3]">+$ 48M</span>
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-[#1C201D] border border-white/10 cursor-pointer hover:border-[#9C794D]/45">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={addKiosk}
                        onChange={(e) => setAddKiosk(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#9C794D] bg-[#141715] border-white/20"
                      />
                      <span className="text-xs font-semibold text-stone-200">Kiosko Tradicional & Asador Llanero</span>
                    </div>
                    <span className="text-xs font-bold text-[#E5C9A3]">+$ 28M</span>
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-[#1C201D] border border-white/10 cursor-pointer hover:border-[#9C794D]/45">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={addSolar}
                        onChange={(e) => setAddSolar(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#9C794D] bg-[#141715] border-white/20"
                      />
                      <span className="text-xs font-semibold text-stone-200">Sistema Solar Fotovoltaico 4kW</span>
                    </div>
                    <span className="text-xs font-bold text-[#E5C9A3]">+$ 22M</span>
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-[#1C201D] border border-white/10 cursor-pointer hover:border-[#9C794D]/45">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={addFence}
                        onChange={(e) => setAddFence(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#9C794D] bg-[#141715] border-white/20"
                      />
                      <span className="text-xs font-semibold text-stone-200">Cerramiento Perimetral en Malla</span>
                    </div>
                    <span className="text-xs font-bold text-[#E5C9A3]">+$ 14M</span>
                  </label>
                </div>
              </div>

            </div>
          )}

          {/* STEP 4: Budget Breakdown & Engineering Analysis */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="space-y-1">
                <h3 className="font-serif-editorial text-xl sm:text-2xl font-normal text-white">
                  Paso 4: Presupuesto Estimado & Desglose de Rubros
                </h3>
                <p className="text-xs text-stone-400">
                  Cálculo referencial bajo normas NSR-10 y rendimientos de mano de obra en los Llanos Orientales.
                </p>
              </div>

              {/* Big Grand Total Box */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1F2420] to-[#141715] border-2 border-[#9C794D]/60 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left space-y-1">
                  <span className="text-xs uppercase tracking-widest font-bold text-[#E5C9A3] block">
                    Presupuesto Global Estimado
                  </span>
                  <div className="text-3xl sm:text-4xl font-black text-white font-heading">
                    $ {totalEstimateCop.toLocaleString('es-CO')} <span className="text-lg text-[#E5C9A3]">COP</span>
                  </div>
                  <span className="text-xs text-stone-400 block">
                    Para {areaM2} m² en {city} ({finishQuality})
                  </span>
                </div>

                <div className="text-center sm:text-right">
                  <span className="text-[11px] text-emerald-300 font-semibold bg-emerald-950/70 border border-emerald-500/35 px-3 py-1 rounded-full inline-block">
                    ✓ Incluye Dirección de Obra & Póliza
                  </span>
                </div>
              </div>

              {/* Itemized Breakdown Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 bg-[#1C201D] rounded-xl border border-white/10 space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-stone-200">1. Cimentación & Estructura NSR-10 (40%)</span>
                    <span className="text-[#E5C9A3]">$ {structuralCost.toLocaleString('es-CO')}</span>
                  </div>
                  <p className="text-[11px] text-stone-400">Zapatas, vigas de amarre, columnas en concreto de 3000 PSI y cubierta.</p>
                </div>

                <div className="p-3.5 bg-[#1C201D] rounded-xl border border-white/10 space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-stone-200">2. Mampostería & Redes RETIE (25%)</span>
                    <span className="text-[#E5C9A3]">$ {masonryCost.toLocaleString('es-CO')}</span>
                  </div>
                  <p className="text-[11px] text-stone-400">Muros, pañetes, instalaciones hidrosanitarias y cuadro de cargas eléctrico.</p>
                </div>

                <div className="p-3.5 bg-[#1C201D] rounded-xl border border-white/10 space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-stone-200">3. Acabados, Ventanería & Baños (25%)</span>
                    <span className="text-[#E5C9A3]">$ {finishesCost.toLocaleString('es-CO')}</span>
                  </div>
                  <p className="text-[11px] text-stone-400">Pisos, enchapes, carpintería en madera, cocina integral y pintura lavable.</p>
                </div>

                <div className="p-3.5 bg-[#1C201D] rounded-xl border border-white/10 space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-stone-200">4. Dirección de Obra & Pólizas (10%)</span>
                    <span className="text-[#E5C9A3]">$ {managementAndPermits.toLocaleString('es-CO')}</span>
                  </div>
                  <p className="text-[11px] text-stone-400">Honorarios de Ingeniero Residente, seguridad social y pólizas de estabilidad.</p>
                </div>
              </div>

              {/* Callout to Step 5 */}
              <div className="p-4 bg-[#9C794D]/15 border border-[#9C794D]/35 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#9C794D] text-white flex items-center justify-center shrink-0 font-bold">
                  <HardHat className="w-6 h-6" />
                </div>
                <div className="text-xs text-stone-300">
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
                    <div className="p-3 bg-red-500/15 border border-red-500/30 rounded-xl text-red-200 text-xs flex items-center gap-2">
                      <span>⚠️ {securityError}</span>
                    </div>
                  )}
                  <div className="space-y-1">
                    <h3 className="font-serif-editorial text-xl sm:text-2xl font-normal text-white">
                      Paso 5: Agendar Visita Técnica en Terreno con Ingeniero
                    </h3>
                    <p className="text-xs text-stone-400">
                      Ingresa tus datos de contacto para asignar el profesional y coordinar la cita en Yopal o Villavicencio.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-stone-300 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#E5C9A3]" />
                        <span>Nombre Completo *</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Ing. Jorge Suárez"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-[#1C201D] border border-white/15 rounded-xl p-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#9C794D]"
                      />
                    </div>

                    {/* Phone / WhatsApp */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-stone-300 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#E5C9A3]" />
                        <span>Teléfono / WhatsApp *</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Ej: 310 456 7890"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#1C201D] border border-white/15 rounded-xl p-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#9C794D]"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-stone-300 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#E5C9A3]" />
                        <span>Correo Electrónico</span>
                      </label>
                      <input
                        type="email"
                        placeholder="ejemplo@correo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#1C201D] border border-white/15 rounded-xl p-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#9C794D]"
                      />
                    </div>

                    {/* Preferred Date */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-stone-300 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#E5C9A3]" />
                        <span>Fecha Tentativa de Visita</span>
                      </label>
                      <input
                        type="date"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full bg-[#1C201D] border border-white/15 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-[#9C794D]"
                      />
                    </div>
                  </div>

                  {/* Engineer Selection & Notes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-stone-300">
                        Ingeniero Asignado (Sede Llanos)
                      </label>
                      <select
                        value={engineerPreference}
                        onChange={(e) => setEngineerPreference(e.target.value)}
                        className="w-full bg-[#1C201D] border border-white/15 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-[#9C794D]"
                      >
                        <option value="Ing. Carlos E. Moreno (Sede Yopal - Casanare)">Ing. Carlos E. Moreno (Sede Yopal - Casanare)</option>
                        <option value="Ing. Laura M. Cárdenas (Sede Villavicencio - Meta)">Ing. Laura M. Cárdenas (Sede Villavicencio - Meta)</option>
                        <option value="Cualquier Ingeniero Disponible">Cualquier Ingeniero Disponible (Más rápido)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-stone-300">
                        Observaciones Adicionales
                      </label>
                      <input
                        type="text"
                        maxLength={500}
                        placeholder="Ej: Tengo escritura, el lote tiene pozo de agua..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full bg-[#1C201D] border border-white/15 rounded-xl p-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#9C794D]"
                      />
                    </div>
                  </div>

                  {/* Ley 1581 de 2012 / Habeas Data Authorization */}
                  <div className="flex items-start gap-2.5 p-3 bg-[#1C201D]/80 rounded-xl border border-white/10">
                    <input
                      type="checkbox"
                      id="chk-quote-habeas"
                      required
                      checked={acceptedDataPolicy}
                      onChange={(e) => setAcceptedDataPolicy(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded accent-[#9C794D] bg-[#141715] border-white/20 focus:ring-[#9C794D] cursor-pointer"
                    />
                    <label htmlFor="chk-quote-habeas" className="text-[11px] sm:text-xs text-stone-300 leading-relaxed cursor-pointer">
                      Autorizo de manera previa, expresa e informada el tratamiento de mis datos personales conforme a la <strong>Ley 1581 de 2012</strong> (Política de Tratamiento de Datos Personales de HABITALL). *
                    </label>
                  </div>

                  {/* Cloudflare Turnstile Anti-Bot Verification */}
                  <div className="p-3.5 bg-[#1C201D]/80 rounded-xl border border-white/10">
                    <TurnstileWidget
                      onVerify={setTurnstileToken}
                      resetTrigger={turnstileResetTrigger}
                      theme="dark"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      id="btn-confirm-visit"
                      type="submit"
                      disabled={isSubmitting || !turnstileToken}
                      className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[#E5C9A3] hover:bg-[#d8b88a] text-[#141715] font-black text-sm sm:text-base shadow-2xl shadow-black/40 transition-all transform hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                      <MessageCircle className="w-5 h-5 fill-[#141715]" />
                      <span>
                        {isSubmitting
                          ? 'Enviando solicitud...'
                          : 'Confirmar y Enviar Solicitud a WhatsApp de Ingenieros'}
                      </span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Success Screen */
                <div className="text-center py-8 space-y-5">
                  <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-900/40">
                    <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-white">
                      ¡Cotización Generada & Solicitud Registrada!
                    </h4>
                    <p className="text-sm text-stone-300 max-w-md mx-auto">
                      Se ha preparado la orden de visita técnica para <strong>{fullName || 'Cliente'}</strong> en {city}. Nuestro equipo de ingenieros te contactará por WhatsApp para coordinar la hora exacta.
                    </p>
                  </div>

                  <div className="p-4 bg-[#1C201D] rounded-2xl border border-white/10 max-w-lg mx-auto text-left text-xs space-y-2">
                    {generatedQuoteCode && (
                      <div className="flex justify-between border-b border-white/10 pb-1.5">
                        <span className="text-stone-400">Radicado:</span>
                        <strong className="text-[#E5C9A3] font-mono">{generatedQuoteCode}</strong>
                      </div>
                    )}
                    <div className="flex justify-between border-b border-white/10 pb-1.5">
                      <span className="text-stone-400">Total Estimado de Obra:</span>
                      <strong className="text-[#E5C9A3] font-bold">$ {totalEstimateCop.toLocaleString('es-CO')} COP</strong>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-1.5">
                      <span className="text-stone-400">Área Proyectada:</span>
                      <strong className="text-white">{areaM2} m² ({finishQuality})</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Sede a Cargo:</span>
                      <strong className="text-white">{city} ({engineerPreference})</strong>
                    </div>
                  </div>

                  <div className="flex justify-center gap-3 pt-2">
                    <button
                      onClick={resetForm}
                      className="px-5 py-2.5 rounded-xl bg-[#1C201D] hover:bg-[#262B27] border border-white/10 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Calcular otro proyecto</span>
                    </button>

                    <button
                      onClick={() => setShowProformaModal(true)}
                      className="px-5 py-2.5 rounded-xl bg-[#9C794D] hover:bg-[#b08a5a] text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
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
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-white/10">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentStep === 1}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  currentStep === 1
                    ? 'text-stone-600 opacity-50 cursor-not-allowed'
                    : 'text-stone-200 bg-[#1C201D] border border-white/10 hover:border-[#9C794D]/50 cursor-pointer'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              <div className="text-xs text-stone-400 font-semibold">
                Paso {currentStep} de 5
              </div>

              {currentStep < 5 ? (
                <button
                  type="button"
                  id={`calc-btn-next-step-${currentStep}`}
                  onClick={handleNext}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E5C9A3] hover:bg-[#d8b88a] text-[#141715] font-bold text-xs shadow-md shadow-black/30 transition-transform active:scale-95 cursor-pointer"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#181C19] border border-white/15 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl text-stone-100">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="font-serif-editorial text-xl text-white">HABITALL INGENIERÍA</h3>
                <p className="text-xs text-stone-400">Proforma Técnica de Cotización Llanos Orientales</p>
              </div>
              <button 
                onClick={() => setShowProformaModal(false)}
                className="p-2 rounded-xl bg-[#1C201D] hover:bg-[#262B27] border border-white/10 text-stone-300 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2 text-xs bg-[#141715] p-4 rounded-2xl border border-white/10">
              <div className="flex justify-between"><span className="text-stone-400">Código:</span><span className="font-mono font-bold text-[#E5C9A3]">{generatedQuoteCode || 'COT-HAB-2026-ONLINE'}</span></div>
              <div className="flex justify-between"><span className="text-stone-400">Cliente:</span><span className="font-bold text-white">{fullName || 'Cliente Interesado'} ({phone || 'WhatsApp'})</span></div>
              <div className="flex justify-between"><span className="text-stone-400">Ubicación:</span><span>{city} {sector ? ' - ' + sector : ''}</span></div>
              <div className="flex justify-between"><span className="text-stone-400">Área:</span><span>{areaM2} m² ({finishQuality})</span></div>
              <div className="flex justify-between pt-2 border-t border-white/10 text-sm font-bold text-[#E5C9A3]">
                <span>TOTAL ESTIMADO:</span>
                <span>$ {totalEstimateCop.toLocaleString('es-CO')} COP</span>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button 
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl bg-[#E5C9A3] hover:bg-[#d8b88a] text-[#141715] font-black text-xs flex items-center gap-2 cursor-pointer"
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
