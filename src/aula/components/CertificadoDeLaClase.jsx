/**
 * El certificado del curso dentro de la clase: el botón de la barra de
 * arriba y la tarjeta junto al texto.
 *
 * Quien estudia gratis un curso que cobra el certificado ve su precio real
 * (con el plazo de su descuento) y lo lleva al carrito. Para los demás, lleva a «Tu certificado».
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cursoDelCertificado, estadoDelCertificado, estudiaGratis, medirActivar } from '../certificadoEstado';
import { ACOMPANAMIENTO } from '../../data/beneficiosCertificado';
import { useComprarCurso } from '../../lib/useComprarCurso';

const pesos = (n) => `$${Number(n).toLocaleString('es-CO')}`;
const fecha = (iso) => new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' });
const Flecha = () => <i aria-hidden="true"><ArrowRight className="i" /></i>;

export function useCertificado(courseId, cursoSlug) {
  // undefined: todavía no se sabe; null: la consulta falló.
  const [d, setD] = useState(undefined);
  const comprar = useComprarCurso();
  useEffect(() => {
    let vivo = true;
    estadoDelCertificado(courseId).then((r) => { if (vivo) setD(r); });
    return () => { vivo = false; };
  }, [courseId]);
  const pagar = (origen) => { medirActivar(origen, courseId); comprar(cursoDelCertificado(courseId, d, cursoSlug)); };
  return { listo: d !== undefined, gratis: estudiaGratis(d), pago: d?.pago || null, emitido: Boolean(d?.certificado), pagar };
}

export function BotonCertificado({ certificado: c, ruta, className = 'bt w', origen = 'aula_encabezado' }) {
  if (!c.listo) return null;
  if (!c.gratis) return <Link className={className} to={ruta}>{c.emitido ? 'Ver mi certificado' : 'Tu certificado'}<Flecha /></Link>;
  return (
    <button type="button" className={className} onClick={() => c.pagar(origen)}>
      Activar mi certificado<Flecha />
    </button>
  );
}

export function TarjetaCertificado({ certificado: c, ruta, cursoSlug }) {
  const p = c.pago;
  // Lo pagó la institución: se dice que va incluido y no se le vende nada.
  const incluido = p?.estado === 'institucion';
  return (
    <>
      <h2>{c.emitido ? 'Tu certificado está listo' : incluido ? 'Certificado incluido' : c.gratis ? ACOMPANAMIENTO.titulo : 'Certifica lo que aprendes'}</h2>
      {c.gratis ? (
        <>
          <p>{ACOMPANAMIENTO.texto}</p>
          <span className="pz">
            <b>{pesos(p.precio)}</b>
            {p.conDescuento && p.lista && <> <s>{pesos(p.lista)}</s>{p.venceEl && <>, hasta el {fecha(p.venceEl)}</>}</>}
            {cursoSlug && <>. <Link to={`/${cursoSlug}/inscripcion`}>Comparar</Link></>}
          </span>
        </>
      ) : (
        <p>{c.emitido
          ? 'Descárgalo o compártelo cuando lo necesites.'
          : incluido
            ? 'Va incluido en la capacitación de tu institución: al completar el curso lo emites, verificable con código y QR.'
            : 'Al completar el curso emites tu certificado verificable.'}</p>
      )}
      <BotonCertificado certificado={c} ruta={ruta} className="bt p" origen="aula_lateral" />
    </>
  );
}
