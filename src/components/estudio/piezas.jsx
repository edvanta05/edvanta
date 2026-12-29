/**
 * Piezas del rediseño para exámenes, casos clínicos, vademécum y fichas
 * de salud: héroe corto, «Mostrar más», lista por letra y avisos. Usan
 * las clases de edvanta-sitio.css (solo valen dentro de .pg) y las
 * propias de edvanta-practica.css (prefijo practi-).
 */
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, ChevronRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { Boton, Migas } from '../edvanta/instituciones';
import { simplificar } from '../../lib/vademecum/buscar.js';
import { updatePageSeo } from '../../utils/seo.js';
import '../../styles/edvanta-sitio.css';
import '../../styles/edvanta-practica.css';

/** «Examen de asma» o «Manzanilla: para qué sirve», con la segunda parte en violeta. */
export function dosTonos(titulo) {
  const m = String(titulo).match(/^(Examen(?: avanzado)? de|Caso clínico de|[^:]{2,70}:) (.+)$/);
  return m ? <>{m[1]} <em>{m[2]}</em></> : titulo;
}

/**
 * Héroe corto de una página de detalle. `datos` son textos o [icono, texto].
 * Lo que llega como `children` (elegir modo, buscador) va a la derecha,
 * fuera de .pg para que conserve sus propios estilos.
 */
export function HeroeCorto({ fondo = 'l', migas = [], titulo, texto, datos = [], nota, acciones, children }) {
  return (
    <header className={`practi-h practi-h--${fondo}`}>
      <div className={`practi-ancho practi-h__caja ${children ? '' : 'practi-h__caja--sola'}`}>
        <div className="pg practi-suelto">
          <Migas items={migas.map(([label, to]) => ({ label, to }))} />
          <div className="tx">
            <h1 className="h1 sm">{typeof titulo === 'string' ? dosTonos(titulo) : titulo}</h1>
            {texto && <p className="ld">{texto}</p>}
            {acciones && <div className="act">{acciones}</div>}
            {datos.length > 0 && (
              <ul className="pf">
                {datos.map((d) => {
                  const [D, t] = Array.isArray(d) ? d : [Check, d];
                  return <li key={t}><D className="i" aria-hidden="true" />{t}</li>;
                })}
              </ul>
            )}
            {nota && <p className="practi-pie">{nota}</p>}
          </div>
        </div>
        {children && <div className="practi-h__accion">{children}</div>}
      </div>
    </header>
  );
}

/** Muestra el resto de una lista que ya está en la página, oculta. */
export function BotonMas({ onClick, children = 'Mostrar más' }) {
  return (
    <button type="button" className="bt s" onClick={onClick}>
      {children}<i aria-hidden="true"><ChevronDown className="i" /></i>
    </button>
  );
}

/** Cuando la búsqueda no encuentra nada, con la salida a la mano. */
export function Vacio({ titulo, children, onVerTodo }) {
  return (
    <div className="no0">
      <h3>{titulo}</h3>
      <p>{children}</p>
      <button type="button" className="bt s" onClick={onVerTodo}>Ver todo<i aria-hidden="true"><ChevronDown className="i" /></i></button>
    </div>
  );
}

/** Aviso de salud al pie de una lista. */
export function Aviso({ children }) {
  return <p className="practi-nota"><ShieldCheck className="i" aria-hidden="true" /><span>{children}</span></p>;
}

/** Enlaces en filas. `items`: [[texto, dirección]]; los de afuera abren otra pestaña. */
export function Filas({ items }) {
  return (
    <ul className="practi-filas">
      {items.map(([t, u]) => (
        <li key={u}>
          {/^https?:/.test(u)
            ? <a href={u} target="_blank" rel="noopener noreferrer">{t}<ExternalLink className="i" aria-hidden="true" /></a>
            : <Link to={u}>{t}<ChevronRight className="i" aria-hidden="true" /></Link>}
        </li>
      ))}
    </ul>
  );
}

/** Preguntas que se abren. `items`: [[pregunta, respuesta]]. */
export function Preguntas({ items }) {
  return (
    <div className="practi-faq">
      {items.map(([q, r]) => (
        <details key={q}><summary><h3>{q}</h3><ChevronDown className="i" aria-hidden="true" /></summary><p>{r}</p></details>
      ))}
    </div>
  );
}

const contar = (n) => (n === 1 ? '1 resultado' : `${n} resultados`);

/**
 * Fichas de la A a la Z. `fichas`: [{ slug, ruta, nombre, clase, texto }].
 * Todas quedan en la página; se ven las de la letra elegida o, si hay una
 * búsqueda, las de `encontradas` (un Set de slugs).
 */
export function FichasPorLetra({ fichas, encontradas = null, onLetra }) {
  const { orden, letras } = useMemo(() => {
    const o = fichas
      .map((f) => ({ ...f, letra: simplificar(f.nombre)[0].toUpperCase() }))
      .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    return { orden: o, letras: [...new Set(o.map((f) => f.letra))] };
  }, [fichas]);
  const [letra, setLetra] = useState(letras[0]);
  const seVe = (f) => (encontradas ? encontradas.has(f.slug) : f.letra === letra);
  const n = orden.filter(seVe).length;

  return (
    <>
      <div className="az" role="group" aria-label="Elegir por letra">
        {letras.map((l) => {
          const activa = !encontradas && l === letra;
          return (
            <button key={l} type="button" className={activa ? 'on' : ''} aria-pressed={activa} aria-label={`Letra ${l}`} onClick={() => { setLetra(l); onLetra?.(); }}>{l}</button>
          );
        })}
      </div>
      <div className="azg">
        <div className="azl" aria-live="polite">
          <b className={encontradas ? 'practi-cifra' : ''} aria-hidden={encontradas ? 'true' : undefined}>{encontradas ? n : letra}</b>
          <span>{contar(n)}</span>
        </div>
        <div>
          <ul>
            {orden.map((f) => (
              <li key={f.slug} hidden={!seVe(f)}>
                <Link to={f.ruta}><b>{f.nombre}</b><small>{f.clase}</small>{f.texto && <em>{f.texto}</em>}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

/** Página de una dirección que no existe, con la salida. */
/**
 * Aviso de que una dirección no corresponde a nada.
 *
 * Marca la página noindex por su cuenta: la dirección responde 200 porque
 * el sitio es una aplicación de una sola página, y sin esto Google la lee
 * como una copia indexable de la plantilla (soft 404).
 */
export function NoEsta({ titulo, texto, to, boton }) {
  useEffect(() => {
    updatePageSeo({
      title: `${titulo} | Edvanta`,
      description: texto,
      robots: 'noindex,follow',
      canonical: null,
    });
  }, [titulo, texto]);

  return (
    <div className="pg">
      <section className="s2 practi-noesta">
        <div className="wrap s2h">
          <h1>{titulo}</h1>
          <p>{texto}</p>
          <Boton to={to}>{boton}</Boton>
        </div>
      </section>
    </div>
  );
}
