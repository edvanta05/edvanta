/** Dónde va la persona en la lectura: lo recuerda este dispositivo. */
import { useEffect } from 'react';
import { esApertura } from '../../../../api/lib/partes-de-clase.js';

const llave = (clave) => `edv-lectura:${clave}`;

/** La parte (data-voz) que está a la vista, o null si todavía no llega a la clase. */
export function parteALaVista() {
  const tope = window.innerHeight * 0.45;
  let id = null;
  for (const el of document.querySelectorAll('[data-voz]')) {
    if (el.getBoundingClientRect().top <= tope) id = el.dataset.voz; else break;
  }
  return id;
}

export function irALaLectura(id) {
  const el = document.querySelector(`[data-voz="${id}"]`);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.24;
  window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
}

export function lecturaGuardada(clave) {
  try { return localStorage.getItem(llave(clave)); } catch { return null; }
}

/** Guarda la parte visible mientras se lee; al llegar al resumen, la olvida. */
export function useRecordarLectura(clave, activa) {
  useEffect(() => {
    if (!activa) return undefined;
    let espera = null;
    const anotar = () => {
      espera = null;
      const id = parteALaVista();
      if (!id || esApertura(id)) return;
      try {
        if (id === 'resumen') localStorage.removeItem(llave(clave)); else localStorage.setItem(llave(clave), id);
      } catch { /* sin almacenamiento: no se recuerda */ }
    };
    const alMover = () => { if (!espera) espera = setTimeout(anotar, 700); };
    window.addEventListener('scroll', alMover, { passive: true });
    return () => { window.removeEventListener('scroll', alMover); clearTimeout(espera); };
  }, [clave, activa]);
}
