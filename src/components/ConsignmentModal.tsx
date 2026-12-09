import React, { useState } from 'react';
import { PropertyType, EngineeringStatus } from '../types';
import { saveConsignment } from '../lib/supabase';
import { sanitizeInput, validateColombianPhone, isHoneypotTriggered, checkRateLimit, isValidImageUrl } from '../lib/security';
import { TurnstileWidget } from './TurnstileWidget';
import { 
  X, 
  Home, 
  DollarSign, 
  MapPin, 
  Phone, 
  User, 
  Mail, 
  FileCheck, 
  CheckCircle2, 
  MessageCircle, 
  Upload, 
  Sparkles,
  ShieldCheck,
  Building2,
  TreePine
} from 'lucide-react';

interface ConsignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenLegalModal?: (tab: 'habeas-data' | 'terms') => void;
}

export const ConsignmentModal: React.FC<ConsignmentModalProps> = ({
  isOpen,
  onClose,
  onOpenLegalModal
}) => {
  const [operationType, setOperationType] = useState<'Venta' | 'Alquiler'>('Venta');
  const [propertyType, setPropertyType] = useState<PropertyType>('Casa Urbana');
  const [city, setCity] = useState<'Yopal' | 'Villavicencio' | 'Restrepo' | 'Aguazul' | 'Acacías' | 'Otro'>('Yopal');
  const [sector, setSector] = useState('');
  const [expectedPrice, setExpectedPrice] = useState<number>(320000000);
  const [areaM2, setAreaM2] = useState<number>(150);
  const [builtAreaM2, setBuiltAreaM2] = useState<number>(120);
  const [bedrooms, setBedrooms] = useState<number>(3);
  const [bathrooms, setBathrooms] = useState<number>(2);
  const [hasDeed, setHasDeed] = useState(true);
  const [engineeringStatus, setEngineeringStatus] = useState<EngineeringStatus>('Construcción Tradicional');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');
  const [imagesText, setImagesText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [securityError, setSecurityError] = useState<string | null>(null);
  const [acceptedDataPolicy, setAcceptedDataPolicy] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetTrigger, setTurnstileResetTrigger] = useState(0);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityError(null);

    // 1. Bot Honeypot Trap Check
    if (isHoneypotTriggered(honeypot)) {
      console.warn('Bot detected by honeypot.');
      setIsSuccess(true);
      return;
    }

    // 2. Rate Limiting Check
    const rate = checkRateLimit('consign_submit', 3, 60);
    if (!rate.allowed) {
      setSecurityError(`Por seguridad, espera ${rate.remainingSeconds} segundos antes de enviar otra solicitud.`);
      return;
    }

    // 3. Phone validation
    const phoneCheck = validateColombianPhone(phone);
    if (!phoneCheck.isValid) {
      setSecurityError(phoneCheck.error || 'Por favor ingresa un número de teléfono válido.');
      return;
    }

    // 4. Habeas Data consent check (Ley 1581 de 2012)
    if (!acceptedDataPolicy) {
      setSecurityError('Debes autorizar el tratamiento de datos personales (Ley 1581 de 2012) para continuar.');
      return;
    }

    // 5. Turnstile anti-bot token check
    if (!turnstileToken) {
      setSecurityError('Completa la verificación anti-bot antes de enviar tu solicitud.');
      return;
    }

    const rawImages = imagesText
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const invalidImage = rawImages.find(url => !isValidImageUrl(url));
    if (invalidImage) {
      setSecurityError('Una o más URLs de imagen no son válidas. Usa enlaces https:// o rutas /projects/...');
      return;
    }

    setIsSubmitting(true);

    const res = await saveConsignment({
      ownerName: sanitizeInput(ownerName),
      phone: phoneCheck.cleanPhone,
      email: email ? sanitizeInput(email) : undefined,
      operationType,
      propertyType,
      city,
      sector: sanitizeInput(sector) || 'Sector Llanos',
      expectedPrice: Number(expectedPrice),
      areaM2: Number(areaM2),
      builtAreaM2: builtAreaM2 ? Number(builtAreaM2) : undefined,
      bedrooms: bedrooms ? Number(bedrooms) : undefined,
      bathrooms: bathrooms ? Number(bathrooms) : undefined,
      hasDeed,
      engineeringStatus,
      description: sanitizeInput(description),
      images: rawImages,
      turnstileToken,
      acceptedDataPolicy: true,
      honeypot
    });

    setIsSubmitting(false);
    setTurnstileToken('');
    setTurnstileResetTrigger((prev) => prev + 1);

    if (!res.success) {
      setSecurityError(res.error || 'No fue posible registrar tu solicitud en este momento. Intenta nuevamente.');
      return;
    }

    if (res.consignCode) {
      setGeneratedCode(res.consignCode);
      setIsSuccess(true);

      // Pre-fill WhatsApp message to HABITALL
      const whatsappMsg = encodeURIComponent(
        `¡Hola HABITALL Inmobiliaria y Construcción!\n\n` +
        `Deseo consignar mi inmueble para ${operationType.toUpperCase()}:\n` +
        `📌 Radicado: ${res.consignCode}\n` +
        `🏡 Inmueble: ${propertyType} en ${city} (${sector})\n` +
        `📐 Área: ${areaM2} m² ${builtAreaM2 ? `(${builtAreaM2} m² construidos)` : ''}\n` +
        `💰 Precio Estimado: $ ${Number(expectedPrice).toLocaleString('es-CO')} COP\n` +
        `⚖️ Escritura al día: ${hasDeed ? 'Sí' : 'En trámite'}\n` +
        `🔍 Estado Técnico: ${engineeringStatus}\n` +
        `👤 Propietario: ${ownerName} - Tel: ${phone}\n\n` +
        `Solicito asesoría para valoración técnica y publicación en la plataforma.`
      );

      // Open WhatsApp in new tab
      window.open(`https://wa.me/573104567890?text=${whatsappMsg}`, '_blank', 'noopener,noreferrer');
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setOwnerName('');
    setPhone('');
    setEmail('');
    setDescription('');
    setAcceptedDataPolicy(false);
    setTurnstileToken('');
    setTurnstileResetTrigger((prev) => prev + 1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black font-heading text-white">
                Consigna tu Inmueble con HABITALL
              </h2>
              <p className="text-xs text-slate-400">Vende o alquila tu casa, finca o lote en Yopal y Villavicencio</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Invisible Honeypot Field for Bots */}
              <input
                type="text"
                name="hp_website_company_code"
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
              
              {/* Vender / Alquilar Selector */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-2xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setOperationType('Venta')}
                  className={`py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    operationType === 'Venta'
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Quiero Vender
                </button>
                <button
                  type="button"
                  onClick={() => setOperationType('Alquiler')}
                  className={`py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    operationType === 'Alquiler'
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Quiero Alquilar / Arrendar
                </button>
              </div>

              {/* Grid Form */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Tipo de Inmueble *</label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Casa Urbana">Casa Urbana</option>
                    <option value="Casa Campestre">Casa Campestre</option>
                    <option value="Lote Campestre">Lote / Terreno Campestre</option>
                    <option value="Finca / Parcela">Finca / Parcela</option>
                    <option value="Apartamento">Apartamento</option>
                    <option value="Local Comercial">Local Comercial</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Ciudad / Municipio *</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Yopal">Yopal (Casanare)</option>
                    <option value="Villavicencio">Villavicencio (Meta)</option>
                    <option value="Restrepo">Restrepo (Meta)</option>
                    <option value="Aguazul">Aguazul (Casanare)</option>
                    <option value="Acacías">Acacías (Meta)</option>
                    <option value="Otro">Otro municipio Llanos</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Sector / Barrio / Vereda *</label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    placeholder="Ej: Sirivana, Vanguardia, Amarilo..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Precio Esperado (COP) *</label>
                  <input
                    type="number"
                    required
                    value={expectedPrice}
                    onChange={(e) => setExpectedPrice(Number(e.target.value))}
                    placeholder="350000000"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Área Total del Terreno (m²) *</label>
                  <input
                    type="number"
                    required
                    value={areaM2}
                    onChange={(e) => setAreaM2(Number(e.target.value))}
                    placeholder="150"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Área Construida (m² opcional)</label>
                  <input
                    type="number"
                    value={builtAreaM2}
                    onChange={(e) => setBuiltAreaM2(Number(e.target.value))}
                    placeholder="0 si es solo lote"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Habitaciones / Baños</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={bedrooms}
                      onChange={(e) => setBedrooms(Number(e.target.value))}
                      placeholder="Habitaciones"
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500 font-mono text-xs"
                    />
                    <input
                      type="number"
                      value={bathrooms}
                      onChange={(e) => setBathrooms(Number(e.target.value))}
                      placeholder="Baños"
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500 font-mono text-xs"
                    />
                  </div>
                </div>

                {/* Flexible Engineering & Study Status */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Estado de Estudios / Estructura</label>
                  <select
                    value={engineeringStatus}
                    onChange={(e) => setEngineeringStatus(e.target.value as EngineeringStatus)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-amber-300 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Construcción Tradicional">Construcción Tradicional (Sin estudio previo)</option>
                    <option value="Verificado NSR-10 / Suelo">Cuenta con Estudio NSR-10 / Suelos</option>
                    <option value="En Trámite de Peritaje">En trámite / Desea peritaje con HABITALL</option>
                    <option value="Lote sin Construir">Lote sin Construir (Requiere estudio)</option>
                    <option value="No Aplica">No Aplica / No Sabe</option>
                  </select>
                </div>

              </div>

              {/* Legal Deed Checkbox */}
              <div className="flex items-center gap-2 p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <input
                  type="checkbox"
                  id="chk-deed"
                  checked={hasDeed}
                  onChange={(e) => setHasDeed(e.target.checked)}
                  className="w-4 h-4 rounded text-amber-500 bg-slate-800 border-slate-700 focus:ring-amber-500"
                />
                <label htmlFor="chk-deed" className="text-xs text-slate-300 cursor-pointer">
                  ¿El inmueble cuenta con <strong>Escritura Pública y Tradición Libre</strong> al día?
                </label>
              </div>

              {/* Owner Contact Information */}
              <div className="pt-2 border-t border-slate-800">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                  Datos de Contacto del Propietario:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs sm:text-sm">
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Tu Nombre Completo *"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  />
                  <input
                    type="tel"
                    required
                    maxLength={20}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Teléfono / WhatsApp *"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  />
                  <input
                    type="email"
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Correo Electrónico (opcional)"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Description & Image links */}
              <div className="space-y-1 text-xs">
                <label className="text-slate-300 font-medium">Descripción y Características Especiales</label>
                <textarea
                  rows={2}
                  maxLength={1500}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Vías de acceso, estado de conservación, servicios públicos, o motivos especiales..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500 text-xs"
                />
              </div>

              {/* Ley 1581 de 2012 / Habeas Data Authorization */}
              <div className="flex items-start gap-2.5 p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <input
                  type="checkbox"
                  id="chk-consign-habeas"
                  required
                  checked={acceptedDataPolicy}
                  onChange={(e) => setAcceptedDataPolicy(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded text-amber-500 bg-slate-800 border-slate-700 focus:ring-amber-500 cursor-pointer"
                />
                <label htmlFor="chk-consign-habeas" className="text-[11px] sm:text-xs text-slate-300 leading-relaxed cursor-pointer">
                  Autorizo de manera previa, expresa e informada el tratamiento de mis datos personales conforme a la <strong>Ley 1581 de 2012</strong> y la{' '}
                  <button
                    type="button"
                    onClick={() => onOpenLegalModal?.('habeas-data')}
                    className="text-amber-400 hover:underline font-semibold"
                  >
                    Política de Tratamiento de Datos Personales
                  </button>{' '}
                  de HABITALL. *
                </label>
              </div>

              {/* Cloudflare Turnstile Anti-Bot Verification */}
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <TurnstileWidget
                  onVerify={setTurnstileToken}
                  resetTrigger={turnstileResetTrigger}
                  theme="dark"
                />
              </div>

              {/* Submit Action */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || !turnstileToken}
                  className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-xl shadow-amber-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <MessageCircle className="w-4 h-4 fill-slate-950" />
                  {isSubmitting ? 'Enviando...' : 'Enviar y Contactar por WhatsApp'}
                </button>
              </div>

            </form>
          ) : (
            /* Success View */
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-black text-white font-heading">
                  ¡Solicitud de Consignación Recibida!
                </h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto">
                  Radicado: <strong className="text-amber-400 font-mono">{generatedCode}</strong>. Nuestro equipo de asesores e ingenieros de HABITALL revisará la información de tu {propertyType} en {city} para coordinar la toma de fotografías y publicación.
                </p>
              </div>
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 max-w-md mx-auto text-left text-xs space-y-1.5">
                <div className="flex justify-between"><span className="text-slate-400">Propietario:</span><strong className="text-white">{ownerName}</strong></div>
                <div className="flex justify-between"><span className="text-slate-400">Inmueble:</span><span className="text-slate-200">{propertyType} ({operationType})</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Precio Esperado:</span><strong className="text-amber-400">$ {Number(expectedPrice).toLocaleString('es-CO')} COP</strong></div>
                <div className="flex justify-between"><span className="text-slate-400">Estado Técnico:</span><span className="text-slate-200">{engineeringStatus}</span></div>
              </div>
              <div className="pt-3">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
                >
                  Entendido, volver a la página
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
