/**
 * El certificado del curso dentro de la clase: el botón de la barra de
 * arriba y la tarjeta junto al texto.
 *
 * Quien estudia gratis un curso que cobra el certificado ve su precio real
 * (con el plazo de su descuento) y abre el pago de una vez: ya tiene cuenta
 * y está inscrito. Para los demás, lleva a «Tu certificado».
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { estadoDelCertificado, estudiaGratis, pagarCertificado } from '../certificadoEstado';

const pesos = (n) => `$${Number(n).toLocaleString('es-CO')}`;
const fecha = (iso) => new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' });
const Flecha = () => <i aria-hidden="true"><ArrowRight className="i" /></i>;

export function useCertificado(courseId, volverA) {
  // undefined: todavía no se sabe; null: la consulta falló.
  const [d, setD] = useState(undefined);
  const [pagando, setPagando] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    let vivo = true;
    estadoDelCertificado(courseId).then((r) => { if (vivo) setD(r); });
    return () => { vivo = false; };
  }, [courseId]);
  const pagar = async () => {
    setPagando(true);
    setError('');
    try {
      await pagarCertificado(courseId, volverA);
    } catch (e) {
      if (!e?.cancelado) setError(e.message);
      setPagando(false);
    }
  };
  return { listo: d !== undefined, gratis: estudiaGratis(d), pago: d?.pago || null, emitido: Boolean(d?.certificado), pagando, error, pagar };
}

export function BotonCertificado({ certificado: c, ruta, className = 'bt w' }) {
  if (!c.listo) return null;
  if (!c.gratis) return <Link className={className} to={ruta}>{c.emitido ? 'Ver mi certificado' : 'Tu certificado'}<Flecha /></Link>;
  return (
    <button type="button" className={className} onClick={c.pagar} disabled={c.pagando}>
      {c.pagando ? 'Abriendo el pago…' : 'Estudiar con certificado'}<Flecha />
    </button>
  );
}

export function TarjetaCertificado({ certificado: c, ruta, cursoSlug }) {
  const p = c.pago;
  return (
    <>
      <h2>{c.emitido ? 'Tu certificado está listo' : 'Certifica lo que aprendes'}</h2>
      {c.gratis ? (
        <>
          <p>Un docente revisa tus actividades, tienes acompañamiento por WhatsApp y al terminar emites tu certificado verificable.</p>
          <span className="pz">
            <b>{pesos(p.precio)}</b>
            {p.conDescuento && p.lista && <> <s>{pesos(p.lista)}</s>{p.venceEl && <>, hasta el {fecha(p.venceEl)}</>}</>}
            {cursoSlug && <>. <Link to={`/${cursoSlug}/inscripcion`}>Comparar</Link></>}
          </span>
        </>
      ) : (
        <p>{c.emitido ? 'Descárgalo o compártelo cuando lo necesites.' : 'Al completar el curso emites tu certificado verificable.'}</p>
      )}
      <BotonCertificado certificado={c} ruta={ruta} className="bt p" />
      {c.error && <p role="alert" className="er">{c.error}</p>}
    </>
  );
}
