import React, { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';
import { LegalTab } from './LegalModal';

interface CookieBannerProps {
  onOpenLegalModal: (tab: LegalTab) => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenLegalModal }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('habitall_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptNecessary = () => {
    localStorage.setItem('habitall_cookie_consent', 'necessary_only');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-40 animate-in slide-in-from-bottom-5 duration-300">
      <div className="bg-slate-900/95 border border-slate-700/90 rounded-3xl p-5 shadow-2xl backdrop-blur-md text-slate-100 space-y-3.5">
        
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex-shrink-0">
              <Cookie className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Privacidad y Cookies</h4>
              <p className="text-[11px] text-slate-400">Protección de Datos • Ley 1581</p>
            </div>
          </div>
          <button
            onClick={handleAcceptNecessary}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            title="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Utilizamos únicamente almacenamiento técnico estrictamente necesario para recordar tus preferencias de navegación (sin rastreadores ni publicidad de terceros).
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
          <button
            onClick={handleAcceptNecessary}
            className="w-full sm:w-auto flex-1 py-2 px-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-colors shadow-md shadow-amber-500/20"
          >
            Entendido (Solo necesarias)
          </button>

          <button
            onClick={() => onOpenLegalModal('cookies')}
            className="text-[11px] text-amber-400 hover:underline py-1 px-2"
          >
            Ver Política
          </button>
        </div>

      </div>
    </div>
  );
};
