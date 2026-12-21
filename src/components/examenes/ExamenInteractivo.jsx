/**
 * Examen interactivo público.
 *
 * Se responde en el navegador, sin registro: una pregunta a la vez, en modo
 * estudio (explicación al responder) o simulacro (con tiempo y corrección al
 * final). El avance se guarda solo en el dispositivo. La corrección es
 * educativa: no genera certificado ni reemplaza una evaluación de curso.
 *
 * `exam_completed` se envía al terminar el examen completo, no al repasar
 * solo las falladas, para no mezclar las dos medidas.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Flag, MessageCircle, RotateCcw, Timer, XCircle } from 'lucide-react';
import { waLink } from '../../config/links';
import { trackEvent } from '../../utils/analytics';
import { Navegador, Opciones, Resultado, Retro } from '../estudio';
import { borrarAvance, calificar, guardarAvance, minutosDe, nuevaSemilla, ordenDeOpciones } from '../../lib/estudio/intento.js';

const reloj = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const preguntasEnTexto = (n) => `${n} ${n === 1 ? 'pregunta' : 'preguntas'}`;

const nuevoIntento = (examen, modo, ids = examen.preguntas.map((p) => p.id)) => ({
  modo,
  ids,
  semilla: nuevaSemilla(),
  i: 0,
  respuestas: {},
  comprobadas: [],
  marcadas: [],
  segundos: minutosDe(examen.duracion) * 60,
  repaso: ids.length < examen.preguntas.length,
});

export default function ExamenInteractivo({ examen, modo = 'estudio', avance = null, onSalir }) {
  const [t, setT] = useState(() => avance || nuevoIntento(examen, modo));
  const [final, setFinal] = useState(null);
  const [aviso, setAviso] = useState('');
  const zona = useRef(null);
  const mover = useRef(false);

  const preguntas = useMemo(() => t.ids.map((id) => examen.preguntas.find((p) => p.id === id)), [t.ids, examen]);
  const p = preguntas[t.i];
  const total = preguntas.length;
  const estudio = t.modo === 'estudio';
  const elegida = t.respuestas[p.id];
  const revelar = estudio && t.comprobadas.includes(p.id);
  const marcada = t.marcadas.includes(p.id);
  const orden = useMemo(() => ordenDeOpciones(p.opciones.length, t.semilla, t.i), [p, t.semilla, t.i]);
  const cambiar = (c) => setT((x) => ({ ...x, ...(typeof c === 'function' ? c(x) : c) }));

  useEffect(() => { if (!final) guardarAvance(examen.slug, t); }, [t, final, examen.slug]);

  // Al cambiar de pregunta o terminar, el foco va al título nuevo.
  useEffect(() => {
    if (!mover.current) return;
    mover.current = false;
    zona.current?.scrollIntoView?.({ block: 'start', behavior: 'instant' });
    zona.current?.querySelector('h2')?.focus({ preventScroll: true });
  }, [t.i, t.semilla, final]);

  useEffect(() => {
    if (estudio || final) return undefined;
    if (t.segundos <= 0) { terminar(); return undefined; }
    const id = setTimeout(() => cambiar((x) => ({ segundos: x.segundos - 1 })), 1000);
    return () => clearTimeout(id);
  }, [estudio, final, t.segundos]); // eslint-disable-line react-hooks/exhaustive-deps

  const ir = (i) => { mover.current = true; setAviso(''); cambiar({ i }); };
  const elegir = (n) => { if (!revelar) { setAviso(''); cambiar((x) => ({ respuestas: { ...x.respuestas, [p.id]: n } })); } };
  const comprobar = () => {
    if (elegida === undefined) { setAviso('Elige una opción para ver la explicación.'); return; }
    cambiar((x) => ({ comprobadas: [...x.comprobadas, p.id] }));
  };
  const marcar = () => cambiar((x) => ({ marcadas: marcada ? x.marcadas.filter((id) => id !== p.id) : [...x.marcadas, p.id] }));

  function terminar() {
    const r = calificar(preguntas, t.respuestas);
    borrarAvance(examen.slug);
    mover.current = true;
    setAviso('');
    setFinal(r);
    if (!t.repaso) trackEvent('exam_completed', { examen: examen.slug, categoria: examen.categoria, aciertos: r.aciertos, total: r.total, score: r.pct, modo: t.modo });
  }
  const entregar = () => {
    const faltan = preguntas.map((q, i) => (t.respuestas[q.id] === undefined ? i : -1)).filter((i) => i >= 0);
    if (faltan.length && !aviso) {
      setAviso(`Te falta${faltan.length === 1 ? '' : 'n'} ${preguntasEnTexto(faltan.length)}: ${faltan.map((i) => i + 1).join(', ')}. Puedes responder o entregar así; las vacías cuentan como incorrectas.`);
      return;
    }
    terminar();
  };
  const repetir = (ids) => {
    mover.current = true;
    setFinal(null);
    setT(nuevoIntento(examen, t.modo, ids));
    trackEvent('exam_retried', { examen: examen.slug, solo_falladas: Boolean(ids) });
  };

  // Atajos 1 a 4: solo con el foco dentro de la pregunta.
  const tecla = (e) => {
    const n = Number(e.key);
    if (e.ctrlKey || e.metaKey || e.altKey || !(n >= 1 && n <= orden.length)) return;
    e.preventDefault();
    elegir(orden[n - 1]);
  };

  if (final) {
    const { pct, aciertos, falladas } = final;
    const titulo = pct >= 80 ? 'Dominas la mayoría de los conceptos' : pct >= 60 ? 'Vas por buen camino' : 'Este tema necesita repaso';
    const texto = falladas.length === 0
      ? 'Respondiste todo correctamente. Puedes seguir con otro examen o profundizar en el curso.'
      : `Lee por qué ${falladas.length === 1 ? 'fallaste una pregunta' : `fallaste ${falladas.length} preguntas`} y vuelve a intentar solo esas.`;
    const compartir = waLink(`Hice el ${examen.titulo} de Edvanta y saqué ${aciertos}/${final.total} (${pct} %). Practica gratis: https://edvanta.co${examen.ruta}`);
    return (
      <div ref={zona} className="es-zona">
        <Resultado pct={pct} cifra={`${aciertos}/${final.total}`} unidad={`${pct} % de aciertos`} titulo={titulo} texto={texto}>
          {falladas.length > 0 && <button type="button" className="es-boton" onClick={() => repetir(falladas.map((q) => q.id))}>Practicar las falladas</button>}
          <button type="button" className={`es-boton ${falladas.length ? 'es-boton--suave' : ''}`} onClick={() => repetir()}><RotateCcw size={18} aria-hidden="true" /> Repetir todo</button>
          <a className="es-boton es-boton--texto" href={compartir} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('exam_shared', { examen: examen.slug, score: pct })}><MessageCircle size={18} aria-hidden="true" /> Compartir</a>
        </Resultado>
        <section className="es-repaso" aria-labelledby="repaso">
          <h2 id="repaso">Revisa tus respuestas</h2>
          {preguntas.map((q, k) => {
            const bien = t.respuestas[q.id] === q.correcta;
            return (
              <details key={q.id} open={!bien} className={bien ? 'es-repaso--bien' : 'es-repaso--mal'}>
                <summary>
                  {bien ? <CheckCircle2 size={20} aria-label="Correcta" /> : <XCircle size={20} aria-label="Incorrecta" />}
                  <span>{k + 1}. {q.enunciado}</span>
                </summary>
                <div>
                  {!bien && <p><strong>Tu respuesta:</strong> {q.opciones[t.respuestas[q.id]] ?? 'Sin responder'}</p>}
                  <p><strong>Respuesta correcta:</strong> {q.opciones[q.correcta]}</p>
                  <p>{q.explicacion}</p>
                  <p className="es-fuente">Fuente: {q.fuente}</p>
                </div>
              </details>
            );
          })}
        </section>
      </div>
    );
  }

  const ultima = t.i === total - 1;
  const estados = preguntas.map((q) => ({
    marcada: t.marcadas.includes(q.id),
    estado: estudio && t.comprobadas.includes(q.id)
      ? (t.respuestas[q.id] === q.correcta ? 'bien' : 'mal')
      : t.respuestas[q.id] !== undefined ? 'lista' : '',
  }));

  return (
    <div ref={zona} className="es-zona">
      <div className="es-barra">
        <p>{t.repaso ? 'Repaso de falladas' : estudio ? 'Modo estudio' : 'Simulacro'}</p>
        {!estudio && <p className={`es-reloj ${t.segundos < 60 ? 'es-reloj--poco' : ''}`}><Timer size={18} aria-hidden="true" /> <span role="timer">{reloj(t.segundos)}</span></p>}
        {onSalir && <button type="button" className="es-boton es-boton--texto" onClick={onSalir}>Guardar y salir</button>}
      </div>
      <Navegador estados={estados} actual={t.i} onIr={ir} />

      <section className="es-tarjeta es-pregunta" onKeyDown={tecla} aria-label={`Pregunta ${t.i + 1} de ${total}`}>
        <div className="es-pregunta__cabeza">
          <p>Pregunta {t.i + 1} de {total}</p>
          <button type="button" className="es-marcar" aria-pressed={marcada} onClick={marcar}><Flag size={16} aria-hidden="true" /> {marcada ? 'Marcada' : 'Marcar'}</button>
        </div>
        <h2 className="es-enunciado" tabIndex={-1}>{p.enunciado}</h2>
        <Opciones opciones={p.opciones} orden={orden} elegida={elegida} correcta={p.correcta} revelar={revelar} onElegir={elegir} nombre={`pregunta-${p.id}`} etiqueta={`Opciones de la pregunta ${t.i + 1}`} />
        {revelar && (
          <Retro tono={elegida === p.correcta ? 'bien' : 'mal'} titulo={elegida === p.correcta ? 'Correcto' : 'No es correcto'}>
            <p>{p.explicacion}</p>
            <p className="es-fuente">Fuente: {p.fuente}</p>
          </Retro>
        )}
        {aviso && <p role="alert" className="es-aviso">{aviso}</p>}
      </section>

      <div className="es-acciones">
        <button type="button" className="es-boton es-boton--suave" disabled={t.i === 0} onClick={() => ir(t.i - 1)}><ArrowLeft size={18} aria-hidden="true" /> Anterior</button>
        {estudio && !revelar && <button type="button" className="es-boton" onClick={comprobar}>Comprobar</button>}
        {(!estudio || revelar) && (ultima
          ? <button type="button" className="es-boton" onClick={entregar}>{aviso ? 'Entregar así' : estudio ? 'Ver resultado' : 'Entregar examen'}</button>
          : <button type="button" className="es-boton" onClick={() => ir(t.i + 1)}>Siguiente <ArrowRight size={18} aria-hidden="true" /></button>)}
      </div>
    </div>
  );
}
