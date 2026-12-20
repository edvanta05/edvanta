/**
 * ============================================================
 *  MediosDePago.jsx — Los medios de pago que de verdad existen
 *
 *  · Mercado Pago Checkout Pro, en pesos colombianos: tarjeta de crédito o
 *    débito, PSE, Nequi y Efecty.
 *  · PayPal, en dólares: solo cursos y solo si la API lo informa activo
 *    (`paypalUsd` > 0). Si no, no se muestra.
 *  · WhatsApp no es un medio de pago: es la asesoría para quien prefiere
 *    cerrar la compra con una persona. Va aparte, en el carrito.
 *
 *  Sin logotipos de terceros ni imágenes externas: nombre del medio en
 *  texto y un ícono genérico (lucide). No se inventan medios ni descuentos.
 *  Estilos en src/styles/carrito.css (.medios-pago*).
 * ============================================================
 */

import { useId } from 'react';
import { Banknote, CreditCard, Globe, Landmark, Smartphone } from 'lucide-react';

/** «USD 15», «USD 29,5»: el monto que informa la API, sin redondear. */
export function textoUsd(usd) {
  return `USD ${Number(usd).toLocaleString('es-CO', { maximumFractionDigits: 2 })}`;
}

const MERCADO_PAGO = [
  { id: 'tarjeta', nombre: 'Tarjeta crédito o débito', corto: 'Tarjeta', icono: CreditCard },
  { id: 'pse', nombre: 'PSE', icono: Landmark },
  { id: 'nequi', nombre: 'Nequi', icono: Smartphone },
  { id: 'efecty', nombre: 'Efecty', icono: Banknote },
];

/**
 * Los grupos de medios disponibles. PayPal entra solo con `paypalUsd` > 0.
 * Cada grupo: { id, procesador, moneda, medios: [{ id, nombre, icono }] }.
 */
export function mediosDePago({ paypalUsd = 0 } = {}) {
  const grupos = [
    { id: 'mercadopago', procesador: 'Mercado Pago', moneda: 'Pesos colombianos (COP)', medios: MERCADO_PAGO },
  ];
  if (Number(paypalUsd) > 0) {
    grupos.push({
      id: 'paypal',
      procesador: 'PayPal',
      moneda: `Dólares · ${textoUsd(paypalUsd)}`,
      medios: [{ id: 'paypal', nombre: 'Cuenta PayPal o tarjeta internacional', icono: Globe }],
    });
  }
  return grupos;
}

/** Las insignias de un grupo (sin título). `corto`: «Tarjeta» en vez del nombre largo. */
export function InsigniasDeMedios({ medios, corto = false, className = '' }) {
  return (
    <ul className={`medios-pago__insignias ${className}`.trim()}>
      {medios.map(({ id, nombre, corto: breve, icono: Icono }) => (
        <li key={id} className="medios-pago__insignia">
          <Icono aria-hidden="true" strokeWidth={1.9} />
          <span>{corto && breve ? breve : nombre}</span>
        </li>
      ))}
    </ul>
  );
}

/** Todos los medios, agrupados por quién procesa el pago. */
export default function MediosDePago({ paypalUsd = 0, titulo = 'Medios de pago', className = '' }) {
  const grupos = mediosDePago({ paypalUsd });
  const idTitulo = useId();
  return (
    <section className={`medios-pago ${className}`.trim()} aria-labelledby={idTitulo}>
      <h3 id={idTitulo} className="medios-pago__titulo">{titulo}</h3>
      {grupos.map((g) => (
        <div key={g.id} className="medios-pago__grupo" data-procesador={g.id}>
          <p className="medios-pago__procesador">
            <b>Con {g.procesador}</b>
            <span>{g.moneda}</span>
          </p>
          <InsigniasDeMedios medios={g.medios} />
        </div>
      ))}
    </section>
  );
}
