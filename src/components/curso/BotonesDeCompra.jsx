/**
 * ============================================================
 *  BotonesDeCompra — el mismo par de botones en todo el sitio
 *
 *  Pedido de Karla (22-nov-2026): «UX y SEO para que unda los botones
 *  correctos para que vendan mucho». En la ficha, las clases abiertas,
 *  los artículos, los casos clínicos, los exámenes y el vademécum:
 *
 *   · Principal: «Estudiar con certificado» → /carrito con el curso
 *     (/curso-de-…/inscripcion?camino=certificado lo agrega y lo abre, sin
 *     mostrar la landing).
 *   · Secundario: «Empezar la primera unidad gratis» → entra directo al
 *     aula (/curso-de-…/inscripcion?camino=gratis).
 *   · El precio real, con su condición (Ley 1480: la publicidad obliga).
 *     Debe coincidir con api/lib/precio-certificado.js.
 *   · Cada clic se mide: trackEvent('curso_cta_click', { camino, origen, curso }).
 *   · Solo se vende lo que se vende: antes de mostrar la compra se lee la
 *     ficha (/api/ficha/…) y debe ser un curso propio con precio. Un curso
 *     curado (Edutin, Coursera…) o sin precio muestra «Ver el curso».
 * ============================================================
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { trackEvent } from '../../utils/analytics';
import { apiUrl } from '../../config/api';
import '../../styles/botones-compra.css';

/** Mientras no se sabe el precio del curso: el rango de niveles (api/lib/precio-certificado.js). */
export const PRECIO_CURSO_TEXTO = 'Curso completo con certificado: de COP 60.000 a COP 120.000 según el curso, si lo compras en los primeros 7 días desde tu inscripción.';

const cop = (n) => `COP ${Number(n).toLocaleString('es-CO')}`;

/** El precio real de ESTE curso, con su condición y su precio de lista. */
export function textoDePrecioCurso(precio, lista = null) {
  if (!(Number(precio) > 0)) return PRECIO_CURSO_TEXTO;
  const despues = Number(lista) > Number(precio) ? ` Precio de lista: ${cop(lista)}.` : '';
  return `Curso completo con certificado: ${cop(precio)} en Colombia si lo compras en los primeros 7 días desde tu inscripción.${despues}`;
}

const base = (cursoUrl) => `/${String(cursoUrl || '').replace(/^\/+/, '').replace(/\/+$/, '')}`;
export const rutaDeCompra = (cursoUrl) => `${base(cursoUrl)}/inscripcion?camino=certificado`;
export const rutaPrimeraUnidad = (cursoUrl) => `${base(cursoUrl)}/inscripcion?camino=gratis`;

/** ¿El curso se vende en Edvanta? { precio, lista } o null. Una consulta por curso y por visita. */
const seVende = new Map();
export function cursoEnVenta(cursoUrl) {
  const slug = base(cursoUrl).slice(1);
  if (!seVende.has(slug)) {
    seVende.set(slug, fetch(apiUrl(`/api/ficha/${encodeURIComponent(slug)}`))
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => (j?.ok && j.data?.capacidades?.inscribirse && Number(j.data?.certificado?.precio) > 0
        ? { precio: Number(j.data.certificado.precio), lista: Number(j.data.certificado.lista) || null }
        : null))
      .catch(() => null));
  }
  return seVende.get(slug);
}

export const medirCta = (camino, origen, curso, extra = {}) => trackEvent('curso_cta_click', { camino, origen, curso: base(curso), ...extra });

export default function BotonesDeCompra({ cursoUrl, origen, extra = {}, conPrecio = true, compacto = false, className = '' }) {
  const [enVenta, setEnVenta] = useState(null);
  useEffect(() => {
    if (!cursoUrl) return undefined;
    let vivo = true;
    cursoEnVenta(cursoUrl).then((v) => { if (vivo) setEnVenta(v); });
    return () => { vivo = false; };
  }, [cursoUrl]);
  if (!cursoUrl) return null;
  // Mientras se confirma, o si no se vende en Edvanta: solo el enlace al curso.
  if (!enVenta) {
    return (
      <div className={`edvanta-theme botones-compra ${compacto ? 'botones-compra--compacto' : ''} ${className}`.trim()}>
        <Link to={base(cursoUrl)} className="botones-compra__secundario" onClick={() => medirCta('ver_curso', origen, cursoUrl, extra)}>
          Ver el curso
        </Link>
      </div>
    );
  }
  return (
    <div className={`edvanta-theme botones-compra ${compacto ? 'botones-compra--compacto' : ''} ${className}`.trim()}>
      <div className="botones-compra__fila">
        <Link
          to={rutaDeCompra(cursoUrl)}
          className="ed-btn ed-btn--gradient ed-btn--lg"
          onClick={() => medirCta('certificado', origen, cursoUrl, extra)}
        >
          Estudiar con certificado <ArrowRight className="ed-btn__arrow" aria-hidden="true" />
        </Link>
        <Link
          to={rutaPrimeraUnidad(cursoUrl)}
          className="botones-compra__secundario"
          onClick={() => medirCta('primera_unidad', origen, cursoUrl, extra)}
        >
          Empezar la primera unidad gratis
        </Link>
      </div>
      {conPrecio && <p className="botones-compra__precio">{textoDePrecioCurso(enVenta.precio, enVenta.lista)}</p>}
    </div>
  );
}
