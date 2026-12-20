/**
 * ============================================================
 *  CartDrawer.jsx — El carrito de Edvanta
 *
 *  Con el estilo de la landing aprobada por Karla (dic-2026): azul noche
 *  #112955, tinta #102752, turquesa #087d80 para la acción principal,
 *  líneas #dce5ea, tarjetas blancas de 16 px de radio, íconos en un círculo
 *  turquesa claro, Manrope para títulos e Inter para leer. Los tokens están
 *  en src/styles/carrito.css (--compra-*).
 *
 *  Cada producto se ve con su portada real; si no la tiene, con un sello
 *  tipográfico (pedido de Karla, 18-nov).
 *
 *  Vive fuera de .edvanta-theme (StoreGlobals en App.jsx), así que el
 *  panel lleva esa clase para tener los tokens del sistema.
 *
 *  Certificados por /api/aula/me/checkout (con la cuenta del aula) y
 *  productos por /api/create-preference. El precio de cada certificado lo
 *  dice el servidor (país y plazo). Si el carrito solo tiene cursos y la
 *  API tiene PayPal, el diálogo de aceptación deja elegir PayPal (USD):
 *  la orden sale de /api/aula/me/paypal/orden y vuelve a «Tu certificado»
 *  del primer curso, que confirma el pago de toda la orden.
 *
 *  Resumen de compra con lo que funciona en Coursera, Udemy o Platzi pero
 *  con la cara de Edvanta: línea de pasos, filas claras con lo que incluye
 *  cada producto, subtotal y total en COP, todos los medios de pago
 *  reales, garantías ciertas y el botón de pago siempre a la vista (el pie
 *  queda fijo; la lista es la que se desplaza).
 * ============================================================
 */
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Lock, MessageCircle, Minus, Plus, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import { waLink } from '../config/links';
import { apiUrl } from '../config/api';
import { pedirAceptacion } from '../lib/aceptacionCompra';
import { precioDelCertificado } from '../lib/misCursos';
import PasosCompra, { PASO, pasosDeCompra } from './compra/PasosCompra';
import MediosDePago, { textoUsd } from './compra/MediosDePago';

const ID_CERTIFICADO = /^certificado-(\d+)$/;
const INCLUYE_CERTIFICADO = ['Todas las clases, evaluaciones y foros', 'Certificado verificable con código y QR', 'Revisión docente de tus actividades', 'Acompañamiento por WhatsApp'];
const ETIQUETA = { certificado: 'Certificado', guia: 'Guía', pack: 'Pack' };
const ruta = (u) => (u && u.startsWith('/api') ? apiUrl(u) : u);

/**
 * Las garantías que se muestran, solo las ciertas para este carrito.
 * Exportada para probarla: con cursos se habla del aula y del certificado.
 */
export function garantiasDelCarrito({ conCursos, conPayPal }) {
  const lista = [
    {
      id: 'seguro',
      icono: Lock,
      titulo: 'Pago seguro',
      texto: conPayPal
        ? 'Lo procesan Mercado Pago o PayPal. Edvanta no recibe los datos de tu tarjeta.'
        : 'Lo procesa Mercado Pago. Edvanta no recibe los datos de tu tarjeta.',
    },
  ];
  if (conCursos) {
    lista.push(
      { id: 'acceso', icono: Zap, titulo: 'Acceso inmediato', texto: 'El curso se abre en tu aula apenas se aprueba el pago.' },
      { id: 'certificado', icono: BadgeCheck, titulo: 'Certificado verificable', texto: 'Cualquiera puede comprobarlo con su código.', enlace: { to: '/certificados', texto: 'Ver cómo se verifica' } },
    );
  } else {
    lista.push({ id: 'entrega', icono: Zap, titulo: 'Entrega al aprobarse el pago', texto: 'Te enviamos el acceso a tus recursos cuando se confirme el pago.' });
  }
  return lista;
}

function Portada({ src, tipo }) {
  const [rota, setRota] = useState(false);
  useEffect(() => { setRota(false); }, [src]);
  if (src && !rota) {
    return <img className="carrito-portada" src={ruta(src)} alt="" loading="lazy" onError={() => setRota(true)} />;
  }
  // Sin portada: un sello tipográfico, no un ícono.
  return (
    <span className="carrito-portada carrito-portada--sello" aria-hidden="true">
      <span>{ETIQUETA[tipo] || 'Edvanta'}</span>
    </span>
  );
}

function Producto({ item, oferta, onMas, onMenos, onQuitar }) {
  const certificado = item.category === 'certificado';
  const precio = certificado && oferta?.precio ? oferta.precio : item.price;
  const nombre = item.name.replace(/^(Curso completo con certificado|Certificado) · /, '');
  return (
    <li className="carrito-item">
      <Portada src={item.image || oferta?.portada} tipo={item.category} />
      <div className="carrito-item__cuerpo">
        <p className="carrito-item__tipo">{certificado ? 'Curso completo con certificado' : (ETIQUETA[item.category] || 'Producto digital')}</p>
        <p className="carrito-item__nombre">{nombre}</p>
        {certificado ? (
          <ul className="carrito-item__incluye" aria-label="Incluye">
            {INCLUYE_CERTIFICADO.map((t) => <li key={t}>{t}</li>)}
          </ul>
        ) : (
          <p className="carrito-item__nota">Te enviamos el acceso cuando se apruebe el pago.</p>
        )}
      </div>
      <div className="carrito-item__pie">
        {certificado ? (
          <button type="button" className="carrito-quitar" onClick={onQuitar} aria-label={`Quitar ${nombre}`}>Quitar</button>
        ) : (
          <div className="carrito-item__acciones">
            <div className="carrito-cantidad" role="group" aria-label={`Cantidad de ${nombre}`}>
              <button type="button" onClick={onMenos} aria-label={item.qty > 1 ? 'Uno menos' : `Quitar ${nombre}`}>
                <Minus aria-hidden="true" strokeWidth={2} />
              </button>
              <span aria-live="polite">{item.qty}</span>
              <button type="button" onClick={onMas} aria-label="Uno más">
                <Plus aria-hidden="true" strokeWidth={2} />
              </button>
            </div>
            <button type="button" className="carrito-quitar" onClick={onQuitar} aria-label={`Quitar ${nombre}`}>Quitar</button>
          </div>
        )}
        <p className="carrito-item__precio">
          {certificado && oferta?.conDescuento && oferta.lista && (
            <s><span className="sr-only">Antes </span>{formatPrice(oferta.lista)}</s>
          )}
          <b>{formatPrice(precio * item.qty)}</b>
        </p>
      </div>
    </li>
  );
}

function Garantias({ lista, onIr }) {
  return (
    <ul className="carrito-garantias" aria-label="Por qué es seguro comprar">
      {lista.map(({ id, icono: Icono, titulo, texto, enlace }) => (
        <li key={id}>
          <span className="compra-circulo" aria-hidden="true"><Icono strokeWidth={1.8} /></span>
          <span>
            <b>{titulo}</b>
            <span className="carrito-garantias__texto">
              {texto}
              {enlace && <> <Link to={enlace.to} onClick={onIr}>{enlace.texto}</Link></>}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function CartDrawer() {
  const { items, count, isOpen, closeCart, increment, decrement, removeItem, clearCart } = useCart();
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState('');
  const [pideCuenta, setPideCuenta] = useState(false);
  const [ofertas, setOfertas] = useState({}); // id de certificado → precio del servidor
  const panel = useRef(null);
  const enPago = useRef(false); // con el diálogo abierto, Escape es del diálogo

  const tieneCertificados = items.some((i) => i.category === 'certificado');
  // PayPal cobra solo cursos (api/lib/aula/checkout.js) y en dólares: se
  // ofrece si todo el carrito son cursos y el servidor lo tiene activo.
  const soloCursos = items.length > 0 && items.every((i) => i.category === 'certificado');
  const usdPayPal = soloCursos && items.every((i) => ofertas[i.id]?.paypal?.activo)
    ? items.reduce((s, i) => s + Number(ofertas[i.id].paypal.usd) * i.qty, 0)
    : 0;

  const idsCert = items.filter((i) => i.category === 'certificado').map((i) => i.id).join(',');
  useEffect(() => {
    if (!isOpen || !idsCert) return undefined;
    let vivo = true;
    Promise.all(idsCert.split(',').map(async (id) => {
      const curso = ID_CERTIFICADO.exec(id)?.[1];
      return [id, curso ? await precioDelCertificado(curso) : null];
    })).then((pares) => { if (vivo) setOfertas(Object.fromEntries(pares)); });
    return () => { vivo = false; };
  }, [isOpen, idsCert]);

  const precioDe = (i) => (i.category === 'certificado' && ofertas[i.id]?.precio ? ofertas[i.id].precio : i.price);
  const total = items.reduce((s, i) => s + precioDe(i) * i.qty, 0);
  const ahorro = items.reduce((s, i) => {
    const o = i.category === 'certificado' ? ofertas[i.id] : null;
    return s + (o?.conDescuento && o.lista ? (o.lista - o.precio) * i.qty : 0);
  }, 0);
  const subtotal = total + ahorro;
  const vence = Object.values(ofertas).find((o) => o?.conDescuento && o.venceEl)?.venceEl;
  const pasos = pasosDeCompra({ conCursos: tieneCertificados, origen: 'carrito' });

  const pagar = async () => {
    setPaying(true);
    setPayError('');
    setPideCuenta(false);
    // Un curso en el carrito pide la aceptación expresa de los términos (Ley 1480, art. 47).
    enPago.current = true;
    const medio = tieneCertificados
      ? await pedirAceptacion({ paypal: usdPayPal > 0 ? { activo: true, usd: usdPayPal } : null, origen: 'carrito' })
      : 'mercadopago';
    enPago.current = false;
    if (!medio) { setPaying(false); return; }
    const conPayPal = medio === 'paypal';
    // Al volver de PayPal, «Tu certificado» captura la orden (CertificadoCurso).
    const primerCurso = ID_CERTIFICADO.exec(items[0]?.id || '')?.[1];
    const volverA = conPayPal && primerCurso ? `/aula/curso/${primerCurso}/certificado` : '/aula';
    try {
      const res = tieneCertificados
        ? await fetch(apiUrl(conPayPal ? '/api/aula/me/paypal/orden' : '/api/aula/me/checkout'), {
          method: 'POST',
          credentials: 'include',
          // El aula solo acepta cambios que traen esta cabecera (protección CSRF).
          headers: { 'content-type': 'application/json', 'X-Aula-Request': '1' },
          body: JSON.stringify({ items: items.map((i) => ({ id: i.id, qty: i.qty })), volverA, aceptaTerminos: true }),
        })
        : await fetch(apiUrl('/api/create-preference'), {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ items }),
        });
      const data = await res.json().catch(() => ({}));
      const destino = conPayPal ? data.aprobarUrl : (data.init_point || data.initPoint);
      if (res.ok && destino) {
        window.location.href = destino; // redirige a Mercado Pago o a PayPal
      } else if (res.status === 401) {
        setPideCuenta(true);
        setPaying(false);
      } else {
        setPayError(data.error?.message || data.error || 'No se pudo iniciar el pago. Intenta de nuevo.');
        setPaying(false);
      }
    } catch {
      setPayError('Error de conexión. Verifica tu internet e intenta de nuevo.');
      setPaying(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    const anterior = document.activeElement;
    document.body.style.overflow = 'hidden';
    // El foco entra al carrito para que el teclado y el lector empiecen aquí.
    const t = setTimeout(() => panel.current?.focus(), 60);
    const onKey = (e) => e.key === 'Escape' && !enPago.current && closeCart();
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      try { anterior?.focus?.(); } catch { /* sin foco previo */ }
    };
  }, [isOpen, closeCart]);

  const checkoutMessage =
    'Hola, equipo Edvanta. Quiero comprar:\n\n' +
    items.map((i) => `- ${i.name} (x${i.qty}) - ${formatPrice(precioDe(i) * i.qty)}`).join('\n') +
    `\n\n*Total: ${formatPrice(total)}*\n\n¿Cómo continúo con el pago?`;

  return (
    <div className="edvanta-theme">
      <div className={`carrito-velo ${isOpen ? 'is-abierto' : ''}`} onClick={closeCart} aria-hidden="true" />

      <aside
        ref={panel}
        tabIndex={-1}
        className={`carrito compra-estilo ${isOpen ? 'is-abierto' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="carrito-titulo"
        aria-hidden={!isOpen}
      >
        <header className="carrito-cabeza">
          <div className="carrito-cabeza__fila">
            <div>
              <p className="compra-kicker">Tu compra en Edvanta</p>
              <h2 id="carrito-titulo" className="carrito-titulo">
                Tu carrito
                {count > 0 && <span className="carrito-titulo__cuenta">{count} {count === 1 ? 'producto' : 'productos'}</span>}
              </h2>
            </div>
            <button type="button" onClick={closeCart} className="compra-cerrar" aria-label="Cerrar carrito">
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" /></svg>
            </button>
          </div>
          {items.length > 0 && <PasosCompra pasos={pasos} actual={PASO.inicio} className="carrito-pasos" />}
        </header>

        {items.length === 0 ? (
          <div className="carrito-vacio">
            <p className="compra-kicker">Aún no hay nada aquí</p>
            <p className="carrito-vacio__titulo">Empieza por lo que quieres aprender</p>
            <p className="carrito-vacio__texto">Estudia un curso con certificado o lleva una guía escrita por una química farmacéutica.</p>
            <div className="carrito-vacio__acciones">
              <Link to="/cursos" onClick={closeCart} className="compra-btn compra-btn--primario compra-btn--bloque">Explorar cursos</Link>
              <Link to="/guias" onClick={closeCart} className="compra-btn compra-btn--secundario compra-btn--bloque">Ver guías</Link>
            </div>
            <p className="carrito-vacio__nota">
              ¿Ya compraste un curso? <a href="/aula">Entra a tu aula</a>
            </p>
          </div>
        ) : (
          <>
            <div className="carrito-zona">
              <h3 className="sr-only">Productos</h3>
              <ul className="carrito-lista">
                {items.map((item) => (
                  <Producto
                    key={item.id}
                    item={item}
                    oferta={ofertas[item.id]}
                    onMas={() => increment(item.id)}
                    onMenos={() => decrement(item.id)}
                    onQuitar={() => removeItem(item.id)}
                  />
                ))}
              </ul>
              {items.length > 1 && (
                <button type="button" onClick={clearCart} className="carrito-quitar carrito-vaciar">Vaciar carrito</button>
              )}

              <MediosDePago paypalUsd={usdPayPal} titulo="Medios de pago disponibles" className="carrito-bloque" />

              <Garantias lista={garantiasDelCarrito({ conCursos: tieneCertificados, conPayPal: usdPayPal > 0 })} onIr={closeCart} />

              <div className="carrito-asesoria">
                <span className="compra-circulo" aria-hidden="true"><MessageCircle strokeWidth={1.8} /></span>
                <div>
                  <p className="carrito-asesoria__titulo">¿Prefieres pagar con asesoría?</p>
                  <p className="carrito-asesoria__texto">Te ayudamos por WhatsApp a elegir el medio y cerrar la compra.</p>
                  <a href={waLink(checkoutMessage)} target="_blank" rel="noopener noreferrer" className="compra-enlace">
                    Escribir por WhatsApp
                    <span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                </div>
              </div>
            </div>

            <footer className="carrito-pie">
              <dl className="carrito-resumen">
                <div className="carrito-resumen__linea">
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                {ahorro > 0 && (
                  <div className="carrito-resumen__linea">
                    <dt>Descuento</dt>
                    <dd className="carrito-resumen__ahorro">−{formatPrice(ahorro)}</dd>
                  </div>
                )}
                <div className="carrito-resumen__linea carrito-resumen__linea--total">
                  <dt>Total</dt>
                  <dd>{formatPrice(total)} <span>COP</span></dd>
                </div>
                {usdPayPal > 0 && (
                  <div className="carrito-resumen__linea carrito-resumen__linea--alterno">
                    <dt>o con PayPal</dt>
                    <dd>{textoUsd(usdPayPal)}</dd>
                  </div>
                )}
              </dl>
              {vence && (
                <p className="carrito-nota">
                  Precio con descuento hasta el {new Date(vence).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' })}.
                </p>
              )}

              {pideCuenta && (
                <div className="carrito-aviso" role="status">
                  <p><b>Entra a tu aula para pagar el curso.</b> El pago queda a tu nombre y tu carrito se conserva.</p>
                  <a href="/aula/entrar">Entrar o crear mi cuenta</a>
                </div>
              )}
              {payError && <p role="alert" className="carrito-error">{payError}</p>}

              <button
                type="button"
                onClick={pagar}
                disabled={paying}
                aria-busy={paying || undefined}
                className="compra-btn compra-btn--primario compra-btn--bloque compra-btn--lg carrito-pagar"
              >
                {paying ? 'Abriendo el pago…' : (tieneCertificados ? 'Continuar con la compra' : 'Ir a pagar')}
                {!paying && <ArrowRight aria-hidden="true" strokeWidth={2.2} />}
              </button>
              <p className="carrito-siguiente">
                <Lock aria-hidden="true" strokeWidth={2} />
                {tieneCertificados
                  ? `Siguiente: confirmas los términos y pagas en ${usdPayPal > 0 ? 'Mercado Pago o PayPal' : 'Mercado Pago'}.`
                  : 'Pago seguro con Mercado Pago · tarjeta, PSE, Nequi o Efecty'}
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
