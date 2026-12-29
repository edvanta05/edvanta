/**
 * ============================================================
 *  CasoClinicoPagina — /casos-clinicos/:slug
 *
 *  Un caso clínico como examen de práctica tipo juego:
 *   · Modo estudio: retroalimentación y explicación al responder,
 *     pistas (valen la mitad) y bono por racha.
 *   · Modo parcial: cronómetro, sin ayudas, nota al entregar.
 *   · Resultado: nota de 0 a 5, nivel, repaso explicado,
 *     puntos clave, el curso del tema con certificado y el siguiente caso.
 *
 *  El prerender (scripts/seo-rutas-fijas.mjs) escribe el caso completo,
 *  con respuestas y referencias, en el HTML para los buscadores; aquí
 *  React lo reemplaza por el juego.
 * ============================================================
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, BarChart3, BookOpen, Check, CheckCircle2, ChevronRight, ClipboardList, Clock, GraduationCap,
  Lightbulb, ListChecks, RotateCcw, Share2, Target, Timer, XCircle,
} from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { ConCitas } from '../components/vademecum/ConCitas';
import { areaDe, casoPorSlug, siguienteCaso } from '../data/casosClinicos';
import {
  NOTA_APROBATORIA, RUTA_BASE, SITIO, TIPOS, conEspacio, esAcierto, fraccionCorrecta, jsonLdDeCaso,
  notaEscrita, ordenDerecha, ordenOpciones, puntosDePregunta, respuestaCorrecta, resultado, robotsDeCaso, tituloDeCaso,
} from '../lib/casosClinicos/motor.js';
import { guardarIntento, leerProgreso } from '../lib/casosClinicos/progreso.js';
import { updatePageSeo } from '../utils/seo';
import { useFicha } from '../lib/contenidoStudio';
import RelacionadoDeFicha from '../components/studio/RelacionadoDeFicha';
import '../styles/casos-clinicos.css';
import { ElegirModo, Encabezado, Navegador, Opciones, Resultado, Retro } from '../components/estudio';
import BotonesDeCompra from '../components/curso/BotonesDeCompra';

// Claros, porque van sobre la tarjeta azul de la pregunta.
const COLORES_PAR = ['#a9dbde', '#cbc5ef', '#f2cf9b', '#9fc3f0', '#f0b9cf', '#c5e3a9'];

const fecha = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
const reloj = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/** ¿La pregunta ya tiene una respuesta completa para comprobar? */
function respondida(p, r) {
  if (r == null) return false;
  if (p.tipo === 'completar') return String(r).trim().length > 0;
  if (p.tipo === 'relacionar') return p.pares.every((_, i) => r[i] != null);
  return true;
}

function Confeti() {
  const piezas = useMemo(() => Array.from({ length: 48 }, (_, i) => ({
    left: Math.random() * 100,
    color: COLORES_PAR[i % COLORES_PAR.length],
    dx: `${(Math.random() - 0.5) * 240}px`,
    giro: `${Math.round(Math.random() * 720)}deg`,
    delay: `${Math.random() * 0.6}s`,
  })), []);
  return (
    <div className="cc-confeti" aria-hidden="true">
      {piezas.map((p, i) => (
        <i key={i} style={{ left: `${p.left}%`, background: p.color, '--cc-dx': p.dx, '--cc-giro': p.giro, animationDelay: p.delay }} />
      ))}
    </div>
  );
}

/** Completar el espacio. */
function Completar({ p, valor, onCambio, revelar, conPista, onPista, permitirPista, onEnter }) {
  const bien = revelar && fraccionCorrecta(p, valor) === 1;
  return (
    <div>
      <div className="cc-completar">
        <input
          type="text"
          value={valor ?? ''}
          onChange={(e) => onCambio(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') onEnter?.(); }}
          disabled={revelar}
          placeholder="Escribe tu respuesta"
          aria-label="Respuesta"
          autoComplete="off"
          className={revelar ? (bien ? 'is-correcta' : 'is-incorrecta') : ''}
        />
        {permitirPista && p.pista && !revelar && !conPista && (
          <button type="button" className="es-boton es-boton--suave" onClick={onPista}>
            <Lightbulb size={18} aria-hidden="true" /> Pista (vale la mitad)
          </button>
        )}
      </div>
      {conPista && p.pista && <p className="cc-pista"><strong>Pista:</strong> {p.pista}</p>}
      {revelar && !bien && <p className="cc-pista"><strong>Respuesta:</strong> {p.respuestas[0]}</p>}
    </div>
  );
}

/** Relacionar: toca un término y luego su pareja. */
function Relacionar({ p, orden, valor = {}, onCambio, revelar }) {
  const [activa, setActiva] = useState(null);
  const derechaUsada = (d) => Object.entries(valor).find(([, v]) => v === d)?.[0];

  const tocarIzquierda = (i) => {
    if (revelar) return;
    if (valor[i] != null) {
      const nuevo = { ...valor };
      delete nuevo[i];
      onCambio(nuevo);
      setActiva(i);
      return;
    }
    setActiva(activa === i ? null : i);
  };
  const tocarDerecha = (d) => {
    if (revelar) return;
    const izquierda = activa ?? p.pares.findIndex((_, i) => valor[i] == null);
    if (izquierda < 0) return;
    const nuevo = { ...valor };
    const previa = derechaUsada(d);
    if (previa != null) delete nuevo[previa];
    nuevo[izquierda] = d;
    onCambio(nuevo);
    setActiva(null);
  };

  return (
    <div>
      <div className="cc-relacionar">
        <div className="cc-relacionar__col">
          <span className="cc-relacionar__titulo">Término</span>
          {p.pares.map(([a], i) => {
            const unida = valor[i] != null;
            let clase = unida ? 'is-unida' : '';
            if (revelar) clase = Number(valor[i]) === i ? 'is-correcta' : 'is-incorrecta';
            return (
              <button
                key={i}
                type="button"
                className={`cc-ficha ${clase} ${activa === i ? 'is-activa' : ''}`}
                style={{ '--cc-par': COLORES_PAR[i % COLORES_PAR.length] }}
                data-n={i + 1}
                onClick={() => tocarIzquierda(i)}
                disabled={revelar}
                aria-pressed={activa === i}
              >
                <ConCitas texto={a} />
              </button>
            );
          })}
        </div>
        <div className="cc-relacionar__col">
          <span className="cc-relacionar__titulo">Pareja</span>
          {orden.map((d) => {
            const izq = derechaUsada(d);
            let clase = izq != null ? 'is-unida' : '';
            if (revelar) clase = izq != null && Number(izq) === d ? 'is-correcta' : 'is-incorrecta';
            return (
              <button
                key={d}
                type="button"
                className={`cc-ficha ${clase}`}
                style={izq != null ? { '--cc-par': COLORES_PAR[Number(izq) % COLORES_PAR.length] } : undefined}
                data-n={izq != null ? Number(izq) + 1 : ''}
                onClick={() => tocarDerecha(d)}
                disabled={revelar}
              >
                <ConCitas texto={p.pares[d][1]} />
              </button>
            );
          })}
        </div>
      </div>
      {!revelar && <p className="cc-ayuda">Toca un término y después su pareja. Para deshacer una unión, toca el término otra vez.</p>}
      {revelar && (
        <ul className="cc-pista" style={{ listStyle: 'none' }}>
          {p.pares.map(([a, b]) => <li key={a}><strong>{a}</strong> → {b}</li>)}
        </ul>
      )}
    </div>
  );
}

const ESCUELA_SALUD = ['Escuela de Salud y Farmacia Clínica', '/escuelas/salud-y-farmacia-clinica'];

/**
 * Del caso al curso y al certificado: lo que vende. Los beneficios y el
 * precio son los del camino «Estudiar con certificado» de la ficha
 * (el precio del nivel del curso, de COP 60.000 a 120.000, si se compra
 * al inscribirse o en los primeros 7 días; api/lib/precio-certificado.js).
 */
function CertificadoCta({ curso, final = null }) {
  const destino = curso || ESCUELA_SALUD;
  const aprobado = final && final.nota >= NOTA_APROBATORIA;
  const titulo = final
    ? (aprobado ? `Aprobaste el caso con ${notaEscrita(final.nota)}. Ahora certifícalo` : 'Refuerza el tema y certifícate')
    : 'Lleva este tema a tu hoja de vida';
  return (
    <section className="es-seccion es-curso">
      <h2>{titulo}</h2>
      <p>
        {curso ? <>Estudia el <strong>{curso[0]}</strong> con certificado verificable de Edvanta.</> : <>Elige un curso de la {ESCUELA_SALUD[0]} y estúdialo con certificado verificable.</>}
      </p>
      <ul>
        <li><Check size={16} aria-hidden="true" /> Acompañamiento personalizado por WhatsApp (respuesta en 48 horas hábiles)</li>
        <li><Check size={16} aria-hidden="true" /> Revisión de tus actividades por una química farmacéutica o un docente</li>
        <li><Check size={16} aria-hidden="true" /> Certificado con código de verificación para tu hoja de vida</li>
      </ul>
      {curso
        ? <BotonesDeCompra cursoUrl={curso[1]} origen="caso_clinico" className="mt-5" />
        : <Link to={destino[1]} className="es-boton mt-5"><GraduationCap size={18} aria-hidden="true" /> Ver cursos con certificado</Link>}
    </section>
  );
}

/** La historia del paciente y sus datos, como en una historia clínica. */
function HistoriaClinica({ caso, ancho = false, titulo = 'Historia clínica' }) {
  return (
    <div className={ancho ? 'es-caso--ancho' : ''}>
      <div>
        <h2>{titulo}</h2>
        <p className="es-caso__relato"><ConCitas texto={caso.presentacion} /></p>
      </div>
      {caso.datos?.length > 0 && (
        <dl className="es-datos">
          {caso.datos.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><ConCitas texto={v} /></dd></div>)}
        </dl>
      )}
    </div>
  );
}

/** Lo que respondió la persona, en texto (para el repaso). */
function respuestaEscrita(p, r) {
  if (r == null || r === '') return 'Sin responder';
  if (p.tipo === 'opcion') return p.opciones[r];
  if (p.tipo === 'completar') return String(r);
  return p.pares.map(([a], i) => `${a} → ${r[i] != null ? p.pares[r[i]][1] : '—'}`).join('; ');
}

export default function CasoClinicoPagina() {
  const { slug } = useParams();
  const caso = useFicha('caso_clinico', `casos-clinicos/${slug}`, casoPorSlug(slug));
  const area = caso ? areaDe(caso) : null;
  const siguiente = caso ? siguienteCaso(caso) : null;
  const curso = caso?.enlaces?.find((e) => e[2] === 'Curso');

  const [fase, setFase] = useState('inicio');
  const [modo, setModo] = useState('estudio');
  const [i, setI] = useState(0);
  const [respuestas, setRespuestas] = useState([]);
  const [pistas, setPistas] = useState([]);
  const [comprobadas, setComprobadas] = useState([]);
  const [segundos, setSegundos] = useState(0);
  const [final, setFinal] = useState(null);
  const [elegido, setElegido] = useState('estudio');
  const dialogo = useRef(null);
  const [mejor, setMejor] = useState(null);
  const tarjeta = useRef(null);

  useEffect(() => {
    setFase('inicio'); setFinal(null); setI(0); setRespuestas([]); setPistas([]); setComprobadas([]);
    setMejor(caso ? leerProgreso().casos[caso.slug] || null : null);
  }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!caso) return undefined;
    const url = `${SITIO}${RUTA_BASE}/${caso.slug}`;
    return updatePageSeo({
      title: tituloDeCaso(caso),
      description: caso.seo.descripcion,
      canonical: url,
      type: 'article',
      robots: robotsDeCaso(caso),
      jsonLdId: `caso-${caso.slug}`,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: caso.titulo,
          description: caso.seo.descripcion,
          url,
          inLanguage: 'es-CO',
          dateModified: caso.actualizado,
          ...(caso.revisor ? { lastReviewed: caso.reviewedAt, reviewedBy: { '@type': 'Person', name: caso.revisor, ...(caso.revisorUrl ? { url: caso.revisorUrl } : {}) } } : {}),
          mainEntity: { '@context': 'https://schema.org', ...jsonLdDeCaso(caso, { area }) },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [['Inicio', `${SITIO}/`], ['Casos clínicos', `${SITIO}${RUTA_BASE}`], [caso.titulo, url]]
            .map(([name, item], k) => ({ '@type': 'ListItem', position: k + 1, name, item })),
        },
      ],
    });
  }, [caso, area]);

  // Cronómetro del modo parcial.
  useEffect(() => {
    if (fase !== 'jugando' || modo !== 'parcial') return undefined;
    if (segundos <= 0) { entregar(); return undefined; }
    const t = setTimeout(() => setSegundos((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [fase, modo, segundos]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!caso) return <Navigate to={RUTA_BASE} replace />;

  const preguntas = caso.preguntas;
  const p = preguntas[i];
  const total = preguntas.length;
  const enEstudio = modo === 'estudio';
  const revelar = enEstudio && Boolean(comprobadas[i]);
  const parcialVivo = resultado(preguntas.slice(0, comprobadas.filter(Boolean).length), respuestas, pistas);
  const rachaViva = (() => {
    let n = 0;
    for (let k = 0; k < total && comprobadas[k]; k += 1) n = esAcierto(preguntas[k], respuestas[k]) ? n + 1 : 0;
    return n;
  })();

  const empezar = (m) => {
    setModo(m); setFase('jugando'); setI(0); setRespuestas([]); setPistas([]); setComprobadas([]); setFinal(null);
    setSegundos(caso.minutos * 60);
    enfocar();
  };
  // Lleva la vista y el foco al título de la pregunta o del resultado.
  function enfocar() {
    setTimeout(() => {
      tarjeta.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
      tarjeta.current?.querySelector('h2[tabindex]')?.focus({ preventScroll: true });
    }, 30);
  }
  const responder = (v) => setRespuestas((r) => { const n = [...r]; n[i] = v; return n; });
  const usarPista = () => setPistas((x) => { const n = [...x]; n[i] = true; return n; });
  const comprobar = () => {
    if (!respondida(p, respuestas[i])) return;
    setComprobadas((c) => { const n = [...c]; n[i] = true; return n; });
  };
  function entregar() {
    const r = resultado(preguntas, respuestas, pistas);
    const { record, anterior } = guardarIntento(caso.slug, r);
    setFinal({ ...r, record, anterior });
    setMejor(leerProgreso().casos[caso.slug] || null);
    setFase('final');
    enfocar();
  }
  const ir = (k) => { setI(k); enfocar(); };
  const siguientePregunta = () => (i + 1 < total ? ir(i + 1) : entregar());

  const ptsActual = revelar ? puntosDePregunta(p, respuestas[i], { racha: rachaViva, conPista: Boolean(pistas[i]) }) : null;
  const fraccion = revelar ? fraccionCorrecta(p, respuestas[i]) : 0;
  const url = `${SITIO}${RUTA_BASE}/${caso.slug}`;
  const textoWhatsApp = final
    ? `Saqué ${notaEscrita(final.nota)} de 5,0 en el ${caso.titulo.toLowerCase()} de Edvanta. ¿Te le mides? ${url}`
    : '';

  const estados = preguntas.map((q, k) => {
    if (!enEstudio) return { estado: respondida(q, respuestas[k]) ? 'lista' : '' };
    if (!comprobadas[k]) return { estado: '' };
    const f = fraccionCorrecta(q, respuestas[k]);
    return { estado: f === 1 ? 'bien' : f > 0 ? 'parcial' : 'mal' };
  });
  const sinResponder = preguntas.filter((q, k) => !respondida(q, respuestas[k])).length;

  return (
    <div className="cc es min-h-screen">
      <SiteHeader />
      {final && final.porcentaje >= 80 && <Confeti />}
      <main>
        {fase === 'inicio' && (
          <>
            <Encabezado
              migas={[['Inicio', '/'], ['Casos clínicos', RUTA_BASE], [caso.enfermedad]]}
              fondo="m"
              titulo={caso.titulo}
              texto={`Lee la historia, responde ${total} preguntas y recibe tu nota de 0 a 5 con la explicación de cada respuesta.`}
              datos={[...(area ? [[ClipboardList, area.nombre]] : []), [ListChecks, `${total} preguntas`], [Clock, `${caso.minutos} min`], [BarChart3, `Nivel ${caso.nivel.toLowerCase()}`]]}
              nota={<>Actualizado el {fecha(caso.actualizado)}{caso.revisor ? <> · Revisado por {caso.revisor} el {fecha(caso.reviewedAt)}</> : ' · En revisión clínica'}</>}
            >
              <div className="es-tarjeta es-inicio">
                <ElegirModo
                  valor={elegido}
                  onCambio={setElegido}
                  modos={[
                    { id: 'estudio', titulo: 'Estudio', texto: 'Ves la explicación después de cada respuesta. Hay pistas.', Icono: BookOpen },
                    { id: 'parcial', titulo: 'Parcial', texto: `${caso.minutos} minutos, sin ayudas y nota al entregar.`, Icono: Timer },
                  ]}
                />
                <button type="button" className="es-boton es-boton--ancho" onClick={() => empezar(elegido)}>Empezar caso</button>
                {mejor && <p className="es-nota">Tu mejor nota: <strong>{notaEscrita(mejor.nota)}</strong> en {mejor.intentos} {mejor.intentos === 1 ? 'intento' : 'intentos'}.</p>}
              </div>
            </Encabezado>
            <div className="es-ancho pt-14">
              <section className="es-tarjeta es-caso"><HistoriaClinica caso={caso} ancho /></section>
              {caso.objetivos?.length > 0 && (
                <section className="es-seccion">
                  <h2>Qué vas a practicar</h2>
                  <ul className="es-objetivos es-objetivos--dos">{caso.objetivos.map((o) => <li key={o}><Target size={20} aria-hidden="true" /> {o}</li>)}</ul>
                </section>
              )}
            </div>
          </>
        )}

        {fase === 'jugando' && (
          <div className="es-ancho pt-8">
            <h1 className="es-h1">{caso.titulo}</h1>
            <div className="es-jugar">
              <aside className="es-tarjeta es-caso" aria-label="Historia clínica"><HistoriaClinica caso={caso} /></aside>
              <div ref={tarjeta} className="es-zona">
                <div className="es-barra">
                  <p>{enEstudio ? 'Modo estudio' : 'Modo parcial'}</p>
                  {enEstudio
                    ? <p>{parcialVivo.puntos} puntos{rachaViva > 1 ? ` · racha de ${rachaViva}` : ''}</p>
                    : <p className={`es-reloj ${segundos < 60 ? 'es-reloj--poco' : ''}`}><Timer size={18} aria-hidden="true" /> <span role="timer">{reloj(segundos)}</span></p>}
                  <button type="button" className="es-boton es-boton--texto es-ver-caso" onClick={() => { dialogo.current?.showModal(); dialogo.current?.scrollTo(0, 0); }}><ClipboardList size={18} aria-hidden="true" /> Ver el caso</button>
                </div>
                <Navegador estados={estados} actual={i} onIr={enEstudio ? undefined : ir} />

                <section className="es-tarjeta es-pregunta" aria-label={`Pregunta ${i + 1} de ${total}`}>
                  <p className="es-pregunta__cabeza"><span>Pregunta {i + 1} de {total}</span><span>{TIPOS[p.tipo]}</span></p>
                  <h2 className="es-enunciado" tabIndex={-1}><ConCitas texto={p.tipo === 'completar' ? conEspacio(p.enunciado) : p.enunciado} /></h2>

                  {p.tipo === 'opcion' && (
                    <Opciones opciones={p.opciones} orden={ordenOpciones(caso, i)} elegida={respuestas[i]} correcta={p.correcta} revelar={revelar} onElegir={responder} nombre={`caso-${i}`} etiqueta={`Opciones de la pregunta ${i + 1}`} Texto={ConCitas} />
                  )}
                  {p.tipo === 'completar' && (
                    <Completar
                      p={p}
                      valor={respuestas[i]}
                      onCambio={responder}
                      revelar={revelar}
                      conPista={Boolean(pistas[i])}
                      onPista={usarPista}
                      permitirPista={enEstudio}
                      onEnter={() => (enEstudio && !revelar ? comprobar() : null)}
                    />
                  )}
                  {p.tipo === 'relacionar' && (
                    <Relacionar key={`${caso.slug}-${i}`} p={p} orden={ordenDerecha(caso, i)} valor={respuestas[i]} onCambio={responder} revelar={revelar} />
                  )}

                  {revelar && (
                    <Retro
                      tono={fraccion === 1 ? 'bien' : fraccion > 0 ? 'parcial' : 'mal'}
                      titulo={fraccion === 1 ? 'Correcto' : fraccion > 0 ? `Casi: ${Math.round(fraccion * 100)} %` : 'No es correcto'}
                      extra={ptsActual?.total ? `+${ptsActual.total} puntos${ptsActual.bono ? `, ${ptsActual.bono} por racha` : ''}` : null}
                    >
                      <p><ConCitas texto={p.explicacion} /></p>
                    </Retro>
                  )}
                  {!enEstudio && i + 1 === total && sinResponder > 0 && (
                    <p className="es-aviso" role="status">Te {sinResponder === 1 ? 'falta 1 pregunta' : `faltan ${sinResponder} preguntas`} por responder. Las vacías cuentan como incorrectas.</p>
                  )}
                </section>

                <div className="es-acciones">
                  {enEstudio
                    ? <span className="hidden sm:block" />
                    : <button type="button" className="es-boton es-boton--suave" disabled={i === 0} onClick={() => ir(i - 1)}><ArrowLeft size={18} aria-hidden="true" /> Anterior</button>}
                  {enEstudio && !revelar && <button type="button" className="es-boton" onClick={comprobar} disabled={!respondida(p, respuestas[i])}>Comprobar</button>}
                  {enEstudio && revelar && <button type="button" className="es-boton" onClick={siguientePregunta}>{i + 1 < total ? <>Siguiente <ArrowRight size={18} aria-hidden="true" /></> : 'Ver mi nota'}</button>}
                  {!enEstudio && (i + 1 < total
                    ? <button type="button" className="es-boton" onClick={() => ir(i + 1)}>Siguiente <ArrowRight size={18} aria-hidden="true" /></button>
                    : <button type="button" className="es-boton" onClick={entregar}>Entregar examen</button>)}
                </div>
              </div>
            </div>
            <dialog ref={dialogo} className="es-dialogo es-caso" aria-label="Historia clínica" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
              <HistoriaClinica caso={caso} />
              <button type="button" className="es-boton es-boton--ancho" onClick={() => dialogo.current?.close()}>Volver a la pregunta</button>
            </dialog>
          </div>
        )}

        {fase === 'final' && final && (
          <div className="es-lectura pt-8">
            <h1 className="es-h1">{caso.titulo}</h1>
            <div ref={tarjeta} className="es-zona">
              <Resultado
                pct={final.porcentaje}
                cifra={notaEscrita(final.nota)}
                unidad="de 5,0"
                titulo={final.nivel.nombre}
                texto={<>
                  {final.nota >= NOTA_APROBATORIA ? 'Aprobarías el parcial. ' : ''}{final.nivel.mensaje}{' '}
                  {final.aciertos} de {total} aciertos y {final.puntos} puntos.
                  {final.record && final.anterior ? ` Superaste tu mejor nota, que era ${notaEscrita(final.anterior.nota)}.` : ''}
                </>}
              >
                {siguiente && <Link to={`${RUTA_BASE}/${siguiente.slug}`} className="es-boton">Siguiente caso <ArrowRight size={18} aria-hidden="true" /></Link>}
                <button type="button" className="es-boton es-boton--suave" onClick={() => empezar(modo)}><RotateCcw size={18} aria-hidden="true" /> Repetir</button>
                {modo === 'estudio' && <button type="button" className="es-boton es-boton--suave" onClick={() => empezar('parcial')}><Timer size={18} aria-hidden="true" /> Modo parcial</button>}
                <a className="es-boton es-boton--texto" href={`https://wa.me/?text=${encodeURIComponent(textoWhatsApp)}`} target="_blank" rel="noopener noreferrer"><Share2 size={18} aria-hidden="true" /> Compartir</a>
              </Resultado>
            </div>

            <section className="es-repaso">
              <h2>Revisa tus respuestas</h2>
              {preguntas.map((q, k) => {
                const d = final.detalle[k];
                const clase = d.fraccion === 1 ? 'bien' : d.fraccion > 0 ? 'parcial' : 'mal';
                return (
                  <details key={k} className={`es-repaso--${clase}`} open={d.fraccion < 1}>
                    <summary>
                      {d.fraccion === 1 ? <CheckCircle2 size={20} aria-label="Correcta" /> : d.fraccion > 0 ? <Target size={20} aria-label="Parcialmente correcta" /> : <XCircle size={20} aria-label="Incorrecta" />}
                      <span>{k + 1}. <ConCitas texto={q.tipo === 'completar' ? conEspacio(q.enunciado) : q.enunciado} /></span>
                    </summary>
                    <div>
                      <p><strong>Tu respuesta:</strong> {respuestaEscrita(q, respuestas[k])}</p>
                      {d.fraccion < 1 && <p><strong>Respuesta correcta:</strong> <ConCitas texto={respuestaCorrecta(q)} /></p>}
                      <p><ConCitas texto={q.explicacion} /></p>
                    </div>
                  </details>
                );
              })}
            </section>

            {caso.claves?.length > 0 && (
              <section className="es-seccion">
                <h2>Puntos clave</h2>
                <ul className="es-objetivos">{caso.claves.map((c) => <li key={c}><Check size={20} aria-hidden="true" /> <span><ConCitas texto={c} /></span></li>)}</ul>
              </section>
            )}
          </div>
        )}

        <div className={`${fase === 'final' ? 'es-lectura' : 'es-ancho'} pb-24`}>
          {fase === 'final' && <CertificadoCta curso={curso} final={final} />}
          {fase !== 'jugando' && caso.enlaces?.length > 0 && (
            <section className="es-seccion">
              <h2>Para profundizar</h2>
              <ul className={`es-enlaces ${fase === 'inicio' ? 'es-enlaces--dos' : ''}`}>
                {caso.enlaces.map(([t, u, tipo]) => <li key={u}><Link to={u}><span>{t}<small>{tipo}</small></span><ChevronRight size={18} aria-hidden="true" /></Link></li>)}
                <li><Link to={RUTA_BASE}><span>Todos los casos clínicos</span><ChevronRight size={18} aria-hidden="true" /></Link></li>
              </ul>
            </section>
          )}
          {fase === 'inicio' && <CertificadoCta curso={curso} />}
          <section className="es-seccion" id="referencias">
            <h2>Referencias</h2>
            <ol className="es-refs">
              {caso.referencias.map((r, k) => (
                <li key={r.texto} id={`ref-${k + 1}`}>{r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer">{r.texto}</a> : r.texto}</li>
              ))}
            </ol>
            <p className="es-nota">Material educativo para estudiantes y profesionales de la salud. Los casos son ficticios y no reemplazan las guías vigentes ni el criterio clínico.</p>
          </section>
        </div>
        <RelacionadoDeFicha tipo="caso_clinico" slug={`casos-clinicos/${slug}`} />
      </main>
      <SiteFooter />
    </div>
  );
}
