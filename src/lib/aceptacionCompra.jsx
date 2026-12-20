/**
 * ============================================================
 *  aceptacionCompra.jsx — Aceptación expresa antes de pagar un curso
 *
 *  Desde el 20-nov-2026 los cursos propios se venden completos. Antes de
 *  abrir Mercado Pago, la persona acepta los términos y pide que el acceso
 *  empiece de inmediato; por eso no aplica el retracto (Ley 1480 de 2011,
 *  art. 47, num. 1). El servidor exige `aceptaTerminos: true` y guarda la
 *  constancia en el pago y en la bitácora (api/lib/aula/checkout.js).
 *
 *  `pedirAceptacion({ paypal, origen })` abre un diálogo y responde el medio
 *  con que sigue al pago ('mercadopago' o 'paypal') o false si canceló. Con
 *  `paypal` ({ activo, usd }, lo informa la API solo si PayPal está
 *  configurado) el diálogo deja elegir el medio; sin él va a Mercado Pago.
 *  `origen` ('carrito' o 'curso', por defecto) solo cambia el nombre del
 *  primer paso de la línea de pasos.
 *  Lo usan todos los caminos de compra: la ficha del curso, la
 *  inscripción, el aula y el carrito. TEXTO_ACEPTACION es copia del
 *  servidor; una prueba revisa que digan lo mismo.
 *
 *  Diseño (dic-2026, estilo de la landing aprobada): hoja inferior en el celular y ventana centrada en
 *  escritorio; línea de pasos (paso 2: Confirmar y aceptar); medios de pago
 *  como tarjetas; foco atrapado dentro del diálogo, Escape cancela y el
 *  foco vuelve a donde estaba. Estilos en src/styles/carrito.css (.compra-*).
 * ============================================================
 */

import { useEffect, useId, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import PasosCompra, { PASO, pasosDeCompra } from '../components/compra/PasosCompra';
import { InsigniasDeMedios, mediosDePago, textoUsd } from '../components/compra/MediosDePago';

export const TEXTO_ACEPTACION = 'Acepto los términos y condiciones y pido que el acceso al curso empiece de inmediato. Entiendo que, por eso, no aplica el derecho de retracto (Ley 1480 de 2011, art. 47, num. 1).';

const MEDIOS = [
  { id: 'mercadopago', nombre: 'Mercado Pago', detalle: () => 'Tarjeta, PSE, Nequi o Efecty · pesos colombianos (COP)', insignias: true },
  { id: 'paypal', nombre: 'PayPal', detalle: (usd) => `Tarjeta internacional o cuenta PayPal · ${textoUsd(usd)}` },
];

const ENFOCABLES = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Solo Mercado Pago lleva insignias: en PayPal repetirían el detalle.
function Insignias({ id, usd }) {
  const grupo = mediosDePago({ paypalUsd: usd }).find((g) => g.id === id);
  return grupo ? <InsigniasDeMedios medios={grupo.medios} corto className="compra-medio__insignias" /> : null;
}

function ElegirMedio({ medio, onElegir, usd }) {
  return (
    <fieldset className="compra-medios">
      <legend className="compra-subtitulo">¿Cómo quieres pagar?</legend>
      <div className="compra-medios__lista">
        {MEDIOS.map((m) => (
          <label key={m.id} className={`compra-medio ${medio === m.id ? 'is-elegido' : ''}`.trim()}>
            <input type="radio" name="medio-de-pago" value={m.id} checked={medio === m.id} onChange={() => onElegir(m.id)} />
            <span className="compra-medio__texto">
              <span className="compra-medio__nombre">{m.nombre}</span>
              <span className="compra-medio__detalle">{m.detalle(usd)}</span>
              {m.insignias && <Insignias id={m.id} usd={usd} />}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Sin PayPal no hay nada que elegir: se dice con qué se paga. */
function MedioUnico() {
  return (
    <div className="compra-medios">
      <p className="compra-subtitulo">Pagas con Mercado Pago</p>
      <div className="compra-medio compra-medio--fijo">
        <span className="compra-medio__texto">
          <span className="compra-medio__detalle">{MEDIOS[0].detalle()}</span>
          <Insignias id="mercadopago" />
        </span>
      </div>
    </div>
  );
}

function DialogoAceptacion({ onResponder, paypal, origen }) {
  const [acepto, setAcepto] = useState(false);
  const [aviso, setAviso] = useState(false);
  const [medio, setMedio] = useState('mercadopago');
  const casilla = useRef(null);
  const panel = useRef(null);
  const idTexto = useId();
  const conPayPal = Boolean(paypal?.activo && Number(paypal.usd) > 0);
  const elegido = conPayPal ? medio : 'mercadopago';
  // El botón queda siempre visible (un ed-btn desactivado pierde su fondo):
  // sin la casilla marcada, la señala en vez de seguir.
  const seguir = () => {
    if (!acepto) { setAviso(true); casilla.current?.focus(); return; }
    onResponder(elegido);
  };

  useEffect(() => {
    // El foco entra al diálogo (se lee el título) y el fondo no se desplaza.
    panel.current?.focus();
    const desplazamiento = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const alTeclado = (e) => {
      if (e.key === 'Escape') { onResponder(false); return; }
      if (e.key !== 'Tab' || !panel.current) return;
      // El tabulador da la vuelta dentro del diálogo, sin salir a la página.
      const lista = [...panel.current.querySelectorAll(ENFOCABLES)];
      if (!lista.length) return;
      const primero = lista[0];
      const ultimo = lista[lista.length - 1];
      const activo = document.activeElement;
      if (e.shiftKey && (activo === primero || activo === panel.current)) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && activo === ultimo) { e.preventDefault(); primero.focus(); }
    };
    window.addEventListener('keydown', alTeclado);
    return () => {
      window.removeEventListener('keydown', alTeclado);
      document.body.style.overflow = desplazamiento;
    };
  }, [onResponder]);

  return (
    // Tocar fuera no cancela: en el celular un toque accidental en el fondo
    // cerraba el diálogo y la persona se quedaba sin llegar al pago.
    <div className="edvanta-theme compra-estilo compra-velo">
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="aceptacion-titulo"
        aria-describedby={idTexto}
        tabIndex={-1}
        className="compra-dialogo"
      >
        <div className="compra-dialogo__cabeza">
          <PasosCompra pasos={pasosDeCompra({ conCursos: true, origen })} actual={PASO.confirmar} />
          <button type="button" className="compra-cerrar" onClick={() => onResponder(false)} aria-label="Cerrar y volver sin pagar">
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" /></svg>
          </button>
        </div>

        <div className="compra-dialogo__cuerpo">
          <p className="compra-kicker">Curso completo con certificado</p>
          <h2 id="aceptacion-titulo" className="compra-titulo">Antes de ir al pago</h2>
          <p id={idTexto} className="compra-texto">
            Con la compra se abren todas las clases, las evaluaciones, los foros y tu certificado verificable. El acceso empieza apenas se apruebe el pago.
          </p>

          {conPayPal ? <ElegirMedio medio={medio} onElegir={setMedio} usd={paypal.usd} /> : <MedioUnico />}

          <label className={`compra-acepto ${aviso && !acepto ? 'is-aviso' : ''} ${acepto ? 'is-marcado' : ''}`.trim()}>
            <input ref={casilla} type="checkbox" checked={acepto} onChange={(e) => { setAcepto(e.target.checked); setAviso(false); }} aria-describedby={aviso && !acepto ? 'aceptacion-aviso' : undefined} />
            <span>
              {TEXTO_ACEPTACION}{' '}
              <a href="/terminos" target="_blank" rel="noopener noreferrer">Leer los términos</a>
            </span>
          </label>
          {aviso && !acepto && (
            <p id="aceptacion-aviso" role="alert" className="compra-aviso">Marca la casilla para continuar al pago.</p>
          )}
        </div>

        {/* «Ir al pago» a la derecha y más ancho; «Cancelar» al lado, para que la casilla quepa en pantalla. */}
        <div className="compra-dialogo__pie">
          <div className="compra-acciones">
            <button type="button" onClick={() => onResponder(false)} className="compra-btn compra-btn--secundario">Cancelar</button>
            <button type="button" aria-disabled={!acepto} onClick={seguir} className="compra-btn compra-btn--primario compra-btn--lg">Ir al pago<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
          </div>
          <p className="compra-seguro">
            <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="9" width="12" height="8" rx="2" /><path d="M7 9V6.5a3 3 0 016 0V9" /></svg>
            {elegido === 'paypal'
              ? `Pagas ${textoUsd(paypal.usd)} en la página segura de PayPal. Edvanta no ve los datos de tu tarjeta.`
              : 'Pagas en la página segura de Mercado Pago. Edvanta no ve los datos de tu tarjeta.'}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Abre el diálogo. Responde el medio elegido ('mercadopago' | 'paypal')
 * o false si la persona canceló. `paypal` ({ activo, usd }) ofrece PayPal.
 */
export function pedirAceptacion({ paypal = null, origen = 'curso' } = {}) {
  if (typeof document === 'undefined') return Promise.resolve(false);
  return new Promise((resolver) => {
    const contenedor = document.createElement('div');
    document.body.appendChild(contenedor);
    const raiz = createRoot(contenedor);
    const anterior = document.activeElement;
    const responder = (si) => {
      raiz.unmount();
      contenedor.remove();
      try { anterior?.focus?.(); } catch { /* sin foco previo */ }
      resolver(si);
    };
    raiz.render(<DialogoAceptacion onResponder={responder} paypal={paypal} origen={origen} />);
  });
}
