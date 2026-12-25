/**
 * Piezas de las entregas del aula (tus entregas, actividad, foro y quiz).
 *
 * Usan el diseño de la clase: la misma barra de arriba, una banda de título
 * lavanda y aqua, paneles redondeados y los botones en píldora. No piden
 * datos: cada página les pasa los suyos. Estilos en ./entregas.css.
 */
import { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle, ArrowRight, CalendarClock, Check, ChevronDown, Clock3,
} from 'lucide-react';
import { AyudaDeKarla } from '../components/AyudaWhatsApp';
import { BarraDeClase } from '../../components/clase/piezas';
import { BotonCertificado, useCertificado } from '../components/CertificadoDeLaClase';
import { cleanHtml } from '../ui/RichText';
import './entregas.css';

/** «1 entrega», «3 entregas». */
/** Cierra una frase con punto sin duplicarlo («p. m.» ya lo trae). */
export const conPunto = (t = '') => (/[.!?]$/.test(t) ? t : `${t}.`);

export const contar = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

/** 87,5 → «87,5». Sin decimales si no hacen falta. */
export const nota = (v) => (v === null || v === undefined ? '—' : Number(v).toLocaleString('es-CO', { maximumFractionDigits: 1 }));

const ZONA = 'America/Bogota';
export const fechaCorta = (v) => (v ? new Date(v).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', timeZone: ZONA }) : '');
/** «11:45 p. m.» sin que el «m.» quede solo en la línea siguiente. */
const sinCorte = (t) => t.replace(/(\d)\s([ap]\.)\s(m\.)/g, '$1\u00a0$2\u00a0$3');
export const fechaYHora = (v) => (v
  ? sinCorte(new Date(v).toLocaleString('es-CO', { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', timeZone: ZONA }))
  : '');
export const hora = (v) => (v ? sinCorte(new Date(v).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit', timeZone: ZONA })) : '');

/** Iniciales para el círculo de quien escribe en un foro. */
export const iniciales = (nombre = '') => nombre.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase() || '·';

/**
 * Cómo va el plazo de una entrega.
 * Las entregas tardías se reciben y quedan marcadas: se dice así, sin asustar.
 */
const diaEnBogota = (t) => new Intl.DateTimeFormat('en-CA', { timeZone: ZONA, year: 'numeric', month: '2-digit', day: '2-digit' }).format(t);

export function plazoDe(fecha, ahora = Date.now()) {
  if (!fecha) return null;
  const limite = new Date(fecha).getTime();
  if (Number.isNaN(limite)) return null;
  const ms = limite - ahora;
  const cuando = fechaYHora(fecha);
  if (ms < 0) return { tono: 'ml', corto: 'Plazo vencido', titulo: `El plazo venció el ${cuando}`, texto: 'Todavía puedes enviarla: quedará marcada como entrega tardía.' };
  // Días de calendario en Bogotá: «mañana» es mañana aunque falten 10 horas.
  const dias = Math.round((Date.parse(diaEnBogota(limite)) - Date.parse(diaEnBogota(ahora))) / 86400000);
  if (dias <= 0) return { tono: 'rv', corto: ms < 3600000 ? 'Vence en menos de una hora' : `Vence hoy, ${hora(fecha)}`, titulo: `Vence hoy, ${hora(fecha)}`, texto: 'Envíala antes de esa hora para que cuente a tiempo.' };
  if (dias === 1) return { tono: 'rv', corto: `Vence mañana, ${hora(fecha)}`, titulo: `Vence mañana, ${hora(fecha)}`, texto: 'Te queda un día.' };
  if (dias <= 3) return { tono: 'rv', corto: `Vence en ${dias} días`, titulo: `Vence el ${cuando}`, texto: `Te quedan ${dias} días.` };
  return { tono: '', corto: `Vence el ${fechaCorta(fecha)}`, titulo: `Vence el ${cuando}`, texto: `Te quedan ${dias} días.` };
}

/**
 * Panel lateral fijo que nunca esconde su final: si cabe en la ventana se
 * queda arriba; si es más alto, baja con la página hasta mostrar su último
 * botón y ahí se queda. Devuelve el ref para el `.e-lt`.
 */
export function useLateral(activo = true, ref = null) {
  const propio = useRef(null);
  const el = ref || propio;
  useEffect(() => {
    const nodo = el.current;
    if (!activo || !nodo || typeof ResizeObserver === 'undefined') return undefined;
    const ajustar = () => nodo.style.setProperty('--e-top', `${Math.min(22, window.innerHeight - nodo.offsetHeight - 22)}px`);
    const ro = new ResizeObserver(ajustar);
    ro.observe(nodo);
    window.addEventListener('resize', ajustar);
    ajustar();
    return () => { ro.disconnect(); window.removeEventListener('resize', ajustar); nodo.style.removeProperty('--e-top'); };
  }, [activo, el]);
  return el;
}

export function Plazo({ fecha }) {
  const p = plazoDe(fecha);
  if (!p) return null;
  const Icono = p.tono === 'ml' ? AlertTriangle : CalendarClock;
  return (
    <p className={`e-pz ${p.tono}`}>
      <Icono className="i" aria-hidden="true" />
      <span><b>{p.titulo}</b>{p.texto}</span>
    </p>
  );
}

/** Estado en píldora. tono: '' (lila), ok, rv (en revisión), ml, nv, bl. */
export function Pildora({ tono = '', icono: Icono, children }) {
  return <span className={`e-pl ${tono}`}>{Icono && <Icono className="i" aria-hidden="true" />}{children}</span>;
}

/** Botón en píldora con la flecha en burbuja. Va dentro de un .pg. */
export function Boton({ to, href, tipo = 'p', icono: Icono = ArrowRight, children, className = '', ...resto }) {
  const clase = `bt ${tipo} ${className}`.trim();
  const dentro = <>{children}<i aria-hidden="true"><Icono className="i" /></i></>;
  if (to) return <Link to={to} className={clase} {...resto}>{dentro}</Link>;
  if (href) return <a href={href} className={clase} {...resto}>{dentro}</a>;
  return <button type="button" className={clase} {...resto}>{dentro}</button>;
}

/** Fila de botones. `lleno`: cada botón ocupa todo el ancho. */
export function Acciones({ lleno = false, className = '', children }) {
  return <div className={`pg e-acc${lleno ? ' lleno' : ''} ${className}`.trim()}>{children}</div>;
}

/**
 * Pasos de una entrega. `actual` es el paso en curso; los anteriores salen
 * hechos. Si `actual` es igual al número de pasos, todos están hechos.
 */
export function Pasos({ pasos, actual, etiqueta = 'Pasos de la entrega' }) {
  return (
    <ol className="e-ps" style={{ '--n': pasos.length }} aria-label={etiqueta}>
      {pasos.map((p, i) => {
        const hecho = i < actual;
        const ahora = i === actual;
        return (
          <li key={p} className={hecho ? 'ok' : ahora ? 'on' : undefined} aria-current={ahora ? 'step' : undefined}>
            <b>{hecho ? <Check className="i" aria-hidden="true" /> : i + 1}</b>
            <span>{p}{hecho && <span className="e-sr"> (hecho)</span>}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** Anillo con una nota o un avance. */
export function Anillo({ valor, max = 100, tono = '', tamano = 132, pequeno = false, children, etiqueta }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const parte = valor === null || valor === undefined ? 0 : Math.max(0, Math.min(1, Number(valor) / max));
  return (
    <div className={`e-an ${tono}${pequeno ? ' sm' : ''}`} style={{ width: tamano, height: tamano }} role="img" aria-label={etiqueta}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="f" cx="60" cy="60" r={r} />
        <circle className="v" cx="60" cy="60" r={r} strokeDasharray={c} strokeDashoffset={c * (1 - parte)} transform="rotate(-90 60 60)" />
      </svg>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

export function Barra({ valor = 0, etiqueta }) {
  const v = Math.max(0, Math.min(100, Number(valor) || 0));
  return (
    <div className="e-br" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v)} aria-label={etiqueta}>
      <i style={{ width: `${v}%` }} />
    </div>
  );
}

/** Aviso en tarjeta suave. tono: '' (lila), ok, rv, ml. */
export function Aviso({ tono = '', icono: Icono = Clock3, titulo, children, rol }) {
  return (
    <div className={`e-av ${tono}`} role={rol}>
      <i aria-hidden="true"><Icono className="i" /></i>
      <div>{titulo && <b>{titulo}</b>}{children}</div>
    </div>
  );
}

/** Texto del editor del docente: el servidor lo limpia al guardar y aquí se vuelve a limpiar. */
export function Texto({ html, className = '' }) {
  const limpio = useMemo(() => cleanHtml(html), [html]);
  if (!limpio) return null;
  // eslint-disable-next-line react/no-danger
  return <div className={`e-tx ${className}`.trim()} dangerouslySetInnerHTML={{ __html: limpio }} />;
}

/** Rúbrica en criterios que se abren: qué se observa en cada nivel. */
export function Rubrica({ rubrica, abierto = false }) {
  const criterios = rubrica?.criteria || [];
  if (!criterios.length) return null;
  return (
    <div className="e-rb">
      {criterios.map((c, i) => {
        const niveles = [...(c.levels || [])].sort((a, b) => b.level - a.level).filter((n) => n.description || n.label);
        return (
          <details key={c.id || i} open={(abierto && i === 0) || undefined}>
            <summary>
              <span>{c.name}</span>
              <Pildora tono="bl">{nota(c.weight)} %</Pildora>
              <ChevronDown className="i" aria-hidden="true" />
            </summary>
            {niveles.length > 0 ? (
              <ol>
                {niveles.map((n) => (
                  <li key={n.level} className={n.level === 4 ? 'top' : undefined}>
                    <b aria-label={`Nivel ${n.level}`}>{n.level}</b>
                    <span>{n.label && <strong>{n.label}</strong>}{n.description}</span>
                  </li>
                ))}
              </ol>
            ) : <p className="e-mu" style={{ paddingBottom: 16 }}>Este criterio no trae la descripción de sus niveles.</p>}
          </details>
        );
      })}
    </div>
  );
}

/**
 * Marco de una página de entregas: la barra de la clase, la banda con el
 * título y el contenido. `lado` va a la derecha del título (una nota, un
 * estado). `volver`: { to, label }.
 * `simple`: una columna de lectura, sin banda (la página de una actividad).
 */
export function MarcoDeEntregas({
  data, rutas, courseId, volver, sobre, iconoSobre: IconoSobre, titulo, bajada, datos = [], lado, saludo, ayuda, lugar = titulo, simple = false, children,
}) {
  const certificado = useCertificado(courseId, data.courseSlug);
  const clases = (data.snapshot?.modules || []).flatMap((m) => m.lessons || []);
  const hechas = clases.filter((l) => data.lessonStates?.[l.id]?.status === 'completado').length;
  const enlaces = [
    { to: rutas.base, texto: 'Clases' },
    { to: rutas.evaluacion, texto: 'Entregas' },
    data.resourcesEnabled && { to: rutas.recursos, texto: 'Recursos' },
  ].filter(Boolean);
  const visibles = datos.filter(Boolean);
  const pie = ayuda && (
    <div className="e-ay">
      <AyudaDeKarla origen={simple ? 'actividad' : 'entrega'} curso={data.snapshot.course.title} lugar={lugar} titulo={ayuda.titulo}>{ayuda.texto}</AyudaDeKarla>
    </div>
  );
  return (
    <div className={`aula-root c-raiz ent${simple ? ' ac' : ''}`}>
      <div className="pg">
        <BarraDeClase
          volver={volver}
          enlaces={enlaces}
          avance={{ hechas, total: clases.length }}
          saltar="Ir al contenido"
        >
          <BotonCertificado certificado={certificado} ruta={rutas.certificado} />
        </BarraDeClase>
      </div>
      {simple ? <main id="clase" tabIndex={-1} className="ac-w">{children}{pie}</main> : (
        <>
          <div className="pg">
            <header className="e-hd">
              <div className="c-w">
                <div>
                  {sobre && <p className="e-sb">{IconoSobre && <IconoSobre className="i" aria-hidden="true" />}{sobre}</p>}
                  <h1>{titulo}</h1>
                  {bajada && <p className="e-bj">{bajada}</p>}
                  {visibles.length > 0 && <ul className="e-dt">{visibles.map((d, i) => <li key={i}>{d}</li>)}</ul>}
                  {saludo}
                </div>
                {lado && <div className="e-hd-l">{lado}</div>}
              </div>
            </header>
          </div>
          <main id="clase" tabIndex={-1} className="e-mn">
            <div className="c-w">{children}{pie}</div>
          </main>
        </>
      )}
    </div>
  );
}

/** Mientras carga: la banda y unos bloques, sin saltos de diseño. */
export function Cargando({ texto = 'Cargando…' }) {
  return (
    <div className="e-st" aria-busy="true">
      <p role="status" className="e-mu">{texto}</p>
      <div className="e-cd lv" style={{ minHeight: 160 }} />
      <div className="e-cd lv" style={{ minHeight: 220, opacity: 0.6 }} />
    </div>
  );
}

/** Un error con su botón para reintentar. */
export function Fallo({ error, onReintentar }) {
  return (
    <div className="e-st">
      <Aviso tono="ml" icono={AlertTriangle} titulo="No pudimos cargar esta página" rol="alert">
        <p>{error?.message || 'Revisa tu conexión e inténtalo de nuevo.'}</p>
      </Aviso>
      {onReintentar && <Acciones><Boton tipo="s" onClick={onReintentar}>Reintentar</Boton></Acciones>}
    </div>
  );
}
