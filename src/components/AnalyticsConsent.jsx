import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const consentKey = 'edvanta_analytics_consent';
const measurementId = 'G-YZ83V7VLQ4';

function enableAnalytics() {
  if (window.__EDVANTA_ANALYTICS_CONSENT__ === true) return;
  window.__EDVANTA_ANALYTICS_CONSENT__ = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'denied' });
  window.gtag('config', measurementId, { anonymize_ip: true });

  if (!document.querySelector(`script[src*="${measurementId}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);
  }
}

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState(() => localStorage.getItem(consentKey));

  useEffect(() => {
    if (choice === 'granted') enableAnalytics();
    if (choice === 'denied') {
      window.__EDVANTA_ANALYTICS_CONSENT__ = false;
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
    }
  }, [choice]);

  // «Cambiar mis preferencias» (política de privacidad) vuelve a mostrar el aviso.
  useEffect(() => {
    const reabrir = () => setChoice(null);
    window.addEventListener('edvanta:preferencias-analitica', reabrir);
    return () => window.removeEventListener('edvanta:preferencias-analitica', reabrir);
  }, []);

  const choose = value => {
    localStorage.setItem(consentKey, value);
    setChoice(value);
    // El rastreador propio (lib/analitica.js) empieza una visita nueva con el permiso elegido.
    window.dispatchEvent(new CustomEvent('edvanta:consentimiento', { detail: value }));
  };

  if (choice) return null;

  return (
    <aside className="ed-cookies fixed bottom-3 right-3 z-[70] w-[calc(100%-1.5rem)] max-w-xs rounded-2xl border border-edvanta-border bg-white p-3 shadow-[0_18px_44px_rgba(23,34,59,.18)] sm:bottom-4 sm:right-4 sm:p-4" aria-label="Preferencias de analítica">
      <p className="text-sm leading-6 text-edvanta-muted">
        Usamos cookies necesarias y contamos las visitas sin saber quién eres. Con tu permiso, recordamos tu navegación para recomendarte cursos y contenidos. Ver <Link to="/privacidad" className="font-semibold text-[#215f64] underline">privacidad</Link>.
      </p>
      <div className="mt-2 flex gap-2 sm:mt-3">
        <button type="button" onClick={() => choose('denied')} className="min-h-11 flex-1 rounded-full border border-[#c5c0dc] px-3 text-sm font-semibold text-[#152d60] hover:bg-[#f5f4fb]">Solo necesarias</button>
        <button type="button" onClick={() => choose('granted')} className="min-h-11 flex-1 rounded-full bg-[#1f666c] px-3 text-sm font-semibold text-white hover:bg-[#152d60]">Aceptar</button>
      </div>
    </aside>
  );
}
