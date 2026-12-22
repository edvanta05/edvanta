/**
 * useDialogoModal — foco de un diálogo modal (carrito, 21-dic-2026)
 *
 * PageSpeed marcaba el carrito cerrado: tenía aria-hidden="true" pero sus
 * botones y enlaces seguían recibiendo el foco con Tab. Este hook:
 *
 * - cerrado: pone `inert` en el panel (ni foco ni lector de pantalla);
 * - al abrir: guarda el elemento que tenía el foco (el botón del carrito)
 *   y lleva el foco al primer control del panel;
 * - abierto: Tab y Mayús+Tab dan la vuelta dentro del panel;
 * - al cerrar: devuelve el foco al elemento guardado.
 *
 * Escape lo maneja el componente (ya cerraba el carrito). Devuelve el ref
 * que va en el elemento con role="dialog".
 */
import { useEffect, useRef } from 'react';

const ENFOCABLES = [
  'a[href]', 'area[href]', 'button:not([disabled])', 'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])', 'textarea:not([disabled])', 'iframe', '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(',');

/** Controles del panel que se pueden enfocar ahora (visibles y sin inert). */
export function enfocablesDe(panel) {
  if (!panel) return [];
  return [...panel.querySelectorAll(ENFOCABLES)].filter((el) => !el.closest('[inert]') && el.getAttribute('aria-hidden') !== 'true');
}

export function useDialogoModal(abierto) {
  const panel = useRef(null);
  const previo = useRef(null);

  useEffect(() => {
    const el = panel.current;
    if (!el) return undefined;
    el.inert = !abierto;
    if (!abierto) {
      // Devuelve el foco solo si quedó dentro del panel o en <body> (no
      // se lo quita a algo que la persona ya eligió, p. ej. un enlace).
      const destino = previo.current;
      previo.current = null;
      const activo = document.activeElement;
      if (destino?.isConnected && typeof destino.focus === 'function' && (!activo || activo === document.body || el.contains(activo))) {
        destino.focus();
      }
      return undefined;
    }

    previo.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const enfocar = () => {
      if (el.contains(document.activeElement)) return;
      const [primero] = enfocablesDe(el);
      (primero || el).focus({ preventScroll: true });
    };
    // Un cuadro después: el panel ya es visible (visibility) y acepta el foco.
    const id = requestAnimationFrame(enfocar);

    const alTeclear = (e) => {
      if (e.key !== 'Tab') return;
      const lista = enfocablesDe(el);
      if (!lista.length) { e.preventDefault(); el.focus(); return; }
      const primero = lista[0];
      const ultimo = lista[lista.length - 1];
      const activo = document.activeElement;
      if (e.shiftKey && (activo === primero || !el.contains(activo))) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && (activo === ultimo || !el.contains(activo))) { e.preventDefault(); primero.focus(); }
    };
    document.addEventListener('keydown', alTeclear);
    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener('keydown', alTeclear);
    };
  }, [abierto]);

  return panel;
}
