/**
 * ============================================================
 *  vitrina.jsx — Rutas y competencias como páginas de venta
 *
 *  Cada página vende un plan de 3 a 5 cursos de Edvanta. Diseño claro,
 *  con fotos sin título pintado.
 *
 *   useVitrina        los cursos, el plan, lo elegido y sus precios.
 *   HeroeDeVitrina    qué logra la persona, el total y la compra.
 *   PlanDeCursos      los cursos del plan; se puede quitar alguno.
 *   Vitrina           más cursos por clasificación, guías y servicios.
 *   CierreDeVitrina   la última invitación.
 *
 *  Los precios son los que cobra el checkout (precioDelCertificado): aquí
 *  no se calcula ningún descuento por llevar la ruta completa. Si un
 *  precio no llega, no se muestra un total incompleto.
 *  Qué va en cada página: data/edvanta/vitrinaDeRutas.js.
 * ============================================================
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Award, BookOpen, Check, Clock, MessagesSquare, Pause, Play, PlayCircle, ShoppingCart,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import {
  CLASIFICACIONES, catalogoDeCursos, cursosDe, enlaceDeCompra, enlaceGratis, minutosTotales, nombreDeClasificacion, vitrinaDe,
} from '../../data/edvanta/vitrinaDeRutas';
import { formatoPrecio } from '../../data/edvanta/productos';
import { srcsetDe } from '../../data/imagenesResponsivas';
import { buscarCursoParaCarrito, cursoParaCarrito } from '../../lib/compra';
import { precioDelCertificado } from '../../lib/misCursos';
import { trackEvent } from '../../utils/analytics';
import { enlaceWhatsApp } from './embudo';
import { Migas } from './instituciones';
import LogoWhatsApp from './LogoWhatsApp';
import { CargandoTarjetas, cuantos, duracion, useCursos } from './piezasCatalogo';
import '../../styles/edvanta-vitrina.css';

const medir = (fila, datos) => () => trackEvent('catalogo_click', { fila, ...datos });
const SIN_CURSOS = [];

/** Los precios de unos cursos: { numero: oferta }. Lo que falle queda en null. */
function usePrecios(cursos) {
  const [precios, setPrecios] = useState({});
  const ids = cursos.map((c) => c.numero).join(',');
  useEffect(() => {
    if (!ids) return undefined;
    let vivo = true;
    Promise.all(ids.split(',').map(async (n) => [n, await precioDelCertificado(n)]))
      .then((r) => { if (vivo) setPrecios(Object.fromEntries(r)); });
    return () => { vivo = false; };
  }, [ids]);
  return precios;
}

/** Los cursos de una ruta o competencia. `direcciones`: lo que relacionó la API. */
export function useVitrina(tipo, slug, direcciones = []) {
  const { cargando, cursos: deLaApi, error, recargar } = useCursos();
  const llave = direcciones.join('|');
  const tema = useMemo(() => vitrinaDe(tipo, slug, llave ? llave.split('|') : []), [tipo, slug, llave]);
  const catalogo = useMemo(() => catalogoDeCursos(deLaApi), [deLaApi]);
  const plan = useMemo(() => cursosDe(catalogo, tema.plan), [catalogo, tema]);
  const relacionados = useMemo(() => cursosDe(catalogo, tema.cursos), [catalogo, tema]);
  const precios = usePrecios(plan);
  const [fuera, setFuera] = useState(SIN_CURSOS);
  useEffect(() => { setFuera(SIN_CURSOS); }, [tipo, slug]);

  const elegidos = useMemo(() => plan.filter((c) => !fuera.includes(c.id)), [plan, fuera]);
  const alternar = useCallback((id) => setFuera((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])), []);
  const cuenta = useMemo(() => {
    const ofertas = elegidos.map((c) => precios[c.numero]);
    if (!ofertas.length || !ofertas.every((o) => o?.precio > 0)) return null;
    const total = ofertas.reduce((t, o) => t + o.precio, 0);
    const despues = ofertas.reduce((t, o) => t + (o.conDescuento && o.lista ? o.lista : o.precio), 0);
    return { total, despues: despues > total ? despues : null };
  }, [elegidos, precios]);

  // La compra: todo lo elegido al carrito, de una vez.
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [comprando, setComprando] = useState(false);
  const [falloCompra, setFalloCompra] = useState(false);
  const comprar = async (origen) => {
    setComprando(true);
    setFalloCompra(false);
    trackEvent('ruta_comprar', { origen, ruta: slug, cursos: elegidos.length });
    const productos = await Promise.all(elegidos.map(async (c) => {
      const precio = precios[c.numero]?.precio;
      if (precio > 0) return cursoParaCarrito({ id: c.numero, titulo: c.nombre, precio, portada: c.portada, url: c.to });
      return buscarCursoParaCarrito(c.numero).catch(() => null);
    }));
    setComprando(false);
    // Nunca un carrito a medias sin decirlo.
    if (!productos.length || productos.some((p) => !p)) { setFalloCompra(true); return; }
    productos.forEach(addItem);
    navigate('/carrito');
  };

  return { tipo, tema, catalogo, plan, relacionados, precios, elegidos, alternar, cuenta, comprar, comprando, falloCompra, cargando, error, recargar };
}

/* ── Carrusel ──────────────────────────────────────────────── */

const TANDA = 12;
const quieto = () => typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Una fila que se desliza con el dedo, la rueda, el teclado o las flechas.
 * Pinta por tandas: con todo el catálogo no crea cien tarjetas de una vez.
 * `solo` la hace avanzar por su cuenta; se detiene al tocarla y con pausa.
 */
export function Carrusel({ nombre, items, render, forma = 'curso', solo = false }) {
  const pista = useRef(null);
  const [puede, setPuede] = useState({ atras: false, adelante: false });
  const [cuantas, setCuantas] = useState(TANDA);
  const [avance, setAvance] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [encima, setEncima] = useState(false);
  const total = items.length;

  const revisar = useCallback(() => {
    const el = pista.current;
    if (!el) return;
    const resto = el.scrollWidth - el.clientWidth - el.scrollLeft;
    const atras = el.scrollLeft > 4;
    setCuantas((n) => (n < total && resto < el.clientWidth * 1.5 ? Math.min(total, n + TANDA) : n));
    setPuede((p) => (p.atras === atras && p.adelante === resto > 4 ? p : { atras, adelante: resto > 4 }));
    const ficha = el.firstElementChild?.offsetWidth || 1;
    const salto = ficha + (parseFloat(getComputedStyle(el).columnGap) || 0);
    setAvance(total ? Math.min(1, (el.scrollLeft + el.clientWidth) / (salto * total)) : 0);
  }, [total]);

  // Otra clasificación: desde el principio.
  useEffect(() => {
    if (pista.current) pista.current.scrollLeft = 0;
    setCuantas(TANDA);
  }, [items]);

  useEffect(() => {
    const el = pista.current;
    if (!el || typeof ResizeObserver !== 'function') { revisar(); return undefined; }
    const ro = new ResizeObserver(revisar);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, [revisar, items, cuantas]);

  const mover = (dir) => {
    const el = pista.current;
    el?.scrollBy({ left: dir * el.clientWidth * 0.86, behavior: quieto() ? 'auto' : 'smooth' });
  };

  const seMueve = solo && !pausa && !encima;
  useEffect(() => {
    if (!seMueve || quieto()) return undefined;
    const t = setInterval(() => {
      const el = pista.current;
      if (!el || document.hidden) return;
      const { top, bottom } = el.getBoundingClientRect();
      if (bottom < 0 || top > window.innerHeight) return;
      const paso = (el.children[1]?.offsetLeft || 0) - (el.children[0]?.offsetLeft || 0);
      const alFinal = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      if (alFinal) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: paso, behavior: 'smooth' });
    }, 4200);
    return () => clearInterval(t);
  }, [seMueve]);

  if (!total) return null;
  const detener = () => setEncima(true);
  const seguir = () => setEncima(false);
  return (
    <div className="vt-car" onMouseEnter={detener} onMouseLeave={seguir} onFocus={detener} onBlur={seguir} onTouchStart={() => setPausa(true)}>
      <ul ref={pista} className={`vt-pista vt-${forma}`} onScroll={revisar} aria-label={nombre}>
        {items.slice(0, cuantas).map((item) => <li key={item.id}>{render(item)}</li>)}
      </ul>
      <div className="vt-mando">
        <span className="vt-linea" aria-hidden="true"><i style={{ transform: `scaleX(${avance})` }} /></span>
        {solo && (
          <button type="button" onClick={() => setPausa((p) => !p)} aria-label={pausa ? `Reanudar el movimiento: ${nombre}` : `Pausar el movimiento: ${nombre}`}>
            {pausa ? <Play className="i" aria-hidden="true" /> : <Pause className="i" aria-hidden="true" />}
          </button>
        )}
        <button type="button" onClick={() => mover(-1)} disabled={!puede.atras} aria-label={`Ver anteriores: ${nombre}`}><ArrowLeft className="i" aria-hidden="true" /></button>
        <button type="button" onClick={() => mover(1)} disabled={!puede.adelante} aria-label={`Ver más: ${nombre}`}><ArrowRight className="i" aria-hidden="true" /></button>
      </div>
    </div>
  );
}

/* ── Piezas ────────────────────────────────────────────────── */


function Foto({ src, sizes = '(max-width: 640px) 82vw, (max-width: 1080px) 44vw, 400px', ...rest }) {
  const srcSet = srcsetDe(src);
  return <img src={src} srcSet={srcSet} sizes={srcSet ? sizes : undefined} width="960" height="600" alt="" loading="lazy" decoding="async" {...rest} />;
}

function BotonComprar({ vitrina, origen, children }) {
  const { comprar, comprando, elegidos } = vitrina;
  return (
    <button type="button" className="vt-b vt-b--p vt-b--g" disabled={comprando || !elegidos.length} aria-busy={comprando} onClick={() => comprar(origen)}>
      <ShoppingCart className="i" aria-hidden="true" />{comprando ? 'Abriendo tu carrito…' : children}
    </button>
  );
}

function EstudiarGratis({ curso, origen, className = 'vt-b vt-b--g' }) {
  return (
    <Link className={className} to={enlaceGratis(curso)} aria-label={`Estudiar gratis: ${curso.titulo}`} onClick={medir(origen, { curso: curso.id, accion: 'gratis' })}>
      <PlayCircle className="i" aria-hidden="true" />Estudiar gratis
    </Link>
  );
}

/** El total de lo elegido, con lo que costará después de la oferta. */
function Total({ cuenta }) {
  if (!cuenta) return <p className="vt-total"><span>El precio final lo ves en el carrito, antes de pagar.</span></p>;
  return (
    <p className="vt-total">
      <b>{formatoPrecio(cuenta.total)}</b>
      {cuenta.despues && <span>Precio de tus primeros 7 días. Después, {formatoPrecio(cuenta.despues)}.</span>}
    </p>
  );
}

const palabra = (n) => cuantos(n, 'curso', 'cursos');
const SIN_CURSO = 'Todavía no tenemos un curso dedicado solo a este tema. Estos son los cursos de Edvanta que cubren su base.';
const textoDeCompra = ({ elegidos, plan, tipo, tema }) => {
  if (elegidos.length < plan.length) return `Comprar ${palabra(elegidos.length)}`;
  return tipo === 'ruta' && !tema.sinCursoExacto ? 'Comprar la ruta' : `Comprar los ${palabra(plan.length)}`;
};

/* ── Héroe ─────────────────────────────────────────────────── */

export function HeroeDeVitrina({ migas, titulo, lead, vitrina }) {
  const { tema, plan, cuenta } = vitrina;
  const [archivo, alt] = tema.foto;
  const horas = duracion(minutosTotales(plan));
  return (
    <section className="vt-h in-h">
      <Migas items={migas} />
      <div className="wrap">
        <div className="tx">
          <h1 className="h1 md">{titulo}</h1>
          <p className="ld">{lead}</p>
          {plan.length > 0 && (
            <>
              <p className="vt-res"><BookOpen className="i" aria-hidden="true" />{palabra(plan.length)} de Edvanta{horas && `, ${horas} en total`}</p>
              {/* Antes del precio: nadie compra creyendo que el curso es de otra cosa. */}
              {tema.sinCursoExacto && <p className="vt-avi">{SIN_CURSO}</p>}
              <Total cuenta={cuenta} />
              <div className="act">
                <BotonComprar vitrina={vitrina} origen="ruta-heroe">{textoDeCompra(vitrina)}</BotonComprar>
                <EstudiarGratis curso={plan[0]} origen="ruta-heroe" />
              </div>
            </>
          )}
        </div>
        <Foto className={archivo.startsWith('temas/') ? 'vt-esc vt-obj' : 'vt-esc'} src={`/img/${archivo}.webp`} alt={alt} sizes="(max-width: 900px) 90vw, 620px" loading="eager" fetchpriority="high" />
      </div>
    </section>
  );
}

/* ── El plan ───────────────────────────────────────────────── */

const INCLUYE = [
  [PlayCircle, 'La primera unidad de cada curso, gratis'],
  [MessagesSquare, 'Un docente revisa tus actividades y resuelve tus dudas por WhatsApp'],
  [Award, 'Un certificado verificable por cada curso que completes'],
];

function CursoDelPlan({ curso, n, oferta, elegido, onCambio }) {
  const dura = duracion(curso.minutos);
  return (
    <li className={elegido ? 'vt-paso' : 'vt-paso vt-paso--no'}>
      <Link to={curso.to} className="vt-foto" tabIndex={-1} aria-hidden="true" onClick={medir('ruta-plan', { curso: curso.id })}><Foto src={curso.portada} sizes="(max-width: 640px) 90vw, 280px" /></Link>
      <div>
        <h3><i aria-hidden="true">{n}</i><Link to={curso.to} onClick={medir('ruta-plan', { curso: curso.id })}>{curso.titulo}</Link></h3>
        <p>{curso.resumen}</p>
        <ul className="mt">
          {dura && <li><Clock className="i" aria-hidden="true" />{dura}</li>}
          {curso.clases > 0 && <li><BookOpen className="i" aria-hidden="true" />{cuantos(curso.clases, 'clase', 'clases')}</li>}
        </ul>
        <div className="vt-pie">
          {oferta?.precio > 0 && <b>{formatoPrecio(oferta.precio)}</b>}
          <EstudiarGratis curso={curso} origen="ruta-plan" className="vt-b" />
          <label className="vt-che">
            <input type="checkbox" checked={elegido} onChange={onCambio} aria-label={`Incluir en la compra: ${curso.titulo}`} />
            <span aria-hidden="true"><Check className="i" /></span>{elegido ? 'Incluido' : 'Incluir'}
          </label>
        </div>
      </div>
    </li>
  );
}

/** Los cursos que se venden juntos. `nombre`: «Control de calidad». */
export function PlanDeCursos({ vitrina, nombre }) {
  const { tipo, plan, precios, elegidos, alternar, cuenta, falloCompra, cargando, error, recargar } = vitrina;
  const horas = duracion(minutosTotales(elegidos));
  return (
    <section className="vt-sec" id="cursos" data-sin-revelado="">
      <div className="wrap">
        <div className="vt-cab">
          <div>
            <h2>{plan.length > 0 ? `Los ${palabra(plan.length)} de tu ${tipo === 'ruta' ? 'ruta' : 'plan'}` : 'Tus cursos'}</h2>
            <p>Van en el orden en que conviene estudiarlos. Lleva todos o quita los que ya domines.</p>
          </div>
        </div>
        {cargando && <CargandoTarjetas n={3} />}
        {error && (
          <div className="no0 cat-vacio" role="alert">
            <p>No pudimos cargar los cursos de Edvanta. Revisa tu conexión.</p>
            <button type="button" onClick={recargar}>Reintentar</button>
          </div>
        )}
        {plan.length > 0 && (
          <div className="vt-plan">
            <ol>
              {plan.map((c, i) => (
                <CursoDelPlan key={c.id} curso={c} n={i + 1} oferta={precios[c.numero]} elegido={elegidos.includes(c)} onCambio={() => alternar(c.id)} />
              ))}
            </ol>
            <aside className="vt-caja" aria-label="Tu compra">
              <h3>{nombre}</h3>
              <p className="vt-res" role="status">{palabra(elegidos.length)}{horas && `, ${horas}`}</p>
              {elegidos.length > 0 && <Total cuenta={cuenta} />}
              <BotonComprar vitrina={vitrina} origen="ruta-plan">{elegidos.length ? textoDeCompra(vitrina) : 'Elige un curso'}</BotonComprar>
              {falloCompra && <p className="vt-fallo" role="alert">No pudimos llevar los cursos al carrito. Intenta de nuevo en un momento.</p>}
              <ul>{INCLUYE.map(([Icono, t]) => <li key={t}><Icono className="i" aria-hidden="true" />{t}</li>)}</ul>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

/* ── Tarjetas ──────────────────────────────────────────────── */

function TarjetaDeCurso({ curso, fila }) {
  const dura = duracion(curso.minutos);
  const clasificacion = nombreDeClasificacion(curso.area);
  return (
    <article className="vt-tar">
      <Link to={curso.to} className="vt-foto" tabIndex={-1} aria-hidden="true" onClick={medir(fila, { curso: curso.id })}><Foto src={curso.portada} /></Link>
      <div>
        {clasificacion && <small>{clasificacion}</small>}
        <h3><Link to={curso.to} onClick={medir(fila, { curso: curso.id })}>{curso.titulo}</Link></h3>
        <ul className="mt">
          {dura && <li><Clock className="i" aria-hidden="true" />{dura}</li>}
          {curso.clases > 0 && <li><BookOpen className="i" aria-hidden="true" />{cuantos(curso.clases, 'clase', 'clases')}</li>}
        </ul>
        <div className="vt-bot">
          <Link className="vt-b vt-b--p" to={enlaceGratis(curso)} aria-label={`Estudiar gratis: ${curso.titulo}`} onClick={medir(fila, { curso: curso.id, accion: 'gratis' })}>Estudiar gratis</Link>
          <Link className="vt-b" to={enlaceDeCompra(curso)} aria-label={`Comprar con certificado: ${curso.titulo}`} onClick={medir(fila, { curso: curso.id, accion: 'comprar' })}>Comprar</Link>
        </div>
      </div>
    </article>
  );
}

function TarjetaDeGuia({ guia, fila }) {
  return (
    <Link className="vt-lib" to={guia.to} onClick={medir(fila, { guia: guia.id })}>
      <span><img src={guia.portada} width="400" height="600" alt="" loading="lazy" decoding="async" /></span>
      <small>{guia.sello}</small>
      <b>{guia.titulo}</b>
      {guia.precio > 0 && <em>{formatoPrecio(guia.precio)}</em>}
      <strong>{guia.accion}<ArrowRight className="i" aria-hidden="true" /></strong>
    </Link>
  );
}

/* ── Filas con clasificación ───────────────────────────────── */

function Filtros({ etiqueta, opciones, activa, onCambio }) {
  return (
    <div className="vt-fil" role="group" aria-label={etiqueta}>
      {opciones.map((o) => (
        <button key={o.id} type="button" aria-pressed={activa === o.id} onClick={() => onCambio(o.id)}>{o.nombre}<em>{o.n}</em></button>
      ))}
    </div>
  );
}

/** Una fila que se desliza y se filtra. `grupos`: [{ id, nombre, items }], el primero abierto. */
function FilaClasificada({ id, titulo, desc, todo, etiqueta, grupos, render, forma, className = '' }) {
  const [activa, setActiva] = useState(null);
  const conAlgo = useMemo(() => grupos.filter((g) => g.items.length > 0), [grupos]);
  const grupo = conAlgo.find((g) => g.id === activa) || conAlgo[0];
  if (!grupo) return null;
  const elegir = (k) => { setActiva(k); trackEvent('catalogo_filtro', { fila: id, area: k }); };
  return (
    <section className={`vt-sec ${className}`.trim()} id={id} data-sin-revelado="">
      <div className="wrap">
        <div className="vt-cab"><div><h2>{titulo}</h2><p>{desc}</p></div>{todo}</div>
        <Filtros etiqueta={etiqueta} opciones={conAlgo.map((g) => ({ ...g, n: g.items.length }))} activa={grupo.id} onCambio={elegir} />
        <p className="cat-oculto" role="status">{`${grupo.items.length} en ${grupo.nombre}`}</p>
        <Carrusel nombre={titulo} items={grupo.items} forma={forma} render={render} />
      </div>
    </section>
  );
}

const verMas = (to, texto) => <Link className="lk" to={to}>{texto}<ArrowRight className="i" aria-hidden="true" /></Link>;
const NUEVOS = 9;

/** Las guías y los servicios se piden cuando la página ya está pintada. */
function useGuiasYServicios(tema) {
  const [datos, setDatos] = useState(null);
  useEffect(() => {
    let vivo = true;
    import('../../data/edvanta/vitrinaGuiasYServicios')
      .then((m) => { if (vivo) setDatos({ guias: m.guiasDeVitrina(tema), servicios: m.serviciosDeVitrina(tema), tipos: m.TIPOS_DE_GUIA }); })
      .catch(() => {});
    return () => { vivo = false; };
  }, [tema]);
  return datos;
}

/** Más cursos, guías y servicios. `nombre`: para el mensaje de WhatsApp. */
export function Vitrina({ vitrina, nombre }) {
  const { tipo, tema, catalogo, plan, relacionados } = vitrina;
  const datos = useGuiasYServicios(tema);
  const propia = `Para esta ${tipo}`;

  const deCursos = useMemo(() => [
    // Lo que sigue a su plan vende más que lo último publicado: va primero.
    { id: 'ruta', nombre: propia, items: relacionados.filter((c) => !plan.includes(c)) },
    { id: 'nuevos', nombre: 'Cursos nuevos', items: catalogo.slice(0, NUEVOS) },
    ...CLASIFICACIONES.map((k) => ({ ...k, items: catalogo.filter((c) => c.area === k.id) })),
    { id: 'todos', nombre: 'Todos', items: catalogo },
  ], [catalogo, relacionados, plan, propia]);
  const deGuias = useMemo(() => (datos ? [
    { id: 'nuevas', nombre: 'Guías nuevas', items: datos.guias.nuevas },
    { id: 'ruta', nombre: propia, items: datos.guias.ruta },
    ...datos.tipos.map((k) => ({ ...k, items: datos.guias.todas.filter((g) => g.tipo === k.id) })),
    { id: 'todas', nombre: 'Todas', items: datos.guias.todas },
  ] : []), [datos, propia]);

  return (
    <>
      <FilaClasificada
        id="mas-cursos"
        className="vt-sec--sua"
        titulo="Más cursos de Edvanta"
        desc="Desliza para verlos o elige una clasificación."
        todo={verMas('/cursos', 'Buscar en el catálogo')}
        etiqueta="Clasificar los cursos"
        grupos={deCursos}
        render={(c) => <TarjetaDeCurso curso={c} fila="ruta-cursos" />}
      />

      <FilaClasificada
        id="guias"
        titulo="Guías para tener a la mano"
        desc="Ebooks, guías digitales y kits editables para estudiar y trabajar."
        todo={verMas('/ebooks', 'Ver los ebooks')}
        etiqueta="Clasificar las guías"
        grupos={deGuias}
        forma="libro"
        render={(g) => <TarjetaDeGuia guia={g} fila="ruta-guias" />}
      />

      {datos && (
        <section className="vt-sec vt-sec--sua" id="servicios" data-sin-revelado="">
          <div className="wrap vt-serv">
            <Foto src="/img/empresas/capacitacion-equipo-farmaceutico.webp" alt="Una profesional capacita a un equipo farmacéutico en una sala" />
            <div>
              <h2>Servicios para tu empresa</h2>
              <p>Consultoría en {tema.consultoria}. Acordamos por escrito el alcance y el valor antes de empezar.</p>
              <a
                className="vt-b vt-b--p vt-b--g"
                href={enlaceWhatsApp(`Hola, equipo Edvanta. Vi la página de ${nombre} y quiero una propuesta de consultoría para mi empresa.`)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { origen: 'ruta-consultoria', ruta: window.location.pathname })}
              >
                <LogoWhatsApp />Pedir consultoría
              </a>
              <ul>
                {datos.servicios.map((s) => (
                  <li key={s.id}>
                    <Link to={s.to} onClick={medir('ruta-servicios', { servicio: s.id })}><span><b>{s.titulo}</b><small>{s.sello}</small></span><ArrowRight className="i" aria-hidden="true" /></Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

/* ── Cierre ────────────────────────────────────────────────── */

export function CierreDeVitrina({ vitrina }) {
  const { plan, cuenta, falloCompra } = vitrina;
  if (!plan.length) return null;
  return (
    <section className="vt-cie">
      <div className="wrap">
        <ul aria-hidden="true">{plan.map((c) => <li key={c.id}><Foto src={c.portada} sizes="200px" /></li>)}</ul>
        <h2>Empieza hoy con {plan[0].titulo}</h2>
        {vitrina.tema.sinCursoExacto && <p>{SIN_CURSO}</p>}
        <p>Entra gratis a la primera unidad o lleva los {palabra(plan.length)} de una vez.</p>
        <Total cuenta={cuenta} />
        <div className="act">
          <BotonComprar vitrina={vitrina} origen="ruta-cierre">{textoDeCompra(vitrina)}</BotonComprar>
          <EstudiarGratis curso={plan[0]} origen="ruta-cierre" />
        </div>
        {falloCompra && <p className="vt-fallo" role="alert">No pudimos llevar los cursos al carrito. Intenta de nuevo en un momento.</p>}
      </div>
    </section>
  );
}
