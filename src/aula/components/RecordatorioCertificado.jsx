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
import { cursoDelCertificado, estadoDelCertificado } from '../certificadoEstado';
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
      <AyudaDeKarla origen="acompanamiento" curso={curso} lugar={clase} titulo="Tu acompañamiento">
        Un docente o yo te respondemos por WhatsApp en 48 horas hábiles.
      </AyudaDeKarla>
    );
  }
  // Los demás también pueden escribir, sin un tiempo de respuesta prometido.
  const ayuda = !fijo && clase
    ? <AyudaDeKarla origen="clase" curso={curso} lugar={clase} titulo="¿Algo de esta clase no te quedó claro?">Escríbeme y te lo explico.</AyudaDeKarla>
    : null;
  if (cerrado || !pago?.requerido || pago.estado === 'pagado') return ayuda;
  if (!fijo && pago.estado !== 'sin_pagar') return ayuda;
  // Fuera de una actividad bloqueada, solo en el momento de logro.
  if (!fijo && !claseCompletada) return ayuda;
  const tituloVisible = fijo ? titulo
    : `¡Clase completada!${avance ? ` Llevas el ${Math.round(avance)} % del curso.` : ''} Que tu esfuerzo quede certificado`;

  const cerrar = () => {
    try { window.sessionStorage.setItem(clave(courseId), '1'); } catch { /* sin almacenamiento */ }
    setCerrado(true);
  };

  return (
    <>
    {ayuda}
    <aside aria-label="Estudia con certificado" className="aula-cert-tarjeta">
      {!fijo && (
        <button type="button" onClick={cerrar} className="camino-cerrar" aria-label="Cerrar el recordatorio">
          <span aria-hidden="true">×</span>
        </button>
      )}
      <p className="camino-etiqueta">Estudiar con certificado</p>
      <p className="aula-cert-tarjeta__titulo">{tituloVisible}</p>
      <ul className="aula-cert-tarjeta__lista">
        {beneficiosVigentes().map((b) => (
          <li key={b.id}><b>{b.titulo}.</b> {b.texto}</li>
        ))}
      </ul>
      <PrecioCertificado oferta={pago} compacto />
      <Btn variant="gradient" onClick={() => comprar(cursoDelCertificado(courseId, datos))}>
        Estudiar con certificado
      </Btn>
    </aside>
    </>
  );
}
