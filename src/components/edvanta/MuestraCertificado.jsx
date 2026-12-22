/**
 * ============================================================
 *  MuestraCertificado.jsx — El certificado de muestra de un curso
 *  (diseño «Curso y clase», diciembre de 2026)
 *
 *  Es la vista previa del mismo certificado que sale en PDF, con «Tu
 *  nombre» en lugar de una persona y un código de ejemplo. Escala con su
 *  propio ancho. Va dentro de un contenedor .pg.
 *
 *  El certificado de verdad (con titular y código) lo pinta Diploma.jsx.
 * ============================================================
 */
import { useEffect, useState } from 'react';
import { qrDe } from '../../lib/certificado/qr';
import {
  CIUDAD, EMISOR, FIRMA, LOGO, SELLO, lineaDeIntensidad, urlDeVerificacion,
} from '../../lib/certificado/formato';
import { Fondo, useFuenteDelDiploma } from './Diploma';
import '../../styles/edvanta-curso.css';

const Puntos = () => <span className="dpp" aria-hidden="true"><i /><i /><i /></span>;

export default function MuestraCertificado({ curso, horas }) {
  useFuenteDelDiploma();
  const [qr, setQr] = useState(null);
  useEffect(() => {
    let vivo = true;
    qrDe(urlDeVerificacion(null)).then((url) => { if (vivo) setQr(url); }).catch(() => {});
    return () => { vivo = false; };
  }, []);

  // Dos líneas como máximo: cuanto más largo el nombre, más pequeña la letra.
  const talla = curso.length > 90 ? ' es-xs' : curso.length > 64 ? ' es-s' : '';

  return (
    <figure className="dip" aria-label={`Muestra del certificado de aprobación de ${curso}`} data-auditoria-ignorar="">
      <div className="dpf"><Fondo /></div>
      <img className="dp-l" src={LOGO} alt="Edvanta" loading="lazy" />
      <p className="dp-n">{EMISOR.nombre.toUpperCase()}<em>NIT: {EMISOR.nit}</em></p>
      <p className="dpc dp-e">Educación continua</p>
      <p className="dpc dp-t">Certificado de aprobación</p>
      <div className="dp-r" aria-hidden="true"><b /><Puntos /><b /></div>
      <p className="dpc dp-q">{EMISOR.nombre} certifica que</p>
      <p className="dpc dp-u">Tu nombre</p>
      <p className="dpc dp-d">Documento de identidad: tu número</p>
      <p className="dpc dp-h">Ha aprobado satisfactoriamente el curso</p>
      <p className={`dpc dp-c${talla}`}><span>{curso}</span></p>
      <p className="dpc dp-i">{lineaDeIntensidad({ horas, modalidad: 'Virtual' })}</p>
      <p className="dpc dp-x">Expedido en {CIUDAD}, el día en que lo emites.</p>
      <div className="dp-f">
        <img src={FIRMA.imagen} alt="Firma de la dirección académica" loading="lazy" />
        <b />
        <span>{FIRMA.cargo}</span>
      </div>
      <div className="dp-s">
        <img src={SELLO} alt="Sello de Edvanta" loading="lazy" />
        <span>edvanta.co</span>
      </div>
      <div className="dp-k">
        <span>{qr ? <img src={qr} alt="Código QR para verificar en edvanta.co/certificados" /> : null}</span>
        <em>Verificación</em>
      </div>
      <p className="dp-o">Código: EDV-XXXX-XXXX</p>
      <p className="dp-z" aria-hidden="true"><Puntos /></p>
      <figcaption>Muestra</figcaption>
    </figure>
  );
}
