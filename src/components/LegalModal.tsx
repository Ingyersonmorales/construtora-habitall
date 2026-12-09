import React, { useState, useEffect } from 'react';
import { 
  X, 
  ShieldCheck, 
  FileText, 
  Cookie, 
  AlertTriangle, 
  Lock, 
  CheckCircle2,
  Sparkles,
  Cpu,
  UserCheck
} from 'lucide-react';

export type LegalTab = 'habeas-data' | 'terms' | 'cookies' | 'security' | 'ai-policy';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: LegalTab;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'habeas-data'
}) => {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black font-heading text-white">
                Centro Legal, Seguridad & Privacidad
              </h2>
              <p className="text-xs text-slate-400">HABITALL - Inmobiliaria y Construcción Llanos Orientales (Colombia)</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs Bar */}
        <div className="px-6 py-3 border-b border-slate-800 flex flex-wrap gap-2 bg-slate-900/90 text-xs sm:text-sm">
          <button
            onClick={() => setActiveTab('habeas-data')}
            className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-2 transition-all ${
              activeTab === 'habeas-data'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Lock className="w-4 h-4" />
            Habeas Data (Ley 1581)
          </button>

          <button
            onClick={() => setActiveTab('ai-policy')}
            className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-2 transition-all ${
              activeTab === 'ai-policy'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            Uso de Inteligencia Artificial
          </button>

          <button
            onClick={() => setActiveTab('terms')}
            className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-2 transition-all ${
              activeTab === 'terms'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FileText className="w-4 h-4" />
            Términos y Condiciones
          </button>

          <button
            onClick={() => setActiveTab('cookies')}
            className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-2 transition-all ${
              activeTab === 'cookies'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Cookie className="w-4 h-4" />
            Política de Cookies
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-2 transition-all ${
              activeTab === 'security'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <AlertTriangle className="w-4 h-4 text-red-400" />
            Prevención de Fraude
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 text-slate-300 text-xs sm:text-sm space-y-5 leading-relaxed">
          
          {/* TAB 1: HABEAS DATA */}
          {activeTab === 'habeas-data' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300">
                <h3 className="text-base font-bold text-white mb-1">
                  Política de Tratamiento de Datos Personales (Ley 1581 de 2012)
                </h3>
                <p className="text-xs text-amber-200/90">
                  En cumplimiento de la legislación colombiana y las disposiciones de la Superintendencia de Industria y Comercio (SIC), <strong>HABITALL</strong> garantiza la protección, confidencialidad y adecuado tratamiento de los datos personales de sus usuarios y clientes.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-white text-sm">1. Responsable del Tratamiento</h4>
                <p>
                  <strong>HABITALL Inmobiliaria y Construcción Llanos</strong>, con sede operativa en Yopal (Casanare) y Villavicencio (Meta), República de Colombia.
                </p>
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5 text-xs">
                  <div><span className="text-slate-400">Razón Social:</span> <strong className="text-white">HABITALL SAS [POR COMPLETAR]</strong></div>
                  <div><span className="text-slate-400">NIT:</span> <strong className="text-amber-400">[POR COMPLETAR]</strong></div>
                  <div><span className="text-slate-400">Dirección de Notificación Judicial:</span> <strong className="text-white">[POR COMPLETAR] — Yopal (Casanare) / Villavicencio (Meta), Colombia</strong></div>
                </div>

                <h4 className="font-bold text-white text-sm">2. Finalidad de la Recolección de Datos</h4>
                <p>Los datos suministrados por los titulares en los formularios del sitio web serán utilizados para:</p>
                <ul className="list-disc pl-5 space-y-1 text-slate-300">
                  <li>Gestionar solicitudes de cotización de obra civil, peritajes técnicos y visitas en terreno.</li>
                  <li>Contactar a propietarios interesados en consignar inmuebles para venta o alquiler.</li>
                  <li>Brindar asesoría personalizada mediante canales directos como WhatsApp, llamada telefónica o correo electrónico.</li>
                  <li>Enviar propuestas comerciales formales, memorias de cálculo y proformas técnicas.</li>
                </ul>

                <h4 className="font-bold text-white text-sm">3. Derechos de los Titulares (Derechos ARCO)</h4>
                <p>
                  Usted como titular tiene derecho a conocer, actualizar, rectificar y solicitar la supresión de sus datos personales en cualquier momento escribiendo al correo oficial de contacto o a través de nuestra línea de atención en WhatsApp.
                </p>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between flex-wrap gap-2 text-xs">
                  <span>Oficial de Protección de Datos: <strong>contacto@habitall.co</strong></span>
                  <span>Línea de Atención: <strong>+57 310 456 7890</strong></span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: AI POLICY */}
          {activeTab === 'ai-policy' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 to-purple-500/10 border border-amber-500/30 text-amber-300">
                <h3 className="text-base font-bold text-white mb-1 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  Declaración de Uso Ético y Responsable de Inteligencia Artificial (IA)
                </h3>
                <p className="text-xs text-slate-300">
                  En <strong>HABITALL</strong> integramos tecnologías de Inteligencia Artificial de última generación para optimizar la experiencia de búsqueda inmobiliaria y cálculo de costos, manteniendo siempre la supervisión humana y el rigor de la ingeniería civil.
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
                  <h4 className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-emerald-400" />
                    1. Supervisión Humana de Ingenieros Titulados
                  </h4>
                  <p className="text-xs text-slate-400">
                    Las estimaciones arrojadas por la Calculadora de Costos y las respuestas automáticas son <strong>guías orientativas preliminares</strong>. Todo cálculo estructural, diseño arquitectónico, peritaje sismorresistente (NSR-10) o promesa de compraventa es <strong>siempre revisado, validado y avalado en terreno por ingenieros civiles y profesionales humanos colegiados</strong>.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
                  <h4 className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                    <Lock className="w-4 h-4 text-amber-400" />
                    2. Privacidad y Protección de Datos en Procesos de IA
                  </h4>
                  <p className="text-xs text-slate-400">
                    Garantizamos que los datos personales, presupuestos financieros, documentos notariales y detalles de predios proporcionados por nuestros clientes <strong>no se utilizan para entrenar modelos de IA públicos ni se comparten con terceros no autorizados</strong>.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
                  <h4 className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-blue-400" />
                    3. Transparencia y No Discriminación Algorítmica
                  </h4>
                  <p className="text-xs text-slate-400">
                    Nuestros algoritmos de búsqueda y filtrado operan bajo criterios técnicos y de mercado objetivos (área, topografía, servicios públicos, normatividad POT), garantizando igualdad de trato para todos los compradores, arrendatarios y propietarios en Casanare y Meta.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: TERMS AND CONDITIONS */}
          {activeTab === 'terms' && (
            <div className="space-y-4 animate-in fade-in">
              <h3 className="text-base font-bold text-white">Términos y Condiciones del Servicio</h3>
              
              <div className="space-y-3">
                <h4 className="font-bold text-white text-sm">1. Alcance de los Servicios Inmobiliarios y de Construcción</h4>
                <p>
                  HABITALL actúa como plataforma de intermediación inmobiliaria y empresa de servicios de consultoría, diseño, topografía y construcción civil en los departamentos de Casanare y Meta.
                </p>

                <h4 className="font-bold text-white text-sm">2. Cotizaciones y Proformas en Línea</h4>
                <p>
                  Los valores calculados a través de la Calculadora de Costos representan <strong>presupuestos referenciales y estimaciones preliminares</strong> calculadas según el costo promedio del m² en los Llanos Orientales y directrices de la norma sismorresistente NSR-10. La oferta final vinculante se emite posterior a la visita técnica y estudio del predio en terreno.
                </p>

                <h4 className="font-bold text-white text-sm">3. Verificación de Predios e Inmuebles</h4>
                <p>
                  La información de las propiedades publicadas se verifica contra certificados de tradición y libertad y visita de campo; no obstante, todo negocio formal se perfecciona mediante promesa de compraventa y escritura pública en notaría.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: COOKIES */}
          {activeTab === 'cookies' && (
            <div className="space-y-4 animate-in fade-in">
              <h3 className="text-base font-bold text-white">Política de Cookies</h3>
              
              <div className="space-y-3">
                <p>
                  En HABITALL utilizamos cookies y almacenamiento local para mejorar su experiencia de navegación, recordar sus preferencias de ciudad (Yopal o Villavicencio) y permitir la cotización ágil de proyectos.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <h5 className="font-bold text-amber-400 text-xs">Cookies Técnicas / Necesarias</h5>
                    <p className="text-[11px] text-slate-400">
                      Garantizan el funcionamiento de filtros, navegación por mapas y persistencia de cotizaciones sin recargar la página.
                    </p>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <h5 className="font-bold text-emerald-400 text-xs">Preferencias del Usuario</h5>
                    <p className="text-[11px] text-slate-400">
                      Guardan la ciudad seleccionada y el consentimiento para no volver a mostrar el aviso de cookies de forma repetitiva.
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-400">
                  Usted puede borrar las cookies y datos locales en cualquier momento desde la configuración de su navegador web.
                </p>
              </div>
            </div>
          )}

          {/* TAB 5: SECURITY & FRAUD PREVENTION */}
          {activeTab === 'security' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-300">
                <h3 className="text-base font-bold text-white mb-1 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  Aviso de Seguridad y Prevención de Fraude Inmobiliario
                </h3>
                <p className="text-xs text-red-200/90">
                  Tu seguridad patrimonial es nuestra máxima prioridad. Lee atentamente nuestras pautas de seguridad para compras, ventas y contratos en los Llanos Orientales.
                </p>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Cuentas Bancarias Autorizadas:</strong> HABITALL nunca solicita transferencias de dinero a cuentas personales de terceros no identificados ni anticipos en efectivo sin comprobante formal de la empresa.</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Promesa y Notaría:</strong> Todo negocio de compraventa de inmuebles se respalda con estudio de títulos jurídicos y firma de promesa de compraventa con autenticación en Notaría Pública.</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Identificación de Ingenieros:</strong> Todo profesional de HABITALL que realice visitas técnicas a lotes o casas portará credencial y carné institucional verificable.</span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-slate-800 flex items-center justify-between bg-slate-950/70">
          <span className="text-xs text-slate-400">Actualizado según normativa colombiana 2026</span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-colors"
          >
            Entendido y Aceptar
          </button>
        </div>

      </div>
    </div>
  );
};
