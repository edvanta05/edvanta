/**
 * ============================================================
 *  Carrito.jsx — /carrito, /carrito/pago y /carrito/resultado
 *
 *  Diseño «Carrito» (diciembre de 2026, src/styles/edvanta-compra.css).
 *  La lógica del cobro está en src/lib/compra.js; aquí solo se muestra.
 *  El total usa el precio que dice el servidor para cada curso (país y
 *  plazo). Las tres páginas son noindex: aquí y en nginx.conf.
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
  buscarCursoParaCarrito, capturarPayPal, correoValido, cursoDe, cursoPagado, guardarCompra, iniciarCompra, leerCompra, leerRetorno, miCuenta, olvidarCompra,
} from '../lib/compra';
import { updatePageSeo } from '../utils/seo';

const IMG = '/img/compra';
const pesos = (n) => `$${Number(n || 0).toLocaleString('es-CO', { maximumFractionDigits: 0 })}`;
const archivo = (u) => (u && u.startsWith('/api') ? apiUrl(u) : u);
const interna = (u) => (typeof u === 'string' && /^\/(?!\/)/.test(u) ? u : null);

/** Cómo se muestra un producto guardado en el carrito. */
function vista(item, oferta) {
  const curso = cursoDe(item.id);
  const portada = portadaDe(`kit-${item.id}`);
  return {
    id: item.id,
    curso,
    nombre: String(item.name).replace(/^(Curso completo con certificado|Certificado) · /, ''),
    tipo: curso ? 'Curso completo con certificado' : (portada ? 'Kit editable' : 'Guía digital'),
    forma: portada ? 'b' : 'w',
    imagen: portada || archivo(item.image || oferta?.portada) || null,
    precio: curso && oferta?.precio ? oferta.precio : Number(item.price) || 0,
    lista: curso && oferta?.conDescuento ? oferta.lista : null,
    url: interna(item.url) || (curso ? null : '/guias'),
    enLinea: seCobraEnLinea(item.id),
  };
}

/** Los productos con el precio del servidor, separados en lo que se cobra aquí y lo que no. */
function useProductos() {
  const { items } = useCart();
  const [ofertas, setOfertas] = useState({});
  const ids = items.map((i) => i.id).filter(cursoDe).join(',');
  useEffect(() => {
    if (!ids) return undefined;
    let vivo = true;
    Promise.all(ids.split(',').map(async (id) => [id, await precioDelCertificado(cursoDe(id))]))
      .then((pares) => { if (vivo) setOfertas(Object.fromEntries(pares)); });
    return () => { vivo = false; };
  }, [ids]);
  return useMemo(() => {
    const productos = items.map((i) => vista(i, ofertas[i.id]));
    const cobrables = productos.filter((p) => p.enLinea);
    const cursos = cobrables.filter((p) => p.curso);
    // PayPal cobra solo cursos, en dólares, y si el servidor lo tiene activo.
    const conPayPal = cursos.length > 0 && cursos.length === cobrables.length && cursos.every((p) => ofertas[p.id]?.paypal?.activo);
    return {
      productos,
      cobrables,
      cursos,
      total: cobrables.reduce((s, p) => s + p.precio, 0),
      vence: Object.values(ofertas).find((o) => o?.conDescuento && o.venceEl)?.venceEl || null,
      usd: conPayPal ? cursos.reduce((s, p) => s + Number(ofertas[p.id].paypal.usd), 0) : 0,
      pais: Object.values(ofertas).find((o) => o?.pais)?.pais || null,
    };
  }, [items, ofertas]);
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

const Total = ({ valor, moneda = 'COP', texto = 'Total', clase = '' }) => (
  <p className={`q-to ${clase}`} aria-live="polite">
    <span>{texto}</span>
    <b className="num">{moneda === 'USD' ? `$${Number(valor).toFixed(2)}` : pesos(valor)}<small>{moneda}</small></b>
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

const MEDIOS = [
  { id: 'tarjeta', nombre: 'Tarjeta de crédito o débito', logos: ['visa', 'mastercard'], nota: 'Escribes los datos de tu tarjeta en la página segura de Mercado Pago.' },
  { id: 'pse', nombre: 'Débito bancario', logos: ['pse'], soloColombia: true, nota: 'PSE te lleva a tu banco para autorizar el pago.' },
  { id: 'billetera', nombre: 'Billetera digital', logos: ['nequi'], soloColombia: true, nota: 'Eliges Nequi u otro medio disponible en la página de Mercado Pago.' },
];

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

function PasoPago() {
  const { state, pathname } = useLocation();
  const navegar = useNavigate();
  const { cobrables, cursos, total, usd, pais: paisDelServidor } = useProductos();
  const [cuenta, setCuenta] = useState(undefined); // undefined: consultando · null: sin sesión
  const [correo, setCorreo] = useState('');
  const [paisElegido, setPais] = useState(null);
  const [medioElegido, setMedio] = useState('tarjeta');
  const [acepto, setAcepto] = useState(false);
  const [fallas, setFallas] = useState({});
  const [aviso, setAviso] = useState(AVISOS[state?.aviso] || '');
  const [reintento] = useState(Boolean(AVISOS[state?.aviso]));
  const [abriendo, setAbriendo] = useState(false);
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
  // Al volver con «Atrás» desde Mercado Pago, el botón no puede quedar esperando.
  useEffect(() => {
    const alVolver = (e) => { if (e.persisted) setAbriendo(false); };
    window.addEventListener('pageshow', alVolver);
    return () => window.removeEventListener('pageshow', alVolver);
  }, []);

  if (!cobrables.length) return <Navigate to="/carrito" replace />;

  const conCursos = cursos.length > 0;
  const pais = paisElegido || (paisDelServidor && paisDelServidor !== 'CO' ? 'otro' : 'CO');
  const medios = [
    ...MEDIOS.filter((m) => pais === 'CO' || !m.soloColombia),
    ...(usd > 0 ? [{ id: 'paypal', nombre: 'PayPal', logos: [], nota: `Pagas USD ${usd.toFixed(2)} con tu cuenta de PayPal o una tarjeta internacional.` }] : []),
  ];
  const medio = medios.some((m) => m.id === medioElegido) ? medioElegido : medios[0].id;
  const enDolares = medio === 'paypal';
  const valor = enDolares ? `USD ${usd.toFixed(2)}` : `${pesos(total)} COP`;
  const uno = cobrables.length === 1 ? cobrables[0] : null;

  const pagar = async () => {
    const f = {};
    if (conCursos) {
      if (!cuenta) f.cuenta = 'Entra con tu cuenta para continuar.';
      if (!acepto) f.acepto = 'Marca la casilla para continuar al pago.';
    } else if (!correoValido(correo)) f.correo = 'Escribe un correo válido, por ejemplo nombre@correo.com.';
    setFallas(f);
    if (f.cuenta) { entrar.current?.focus(); return; }
    if (f.correo) { campoCorreo.current?.focus(); return; }
    if (f.acepto) { casilla.current?.focus(); return; }
    setAbriendo(true);
    setAviso('');
    const r = await iniciarCompra({ items: cobrables, medio, correo });
    if (r.destino) {
      guardarCompra({
        items: cobrables, total: enDolares ? usd : total, moneda: enDolares ? 'USD' : 'COP', medio: medios.find((m) => m.id === medio).nombre, correo: conCursos ? cuenta.email : correo.trim(),
      });
      window.location.assign(r.destino);
      return;
    }
    setAbriendo(false);
    if (r.motivo === 'sin_sesion') setCuenta(null);
    setAviso(r.mensaje);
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
            <div className="q-f q-pa">
              <span id="pais-de-compra">País de compra</span>
              <div role="radiogroup" aria-labelledby="pais-de-compra" onKeyDown={conFlechas(['CO', 'otro'], pais, setPais)}>
                {[['CO', 'Colombia'], ['otro', 'Otro país']].map(([id, texto]) => (
                  <button key={id} type="button" role="radio" aria-checked={pais === id} tabIndex={pais === id ? 0 : -1} className={pais === id ? 'on' : ''} onClick={() => setPais(id)}>{texto}</button>
                ))}
              </div>
            </div>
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
          </div>
        ) : <Lista items={cobrables} />}
        <Total valor={enDolares ? usd : total} moneda={enDolares ? 'USD' : 'COP'} />
        {aviso && <p className="q-al" role="alert">{aviso}</p>}
        <button className="bt w" type="button" onClick={pagar} aria-disabled={abriendo} disabled={abriendo || (conCursos && cuenta === undefined)}>
          {abriendo ? 'Abriendo el pago…' : `${reintento ? 'Reintentar pago' : 'Pagar'} de ${valor}`.replace('Pagar de', 'Pagar')}<Flecha />
        </button>
        {enDolares
          ? <p className="q-mp">PayPal <span>Terminas el pago en su página</span></p>
          : <p className="q-mp"><span className="mk"><img src={`${IMG}/mercado-pago.svg`} width="34" height="34" alt="" /></span>Mercado Pago <span>Terminas el pago en su página</span></p>}
      </Lado>
    </div>
  );
}

const Lista = ({ items }) => (
  <ul className="q-vs">
    {items.map((p) => (
      <li key={p.id}><Imagen p={p} width="208" height="139" /><div><small>{p.tipo}</small><b>{p.nombre}</b></div><b>{pesos(p.precio)}</b></li>
    ))}
  </ul>
);

/* ── /carrito/resultado ───────────────────────────────────── */

const ESPERA = 4000;
const INTENTOS = 15;

function PasoResultado() {
  const { search } = useLocation();
  const { clearCart } = useCart();
  const [retorno] = useState(() => leerRetorno(search));
  const [compra] = useState(leerCompra);
  const [estado, setEstado] = useState(retorno.estado);
  const cursos = useMemo(() => (compra?.items || []).filter((p) => p.curso), [compra]);
  const [abiertos, setAbiertos] = useState(false);
  const pedido = useRef(false);

  // PayPal: al volver se confirma la orden (una sola vez).
  useEffect(() => {
    if (retorno.estado !== 'capturar' || pedido.current) return;
    pedido.current = true;
    capturarPayPal(retorno.orden).then((ok) => setEstado(ok ? 'aprobado' : 'por-confirmar'));
  }, [retorno]);

  useEffect(() => { if (estado === 'aprobado') clearCart(); }, [estado, clearCart]);

  // Mercado Pago avisa al servidor aparte: se espera ese aviso para decir
  // que el curso ya está abierto.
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
  const TEXTOS = {
    capturar: ['Confirmamos tu pago', 'Esperamos la respuesta de PayPal. No cierres esta página.'],
    'por-confirmar': ['Aún no se confirma tu pago', 'PayPal no nos confirmó el pago. Si ya te lo descontaron, escríbenos por WhatsApp y lo revisamos.'],
    pendiente: ['Tu pago está en proceso', cursos.length ? 'Apenas se acredite, el curso se abre en tu aula y te avisamos por correo.' : 'Apenas se acredite, te enviamos la descarga por correo.'],
    aprobado: ['¡Pago aprobado!', cursos.length
      ? (abiertos ? 'Tu curso ya está abierto en tu aula.' : 'Estamos abriendo tu curso. Puede tardar unos minutos en aparecer en tu aula.')
      : `Enviamos tu descarga${compra?.correo ? ` a ${compra.correo}` : ' a tu correo'}. Puede tardar unos minutos.`],
  };
  const [titulo, texto] = TEXTOS[estado];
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
          {compra && (
            <>
              <Lista items={compra.items} />
              <Total valor={compra.total} moneda={compra.moneda} texto={compra.medio ? `Total · ${compra.medio}` : 'Total'} clase="q-t2" />
            </>
          )}
          {retorno.numero && <p className="q-num">Número de pago {retorno.numero}</p>}
          {!confirmando && (
            <div className="act">
              {aprobado && cursos.length > 0 && <Link className="bt p" to={cursos.length === 1 ? `/aula/curso/${cursos[0].curso}` : '/aula'} onClick={olvidarCompra}>{cursos.length === 1 ? 'Entrar al curso' : 'Ir a mi aula'}<Flecha /></Link>}
              {aprobado && !cursos.length && <Link className="bt p" to="/guias" onClick={olvidarCompra}>Ver más guías<Flecha /></Link>}
              {!aprobado && <Link className="bt p" to="/aula">Ir a mi aula<Flecha /></Link>}
              <a className="bt s" href={waLink(`Hola, equipo Edvanta. Hice un pago${retorno.numero ? ` (número ${retorno.numero})` : ''} y necesito ayuda.`)} target="_blank" rel="noopener noreferrer">Necesito ayuda<Flecha /></a>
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
    window.scrollTo(0, 0);
    updatePageSeo({
      title: titulo, description: 'Revisa tu selección y paga tus cursos y guías de Edvanta.', canonical: `https://edvanta.co${ruta}`, robots: 'noindex,nofollow',
    });
  }, [titulo, ruta]);
  return <div className="pg">{listo ? <Paso /> : <p className="q-carga" role="status">Abriendo tu pedido…</p>}</div>;
}
