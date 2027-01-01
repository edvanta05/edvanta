/**
 * Reproductor de un curso (diseño «Curso y clase», diciembre de 2026): el
 * video o la portada con el panel de estudio al lado, el título con
 * «Marcar como completada», la clase con su índice y el certificado, y el
 * paso a la clase siguiente. En el teléfono el panel queda bajo el video.
 *
 * Es la misma página de la clase abierta (pages/ClasePublica.jsx), con las
 * piezas de components/clase. Lo usan la vista previa (modo «preview», sin
 * registrar avance) y el aula del participante.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BlockList, VideoDeClase } from '../blocks/BlockView';
import { videosPrimero } from '../blocks/orden';
import {
  BarraDeClase, EnEstaClase, Escenario, PasoDeClase, PortadaDeClase, irAlVideo, TituloDeClase, useTamanoDelTexto,
} from '../../components/clase/piezas';
import ModosDeClase from '../../components/clase/modos/ModosDeClase';
import { bloquesVisibles } from '../../../api/lib/plantilla-clase.js';
import { indiceDeExperiencia } from '../../components/experiencia/indice';
import { fechaLarga } from '../../../api/lib/revision-de-clases.js';
import MuestraCertificado from '../../components/edvanta/MuestraCertificado';
import { fileUrl } from '../api';
import { horasDelCurso } from '../labels';
import PanelDelCurso from './PanelDelCurso';
import ParticipacionDeClase from './ParticipacionDeClase';
import { InvitacionAPracticar } from '../avatar/PracticaConMegan';
import '../aula-player.css';

export function flattenLessons(snapshot) {
  return (snapshot?.modules || []).flatMap((m, mi) => m.lessons.map((l, li) => ({
    ...l, moduleId: m.id, moduleTitle: m.title, moduleIndex: mi, lessonIndex: li,
  })));
}

/** «En esta clase» a partir de los bloques: solo lo que la clase trae. */
function seccionesDe(blocks) {
  return blocks.flatMap((b) => {
    if (b.type === 'experiencia') return indiceDeExperiencia(b.data, `clase-${b.id}`);
    const nombre = {
      encabezado: b.data?.level === 3 ? null : b.data?.text,
      destacado: b.data?.title,
      audio: b.data?.title,
      pdf: b.data?.title,
      presentacion: b.data?.title,
      infografia: b.data?.title,
      archivos: b.data?.title || 'Material para descargar',
    }[b.type];
    return nombre ? [{ id: `bloque-${b.id}`, nombre }] : [];
  });
}

const portadaDe = (curso) => (curso.coverFileId ? fileUrl(curso.coverFileId) : curso.coverUrl || null);

export function CoursePlayer({
  snapshot, lessonId, lessonHref, backTo, mode = 'participant', lessonState = () => ({ status: 'pendiente' }),
  renderCompletion, onMedia, banner, footerActions, videoPositions, courseId = null, resourceHref = null,
  enlaces, accion, marca = null, aviso = null, avisoMal = false, certificado = null,
}) {
  const lessons = useMemo(() => flattenLessons(snapshot), [snapshot]);
  const index = Math.max(0, lessons.findIndex((l) => l.id === lessonId));
  const lesson = lessons[index];
  const prev = lessons[index - 1];
  const next = lessons[index + 1];
  const mainRef = useRef(null);
  const [grande, setGrande] = useTamanoDelTexto();
  const [avance, setAvance] = useState(null); // { clase, valor }
  const alAvanzar = useCallback((valor) => setAvance({ clase: lessonId, valor }), [lessonId]);
  const conForo = Boolean(courseId && mode !== 'preview');
  const secciones = useMemo(() => {
    if (!lesson) return [];
    const s = seccionesDe(bloquesVisibles(lesson.blocks));
    return conForo ? [...s, { id: 'preguntas', nombre: 'Minicaso y comentarios' }] : s;
  }, [lesson, conForo]);

  // Al cambiar de clase, el foco y el desplazamiento vuelven al inicio.
  useEffect(() => {
    window.scrollTo({ top: 0 });
    mainRef.current?.focus({ preventScroll: true });
  }, [lessonId]);

  if (!lesson) {
    return <p className="p-6 text-sm text-[var(--aula-muted)]">Este curso todavía no tiene clases.</p>;
  }

  const { course } = snapshot;
  const video = videosPrimero(lesson.blocks).find((b) => b.type === 'video');
  const alReproducir = onMedia ? (block, info) => onMedia(lesson, block, info) : undefined;
  const nextState = next ? lessonState(next.id) : null;
  const cerrada = nextState?.status === 'bloqueado' && mode !== 'preview';
  const siguiente = next && {
    ruta: lessonHref(next.id),
    titulo: next.title,
    minutos: next.durationMinutes,
    motivo: cerrada ? nextState.reason || 'Completa esta clase para continuar.' : null,
  };
  const revision = lesson.revision || course.revision;
  // Sin acceso al curso, de la clase solo llega el inicio: no hay qué escuchar.
  const experiencia = lesson.requierePago ? null : lesson.blocks.find((b) => b.type === 'experiencia' && b.data?.secciones?.length);

  return (
    <div className="aula-root c-raiz" data-sin-revelado="">
      <div className="pg">
        <BarraDeClase
          volver={backTo}
          enlaces={enlaces}
          avance={mode === 'preview' ? null : { hechas: lessons.filter((l) => lessonState(l.id).status === 'completado').length, total: lessons.length }}
        >
          {accion}
        </BarraDeClase>
      </div>
      {banner}

      <main ref={mainRef} tabIndex={-1} className="focus:outline-none">
        <div className="pg" id="clase">
          <Escenario
            panel={(
              <PanelDelCurso
                snapshot={snapshot}
                lesson={lesson}
                lessonHref={lessonHref}
                lessonState={lessonState}
                courseId={courseId}
                resourceHref={resourceHref}
                avance={avance?.clase === lesson.id ? avance.valor : null}
              />
            )}
          >
            {video
              ? <VideoDeClase key={`${lesson.id}-${video.id}`} block={video} files={snapshot.files} startAt={videoPositions?.[lesson.id]?.[video.id]} onMedia={alReproducir} />
              : <PortadaDeClase portada={portadaDe(course)} curso={course.title} />}
          </Escenario>

          <TituloDeClase
            sobre={`Unidad ${lesson.moduleIndex + 1}, clase ${index + 1} de ${lessons.length}`}
            titulo={lesson.title}
            subtitulo={lesson.subtitle}
            datos={[
              lesson.durationMinutes ? `${lesson.durationMinutes} ${Number(lesson.durationMinutes) === 1 ? 'minuto' : 'minutos'} de estudio` : null,
              lesson.isRequired ? null : 'Opcional',
              revision && `Verificada por ${revision.nombre}, ${revision.profesion.toLowerCase()}${revision.segundo ? `, y ${revision.segundo.nombre}, ${revision.segundo.profesion.replace(/^Q/, 'q')}` : ''}`,
              revision?.fecha && `Revisada el ${fechaLarga(revision.fecha)}`,
            ]}
            marca={marca}
            aviso={aviso}
            avisoMal={avisoMal}
            siguiente={cerrada ? null : siguiente}
          />
          <InvitacionAPracticar key={`practica-${lesson.id}`} curso={course.title} clase={lesson} courseId={mode === 'preview' ? null : courseId} />
        </div>
        {experiencia && (
          <ModosDeClase
            key={lesson.id}
            d={experiencia.data}
            clave={`aula-${lesson.id}`}
            titulo={lesson.title}
            curso={course.title}
            marca={marca}
            siguiente={siguiente}
            onVideo={video ? irAlVideo : null}
          />
        )}

        <div className="c-w c-gr">
          <EnEstaClase secciones={secciones} grande={grande} onTamano={setGrande} />

          <article className={`c-ar${grande ? ' xl' : ''}`} key={lesson.id}>
            <BlockList
              blocks={bloquesVisibles(lesson.blocks)}
              files={snapshot.files}
              positions={videoPositions?.[lesson.id]}
              onMedia={alReproducir}
              videoEnEscenario={video?.id}
              onAvance={alAvanzar}
            />
            <div className="c-cl">
              {renderCompletion?.(lesson)}
              {footerActions && <div className="aula-player__footer">{footerActions}</div>}
            </div>
            {conForo && <ParticipacionDeClase cursoId={courseId} claseId={lesson.id} />}
          </article>

          <aside className="pg c-ce" aria-label="Certificado del curso">
            <div>
              <MuestraCertificado curso={course.title} horas={horasDelCurso(course.durationMinutes)} />
              {certificado || (
                <>
                  <h2>Certifica lo que aprendes</h2>
                  <p>Al completar el curso emites tu certificado verificable.</p>
                </>
              )}
            </div>
          </aside>
        </div>

        <div className="pg">
          <PasoDeClase anterior={prev && { ruta: lessonHref(prev.id), titulo: prev.title }} siguiente={siguiente} />
        </div>
      </main>
    </div>
  );
}
