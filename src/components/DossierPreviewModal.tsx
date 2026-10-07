import React from 'react';
import { X, Printer, Download, CheckCircle, ShieldCheck, Compass, FileText } from 'lucide-react';

interface DossierPreviewModalProps {
  dossier: any | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const DossierPreviewModal: React.FC<DossierPreviewModalProps> = ({
  dossier,
  onClose,
  onOpenConsultation
}) => {
  if (!dossier) return null;

  const dossierRef = `HAB-VIAB-${Math.floor(1000 + Math.random() * 9000)}`;
  const dateStr = new Date().toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#09100c]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 print:p-0 print:bg-white print:text-black">
      
      {/* Printable Sheet Container */}
      <div className="relative w-full max-w-4xl bg-[#161d19] border border-[#d4af37] shadow-2xl overflow-hidden my-6 flex flex-col print:border-none print:bg-white print:text-black print:my-0">
        
        {/* Top Control Bar (Hidden in Print) */}
        <div className="bg-[#1b2820] border-b border-[#c2b8a3]/20 px-6 py-3.5 flex items-center justify-between shrink-0 print:hidden">
          <div className="flex items-center space-x-2 text-xs font-tech text-[#d4af37]">
            <FileText className="w-4 h-4" />
            <span className="uppercase tracking-widest font-semibold">VISTA PRELIMINAR DE EXPEDIENTE</span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => window.print()}
              className="px-4 py-1.5 bg-[#d4af37] hover:bg-[#e5c460] text-[#0e1511] text-xs font-tech uppercase tracking-wider font-semibold transition-colors flex items-center space-x-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir / Guardar PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-[#c2b8a3] hover:text-[#f9f8f6] hover:bg-[#0e1511] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* The Formal Dossier Sheet */}
        <div className="p-8 sm:p-12 space-y-8 font-tech text-xs text-[#dde4dd] print:text-black print:p-6">
          
          {/* Header Seal */}
          <div className="border-b-2 border-[#d4af37] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.24em] text-[#d4af37] print:text-[#997300] font-semibold">
                HABITALL · HIGH CONSTRUCTION
              </div>
              <h1 className="font-display text-3xl font-medium text-[#f9f8f6] print:text-black mt-1">
                Expediente de Viabilidad & Anteproyecto
              </h1>
              <p className="text-[11px] text-[#c2b8a3] print:text-gray-600 mt-0.5">
                Estudio Bioclimático y Estructural de Finca · Yopal, Casanare
              </p>
            </div>

            <div className="text-left sm:text-right font-tech text-[11px] space-y-0.5">
              <span className="text-[#d4af37] print:text-[#997300] font-bold block">{dossierRef}</span>
              <span className="text-[#c2b8a3] print:text-gray-600 block">EMISIÓN: {dateStr}</span>
              <span className="text-[#8d928d] print:text-gray-500 block">ESTADO: ANTEPROYECTO TÉCNICO</span>
            </div>
          </div>

          {/* Project Parameters Ledger */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#1b2820] print:bg-gray-100 p-4 border border-[#c2b8a3]/20">
            <div>
              <span className="text-[9px] uppercase text-[#8d928d] print:text-gray-500 block">UBICACIÓN:</span>
              <span className="font-semibold text-[#f9f8f6] print:text-black">{dossier.municipalityName}</span>
            </div>
            <div>
              <span className="text-[9px] uppercase text-[#8d928d] print:text-gray-500 block">TOPOGRAFÍA:</span>
              <span className="font-semibold text-[#f9f8f6] print:text-black uppercase">{dossier.terrainType}</span>
            </div>
            <div>
              <span className="text-[9px] uppercase text-[#8d928d] print:text-gray-500 block">ÁREA CUBIERTA:</span>
              <span className="font-semibold text-[#d4af37] print:text-[#997300]">{dossier.areaM2} M²</span>
            </div>
            <div>
              <span className="text-[9px] uppercase text-[#8d928d] print:text-gray-500 block">MADERA ESTRUCTURAL:</span>
              <span className="font-semibold text-[#f9f8f6] print:text-black uppercase">{dossier.timberSpecies}</span>
            </div>
          </div>

          {/* Bioclimatic & Civil Recommendations */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#f9f8f6] print:text-black border-b border-[#c2b8a3]/20 pb-1.5">
              01. Prescripciones Técnicas del Predio
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[11px] text-[#c2b8a3] print:text-gray-700">
              <div className="p-3 bg-[#0e1511] print:bg-white border border-[#c2b8a3]/15 space-y-1">
                <span className="text-[#d4af37] print:text-[#997300] font-semibold block">SISTEMA DE CIMENTACIÓN:</span>
                <p>
                  {dossier.terrainType === 'ribera' 
                    ? 'Pilotes hincados a 6 metros de profundidad para salvar cota máxima de inundación aluvial del río.'
                    : dossier.terrainType === 'piedemonte'
                    ? 'Zapatas escalonadas con muros de contención en gavión ciclópeo de piedra de río.'
                    : 'Zapatas aisladas en concreto reforzado amarradas con vigas de cimentación sismorresistentes.'}
                </p>
              </div>

              <div className="p-3 bg-[#0e1511] print:bg-white border border-[#c2b8a3]/15 space-y-1">
                <span className="text-[#d4af37] print:text-[#997300] font-semibold block">ENLACE SOLAR & VIENTOS:</span>
                <p>
                  Aleros perimetrales proyectados de 3.20 metros con inclinación de 14° Nororiente para captar vientos alisios diurnos y neutralizar la radiación solar incidente.
                </p>
              </div>
            </div>
          </div>

          {/* Add-on Modules Table */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#f9f8f6] print:text-black border-b border-[#c2b8a3]/20 pb-1.5">
              02. Módulos & Especificaciones Integradas
            </h2>
            <div className="border border-[#c2b8a3]/20 overflow-hidden">
              <table className="w-full text-left text-[11px]">
                <thead className="bg-[#1b2820] print:bg-gray-200 text-[#c2b8a3] print:text-black border-b border-[#c2b8a3]/20">
                  <tr>
                    <th className="p-2.5">MÓDULO</th>
                    <th className="p-2.5">ESPECIFICACIÓN TÉCNICA</th>
                    <th className="p-2.5 text-right">VALOR ({dossier.currency})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#c2b8a3]/15">
                  <tr className="bg-[#0e1511]/40 print:bg-white">
                    <td className="p-2.5 font-semibold text-[#f9f8f6] print:text-black">
                      Estructura Principal ({dossier.areaM2} m²)
                    </td>
                    <td className="p-2.5 text-[#c2b8a3] print:text-gray-600">
                      Pórticos de acero HEB + Cerchas y Celosías en {dossier.timberSpecies.toUpperCase()}
                    </td>
                    <td className="p-2.5 text-right font-semibold text-[#f9f8f6] print:text-black">
                      {dossier.currency === 'COP'
                        ? `$${Math.round((dossier.totalCOP - dossier.selectedModules.reduce((a: any, b: any) => a + b.costCOP, 0)) / 1000000).toLocaleString()}M`
                        : `$${Math.round((dossier.totalUSD - dossier.selectedModules.reduce((a: any, b: any) => a + b.costUSD, 0))).toLocaleString()}`}
                    </td>
                  </tr>
                  {dossier.selectedModules.map((m: any, idx: number) => (
                    <tr key={idx} className="bg-[#0e1511]/20 print:bg-white">
                      <td className="p-2.5 font-semibold text-[#f9f8f6] print:text-black">{m.name}</td>
                      <td className="p-2.5 text-[#c2b8a3] print:text-gray-600">{m.description}</td>
                      <td className="p-2.5 text-right font-semibold text-[#d4af37] print:text-[#997300]">
                        {dossier.currency === 'COP'
                          ? `$${(m.costCOP / 1000000).toFixed(1)}M`
                          : `$${m.costUSD.toLocaleString()}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Investment & Timeline Summary */}
          <div className="bg-[#1b2820] print:bg-gray-100 p-5 border border-[#d4af37]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase text-[#8d928d] print:text-gray-500 block">
                PLAZO ESTIMADO DE EJECUCIÓN:
              </span>
              <span className="font-bold text-sm text-[#f9f8f6] print:text-black">
                {dossier.totalWeeks} Semanas (Prefabricación + Montaje In-Situ)
              </span>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-[10px] uppercase text-[#d4af37] print:text-[#997300] font-bold block">
                TOTAL PRESUPUESTO ESTIMADO ({dossier.currency}):
              </span>
              <span className="font-display text-2xl font-bold text-[#d4af37] print:text-[#997300]">
                {dossier.currency === 'COP'
                  ? `$${Math.round(dossier.totalCOP / 1000000).toLocaleString()} Millones COP`
                  : `$${dossier.totalUSD.toLocaleString()} USD`}
              </span>
            </div>
          </div>

          {/* Signatures & Seal Section */}
          <div className="pt-8 border-t border-[#c2b8a3]/20 grid grid-cols-2 gap-8 text-center text-[10px]">
            <div className="space-y-1">
              <div className="h-10 border-b border-[#c2b8a3]/40 print:border-black flex items-end justify-center pb-1 font-serif italic text-xs text-[#d4af37] print:text-black">
                Habitall Estructuras
              </div>
              <span className="font-semibold text-[#f9f8f6] print:text-black block">ING. ESTRUCTURAL RESIDENTE</span>
              <span className="text-[#8d928d] print:text-gray-500 block">Matrícula Profesional CPIC · Casanare</span>
            </div>

            <div className="space-y-1">
              <div className="h-10 border-b border-[#c2b8a3]/40 print:border-black flex items-end justify-center pb-1 font-serif italic text-xs text-[#d4af37] print:text-black">
                Habitall Bioclimática
              </div>
              <span className="font-semibold text-[#f9f8f6] print:text-black block">ARQ. DIRECTOR DE PROYECTO</span>
              <span className="text-[#8d928d] print:text-gray-500 block">Colegio Colombiano de Arquitectos</span>
            </div>
          </div>

        </div>

        {/* Modal Bottom Actions */}
        <div className="bg-[#1b2820] border-t border-[#c2b8a3]/20 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0 print:hidden">
          <button
            onClick={onClose}
            className="text-xs font-tech text-[#c2b8a3] hover:text-[#f9f8f6]"
          >
            ← Volver al Configurador
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="px-6 py-3 bg-[#d4af37] hover:bg-[#e5c460] text-[#0e1511] text-xs font-tech font-semibold uppercase tracking-wider transition-colors"
          >
            Agendar Visita Topográfica para este Expediente
          </button>
        </div>

      </div>
    </div>
  );
};
