/**
 * «Tus entregas»: los quizzes, las actividades y los foros del curso en un
 * solo lugar, ordenados por lo que hay que hacer. Cada tarjeta dice en qué
 * va y cuál es el siguiente paso; arriba, la nota y el avance.
 *
 * La lógica es la de siempre (GET /me/courses/:id/pedagogy); aquí solo se
 * ordena y se dice en palabras.
 */
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarClock, CheckCircle2, ChevronDown, ClipboardCheck, FileText, Layers, MessagesSquare, PartyPopper, Scale,
} from 'lucide-react';
import { get } from '../../api';
import { useAsync } from '../../hooks';
import { AyudaDeKarla, useNombre } from '../../components/AyudaWhatsApp';
import { useCourseData } from './CursoParticipante';
import {
  Acciones, Anillo, Aviso, Barra, Boton, Cargando, Fallo, MarcoDeEntregas, Pildora, contar, fechaCorta, nota, plazoDe,
} from '../../entregas/piezas';
import { tituloDeActividad } from '../../entregas/consigna';

const ICONO = { quiz: ClipboardCheck, actividad: FileText, foro: MessagesSquare };
const TIPO = { quiz: 'Quiz', actividad: 'Actividad', foro: 'Foro' };
const GRUPOS = [
  ['hacer', 'Por hacer'],
  ['revision', 'En revisión'],
  ['listo', 'Terminadas'],
];
const ESTADO_COMPONENTE = {
  pendiente: 'Pendiente', en_curso: 'En curso', aprobado: 'Aprobado', finalizado: 'Finalizado',
  borrador: 'Borrador', pendiente_revision: 'En revisión', calificado: 'Calificado', sin_entregar: 'Sin entregar',
};

const pesoDe = (w) => (w ? `${nota(w)} % de la nota` : 'Formativo, no suma a la nota');

function delQuiz(a) {
  const base = { tipo: 'quiz', id: a.id, titulo: a.title, peso: a.weight, prioridad: 2 };
  if (a.openAttemptId) {
    return { ...base, grupo: 'hacer', prioridad: 0, tono: 'nv', estado: 'Intento en curso', siguiente: 'Tus respuestas están guardadas. Retómalo donde lo dejaste.', accion: 'Continuar el quiz' };
  }
  if (a.passed) {
    return { ...base, grupo: 'listo', tono: 'ok', estado: `Aprobado, ${nota(a.bestScore)}/100`, siguiente: a.canStart ? `Puedes subir tu nota: te ${a.remaining === 1 ? 'queda 1 intento' : `quedan ${a.remaining} intentos`}.` : null, accion: 'Ver resultado' };
  }
  if (a.used && a.canStart) {
    return { ...base, grupo: 'hacer', prioridad: 1, tono: 'rv', estado: `Mejor nota ${nota(a.bestScore)}/100`, siguiente: `Apruebas con ${a.passingScore}. Te ${a.remaining === 1 ? 'queda 1 intento' : `quedan ${a.remaining} intentos`}.`, accion: 'Intentar de nuevo' };
  }
  if (a.used) {
    return { ...base, grupo: 'listo', tono: 'ml', estado: 'No aprobado', siguiente: `Usaste ${contar(a.maxAttempts, 'intento', 'intentos')}. Si necesitas otro, escríbele a tu docente.`, accion: 'Ver resultado' };
  }
  return { ...base, grupo: 'hacer', tono: '', estado: 'Sin empezar', siguiente: `${contar(a.maxAttempts, 'intento', 'intentos')}. Apruebas con ${a.passingScore}/100.`, accion: 'Empezar el quiz' };
}

function deLaActividad({ activity: a, state: s, submission }) {
  const base = { tipo: 'actividad', id: a.id, titulo: tituloDeActividad(a.title), peso: a.weight, prioridad: 2, vence: a.dueAt };
  if (s.rawStatus === 'requiere_ajustes') {
    return { ...base, grupo: 'hacer', prioridad: 0, tono: 'rv', estado: 'Devuelta con ajustes', siguiente: 'Tu docente te pidió ajustes. Corrige y envía una nueva versión.', accion: 'Corregir y reenviar' };
  }
  if (s.graded) {
    const aprobada = s.rawStatus === 'aprobada';
    return { ...base, grupo: 'listo', vence: null, tono: aprobada ? 'ok' : 'ml', estado: `${aprobada ? 'Aprobada' : 'No aprobada'}, ${nota(s.score100)}/100`, siguiente: submission?.feedback ? 'Tu docente dejó una retroalimentación.' : null, accion: 'Ver la revisión' };
  }
  if (s.submitted) {
    const enviada = submission?.lastRevision?.submitted_at;
    return { ...base, grupo: 'revision', vence: null, tono: 'rv', estado: 'En revisión', siguiente: `${enviada ? `Enviada el ${fechaCorta(enviada)}. ` : ''}La nota aparece aquí cuando tu docente la publique.`, accion: 'Ver mi entrega' };
  }
  if (s.draft) {
    return { ...base, grupo: 'hacer', prioridad: 1, tono: '', estado: 'Borrador guardado', siguiente: 'Retoma tu entrega donde la dejaste.', accion: 'Seguir con mi entrega' };
  }
  return { ...base, grupo: 'hacer', tono: '', estado: 'Sin entregar', siguiente: null, accion: 'Preparar mi entrega' };
}

function delForo(f) {
  const base = { tipo: 'foro', id: f.id, titulo: f.title, peso: f.weight, prioridad: 2 };
  const formativo = !f.weight || f.gradingMethod === 'formativa';
  if (f.graded) {
    return { ...base, grupo: 'listo', tono: 'ok', estado: `Valorado, ${nota(f.score)}/100`, siguiente: f.feedback ? 'Tu docente dejó una retroalimentación.' : null, accion: 'Abrir el foro' };
  }
  if (f.participated) {
    const mas = f.isOpen ? ' Puedes seguir respondiendo a tus compañeros.' : '';
    return formativo
      ? { ...base, grupo: 'listo', tono: 'ok', estado: contar(f.posts, 'intervención', 'intervenciones'), siguiente: mas.trim() || null, accion: 'Abrir el foro' }
      : { ...base, grupo: 'revision', tono: 'rv', estado: 'Por valorar', siguiente: `${contar(f.posts, 'intervención', 'intervenciones')}.${mas}`, accion: 'Abrir el foro' };
  }
  if (!f.isOpen) {
    return { ...base, grupo: 'listo', tono: '', estado: 'Cerrado', siguiente: f.closedMessage || 'Puedes leer las intervenciones.', accion: 'Leer el foro' };
  }
  return { ...base, grupo: 'hacer', tono: '', estado: 'Sin participar', siguiente: f.centralQuestion || null, accion: 'Participar', vence: f.closesAt };
}

const RUTA = { quiz: 'evaluacionQuiz', actividad: 'evaluacionActividad', foro: 'evaluacionForo' };
const TIPO_EN_UNIDAD = { quiz: 'quiz', actividad: 'activity', foro: 'forum' };

function Tarjeta({ item, ruta, unidad }) {
  const Icono = ICONO[item.tipo];
  const plazo = item.grupo === 'hacer' ? plazoDe(item.vence) : null;
  return (
    <li className="e-it e-ap">
      <span className={`e-ic ${item.tipo}`} aria-hidden="true"><Icono className="i" /></span>
      <div>
        <h3><Link to={ruta}>{item.titulo}</Link></h3>
        <div className="e-mt2">
          <Pildora tono={item.tono}>{item.estado}</Pildora>
          <span>{TIPO[item.tipo]}{unidad ? `, unidad ${unidad}` : ''}</span>
          <span><Scale className="i" aria-hidden="true" />{pesoDe(item.peso)}</span>
          {plazo && <span style={plazo.tono === 'ml' ? { color: 'var(--e-ml)', fontWeight: 600 } : undefined}><CalendarClock className="i" aria-hidden="true" />{plazo.corto}</span>}
        </div>
        {item.siguiente && <p className="e-nx">{item.siguiente}</p>}
      </div>
      <Acciones><Boton to={ruta} tipo={item.grupo === 'hacer' ? 'p' : 's'} aria-label={`${item.accion}: ${item.titulo}`}>{item.accion}</Boton></Acciones>
    </li>
  );
}

function Resumen({ grade, enrollment, siguiente, rutaDe, enRevision }) {
  const final = grade?.finalScore ?? null;
  const parcial = grade?.accumulatedScore ?? null;
  const conNota = Boolean(grade?.configured);
  const valor = conNota ? (final ?? parcial) : enrollment.progressPct;
  const filas = [
    { nombre: 'Clases', hechas: enrollment.lessons?.done || 0, total: enrollment.lessons?.required || 0, pct: enrollment.lessons?.pct },
    { nombre: 'Quizzes enviados', hechas: enrollment.assessments?.submitted || 0, total: enrollment.assessments?.required || 0, pct: enrollment.assessments?.pct },
    { nombre: 'Actividades enviadas', hechas: enrollment.activities?.submitted || 0, total: enrollment.activities?.required || 0, pct: enrollment.activities?.pct },
  ].filter((f) => f.total > 0);

  return (
    <section className="e-cd e-rs" aria-label="Tu nota y tu avance">
      <div className="e-rs-n">
        <Anillo
          valor={valor}
          tono={conNota && grade.approved ? '' : 'nv'}
          etiqueta={conNota ? `Nota ${valor === null ? 'sin calcular' : `${nota(valor)} de 100`}` : `Avance ${nota(valor)} %`}
        >
          <b>{valor === null || valor === undefined ? '—' : nota(valor)}</b>
          <small>{conNota ? 'de 100' : '% de avance'}</small>
        </Anillo>
        <div>
          <h2>{!conNota ? 'Tu avance' : grade.provisional ? 'Nota provisional' : grade.approved ? 'Aprobaste el curso' : 'Nota final'}</h2>
          <p>
            {!conNota
              ? 'Este curso se aprueba por el avance en las clases.'
              : `Apruebas con ${grade.passingScore}/100.${grade.provisional && grade.pending?.length ? ` Falta calificar ${contar(grade.pending.length, 'componente', 'componentes')}.` : ''}`}
          </p>
        </div>
      </div>

      <ul className="e-rs-a">
        {filas.map((f) => (
          <li key={f.nombre}>
            <span>{f.nombre}<em>{f.hechas} de {f.total}</em></span>
            <Barra valor={f.pct ?? (f.total ? (f.hechas / f.total) * 100 : 0)} etiqueta={`${f.nombre}: ${f.hechas} de ${f.total}`} />
          </li>
        ))}
      </ul>

      {siguiente ? (
        <div className="e-sg">
          <small>Lo siguiente</small>
          <b>{siguiente.titulo}</b>
          <p>{siguiente.siguiente || `${TIPO[siguiente.tipo]}. ${pesoDe(siguiente.peso)}.`}</p>
          <Acciones><Boton to={rutaDe(siguiente)} tipo="w">{siguiente.accion}</Boton></Acciones>
        </div>
      ) : (
        <div className="e-sg hecho">
          <small>{enRevision ? 'Todo enviado' : 'Al día'}</small>
          <b>{enRevision ? `Tienes ${contar(enRevision, 'entrega', 'entregas')} en revisión` : 'No tienes entregas pendientes'}</b>
          <p>{enRevision ? 'La nota aparece aquí cuando tu docente la publique.' : 'Puedes repasar tus resultados cuando quieras.'}</p>
        </div>
      )}
    </section>
  );
}

function ComoSeCalcula({ grade }) {
  const componentes = grade?.components || [];
  if (!grade?.configured || !componentes.length) return null;
  return (
    <details className="e-cd e-pg">
      <summary>
        <span><span className="e-kk">Tu nota</span><h2 style={{ fontSize: 21 }}>Cómo se calcula</h2></span>
        <ChevronDown className="i" aria-hidden="true" />
      </summary>
      <p className="e-mu" style={{ marginTop: 8 }}>
        Cada componente pesa lo que dice su porcentaje. Los que faltan por calificar siguen contando: la nota no se reparte entre los que ya tienen nota.
      </p>
      <div style={{ overflowX: 'auto' }}>
        <table className="e-tb">
          <caption className="e-sr">Componentes de la nota</caption>
          <thead><tr><th scope="col">Componente</th><th scope="col">Peso</th><th scope="col">Nota</th><th scope="col">Estado</th></tr></thead>
          <tbody>
            {componentes.map((c) => (
              <tr key={`${c.type}-${c.id}`}>
                <td>{c.title}</td>
                <td className="n">{nota(c.weight)} %</td>
                <td className="n">{c.score === null || c.score === undefined ? '—' : nota(c.score)}</td>
                <td>{ESTADO_COMPONENTE[c.status] || c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

export default function EvaluacionCurso() {
  const { data, courseId, rutas } = useCourseData();
  const nombre = useNombre();
  const vista = useAsync(({ signal }) => get(`/me/courses/${courseId}/pedagogy`, { signal }), [courseId]);
  const [filtro, setFiltro] = useState('todo');
  const p = vista.data;
  const grade = p?.grade || data.grade;

  // La unidad de cada entrega sale del temario: el panel de la clase ya la trae.
  const unidadDe = useMemo(() => {
    const mapa = new Map();
    (data.snapshot?.modules || []).forEach((m, i) => (m.resources || []).forEach((r) => mapa.set(`${r.type}-${r.id}`, { numero: i + 1 })));
    return (item) => mapa.get(`${TIPO_EN_UNIDAD[item.tipo]}-${item.id}`) || null;
  }, [data.snapshot]);

  const items = useMemo(() => {
    if (!p) return [];
    const todos = [
      ...(p.assessments || []).map(delQuiz),
      ...(p.activities || []).map(deLaActividad),
      ...(p.forums || []).map(delForo),
    ];
    const orden = (it) => unidadDe(it)?.numero ?? 99;
    const vence = (it) => (it.grupo === 'hacer' && it.vence ? new Date(it.vence).getTime() : Infinity);
    return todos.sort((a, b) => a.prioridad - b.prioridad || vence(a) - vence(b) || orden(a) - orden(b));
  }, [p, unidadDe]);

  const porGrupo = useMemo(() => Object.fromEntries(GRUPOS.map(([k]) => [k, items.filter((i) => i.grupo === k)])), [items]);
  const rutaDe = (item) => rutas[RUTA[item.tipo]](item.id);
  const grupos = filtro === 'todo' ? GRUPOS : GRUPOS.filter(([k]) => k === filtro);

  return (
    <MarcoDeEntregas
      data={data}
      rutas={rutas}
      courseId={courseId}
      volver={{ to: rutas.base, label: data.snapshot.course.title }}
      sobre={data.snapshot.course.title}
      iconoSobre={Layers}
      titulo="Tus entregas"
      bajada={<><b>{nombre ? `Hola, ${nombre}.` : 'Hola.'}</b> Te doy la bienvenida a tus entregas. Aquí encontrarás tus quizzes, actividades y foros, con lo que te falta y tu nota.</>}
      saludo={<AyudaDeKarla suelta origen="entregas" curso={data.snapshot.course.title} lugar="Tus entregas" titulo="Soy Karla. ¿Tienes una duda?">Escríbeme y te ayudo a avanzar.</AyudaDeKarla>}
    >
      {vista.loading && !p && <Cargando texto="Cargando tus entregas…" />}
      {vista.error && !p && <Fallo error={vista.error} onReintentar={vista.reload} />}
      {p && (
        <div className="e-st">
          <Resumen
            grade={grade}
            enrollment={data.enrollment}
            siguiente={porGrupo.hacer[0] || null}
            rutaDe={rutaDe}
            enRevision={porGrupo.revision.length}
          />

          {grade?.configured && !grade.configOk && (
            <Aviso tono="rv" titulo="La nota se muestra como provisional">
              <p>{grade.configError || 'Los pesos de este curso todavía no suman 100 %. Tu docente debe corregir la configuración.'}</p>
            </Aviso>
          )}

          {items.length === 0 ? (
            <div className="e-vc">
              <b>Este curso no tiene entregas</b>
              <p>Se aprueba con el avance en las clases. Si se agregan quizzes, actividades o foros, aparecen aquí.</p>
            </div>
          ) : (
            <>
              <div className="e-ft" role="group" aria-label="Mostrar entregas">
                {[['todo', 'Todas', items.length], ...GRUPOS.map(([k, n]) => [k, n, porGrupo[k].length])].map(([k, n, cuantos]) => (
                  <button key={k} type="button" aria-pressed={filtro === k} onClick={() => setFiltro(k)}>
                    {n}<em>{cuantos}</em>
                  </button>
                ))}
              </div>

              {grupos.map(([k, nombre]) => (
                <section key={k} className="e-gp" aria-labelledby={`grupo-${k}`}>
                  <h2 id={`grupo-${k}`}>{nombre}<em>{porGrupo[k].length}</em></h2>
                  {porGrupo[k].length ? (
                    <ul className="e-ls">
                      {porGrupo[k].map((it) => <Tarjeta key={`${it.tipo}-${it.id}`} item={it} ruta={rutaDe(it)} unidad={unidadDe(it)?.numero} />)}
                    </ul>
                  ) : (
                    <p className="e-mu" style={{ marginTop: 12 }}>
                      {k === 'hacer' ? <><PartyPopper className="i" style={{ display: 'inline', verticalAlign: '-4px', marginRight: 6 }} aria-hidden="true" />No te falta nada por hacer.</>
                        : k === 'revision' ? 'Nada en revisión por ahora.'
                          : 'Cuando tengas resultados, aparecen aquí.'}
                    </p>
                  )}
                </section>
              ))}
            </>
          )}

          <ComoSeCalcula grade={grade} />

          <p className="e-mu" style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <CheckCircle2 className="i" style={{ width: 17, height: 17, marginTop: 2 }} aria-hidden="true" />
            Una entrega enviada ya cuenta para tu avance, aunque todavía no tenga nota.
          </p>
        </div>
      )}
    </MarcoDeEntregas>
  );
}
