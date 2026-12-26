/**
 * Tarjeta bajo la clase para quien estudia gratis un curso con
 * certificado de pago: qué gana con el certificado, cuánto cuesta para
 * su país y un botón que deja el curso en el carrito.
 *
 * La barra de arriba (BarraCertificado) está siempre; esta tarjeta sale
 * en el momento de logro: al completar una clase, con su avance. Así no
 * cansa en cada pantalla. En una actividad bloqueada (`fijo`) sale siempre.
 * Quien ya pagó ve aquí su canal de acompañamiento por WhatsApp.
 *
 * Sistema de diseño 2.0 (styles/caminos.css). Sin íconos.
 */
import { useEffect, useState } from 'react';
import { Btn } from '../../components/edvanta/ui';
import { PrecioCertificado } from '../../components/curso/DosCaminos';
import { beneficiosVigentes } from '../../data/beneficiosCertificado';
import { AyudaDeKarla } from './AyudaWhatsApp';
import { cursoDelCertificado, estadoDelCertificado, medirActivar } from '../certificadoEstado';
import { useComprarCurso } from '../../lib/useComprarCurso';

const clave = (courseId) => `edv-recordatorio-certificado-${courseId}`;

function cerradoEnEstaSesion(courseId) {
  try { return window.sessionStorage.getItem(clave(courseId)) === '1'; } catch { return false; }
}

export default function RecordatorioCertificado({
  courseId, fijo = false, titulo = 'Completa tu curso con el certificado', curso = '', clase = '',
  claseCompletada = false, avance = null,
}) {
  const [datos, setDatos] = useState(null);
  const pago = datos?.certificado ? null : datos?.pago || null;
  const comprar = useComprarCurso();
  const [cerrado, setCerrado] = useState(() => !fijo && cerradoEnEstaSesion(courseId));

  useEffect(() => {
    if (cerrado) return undefined;
    let vivo = true;
    estadoDelCertificado(courseId).then((d) => { if (vivo) setDatos(d); });
    return () => { vivo = false; };
  }, [courseId, cerrado]);

  // Quien ya pagó: su canal de acompañamiento, en cada clase.
  if (!fijo && pago?.requerido && pago.estado === 'pagado') {
    return (
      <AyudaDeKarla origen="acompanamiento" curso={curso} lugar={clase}>
        <b>Tu acompañamiento.</b> Karla o un docente te responde en 48 horas hábiles.
      </AyudaDeKarla>
    );
  }
  if (cerrado || !pago?.requerido || pago.estado === 'pagado') return null;
  if (!fijo && pago.estado !== 'sin_pagar') return null;
  // Fuera de una actividad bloqueada, solo en el momento de logro.
  if (!fijo && !claseCompletada) return null;
  const tituloVisible = fijo ? titulo
    : `¡Clase completada!${avance ? ` Llevas el ${Math.round(avance)} % del curso.` : ''} Sigue con un docente a tu lado`;

  const cerrar = () => {
    try { window.sessionStorage.setItem(clave(courseId), '1'); } catch { /* sin almacenamiento */ }
    setCerrado(true);
  };

  return (
    <aside aria-label="Estudia con certificado" className="aula-cert-tarjeta">
      {!fijo && (
        <button type="button" onClick={cerrar} className="camino-cerrar" aria-label="Cerrar el recordatorio">
          <span aria-hidden="true">×</span>
        </button>
      )}
      <p className="camino-etiqueta">Acompañamiento pedagógico</p>
      <p className="aula-cert-tarjeta__titulo">{tituloVisible}</p>
      {/* Al completar una clase basta una frase: el precio ya está en la barra o en la tarjeta lateral. */}
      {fijo ? (
        <>
          <ul className="aula-cert-tarjeta__lista">
            {beneficiosVigentes().slice(0, 3).map((b) => (
              <li key={b.id}><b>{b.titulo}.</b> {b.texto}</li>
            ))}
          </ul>
          <PrecioCertificado oferta={pago} compacto />
        </>
      ) : <p className="m-0 mt-2">Un docente revisa tus actividades y resuelve tus dudas por WhatsApp.</p>}
      <Btn variant="gradient" onClick={() => { medirActivar(fijo ? 'aula_bloqueo' : 'aula_logro', courseId); comprar(cursoDelCertificado(courseId, datos)); }}>
        Activar mi certificado
      </Btn>
    </aside>
  );
}
