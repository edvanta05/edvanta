/**
 * La sesión de quien lee una clase abierta: si entró, si está inscrito en
 * el curso y qué clases completó. Todo sale de la API del aula; quien no
 * ha entrado solo recibe una consulta (auth/me), sin errores en consola.
 *
 * Con la inscripción, la clase abierta registra lo mismo que el aula:
 * apertura, tiempo de lectura y «completada». El servidor decide: si pide
 * más tiempo, ver el video o el curso completo, se muestra su mensaje.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiUrl } from '../../config/api';
import { get, post } from '../../aula/api';
import { useActiveTime } from '../../aula/player/tracking';
import { inscribirme, miAula, pareceHaberEntrado } from '../../lib/misCursos';

const NADA = { listo: false, sesion: false, curso: null };

// Al pasar de una clase a otra del mismo curso no se vuelve a preguntar
// quién es: se empieza con lo último que se supo y se actualiza por detrás.
let ultimo = { cursoId: null, estado: NADA };

async function hayUsuario() {
  if (pareceHaberEntrado()) return true;
  try {
    const r = await fetch(apiUrl('/api/aula/auth/me'), { credentials: 'include', headers: { 'X-Aula-Request': '1', Accept: 'application/json' } });
    return r.ok && Boolean((await r.json())?.user);
  } catch { return false; }
}

const cursoInscrito = async (id, slug) => {
  try {
    const c = await get(`/me/courses/${id}`);
    // El mismo curso, no otro con el mismo número.
    return c?.courseSlug === slug ? c : null;
  } catch { return null; }
};

export function useClaseConSesion(curso, clase) {
  const [estado, setEstado] = useState(() => (ultimo.cursoId === Number(curso?.id) ? ultimo.estado : NADA));
  const [abierta, setAbierta] = useState(false);
  const cursoId = Number(curso?.id) || null;
  const claseId = Number(clase?.id) || null;
  const slug = curso?.slug;
  useEffect(() => { if (estado.listo) ultimo = { cursoId, estado }; }, [cursoId, estado]);

  useEffect(() => {
    if (!cursoId) return undefined;
    let vivo = true;
    (async () => {
      if (!(await hayUsuario())) { if (vivo) setEstado({ ...NADA, listo: true }); return; }
      const { sesion, cursos } = await miAula();
      const dentro = sesion && cursos.some((c) => Number(c.courseId) === cursoId);
      const datos = dentro ? await cursoInscrito(cursoId, slug) : null;
      if (vivo) setEstado({ listo: true, sesion, curso: datos });
    })();
    return () => { vivo = false; };
  }, [cursoId, slug]);

  const datos = estado.curso;
  const aplicar = useCallback((res) => {
    if (!res) return;
    setEstado((e) => (e.curso ? {
      ...e, curso: { ...e.curso, enrollment: res.enrollment || e.curso.enrollment, lessonStates: res.lessonStates || e.curso.lessonStates },
    } : e));
  }, []);

  const inscrito = Boolean(datos);
  useEffect(() => {
    setAbierta(false);
    if (!inscrito || !claseId) return undefined;
    let vivo = true;
    post(`/me/courses/${cursoId}/lessons/${claseId}/open`, {})
      .then((res) => { if (vivo) { aplicar(res); setAbierta(true); } })
      .catch(() => { /* bloqueada en su orden: se lee igual, sin registrar */ });
    return () => { vivo = false; };
  }, [inscrito, cursoId, claseId, aplicar]);

  const enviarTiempo = useActiveTime({ courseId: cursoId, lessonId: claseId, enabled: abierta });

  const completar = useCallback(async () => {
    try {
      if (!abierta) aplicar(await post(`/me/courses/${cursoId}/lessons/${claseId}/open`, {}));
      await enviarTiempo?.();
      aplicar(await post(`/me/courses/${cursoId}/lessons/${claseId}/complete`, {}));
      return { ok: true };
    } catch (e) {
      return { ok: false, mensaje: e.message };
    }
  }, [abierta, aplicar, cursoId, claseId, enviarTiempo]);

  const entrarAlCurso = useCallback(async () => {
    const r = await inscribirme(cursoId);
    if (!r.ok) return r;
    const c = await cursoInscrito(cursoId, slug);
    setEstado((e) => ({ ...e, curso: c }));
    return c ? { ok: true } : { ok: false, mensaje: 'No pudimos abrir tu curso. Intenta de nuevo en un momento.' };
  }, [cursoId, slug]);

  const avance = useMemo(() => {
    if (!datos) return null;
    const clases = (datos.snapshot?.modules || []).flatMap((m) => m.lessons || []);
    const hechas = clases.filter((l) => datos.lessonStates?.[l.id]?.status === 'completado');
    return {
      total: clases.length,
      hechas: hechas.length,
      slugs: new Set(hechas.map((l) => l.slug).filter(Boolean)),
      estaHecha: datos.lessonStates?.[claseId]?.status === 'completado',
    };
  }, [datos, claseId]);

  return { listo: estado.listo, sesion: estado.sesion, inscrito, avance, completar, entrarAlCurso };
}
