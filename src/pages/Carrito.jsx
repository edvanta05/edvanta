/**
 * ============================================================
 *  Carrito.jsx — /carrito, /carrito/pago y /carrito/resultado
 *
 *  Diseño «Carrito» (diciembre de 2026, src/styles/edvanta-compra.css).
 *  La lógica del cobro está en src/lib/compra.js y src/lib/paypal.js;
 *  aquí solo se muestra. El total usa el precio que dice el servidor para
 *  cada curso (país y plazo); con PayPal, la cotización en dólares del
 *  servidor (TRM o precio fijo). Un pago fallido nunca vacía el carrito y
 *  el aprobado solo quita lo que se pagó. Las tres páginas son noindex:
 *  aquí y en nginx.conf.
 * ============================================================
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Clock, Lock, ShieldCheck } from 'lucide-react';
import '../styles/edvanta-compra.css';
import { apiUrl } from '../config/api';
import { waLink } from '../config/links';
import { useCart } from '../context/CartContext';
import { seCobraEnLinea } from '../data/entregaInmediata';
import { portadaDe } from '../data/portadas';
import { TEXTO_ACEPTACION } from '../lib/aceptacionCompra';
import { precioDelCertificado } from '../lib/misCursos';
import {
  buscarCursoParaCarrito, correoValido, cursoDe, cursoPagado, guardarCompra, iniciarCompra, inscribirCursos, leerCompra, leerRetorno, miCuenta, olvidarCompra,
} from '../lib/compra';
import { ebooksDisponibles } from '../lib/ebooks';
import {
  capturarOrdenPayPal, cargarSdk, confirmarPayPal, configPayPal, cotizarPayPal, crearOrdenPayPal, nuevoIntento,
} from '../lib/paypal';
import { updatePageSeo } from '../utils/seo';

const IMG = '/img/compra';
const pesos = (n) => `$${Number(n || 0).toLocaleString('es-CO', { maximumFractionDigits: 0 })}`;
const dolares = (n) => `USD ${Number(n || 0).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const esEbookDelCarrito = (item) => item?.category === 'ebook';
/** ¿Se cobra en línea? Los ebooks, si su PDF está subido (sin saberlo, decide el servidor al pagar). */
const cobrableEnLinea = (item, listos = null) => seCobraEnLinea(item.id) || (esEbookDelCarrito(item) && listos?.has(item.id) !== false);
const archivo = (u) => (u && u.startsWith('/api') ? apiUrl(u) : u);
const interna = (u) => (typeof u === 'string' && /^\/(?!\/)/.test(u) ? u : null);

/** Cómo se muestra un producto guardado en el carrito. */
function vista(item, oferta, listos = null) {
  const curso = cursoDe(item.id);
  const ebook = esEbookDelCarrito(item);
  const portada = ebook ? null : portadaDe(`kit-${item.id}`);
  return {
    id: item.id,
    curso,
    nombre: String(item.name).replace(/^(Curso completo con certificado|Certificado) · /, '').replace(/^Ebook: /, ''),
    tipo: curso ? 'Curso completo con certificado' : (ebook ? 'Ebook' : (portada ? 'Kit editable' : 'Guía digital')),
    forma: portada || ebook ? 'b' : 'w',
    imagen: portada || archivo(item.image || oferta?.portada) || null,
    precio: curso && oferta?.precio ? oferta.precio : Number(item.price) || 0,
    // «Cerca de MXN 700»: solo una referencia; se cobra en pesos colombianos.
    local: (curso && oferta?.equivalente) || null,
    lista: curso && oferta?.conDescuento ? oferta.lista : null,
    url: interna(item.url) || (curso ? null : (ebook ? '/ebooks' : '/guias')),
    enLinea: cobrableEnLinea(item, listos),
  };
}

/** Los productos con el precio del servidor, separados en lo que se cobra aquí y lo que no. */
function useProductos() {
  const { items } = useCart();
  const [ofertas, setOfertas] = useState({});
  const [listos, setListos] = useState(null);
  const ids = items.map((i) => i.id).filter(cursoDe).join(',');
  const conEbooks = items.some(esEbookDelCarrito);
  useEffect(() => {
    if (!ids) return undefined;
    let vivo = true;
    Promise.all(ids.split(',').map(async (id) => [id, await precioDelCertificado(cursoDe(id))]))
      .then((pares) => { if (vivo) setOfertas(Object.fromEntries(pares)); });
    return () => { vivo = false; };
  }, [ids]);
  useEffect(() => {
    if (!conEbooks) return undefined;
    let vivo = true;
    ebooksDisponibles().then((l) => { if (vivo) setListos(l); });
    return () => { vivo = false; };
  }, [conEbooks]);
  return useMemo(() => {
    const productos = items.map((i) => vista(i, ofertas[i.id], listos));
    const cobrables = productos.filter((p) => p.enLinea);
    const cursos = cobrables.filter((p) => p.curso);
    return {
      productos,
      cobrables,
      cursos,
      total: cobrables.reduce((s, p) => s + p.precio, 0),
      vence: Object.values(ofertas).find((o) => o?.conDescuento && o.venceEl)?.venceEl || null,
      pais: Object.values(ofertas).find((o) => o?.pais)?.pais || null,
    };
  }, [items, ofertas, listos]);
}

/* ── Piezas ───────────────────────────────────────────────── */

function Imagen({ p, ...resto }) {
  const [rota, setRota] = useState(false);
  return (
    <span className={p.forma}>
      {p.imagen && !rota
        ? <img src={p.imagen} alt="" onError={() => setRota(true)} {...resto} />
        : <span className="q-sello" aria-hidden="true">{p.nombre}</span>}
    </span>
  );
}

const Nombre = ({ p }) => (p.url ? <Link to={p.url}>{p.nombre}</Link> : p.nombre);

function Cabecera({ volver, children }) {
  return (
    <header>
      <Link className="q-lg" to="/" aria-label="Edvanta, ir al inicio"><img src="/img/logo-edvanta.svg" width="122" height="66" alt="Edvanta" /></Link>
      {volver && <Link className="q-bk" to={volver.a}>{volver.texto}</Link>}
      {children}
    </header>
  );
}

const Seguro = () => <span className="q-tg"><Lock className="i" aria-hidden="true" />Pago seguro</span>;

const Flecha = () => <i><ArrowRight className="i" aria-hidden="true" /></i>;

function Lado({ children }) {
  return (
    <aside className="q-r" aria-label="Tu pedido">
      <svg className="q-ln" viewBox="0 0 560 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${-40 + i * 20} 900C${140 + i * 18} ${760 - i * 10} ${60 + i * 14} ${420 + i * 16} ${520 + i * 12} ${60 + i * 26}`} />
        ))}
      </svg>
      <div className="q-in">{children}</div>
    </aside>
  );
}

/** El total en la moneda de quien compra, si todo lo del carrito lo trae. */
function EnTuMoneda({ productos }) {
  const moneda = productos[0]?.local?.moneda;
  if (!moneda || productos.some((p) => p.local?.moneda !== moneda)) return null;
  const valor = productos.reduce((s, p) => s + Number(p.local.valor), 0);
  return <p className="q-fecha">Cerca de {moneda} {valor.toLocaleString('es-CO', { maximumFractionDigits: 2 })}. Se cobra en pesos colombianos; tu banco hace la conversión.</p>;
}

const Total = ({ valor, moneda = 'COP', texto = 'Total', clase = '' }) => (
  <p className={`q-to ${clase}`} aria-live="polite">
    <span>{texto}</span>
    <b className="num">{moneda === 'USD' ? `$${Number(valor).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : pesos(valor)}<small>{moneda}</small></b>
  </p>
);

const LOGOS = {
  visa: <img src={`${IMG}/visa.svg`} width="44" height="27" alt="Visa" />,
  mastercard: <img src={`${IMG}/mastercard.svg`} width="42" height="33" alt="Mastercard" />,
  pse: <img src={`${IMG}/pse.webp`} width="36" height="36" alt="PSE" />,
  nequi: <img src={`${IMG}/nequi.svg`} width="66" height="21" alt="Nequi" />,
};

const mensajeDeWhatsApp = (lista) => waLink(`Hola, equipo Edvanta. Quiero comprar:\n\n${lista.map((p) => `- ${p.nombre} (${pesos(p.precio)})`).join('\n')}\n\n¿Cómo lo recibo?`);

function Foto({ nombre, alt }) {
  return <div className="q-ph"><img src={`${IMG}/${nombre}.webp`} width="960" height="768" alt={alt} /></div>;
}

/* ── /carrito ─────────────────────────────────────────────── */

function Vacio() {
  return (
    <div className="q q-v">
      <main className="q-l">
        <Cabecera />
        <div className="q-in">
          <h1>Tu carrito está vacío</h1>
          <p className="q-ld">Explora cursos y guías a tu ritmo.</p>
          <div className="act">
            <Link className="bt p" to="/cursos">Ver cursos<Flecha /></Link>
            <Link className="bt s" to="/guias">Ver guías<Flecha /></Link>
          </div>
        </div>
      </main>
      <Foto nombre="estudia-en-portatil" alt="Química farmacéutica estudia en su portátil" />
    </div>
  );
}

function PasoCarrito() {
  const { items, removeItem, addItem } = useCart();
  const { productos, cobrables, total, vence } = useProductos();
  const [quitado, setQuitado] = useState(null);
  const titulo = useRef(null);
  const quitar = (id) => {
    setQuitado(items.find((i) => i.id === id));
    removeItem(id);
    titulo.current?.focus();
  };
  const deshacer = quitado && (
    <p className="q-un" role="status">Quitaste «{vista(quitado).nombre}».<button type="button" onClick={() => { addItem(quitado); setQuitado(null); }}>Deshacer</button></p>
  );

  if (!productos.length) return <>{quitado && <div className="q-un-solo">{deshacer}</div>}<Vacio /></>;
  const porWhatsApp = productos.filter((p) => !p.enLinea);
  return (
    <div className="q">
      <main className="q-l">
        <Cabecera volver={{ a: '/cursos', texto: 'Seguir explorando' }} />
        <div className="q-in">
          <h1 ref={titulo} tabIndex={-1}>Tu carrito</h1>
          {deshacer}
          <ul className="q-it">
            {productos.map((p) => (
              <li key={p.id}>
                <Imagen p={p} width="380" height="253" />
                <div>
                  <small>{p.tipo}</small>
                  <h2><Nombre p={p} /></h2>
                  {!p.enLinea && <p className="q-nota">Este recurso se pide por WhatsApp. No entra en el total.</p>}
                  <button type="button" onClick={() => quitar(p.id)} aria-label={`Quitar ${p.nombre}`}>Quitar</button>
                </div>
                <b className="num">{p.lista && <s><span className="oc">Antes </span>{pesos(p.lista)}</s>}{pesos(p.precio)}</b>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Lado>
        <h2>Tu pedido</h2>
        {cobrables.length > 0 ? (
          <>
            <Total valor={total} />
            <EnTuMoneda productos={cobrables} />
            {vence && <p className="q-fecha">Precio con descuento hasta el {new Date(vence).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' })}.</p>}
            <Link className="bt w" to="/carrito/pago">Continuar al pago<Flecha /></Link>
            <div className="q-st"><span className="mk">{LOGOS.visa}{LOGOS.mastercard}{LOGOS.pse}{LOGOS.nequi}</span></div>
          </>
        ) : <p className="q-fecha">Escríbenos y te contamos cómo pagarlo y recibirlo.</p>}
        {porWhatsApp.length > 0 && (
          <a className={`bt ${cobrables.length ? 'q-wa' : 'w'}`} href={mensajeDeWhatsApp(porWhatsApp)} target="_blank" rel="noopener noreferrer">
            Pedir por WhatsApp<Flecha />
          </a>
        )}
      </Lado>
    </div>
  );
}

/* ── /carrito/pago ────────────────────────────────────────── */

/*
 * Dos opciones, sin filtros: Mercado Pago muestra en su página todos sus
 * medios (tarjeta, PSE, Nequi, efectivo) y PayPal cobra en dólares. Lo que
 * no se puede pagar en línea (transferencia, otro medio) va por WhatsApp.
 * «mercadopago» no excluye ningún medio (api/lib/mp-preferencia.js).
 */
const MERCADO_PAGO = { id: 'mercadopago', nombre: 'Mercado Pago', logos: ['visa', 'mastercard', 'pse', 'nequi'] };

/** Flechas del teclado en un grupo de opciones. */
function conFlechas(opciones, actual, elegir) {
  return (e) => {
    const paso = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!paso) return;
    e.preventDefault();
    const i = (opciones.indexOf(actual) + paso + opciones.length) % opciones.length;
    elegir(opciones[i]);
    e.currentTarget.querySelectorAll('[role="radio"]')[i]?.focus();
  };
}

const AVISOS = {
  rechazado: 'El pago no se aprobó y no se hizo ningún cobro. Tu selección sigue aquí: intenta de nuevo o elige otro medio.',
  cancelado: 'No terminaste el pago y no se hizo ningún cobro. Tu selección sigue aquí.',
};
const FALLA_PAYPAL = 'PayPal no pudo abrir el pago y no se hizo ningún cobro. Intenta de nuevo o abre PayPal en su página.';

/**
 * PayPal, si el servidor lo tiene activo y puede poner precio en dólares
 * a todo lo que se cobra: { estado: 'cargando' | 'listo' | 'no', config, cotizacion }.
 */
function usePayPal(cobrables) {
  const [pp, setPp] = useState({ estado: 'cargando' });
  const clave = cobrables.map((p) => p.id).sort().join(',');
  useEffect(() => {
    if (!clave) return undefined;
    let vivo = true;
    setPp({ estado: 'cargando' });
    (async () => {
      const config = await configPayPal();
      if (!config.activo) return { estado: 'no' };
      const cotizacion = await cotizarPayPal(clave.split(',').map((id) => ({ id })));
      return cotizacion?.disponible ? { estado: 'listo', config, cotizacion } : { estado: 'no', motivo: cotizacion?.motivo || null };
    })().then((r) => { if (vivo) setPp(r); }, () => { if (vivo) setPp({ estado: 'no' }); });
    return () => { vivo = false; };
  }, [clave]);
  return pp;
}

const fechaLarga = (d) => new Date(`${String(d).slice(0, 10)}T12:00:00Z`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Bogota' });

/** De dónde salió el precio en dólares, dicho en claro. */
function textoDeLaTasa(c) {
  const enPesos = `Equivale a ${pesos(c.totalCop)} COP.`;
  if (!c.tasa) return `Precio internacional en dólares fijado por Edvanta. ${enPesos}`;
  return `Convertido con la TRM oficial del ${fechaLarga(c.tasa.fecha)}: $${Number(c.tasa.valor).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} COP por dólar (Superintendencia Financiera de Colombia). ${enPesos}`;
}

/**
 * Botones oficiales de PayPal (cuenta PayPal y, si PayPal lo permite en
 * el país, tarjeta). El SDK se carga aquí, solo cuando se elige PayPal.
 * Si no carga (bloqueador, red), se ofrece abrir PayPal en su página.
 */
function BotonesPayPal({ config, revisar, crear, alAprobar, alCancelar, alFallar, redirigir, abriendo }) {
  const caja = useRef(null);
  const fn = useRef({});
  fn.current = { revisar, crear, alAprobar, alCancelar, alFallar };
  const [estado, setEstado] = useState('cargando'); // cargando · listo · sin-sdk
  useEffect(() => {
    let vivo = true;
    let botones = null;
    cargarSdk(config).then((paypal) => {
      if (!vivo || !caja.current) return;
      botones = paypal.Buttons({
        style: { layout: 'vertical', color: 'gold', shape: 'pill', label: 'pay', height: 50, tagline: false },
        // Antes de abrir PayPal: correo, cuenta y aceptación.
        onClick: (_datos, acciones) => (fn.current.revisar() ? acciones.resolve() : acciones.reject()),
        createOrder: () => fn.current.crear(),
        onApprove: (datos, acciones) => fn.current.alAprobar(datos, acciones),
        onCancel: () => fn.current.alCancelar(),
        onError: (e) => fn.current.alFallar(e),
      });
      if (botones.isEligible && !botones.isEligible()) { setEstado('sin-sdk'); return; }
      botones.render(caja.current).then(() => { if (vivo) setEstado('listo'); }, () => { if (vivo) setEstado('sin-sdk'); });
    }, () => { if (vivo) setEstado('sin-sdk'); });
    return () => {
      vivo = false;
      Promise.resolve().then(() => botones?.close?.()).catch(() => {});
    };
  }, [config.clientId]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="q-pp" aria-busy={estado === 'cargando'}>
      {estado === 'cargando' && <p className="q-pp-carga" role="status">Cargando PayPal…</p>}
      <div ref={caja} className="q-pp-botones" />
      {estado === 'sin-sdk' && (
        <>
          <p className="q-pp-nota">Los botones de PayPal no cargaron en este navegador. Puedes pagar en la página de PayPal.</p>
          <button className="bt w" type="button" onClick={redirigir} disabled={abriendo} aria-disabled={abriendo}>
            {abriendo ? 'Abriendo PayPal…' : 'Abrir PayPal en su página'}<Flecha />
          </button>
        </>
      )}
    </div>
  );
}

function PasoPago() {
  const { state, pathname } = useLocation();
  const navegar = useNavigate();
  const { cobrables, cursos, total, pais: paisDelServidor } = useProductos();
  const pp = usePayPal(cobrables);
  const [cuenta, setCuenta] = useState(undefined); // undefined: consultando · null: sin sesión
  const [correo, setCorreo] = useState('');
  const [medioElegido, setMedio] = useState(null);
  const [acepto, setAcepto] = useState(false);
  const [fallas, setFallas] = useState({});
  const [aviso, setAviso] = useState(AVISOS[state?.aviso] || '');
  const [reintento] = useState(Boolean(AVISOS[state?.aviso]));
  const [abriendo, setAbriendo] = useState(false);
  // Un intento por visita: el doble clic y volver a abrir PayPal reutilizan la misma orden.
  const [intento] = useState(nuevoIntento);
  const campoCorreo = useRef(null);
  const casilla = useRef(null);
  const entrar = useRef(null);

  useEffect(() => {
    let vivo = true;
    miCuenta().then((u) => { if (vivo) { setCuenta(u); if (u?.email) setCorreo((c) => c || u.email); } });
    return () => { vivo = false; };
  }, []);
  // El aviso del pago anterior no debe volver al recargar.
  useEffect(() => { if (state?.aviso) navegar(pathname, { replace: true, state: null }); }, [state, pathname, navegar]);
  // Al volver con «Atrás» desde Mercado Pago o PayPal, el botón no puede quedar esperando.
  useEffect(() => {
    const alVolver = (e) => { if (e.persisted) setAbriendo(false); };
    window.addEventListener('pageshow', alVolver);
    return () => window.removeEventListener('pageshow', alVolver);
  }, []);

  if (!cobrables.length) return <Navigate to="/carrito" replace />;

  const conCursos = cursos.length > 0;
  const valor = `${pesos(total)} COP`;
  const cot = pp.estado === 'listo' ? pp.cotizacion : null;
  const mercadoPago = { ...MERCADO_PAGO, nota: `Tarjeta de crédito o débito, PSE, Nequi o efectivo. Pagas ${valor} en la página segura de Mercado Pago.` };
  const opcionPayPal = cot ? [{
    id: 'paypal',
    nombre: 'PayPal',
    logos: [],
    nota: `Cuenta PayPal o tarjeta internacional. Pagas ${dolares(cot.totalUsd)}.`,
  }] : [];
  // Desde fuera de Colombia (según el servidor), PayPal va primero.
  const medios = paisDelServidor && paisDelServidor !== 'CO' ? [...opcionPayPal, mercadoPago] : [mercadoPago, ...opcionPayPal];
  const medio = medios.some((m) => m.id === medioElegido) ? medioElegido : medios[0].id;
  const enDolares = medio === 'paypal';
  const uno = cobrables.length === 1 ? cobrables[0] : null;
  const usdDe = (id) => cot?.items?.find((i) => i.id === id)?.usd ?? null;
  const conUsd = cobrables.map((p) => ({ ...p, usd: usdDe(p.id) }));

  /** Lo que falta antes de pagar. true si está todo. */
  const revisar = () => {
    const f = {};
    if (conCursos) {
      if (!cuenta) f.cuenta = 'Entra con tu cuenta para continuar.';
      if (!acepto) f.acepto = 'Marca la casilla para continuar al pago.';
    } else if (!correoValido(correo)) f.correo = 'Escribe un correo válido, por ejemplo nombre@correo.com.';
    setFallas(f);
    if (f.cuenta) entrar.current?.focus();
    else if (f.correo) campoCorreo.current?.focus();
    else if (f.acepto) casilla.current?.focus();
    return !f.cuenta && !f.correo && !f.acepto;
  };
  const correoDeCompra = () => (conCursos ? cuenta?.email : correo.trim());

  /** Mercado Pago, o PayPal en su página (si los botones no cargaron). */
  const pagar = async () => {
    if (!revisar()) return;
    setAbriendo(true);
    setAviso('');
    const r = await iniciarCompra({ items: cobrables, medio, correo, intento });
    if (r.destino) {
      guardarCompra({
        items: enDolares ? conUsd : cobrables,
        total: enDolares ? r.orden?.totalUsd ?? cot.totalUsd : total,
        moneda: enDolares ? 'USD' : 'COP',
        medio: medios.find((m) => m.id === medio).nombre,
        correo: correoDeCompra(),
      });
      window.location.assign(r.destino);
      return;
    }
    setAbriendo(false);
    if (r.motivo === 'sin_sesion') setCuenta(null);
    setAviso(r.mensaje);
  };

  // Botones de PayPal: crear la orden (el servidor pone el precio) y capturarla.
  const crearConPayPal = async () => {
    setAviso('');
    await inscribirCursos(cobrables);
    const r = await crearOrdenPayPal({ items: cobrables, correo: conCursos ? undefined : correo, intento, aceptaTerminos: conCursos });
    if (!r.ok) {
      if (r.motivo === 'conexion' && conCursos) setCuenta(null);
      setAviso(r.mensaje);
      throw new Error(r.motivo);
    }
    guardarCompra({ items: conUsd.map((p) => ({ ...p, usd: r.datos.items?.find((i) => i.id === p.id)?.usd ?? p.usd })), total: r.datos.totalUsd, moneda: 'USD', medio: 'PayPal', correo: correoDeCompra() });
    return r.datos.ordenId;
  };
  const aprobadoEnPayPal = async ({ orderID }, acciones) => {
    const r = await capturarOrdenPayPal(orderID);
    // Tarjeta rechazada: PayPal deja elegir otro medio sin salir del botón.
    if (r.ok && r.datos.reintentar && acciones?.restart) {
      setAviso(r.datos.mensaje || AVISOS.rechazado);
      return acciones.restart();
    }
    navegar(`/carrito/resultado?paypal=listo&orden=${encodeURIComponent(orderID)}`);
    return undefined;
  };

  return (
    <div className="q">
      <main className="q-l">
        <Cabecera volver={{ a: '/carrito', texto: 'Volver al carrito' }}><Seguro /></Cabecera>
        <div className="q-in">
          <h1>Finaliza tu compra</h1>
          <p className="q-ld">{conCursos ? 'El curso queda abierto en tu aula cuando se aprueba el pago.' : 'La descarga llega a tu correo cuando se aprueba el pago.'}</p>

          <section data-sin-revelado>
            <h2>Datos de acceso</h2>
            {conCursos ? (
              <div className="q-f q-cta" aria-live="polite">
                {cuenta === undefined && <span>Buscando tu cuenta…</span>}
                {cuenta && <><span>Tu cuenta de Edvanta</span><b>{cuenta.email}</b></>}
                {cuenta === null && (
                  <>
                    <p>Entra con tu cuenta y el curso queda a tu nombre. Tu carrito se conserva.</p>
                    <Link ref={entrar} className="btn v" to={`/cuenta?modo=registro&next=${encodeURIComponent(`/carrito/pago?curso=${cursos.map((p) => p.curso).join(',')}`)}`} aria-describedby={fallas.cuenta ? 'falla-cuenta' : undefined}>Entrar o crear mi cuenta</Link>
                  </>
                )}
              </div>
            ) : (
              <label className="q-f">
                <span>Correo electrónico</span>
                <input
                  ref={campoCorreo} type="email" inputMode="email" autoComplete="email" maxLength={160} value={correo}
                  onChange={(e) => { setCorreo(e.target.value); setFallas((x) => ({ ...x, correo: undefined })); }}
                  aria-invalid={Boolean(fallas.correo)} aria-describedby={fallas.correo ? 'falla-correo' : undefined}
                />
              </label>
            )}
            {fallas.correo && <p className="q-er" id="falla-correo" role="alert">{fallas.correo}</p>}
            {fallas.cuenta && !cuenta && <p className="q-er" id="falla-cuenta" role="alert">{fallas.cuenta}</p>}
          </section>

          <section data-sin-revelado>
            <h2 id="medio-de-pago">Medio de pago</h2>
            <div className="q-pm" role="radiogroup" aria-labelledby="medio-de-pago" onKeyDown={conFlechas(medios.map((m) => m.id), medio, setMedio)}>
              {medios.map((m) => (
                <div key={m.id} className={medio === m.id ? 'on' : ''}>
                  <button type="button" role="radio" aria-checked={medio === m.id} tabIndex={medio === m.id ? 0 : -1} onClick={() => setMedio(m.id)}>
                    <i /><b>{m.nombre}</b>{m.logos.length > 0 && <span className="mk">{m.logos.map((l) => <span key={l}>{LOGOS[l]}</span>)}</span>}
                  </button>
                  <p><ShieldCheck className="i" aria-hidden="true" />{m.nota}</p>
                </div>
              ))}
            </div>
            <p className="q-nota q-otro">
              ¿Prefieres transferencia bancaria u otro medio? <a href={mensajeDeWhatsApp(cobrables)} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> y te ayudamos a pagar.
            </p>
          </section>

          {conCursos && (
            <div className="q-ac">
              <label>
                <input ref={casilla} type="checkbox" checked={acepto} onChange={(e) => { setAcepto(e.target.checked); setFallas((x) => ({ ...x, acepto: undefined })); }} aria-invalid={Boolean(fallas.acepto)} aria-describedby={fallas.acepto ? 'falla-acepto' : undefined} />
                <span>{TEXTO_ACEPTACION}</span>
              </label>
              <a href="/terminos" target="_blank" rel="noopener noreferrer">Leer los términos</a>
              {fallas.acepto && <p id="falla-acepto" role="alert">{fallas.acepto}</p>}
            </div>
          )}
        </div>
      </main>
      <Lado>
        <h2>Tu pedido</h2>
        {uno ? (
          <div className="q-un1">
            <Imagen p={uno} width="960" height="593" />
            <small>{uno.tipo}</small>
            <h3><Nombre p={uno} /></h3>
            {enDolares && uno.lista && <p className="q-fecha">Precio con descuento: antes {pesos(uno.lista)}, hoy {pesos(uno.precio)} COP.</p>}
          </div>
        ) : <Lista items={enDolares ? conUsd : cobrables} moneda={enDolares ? 'USD' : 'COP'} />}
        <Total valor={enDolares ? cot.totalUsd : total} moneda={enDolares ? 'USD' : 'COP'} texto={enDolares ? 'Total a pagar' : 'Total'} />
        {!enDolares && <EnTuMoneda productos={cobrables} />}
        {enDolares && <p className="q-fecha q-tasa">Se cobra en dólares (USD). {textoDeLaTasa(cot)}</p>}
        {aviso && <p className="q-al" role="alert">{aviso}</p>}
        {enDolares ? (
          conCursos && cuenta === undefined
            ? <p className="q-fecha" role="status">Buscando tu cuenta…</p>
            : (
              <BotonesPayPal
                config={pp.config}
                revisar={revisar}
                crear={crearConPayPal}
                alAprobar={aprobadoEnPayPal}
                alCancelar={() => setAviso(AVISOS.cancelado)}
                alFallar={() => setAviso((a) => a || FALLA_PAYPAL)}
                redirigir={pagar}
                abriendo={abriendo}
              />
            )
        ) : (
          <button className="bt w" type="button" onClick={pagar} aria-disabled={abriendo} disabled={abriendo || (conCursos && cuenta === undefined)}>
            {abriendo ? 'Abriendo el pago…' : `${reintento ? 'Reintentar pago' : 'Pagar'} de ${valor}`.replace('Pagar de', 'Pagar')}<Flecha />
          </button>
        )}
        {enDolares
          ? <p className="q-mp">PayPal <span>Apruebas el pago en la ventana segura de PayPal</span></p>
          : <p className="q-mp"><span className="mk"><img src={`${IMG}/mercado-pago.svg`} width="34" height="34" alt="" /></span>Mercado Pago <span>Terminas el pago en su página</span></p>}
      </Lado>
    </div>
  );
}

const Lista = ({ items, moneda = 'COP' }) => (
  <ul className="q-vs">
    {items.map((p) => (
      <li key={p.id}>
        <Imagen p={p} width="208" height="139" />
        <div><small>{p.tipo}</small><b>{p.nombre}</b></div>
        <b>{moneda === 'USD' && p.usd != null ? dolares(p.usd) : <>{p.lista && <s className="q-antes"><span className="oc">Antes </span>{pesos(p.lista)}</s>}{pesos(p.precio)}</>}</b>
      </li>
    ))}
  </ul>
);

/* ── /carrito/resultado ───────────────────────────────────── */

const ESPERA = 4000;
const INTENTOS = 15;

/** Lo que vino de una orden de PayPal, como productos de la lista. */
const deLaOrden = (orden) => (orden?.items || []).map((i) => ({
  id: i.id, curso: cursoDe(i.id), nombre: i.nombre.replace(/^(Curso completo con certificado · |Ebook: )/, ''), tipo: i.tipo === 'curso' ? 'Curso completo con certificado' : (i.tipo === 'ebook' ? 'Ebook' : 'Guía digital'), forma: i.tipo === 'curso' ? 'w' : 'b', imagen: null, precio: 0, usd: i.usd,
}));

function PasoResultado() {
  const { search } = useLocation();
  const { items: enCarrito, removeItem } = useCart();
  const [retorno] = useState(() => leerRetorno(search));
  const [compra] = useState(leerCompra);
  const [estado, setEstado] = useState(retorno.estado);
  const [orden, setOrden] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const productos = useMemo(() => compra?.items || deLaOrden(orden), [compra, orden]);
  const cursos = useMemo(() => productos.filter((p) => p.curso), [productos]);
  const [abiertos, setAbiertos] = useState(false);
  const pedido = useRef(false);
  const quitados = useRef(false);

  // PayPal: al volver se confirma la orden con el servidor (una sola vez);
  // él captura si hace falta, verifica y entrega.
  useEffect(() => {
    if (retorno.estado !== 'capturar' || pedido.current) return;
    pedido.current = true;
    confirmarPayPal(retorno.orden).then((r) => {
      setOrden(r.orden || null);
      setMensaje(r.mensaje || r.orden?.mensaje || null);
      setEstado(r.estado);
    });
  }, [retorno]);

  // Solo sale del carrito lo que se pagó; lo demás se queda.
  useEffect(() => {
    if (estado !== 'aprobado' || quitados.current) return;
    quitados.current = true;
    const pagados = orden?.items?.map((i) => i.id) || compra?.items?.map((i) => i.id) || enCarrito.filter((i) => cobrableEnLinea(i)).map((i) => i.id);
    pagados.forEach((id) => removeItem(id));
  }, [estado, orden, compra, enCarrito, removeItem]);

  // El aviso del pago llega al servidor aparte: se espera para decir que el
  // curso ya está abierto.
  useEffect(() => {
    if (!['aprobado', 'pendiente'].includes(estado) || !cursos.length || abiertos) return undefined;
    let vivo = true;
    let vez = 0;
    let t;
    const mirar = async () => {
      const r = await Promise.all(cursos.map((p) => cursoPagado(p.curso)));
      if (!vivo) return;
      if (r.every(Boolean)) { setAbiertos(true); setEstado('aprobado'); return; }
      vez += 1;
      if (vez < INTENTOS) t = setTimeout(mirar, ESPERA);
    };
    mirar();
    return () => { vivo = false; clearTimeout(t); };
  }, [estado, cursos, abiertos]);

  if (!estado) return <Navigate to="/carrito" replace />;
  if (estado === 'rechazado' || estado === 'cancelado') return <Navigate to="/carrito/pago" replace state={{ aviso: estado }} />;

  const aprobado = estado === 'aprobado';
  const confirmando = estado === 'capturar';
  const correo = compra?.correo || orden?.correo || null;
  const TEXTOS = {
    capturar: ['Confirmamos tu pago', 'Esperamos la respuesta de PayPal. No cierres esta página ni pagues otra vez.'],
    'por-confirmar': ['Aún no se confirma tu pago', mensaje || 'No pudimos confirmar el pago todavía. Si ya te lo descontaron, no pagues otra vez: escríbenos por WhatsApp y lo revisamos.'],
    pendiente: ['Tu pago está en proceso', cursos.length ? 'Apenas se acredite, el curso se abre en tu aula y te avisamos por correo.' : 'Apenas se acredite, te enviamos la descarga por correo.'],
    reembolsado: ['Este pago fue reembolsado', mensaje || 'El pago se devolvió. Si tienes dudas, escríbenos por WhatsApp.'],
    aprobado: ['¡Pago aprobado!', cursos.length
      ? (abiertos ? 'Tu curso ya está abierto en tu aula.' : 'Estamos abriendo tu curso. Puede tardar unos minutos en aparecer en tu aula.')
      : `Enviamos tu descarga${correo ? ` a ${correo}` : ' a tu correo'}. Puede tardar unos minutos.`],
  };
  const [titulo, texto] = TEXTOS[estado] || TEXTOS['por-confirmar'];
  const moneda = compra?.moneda || (orden ? 'USD' : 'COP');
  const totalMostrado = compra?.total ?? orden?.totalUsd ?? null;
  const numero = retorno.numero || (retorno.paypal && retorno.orden ? `PayPal ${retorno.orden}` : null);
  return (
    <div className="q q-v">
      <main className="q-l">
        <Cabecera volver={{ a: '/aula', texto: 'Mi aula' }}><Seguro /></Cabecera>
        <div className="q-in">
          <span className={`q-ck ${aprobado ? '' : 'q-espera'}`}>{aprobado ? <Check className="i" aria-hidden="true" /> : <Clock className="i" aria-hidden="true" />}</span>
          <div role="status">
            <h1>{titulo}</h1>
            <p className="q-ld">{texto}</p>
          </div>
          {productos.length > 0 && (
            <>
              <Lista items={productos} moneda={moneda} />
              {totalMostrado != null && <Total valor={totalMostrado} moneda={moneda} texto={compra?.medio ? `Total · ${compra.medio}` : (orden ? 'Total · PayPal' : 'Total')} clase="q-t2" />}
            </>
          )}
          {numero && <p className="q-num">Número de pago {numero}</p>}
          {!confirmando && (
            <div className="act">
              {aprobado && cursos.length > 0 && <Link className="bt p" to={cursos.length === 1 ? `/aula/curso/${cursos[0].curso}` : '/aula'} onClick={olvidarCompra}>{cursos.length === 1 ? 'Entrar al curso' : 'Ir a mi aula'}<Flecha /></Link>}
              {aprobado && !cursos.length && <Link className="bt p" to={productos.some((p) => p.tipo === 'Ebook') ? '/ebooks' : '/guias'} onClick={olvidarCompra}>{productos.some((p) => p.tipo === 'Ebook') ? 'Ver más ebooks' : 'Ver más guías'}<Flecha /></Link>}
              {!aprobado && <Link className="bt p" to="/aula">Ir a mi aula<Flecha /></Link>}
              <a className="bt s" href={waLink(`Hola, equipo Edvanta. Hice un pago${numero ? ` (número ${numero})` : ''} y necesito ayuda.`)} target="_blank" rel="noopener noreferrer">Necesito ayuda<Flecha /></a>
            </div>
          )}
        </div>
      </main>
      <Foto nombre="estudia-en-tableta" alt="Químico farmacéutico estudia con audífonos y una tableta" />
    </div>
  );
}

/**
 * «?curso=7,12»: los cursos del pedido, por si el carrito llega vacío. Pasa
 * al confirmar el correo desde otra aplicación u otro equipo: el carrito
 * vive en el navegador donde empezó la compra. Devuelve si ya está listo.
 */
function useCursosDelEnlace() {
  const { search, pathname, state } = useLocation();
  const navegar = useNavigate();
  const { items, addItem } = useCart();
  const pedidos = new URLSearchParams(search).get('curso') || '';
  useEffect(() => {
    if (!pedidos) return undefined;
    let vivo = true;
    const faltan = [...new Set(pedidos.split(',').map(Number))]
      .filter((id) => id > 0 && !items.some((i) => cursoDe(i.id) === id)).slice(0, 10);
    Promise.all(faltan.map((id) => buscarCursoParaCarrito(id).catch(() => null))).then((cursos) => {
      if (!vivo) return;
      cursos.filter(Boolean).forEach(addItem);
      navegar(pathname, { replace: true, state });
    });
    return () => { vivo = false; };
  }, [pedidos]); // eslint-disable-line react-hooks/exhaustive-deps
  return !pedidos;
}

const PASOS = {
  carrito: { Paso: PasoCarrito, titulo: 'Tu carrito | Edvanta', ruta: '/carrito' },
  pago: { Paso: PasoPago, titulo: 'Finaliza tu compra | Edvanta', ruta: '/carrito/pago' },
  resultado: { Paso: PasoResultado, titulo: 'Resultado de tu pago | Edvanta', ruta: '/carrito/resultado' },
};

export default function Carrito({ paso = 'carrito' }) {
  const { Paso, titulo, ruta } = PASOS[paso];
  const listo = useCursosDelEnlace();
  useEffect(() => {
    updatePageSeo({
      title: titulo, description: 'Revisa tu selección y paga tus cursos y guías de Edvanta.', canonical: `https://edvanta.co${ruta}`, robots: 'noindex,nofollow',
    });
  }, [titulo, ruta]);
  return <div className="pg">{listo ? <Paso /> : <p className="q-carga" role="status">Abriendo tu pedido…</p>}</div>;
}
