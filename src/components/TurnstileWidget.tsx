/// <reference types="vite/client" />
import React, { useEffect, useRef, useState } from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

interface TurnstileRenderOptions {
  sitekey: string;
  theme?: 'light' | 'dark' | 'auto';
  size?: 'normal' | 'compact' | 'flexible';
  callback?: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
  'timeout-callback'?: () => void;
}

interface TurnstileApi {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let turnstileScriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstileScript(): Promise<TurnstileApi> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Turnstile solo está disponible en el navegador.'));
  }

  if (window.turnstile) {
    return Promise.resolve(window.turnstile);
  }

  if (turnstileScriptPromise) {
    return turnstileScriptPromise;
  }

  turnstileScriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${TURNSTILE_SCRIPT_SRC}"]`
    );

    const resolveWhenReady = () => {
      if (window.turnstile) {
        resolve(window.turnstile);
      } else {
        turnstileScriptPromise = null;
        reject(new Error('No se pudo inicializar Cloudflare Turnstile.'));
      }
    };

    if (existingScript) {
      if (window.turnstile) {
        resolve(window.turnstile);
        return;
      }
      existingScript.addEventListener('load', resolveWhenReady, { once: true });
      existingScript.addEventListener(
        'error',
        () => {
          turnstileScriptPromise = null;
          reject(new Error('No se pudo cargar la verificación anti-bot.'));
        },
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = resolveWhenReady;
    script.onerror = () => {
      turnstileScriptPromise = null;
      reject(new Error('No se pudo cargar la verificación anti-bot.'));
    };
    document.head.appendChild(script);
  });

  return turnstileScriptPromise;
}

export interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  resetTrigger?: number;
  theme?: 'light' | 'dark' | 'auto';
  className?: string;
}

export const TurnstileWidget = ({
  onVerify,
  resetTrigger = 0,
  theme = 'dark',
  className = '',
}: TurnstileWidgetProps): React.ReactElement => {
  const resolvedTheme: 'light' | 'dark' | 'auto' = theme;
  const siteKey = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim() || '';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onVerifyRef = useRef(onVerify);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    onVerifyRef.current = onVerify;
  }, [onVerify]);

  useEffect(() => {
    if (!siteKey) {
      onVerifyRef.current('');
      setIsVerified(false);
      return;
    }

    let isMounted = true;

    loadTurnstileScript()
      .then((turnstile) => {
        if (!isMounted || !containerRef.current) return;

        if (widgetIdRef.current) {
          try {
            turnstile.remove(widgetIdRef.current);
          } catch {
            // Ignora si el widget ya fue desmontado
          }
          widgetIdRef.current = null;
        }

        containerRef.current.innerHTML = '';

        widgetIdRef.current = turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme: resolvedTheme,
          callback: (token: string) => {
            if (!isMounted) return;
            setStatusMessage(null);
            setIsVerified(Boolean(token));
            onVerifyRef.current(token);
          },
          'expired-callback': () => {
            if (!isMounted) return;
            setIsVerified(false);
            setStatusMessage('La verificación anti-bot expiró. Complétala nuevamente para enviar.');
            onVerifyRef.current('');
            if (widgetIdRef.current && window.turnstile) {
              try {
                window.turnstile.reset(widgetIdRef.current);
              } catch {
                // Ignora si el widget ya no existe
              }
            }
          },
          'timeout-callback': () => {
            if (!isMounted) return;
            setIsVerified(false);
            setStatusMessage('La verificación anti-bot agotó el tiempo. Intenta nuevamente.');
            onVerifyRef.current('');
          },
          'error-callback': () => {
            if (!isMounted) return;
            setIsVerified(false);
            setStatusMessage('Error al validar la verificación anti-bot. Recarga o intenta nuevamente.');
            onVerifyRef.current('');
          },
        });
      })
      .catch(() => {
        if (!isMounted) return;
        setIsVerified(false);
        setStatusMessage('No se pudo cargar la verificación anti-bot. Revisa tu conexión e intenta nuevamente.');
        onVerifyRef.current('');
      });

    return () => {
      isMounted = false;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignora errores de limpieza
        }
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, resolvedTheme]);

  useEffect(() => {
    if (resetTrigger <= 0) return;
    setIsVerified(false);
    setStatusMessage(null);
    onVerifyRef.current('');
    if (widgetIdRef.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // Ignora errores de reinicio
      }
    }
  }, [resetTrigger]);

  if (!siteKey) {
    return (
      <div
        className={`p-3 rounded-xl bg-amber-500/10 border border-amber-500/35 text-amber-200 text-xs flex items-start gap-2.5 ${className}`}
        role="alert"
      >
        <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <span>
          Verificación anti-bot no configurada (falta <code className="font-mono text-amber-100">VITE_TURNSTILE_SITE_KEY</code>). El envío permanecerá deshabilitado hasta configurar la clave pública de Turnstile.
        </span>
      </div>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between text-[11px] text-stone-400">
        <span className="flex items-center gap-1.5 font-medium">
          <ShieldCheck className={`w-3.5 h-3.5 ${isVerified ? 'text-emerald-400' : 'text-[#9C794D]'}`} />
          <span>Verificación de seguridad anti-bot *</span>
        </span>
        {isVerified && (
          <span className="text-emerald-400 font-semibold">Verificado</span>
        )}
      </div>

      <div ref={containerRef} className="min-h-[65px]" />

      {statusMessage && (
        <p className="text-xs text-amber-300 flex items-center gap-1.5" role="alert">
          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
          <span>{statusMessage}</span>
        </p>
      )}
    </div>
  );
};
