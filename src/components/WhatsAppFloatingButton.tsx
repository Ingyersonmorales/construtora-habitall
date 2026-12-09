import React, { useState } from 'react';
import {
  MessageCircle,
  Phone,
  X,
  HardHat,
  Building2,
  ChevronUp,
} from 'lucide-react';
import { City } from '../types';

interface WhatsAppFloatingButtonProps {
  selectedCity: City;
}

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({
  selectedCity,
}) => {
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const openWhatsApp = (type: string) => {
    let msg = '';
    if (type === 'ingeniero') {
      msg = `¡Hola HABITALL! Deseo hablar directamente con un Ingeniero Civil para una consulta de obra en ${
        selectedCity !== 'Todos' ? selectedCity : 'los Llanos'
      }.`;
    } else if (type === 'propiedades') {
      msg = `¡Hola HABITALL! Quiero recibir el catálogo actualizado de lotes y casas en ${
        selectedCity !== 'Todos' ? selectedCity : 'Yopal y Villavicencio'
      }.`;
    } else {
      msg = `¡Hola HABITALL! Solicito información general de servicios inmobiliarios y de construcción.`;
    }

    window.open(`https://wa.me/573104567890?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    setIsOpenMenu(false);
  };

  return (
    <>
      {/* Desktop & Tablet Floating Widget (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 select-none">
        
        {/* Floating Menu Popover */}
        {isOpenMenu && (
          <div className="bg-slate-950 border border-slate-700 text-white rounded-2xl p-4 shadow-2xl space-y-3 w-72 mb-2 animate-in fade-in slide-in-from-bottom-3 duration-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Atención Inmediata
                </span>
              </div>
              <button
                onClick={() => setIsOpenMenu(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-slate-400">
              Conecta de inmediato con nuestro equipo técnico en Yopal y Villavicencio:
            </p>

            <div className="space-y-1.5">
              <button
                onClick={() => openWhatsApp('ingeniero')}
                className="w-full text-left p-2 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs font-semibold flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <HardHat className="w-4 h-4 text-amber-500" />
                  <span>Hablar con Ingeniero Civil</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-bold">Online</span>
              </button>

              <button
                onClick={() => openWhatsApp('propiedades')}
                className="w-full text-left p-2 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs font-semibold flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-amber-500" />
                  <span>Asesor de Inmuebles</span>
                </div>
                <span className="text-[10px] text-slate-400">Llanos</span>
              </button>
            </div>
          </div>
        )}

        {/* Main Floating Trigger Button */}
        <button
          id="floating-whatsapp-trigger"
          onClick={() => setIsOpenMenu(!isOpenMenu)}
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-2xl shadow-emerald-600/40 transition-all duration-300 transform hover:scale-105 active:scale-95 group cursor-pointer"
          aria-label="Contactar por WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-slate-950 stroke-emerald-500 text-slate-950" />
          <span className="hidden sm:inline-block font-extrabold pr-1">
            WhatsApp Directo
          </span>
          <span className="flex h-2.5 w-2.5 relative -ml-1">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-950 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-slate-950"></span>
          </span>
        </button>

      </div>
    </>
  );
};
