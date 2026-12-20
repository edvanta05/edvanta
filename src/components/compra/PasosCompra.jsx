/**
 * ============================================================
 *  PasosCompra.jsx — En qué paso de la compra va la persona
 *
 *  Una sola línea de pasos para el carrito, el diálogo «Antes de ir al
 *  pago» y el aviso de pago aprobado, para que el estudiante siempre sepa
 *  dónde está y qué sigue (dic-2026).
 *
 *  · Con un curso: Carrito (o Curso, si compra desde la ficha) →
 *    Confirmar y aceptar → Pagar → Acceso al aula.
 *  · Sin cursos (kits y packs): Carrito → Pagar → Recibir tu compra, porque
 *    no hay aceptación de términos ni aula.
 *
 *  Estilos en src/styles/carrito.css (.pasos-compra*), con los tokens --ds-*.
 * ============================================================
 */

export const PASO = { inicio: 0, confirmar: 1, pagar: 2, acceso: 3 };

/**
 * Los pasos según lo que se compra y desde dónde.
 * `conCursos`: hay al menos un curso (pide aceptación y abre el aula).
 * `origen`: 'carrito' o 'curso' (la ficha, la inscripción o el aula).
 */
export function pasosDeCompra({ conCursos = true, origen = 'carrito' } = {}) {
  const inicio = origen === 'carrito' ? 'Carrito' : 'Curso';
  return conCursos
    ? [inicio, 'Confirmar y aceptar', 'Pagar', 'Acceso al aula']
    : [inicio, 'Pagar', 'Recibir tu compra'];
}

/** La línea de pasos. `actual` es el índice del paso en curso. */
export default function PasosCompra({ pasos, actual = 0, className = '' }) {
  const total = pasos.length;
  const indice = Math.min(Math.max(actual, 0), total - 1);
  return (
    <nav className={`pasos-compra ${className}`.trim()} aria-label="Pasos de la compra">
      <p className="sr-only">{`Paso ${indice + 1} de ${total}: ${pasos[indice]}`}</p>
      <ol className="pasos-compra__lista" style={{ '--pasos': total }}>
        {pasos.map((nombre, i) => {
          const estado = i < indice ? 'hecho' : i === indice ? 'actual' : 'pendiente';
          return (
            <li
              key={nombre}
              className={`pasos-compra__paso pasos-compra__paso--${estado}`}
              aria-current={estado === 'actual' ? 'step' : undefined}
            >
              <span className="pasos-compra__marca" aria-hidden="true">
                {estado === 'hecho' ? (
                  <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5l3 3 6-7" /></svg>
                ) : i + 1}
              </span>
              <span className="pasos-compra__nombre">{nombre}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
