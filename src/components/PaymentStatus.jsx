/**
 * Aviso al volver de Mercado Pago: aprobado, pendiente o rechazado.
 *
 * Con el estilo de la landing aprobada (dic-2026, src/styles/carrito.css):
 * ícono en círculo, título en Manrope y la línea de pasos de la compra en
 * su último paso cuando el pago de un curso quedó aprobado. La lógica de
 * estados no cambia.
 */
import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { waLink } from '../config/links';
import PasosCompra, { PASO, pasosDeCompra } from './compra/PasosCompra';

// Textos cuando la compra incluye certificados del aula.
const CERTIFICADO = {
  exitoso: 'Tu certificado quedó pagado. Lo emites desde tu aula al completar el curso; la confirmación de Mercado Pago puede tardar unos minutos en aparecer.',
  pendiente: 'Tu pago está en proceso. Cuando se acredite, el certificado aparecerá como pagado en tu aula.',
};

const CONFIG = {
  exitoso: {
    tono: 'exito',
    icono: CheckCircle2,
    title: '¡Pago aprobado!',
    text: 'Gracias por tu compra. Te contactaremos por WhatsApp para enviarte el acceso a tus recursos.',
  },
  pendiente: {
    tono: 'pendiente',
    icono: Clock,
    title: 'Pago pendiente',
    text: 'Tu pago está en proceso de confirmación (puede tardar unos minutos según el medio de pago). Apenas se acredite, te enviamos tus recursos.',
  },
  fallido: {
    tono: 'fallido',
    icono: AlertCircle,
    title: 'El pago fue rechazado',
    text: 'No se pudo procesar el pago. Puedes intentarlo de nuevo con otro medio de pago o escribirnos por WhatsApp.',
  },
};

// Mapea el estado nativo de Mercado Pago a nuestros 3 estados
function mapMpStatus(mp) {
  if (!mp) return null;
  if (mp === 'approved') return 'exitoso';
  if (['pending', 'in_process', 'in_mediation'].includes(mp)) return 'pendiente';
  // rejected, cancelled, refunded, charged_back, null
  return 'fallido';
}

export default function PaymentStatus() {
  const { items, clearCart, openCart } = useCart();
  const [status, setStatus] = useState(null);
  const [paymentId, setPaymentId] = useState(null);
  const [esCertificado, setEsCertificado] = useState(false);
  const panel = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    // 1) Estado nativo de Mercado Pago (lo agrega al volver del checkout)
    const mpStatus  = params.get('collection_status') || params.get('status');
    // 2) Nuestro parámetro de respaldo (definido en back_urls)
    const pago      = params.get('pago');
    const payId     = params.get('payment_id') || params.get('collection_id');

    const result = mapMpStatus(mpStatus) || (pago && CONFIG[pago] ? pago : null);

    if (result) {
      setStatus(result);
      setEsCertificado(params.get('tipo') === 'certificado');
      if (payId && payId !== 'null') setPaymentId(payId);
      if (result === 'exitoso') clearCart();
      // Limpia los parámetros de la URL sin recargar
      window.history.replaceState({}, '', window.location.pathname + window.location.hash);
    }
  }, [clearCart]);

  useEffect(() => {
    if (!status) return undefined;
    panel.current?.focus();
    const alTeclado = (e) => { if (e.key === 'Escape') setStatus(null); };
    window.addEventListener('keydown', alTeclado);
    return () => window.removeEventListener('keydown', alTeclado);
  }, [status]);

  if (!status) return null;
  const c = esCertificado && CERTIFICADO[status] ? { ...CONFIG[status], text: CERTIFICADO[status] } : CONFIG[status];
  const Icono = c.icono;
  const pasoActual = status === 'exitoso' ? PASO.acceso : PASO.pagar;
  const pasos = pasosDeCompra({ conCursos: esCertificado, origen: 'carrito' });
  const cerrar = () => setStatus(null);

  return (
    <div className="edvanta-theme compra-estilo compra-velo pago-estado-velo" onClick={cerrar}>
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pago-estado-titulo"
        aria-describedby="pago-estado-texto"
        tabIndex={-1}
        className={`compra-dialogo pago-estado pago-estado--${c.tono}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="compra-dialogo__cuerpo pago-estado__cuerpo">
          <PasosCompra pasos={pasos} actual={Math.min(pasoActual, pasos.length - 1)} />
          <span className="pago-estado__icono" aria-hidden="true"><Icono strokeWidth={1.9} /></span>
          <h2 id="pago-estado-titulo" className="compra-titulo">{c.title}</h2>
          <p id="pago-estado-texto" className="compra-texto">{c.text}</p>
          {paymentId && (
            <p className="pago-estado__numero">
              N.º de pago: <span>{paymentId}</span>
            </p>
          )}
        </div>
        <div className="compra-dialogo__pie">
          <div className="pago-estado__acciones">
            {status === 'exitoso' && esCertificado && (
              <a href="/aula" className="compra-btn compra-btn--primario compra-btn--bloque">Ir a mi aula</a>
            )}
            {status === 'fallido' && items.length > 0 && (
              <button type="button" onClick={() => { cerrar(); openCart(); }} className="compra-btn compra-btn--primario compra-btn--bloque">
                Intentar de nuevo
              </button>
            )}
            <a
              href={waLink(`Hola, equipo Edvanta. Acabo de realizar un pago${paymentId ? ` (N.º ${paymentId})` : ''}. Quiero confirmar mi pedido.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`compra-btn compra-btn--bloque ${status === 'pendiente' || (status === 'exitoso' && !esCertificado) ? 'compra-btn--primario' : 'compra-btn--secundario'}`}
            >
              Confirmar por WhatsApp
            </a>
            <button type="button" onClick={cerrar} className="compra-btn compra-btn--secundario compra-btn--bloque">
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
