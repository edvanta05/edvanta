/**
 * Barra fija en la parte de arriba de cada clase, para quien estudia
 * gratis un curso con certificado de pago. Siempre a la vista, sin tapar
 * el contenido: dice el precio real y hasta cuándo rige el descuento de
 * esa persona. Quien la ve ya tiene cuenta y está inscrito, así que el
 * botón deja el curso en el carrito y lo abre (pedido de Karla, 22-dic). «Comparar» lleva a la landing del curso.
 *
 * Sistema de diseño 2.0 (styles/caminos.css). Sin íconos.
 * No aparece si el certificado está pagado, en proceso, emitido o si el
 * curso no lo cobra.
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Btn } from '../../components/edvanta/ui';
import { cursoDelCertificado, estadoDelCertificado, estudiaGratis, medirActivar } from '../certificadoEstado';
import { useComprarCurso } from '../../lib/useComprarCurso';

const pesos = (n) => `$${Number(n).toLocaleString('es-CO')}`;
const fecha = (iso) => new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' });

export default function BarraCertificado({ courseId, cursoSlug, muestra = false }) {
  const [d, setD] = useState(null);
  const comprar = useComprarCurso();

  useEffect(() => {
    let vivo = true;
    estadoDelCertificado(courseId).then((r) => { if (vivo) setD(r); });
    return () => { vivo = false; };
  }, [courseId]);

  if (!estudiaGratis(d)) return null;
  const p = d.pago;

  return (
    <div className="aula-barra-cert" role="region" aria-label="Estudia con certificado">
      <p className="aula-barra-cert__texto">
        {muestra ? (
          <>
            <b>Sigue con un docente a tu lado.</b>{' '}
            <span className="aula-barra-cert__detalle">Todas las clases, revisión de tus actividades, respuesta a tus dudas y certificado por </span>
          </>
        ) : (
          <>
            <b>Estudia con un docente a tu lado.</b>{' '}
            <span className="aula-barra-cert__detalle">Revisión de tus actividades, respuesta a tus dudas y certificado por </span>
          </>
        )}
        <b>{pesos(p.precio)}</b>
        {p.conDescuento && p.lista && (
          <>
            {' '}<s>{pesos(p.lista)}</s> <span className="aula-barra-cert__pct">−{p.descuentoPct} %</span>
            {p.venceEl && <span className="aula-barra-cert__vence"> · hasta el {fecha(p.venceEl)}</span>}
          </>
        )}
        {cursoSlug && <span className="aula-barra-cert__detalle"> · <Link to={`/${cursoSlug}/inscripcion`}>Comparar</Link></span>}
      </p>
      <Btn variant="gradient" size="sm" onClick={() => { medirActivar('aula_barra', courseId); comprar(cursoDelCertificado(courseId, d, cursoSlug)); }}>
        Activar mi certificado
      </Btn>
    </div>
  );
}
