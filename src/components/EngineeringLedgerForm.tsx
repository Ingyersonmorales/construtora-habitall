import React, { useState } from 'react';
import { 
  Compass, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  FileCheck, 
  Send, 
  AlertCircle,
  Copy,
  Check
} from 'lucide-react';
import { CASANARE_MUNICIPALITIES } from '../data/mockData';

export const EngineeringLedgerForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    estateName: '',
    municipality: CASANARE_MUNICIPALITIES[0].name,
    coordinates: '05°21\'15" N, 72°24\'10" W',
    hectares: '5.0',
    typology: 'Residencia Campestre de Autor',
    preferredDate: '',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [dossierCode, setDossierCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Ingrese el nombre completo';
    if (!formData.phone.trim()) errs.phone = 'Ingrese número de teléfono';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Ingrese correo válido';
    if (!formData.estateName.trim()) errs.estateName = 'Ingrese el nombre de la finca o predio';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const randomNum = Math.floor(100 + Math.random() * 900);
    const code = `EXP-CAS-${new Date().getFullYear()}-${randomNum}`;
    setDossierCode(code);
    setSubmitted(true);
  };

  const handleUseDemoCoordinates = () => {
    setFormData(prev => ({
      ...prev,
      coordinates: '05°20\'48.4" N, 72°23\'44.1" W (Sirivana, Yopal)'
    }));
  };

  const copyCode = () => {
    navigator.clipboard.writeText(dossierCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="consultation" className="py-20 bg-[#0e1511] border-b border-[#c2b8a3]/15 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#d4af37] font-tech">
            <span className="w-1.5 h-1.5 bg-[#d4af37]" />
            <span>Topografía · Estudio de Suelos · Vientos</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#f9f8f6]">
            Agendar Visita Técnica a Predio
          </h2>
          <p className="text-sm text-[#c2b8a3] font-light leading-relaxed">
            Nuestro equipo de ingenieros estructurales y arquitectos bioclimáticos visita su predio en Casanare con sobrevuelo LiDAR y análisis de trayectoria solar.
          </p>
        </div>

        {!submitted ? (
          /* Architectural Ledger Form Box */
          <div className="bg-[#161d19] border border-[#c2b8a3]/25 p-8 sm:p-12 shadow-2xl relative">
            
            {/* Corner Crosshairs */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#d4af37]" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#d4af37]" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#d4af37]" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#d4af37]" />

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase tracking-wider font-tech text-[#c2b8a3]">
                    Propietario / Solicitante *
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Ej. Dr. Mauricio Gómez"
                    className="w-full bg-[#0e1511] border border-[#c2b8a3]/30 focus:border-[#d4af37] text-xs text-[#f9f8f6] px-4 py-3 font-tech placeholder-[#c2b8a3]/40 focus:outline-none transition-colors"
                  />
                  {errors.fullName && <p className="text-[10px] text-[#ffb4ab] font-tech">{errors.fullName}</p>}
                </div>

                {/* Estate Name */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase tracking-wider font-tech text-[#c2b8a3]">
                    Nombre del Predio o Finca *
                  </label>
                  <input
                    type="text"
                    value={formData.estateName}
                    onChange={(e) => setFormData({ ...formData, estateName: e.target.value })}
                    placeholder="Ej. Hacienda Las Gaviotas"
                    className="w-full bg-[#0e1511] border border-[#c2b8a3]/30 focus:border-[#d4af37] text-xs text-[#f9f8f6] px-4 py-3 font-tech placeholder-[#c2b8a3]/40 focus:outline-none transition-colors"
                  />
                  {errors.estateName && <p className="text-[10px] text-[#ffb4ab] font-tech">{errors.estateName}</p>}
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase tracking-wider font-tech text-[#c2b8a3]">
                    Teléfono Móvil / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+57 310 000 0000"
                    className="w-full bg-[#0e1511] border border-[#c2b8a3]/30 focus:border-[#d4af37] text-xs text-[#f9f8f6] px-4 py-3 font-tech placeholder-[#c2b8a3]/40 focus:outline-none transition-colors"
                  />
                  {errors.phone && <p className="text-[10px] text-[#ffb4ab] font-tech">{errors.phone}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase tracking-wider font-tech text-[#c2b8a3]">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="contacto@inversionista.com"
                    className="w-full bg-[#0e1511] border border-[#c2b8a3]/30 focus:border-[#d4af37] text-xs text-[#f9f8f6] px-4 py-3 font-tech placeholder-[#c2b8a3]/40 focus:outline-none transition-colors"
                  />
                  {errors.email && <p className="text-[10px] text-[#ffb4ab] font-tech">{errors.email}</p>}
                </div>

                {/* Municipality */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase tracking-wider font-tech text-[#c2b8a3]">
                    Municipio en Casanare
                  </label>
                  <select
                    value={formData.municipality}
                    onChange={(e) => setFormData({ ...formData, municipality: e.target.value })}
                    className="w-full bg-[#0e1511] border border-[#c2b8a3]/30 focus:border-[#d4af37] text-xs text-[#f9f8f6] px-4 py-3 font-tech focus:outline-none transition-colors"
                  >
                    {CASANARE_MUNICIPALITIES.map(m => (
                      <option key={m.id} value={m.name} className="bg-[#161d19]">
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Hectares */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase tracking-wider font-tech text-[#c2b8a3]">
                    Extensión del Predio (Hectáreas)
                  </label>
                  <input
                    type="text"
                    value={formData.hectares}
                    onChange={(e) => setFormData({ ...formData, hectares: e.target.value })}
                    placeholder="Ej. 12 Hectáreas"
                    className="w-full bg-[#0e1511] border border-[#c2b8a3]/30 focus:border-[#d4af37] text-xs text-[#f9f8f6] px-4 py-3 font-tech placeholder-[#c2b8a3]/40 focus:outline-none transition-colors"
                  />
                </div>

              </div>

              {/* GPS Coordinates with Quick Pin Button */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-[11px] uppercase tracking-wider font-tech text-[#c2b8a3]">
                    Coordenadas GPS o Referencia de Vereda
                  </label>
                  <button
                    type="button"
                    onClick={handleUseDemoCoordinates}
                    className="text-[10px] font-tech text-[#d4af37] hover:underline flex items-center space-x-1"
                  >
                    <Compass className="w-3 h-3" />
                    <span>Usar coordenadas ejemplo (Sirivana)</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={formData.coordinates}
                  onChange={(e) => setFormData({ ...formData, coordinates: e.target.value })}
                  placeholder="05°21' N, 72°24' W o enlace Google Maps"
                  className="w-full bg-[#0e1511] border border-[#c2b8a3]/30 focus:border-[#d4af37] text-xs text-[#f9f8f6] px-4 py-3 font-tech placeholder-[#c2b8a3]/40 focus:outline-none transition-colors"
                />
              </div>

              {/* Typology & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase tracking-wider font-tech text-[#c2b8a3]">
                    Tipo de Proyecto Previsto
                  </label>
                  <select
                    value={formData.typology}
                    onChange={(e) => setFormData({ ...formData, typology: e.target.value })}
                    className="w-full bg-[#0e1511] border border-[#c2b8a3]/30 focus:border-[#d4af37] text-xs text-[#f9f8f6] px-4 py-3 font-tech focus:outline-none transition-colors"
                  >
                    <option value="Residencia Campestre de Autor">Residencia Campestre de Autor (350-700 m²)</option>
                    <option value="Complejo Ecuestre & Pesebreras">Complejo Ecuestre & Pesebreras (800-1,500 m²)</option>
                    <option value="Cabaña Bioclimática de Retiro">Cabaña Bioclimática de Retiro (180-300 m²)</option>
                    <option value="Masterplan Integral de Hacienda">Masterplan Integral de Hacienda (&gt; 1,500 m²)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase tracking-wider font-tech text-[#c2b8a3]">
                    Fecha Estimada de Visita
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full bg-[#0e1511] border border-[#c2b8a3]/30 focus:border-[#d4af37] text-xs text-[#f9f8f6] px-4 py-3 font-tech focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Additional Technical Notes */}
              <div className="space-y-1.5">
                <label className="block text-[11px] uppercase tracking-wider font-tech text-[#c2b8a3]">
                  Detalles del Predio (Fuentes de agua, acceso vial, red eléctrica)
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Ej. Finca con frente de río Cravo, camino pavimentado hasta el brocal, requerimiento de energía solar independiente..."
                  className="w-full bg-[#0e1511] border border-[#c2b8a3]/30 focus:border-[#d4af37] text-xs text-[#f9f8f6] p-4 font-tech placeholder-[#c2b8a3]/40 focus:outline-none transition-colors"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-[#c2b8a3]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-[10px] text-[#c2b8a3] font-tech">
                  Respuesta técnica garantizada en menos de 24 horas hábiles.
                </span>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#d4af37] hover:bg-[#e5c460] text-[#0e1511] text-xs uppercase tracking-[0.18em] font-semibold font-tech transition-colors flex items-center justify-center space-x-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Radicar Solicitud de Visita</span>
                </button>
              </div>

            </form>
          </div>
        ) : (
          /* Confirmation Receipt Ledger Box */
          <div className="bg-[#161d19] border border-[#d4af37] p-8 sm:p-12 space-y-6 shadow-2xl relative">
            
            <div className="flex items-center space-x-4 border-b border-[#c2b8a3]/20 pb-6">
              <div className="w-12 h-12 bg-[#d4af37]/15 border border-[#d4af37] flex items-center justify-center text-[#d4af37]">
                <FileCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest font-tech text-[#d4af37] block">
                  EXPEDIENTE RADICADO EXITOSAMENTE
                </span>
                <h3 className="font-display text-2xl text-[#f9f8f6] font-medium mt-0.5">
                  Visita Técnica Asignada a Equipo Residente
                </h3>
              </div>
            </div>

            {/* Dossier Code Strip */}
            <div className="bg-[#1b2820] border border-[#c2b8a3]/20 p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-tech text-[#8d928d] block">
                  NÚMERO DE EXPEDIENTE TÉCNICO:
                </span>
                <span className="font-tech text-lg text-[#d4af37] font-bold">
                  {dossierCode}
                </span>
              </div>
              <button
                onClick={copyCode}
                className="px-4 py-2 border border-[#d4af37]/50 text-xs font-tech text-[#d4af37] hover:bg-[#d4af37]/10 flex items-center space-x-1.5 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copiado' : 'Copiar Código'}</span>
              </button>
            </div>

            {/* Receipt Summary Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-tech text-[#c2b8a3] border-t border-b border-[#c2b8a3]/15 py-4">
              <div>
                <span className="text-[#8d928d] block text-[10px]">SOLICITANTE:</span>
                <span className="text-[#f9f8f6]">{formData.fullName} ({formData.phone})</span>
              </div>
              <div>
                <span className="text-[#8d928d] block text-[10px]">PREDIO:</span>
                <span className="text-[#f9f8f6]">{formData.estateName} ({formData.municipality})</span>
              </div>
              <div>
                <span className="text-[#8d928d] block text-[10px]">EXTENSIÓN & COORDENADAS:</span>
                <span className="text-[#f9f8f6]">{formData.hectares} · {formData.coordinates}</span>
              </div>
              <div>
                <span className="text-[#8d928d] block text-[10px]">TIPOLOGÍA:</span>
                <span className="text-[#d4af37]">{formData.typology}</span>
              </div>
            </div>

            <p className="text-xs text-[#c2b8a3] font-light leading-relaxed">
              Un ingeniero civil especialista en maderas tropicales se comunicará al número proporcionado para confirmar el permiso de sobrevuelo con dron y las coordenadas de acceso vehicular a la finca.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs font-tech text-[#c2b8a3] hover:text-[#f9f8f6] underline"
              >
                ← Radicar otra solicitud
              </button>
              <a
                href={`https://wa.me/573100000000?text=Hola%20HABITALL,%20acabo%20de%20radicar%20el%20expediente%20${dossierCode}%20para%20la%20finca%20${encodeURIComponent(formData.estateName)}`}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 bg-[#d4af37] hover:bg-[#e5c460] text-[#0e1511] text-xs font-tech uppercase tracking-wider font-semibold transition-colors"
              >
                Confirmar por WhatsApp Inmediato
              </a>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
