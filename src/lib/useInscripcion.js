/**
 * Inscripción a un curso propio por sus dos caminos, para cualquier
 * página que la ofrezca (la landing /curso-de-…/inscripcion).
 *
 *  · estado: visitante | fuera | dentro (y `listo` cuando ya se sabe).
 *  · conCertificado(): deja el curso en el carrito y lo abre; la cuenta se
 *    pide al pagar. Quien ya lo pagó va a «Tu certificado» en el aula.
 *  · gratis(): crea la cuenta si hace falta, inscribe y entra al aula.
 */
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cursoPagado, cursoParaCarrito } from './compra';
import { inscribirme, miAula } from './misCursos';
import { useComprarCurso } from './useComprarCurso';

export function useInscripcion(ficha, { volverTras = '' } = {}) {
  const navigate = useNavigate();
  const comprar = useComprarCurso();
  const [estado, setEstado] = useState('visitante');
  const [listo, setListo] = useState(false);
  const [trabajando, setTrabajando] = useState(null); // certificado | gratis
  const [error, setError] = useState('');

  const id = ficha ? Number(String(ficha.id).replace('edvanta-', '')) : null;
  const enAula = ficha ? (ficha.url?.startsWith('/curso-') ? `/aula${ficha.url}` : `/aula/curso/${id}`) : '/aula';

  useEffect(() => {
    if (!id) return undefined;
    let vivo = true;
    miAula().then(({ sesion, cursos }) => {
      if (!vivo) return;
      setListo(true);
      if (!sesion) { setEstado('visitante'); return; }
      setEstado(cursos.some((c) => Number(c.courseId) === id) ? 'dentro' : 'fuera');
    });
    return () => { vivo = false; };
  }, [id]);

  const registro = useCallback((camino) => {
    const vuelta = `${volverTras || ficha?.url || '/'}?camino=${camino}`;
    navigate(`/cuenta?modo=registro&next=${encodeURIComponent(vuelta)}`);
  }, [navigate, ficha, volverTras]);

  const asegurarInscripcion = useCallback(async (camino) => {
    if (estado === 'dentro') return true;
    const r = await inscribirme(id);
    if (r.ok) { setEstado('dentro'); return true; }
    if (r.motivo === 'sin_sesion') registro(camino);
    else setError(r.mensaje || 'No pudimos inscribirte. Intenta de nuevo en un momento.');
    return false;
  }, [estado, id, registro]);

  const conCertificado = useCallback(async ({ precio, ...opciones } = {}) => {
    if (!id) return;
    setError('');
    if (estado === 'dentro') {
      setTrabajando('certificado');
      const pagado = await cursoPagado(id);
      setTrabajando(null);
      if (pagado) { navigate(`${enAula}/certificado`, opciones); return; }
    }
    comprar(cursoParaCarrito({ ...ficha, precio: precio ?? ficha.certificado?.precio }), opciones);
  }, [id, estado, ficha, enAula, navigate, comprar]);

  const gratis = useCallback(async () => {
    if (!id) return;
    setError('');
    if (estado === 'visitante') { registro('gratis'); return; }
    setTrabajando('gratis');
    const ok = await asegurarInscripcion('gratis');
    setTrabajando(null);
    if (ok) navigate(enAula);
  }, [id, estado, registro, asegurarInscripcion, navigate, enAula]);

  return { estado, listo, trabajando, error, conCertificado, gratis, enAula };
}
