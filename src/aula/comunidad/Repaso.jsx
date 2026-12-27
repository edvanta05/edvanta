/**
 * Un minuto para repasar: tres preguntas al día de los exámenes de Edvanta.
 * Las que se fallan vuelven al día siguiente; las que se aciertan, cada vez
 * más tarde. El banco se descarga al mostrar la tarjeta, no con el aula.
 *
 * Hoy no se muestra en ninguna página: estaba en la columna derecha de
 * Mi aula y del muro, y se retiró para dejarle el ancho al contenido. La
 * API de repaso espaciado y las rachas de cada estudiante siguen ahí, así
 * que volver a mostrarlo es ponerlo donde se quiera.
 */
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { post } from '../api';
import { cx, Puntos } from './piezas';

export const PREGUNTAS_POR_DIA = 3;

const POR_CARRERA = {
  'farmacia-clinica': ['Farmacoterapia', 'Atención Farmacéutica', 'Farmacología'],
  calidad: ['Calidad farmacéutica'],
  'asuntos-regulatorios': ['Asuntos regulatorios'],
  farmacovigilancia: ['Farmacovigilancia'],
};

/** Las preguntas de hoy: primero las vencidas, después nuevas de su área. */
export function preguntasDeHoy(examenes, repaso, carrera, cuantas = PREGUNTAS_POR_DIA) {
  const faltan = Math.max(0, cuantas - (repaso?.respondidasHoy || 0));
  if (!faltan) return [];
  const todas = new Map();
  for (const ex of examenes) {
    for (const p of ex.preguntas) todas.set(`${ex.slug}/${p.id}`, { ...p, clave: `${ex.slug}/${p.id}`, examen: ex.slug, categoria: ex.categoria });
  }
  const vencidas = (repaso?.vencidas || []).map((c) => todas.get(c)).filter(Boolean);
  const vistas = new Set(repaso?.vistas || []);
  const areas = POR_CARRERA[carrera] || [];
  const nuevas = [...todas.values()].filter((p) => !vistas.has(p.clave));
  const deSuArea = nuevas.filter((p) => areas.includes(p.categoria));
  const elegidas = [...vencidas, ...deSuArea, ...nuevas];
  return [...new Map(elegidas.map((p) => [p.clave, p])).values()].slice(0, faltan);
}

export default function Repaso({ repaso, carrera }) {
  const [examenes, setExamenes] = useState(null);
  const [fallo, setFallo] = useState(false);
  const [i, setI] = useState(0);
  const [elegida, setElegida] = useState(null);
  const [aciertos, setAciertos] = useState([]);

  useEffect(() => {
    let vivo = true;
    import('../../data/examenes/index.js')
      .then((m) => { if (vivo) setExamenes(m.EXAMENES); })
      .catch(() => { if (vivo) setFallo(true); });
    return () => { vivo = false; };
  }, []);

  // Se calculan una vez: responder una no debe cambiar las que siguen.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const preguntas = useMemo(() => (examenes ? preguntasDeHoy(examenes, repaso, carrera) : []), [examenes]);
  if (fallo) return null;
  const p = preguntas[i];
  const previas = repaso?.respondidasHoy || 0;
  const total = Math.max(PREGUNTAS_POR_DIA, Math.min(previas, PREGUNTAS_POR_DIA) + preguntas.length);

  const responder = (n) => {
    if (elegida !== null) return;
    const acierto = n === p.correcta;
    setElegida(n);
    setAciertos((a) => [...a, acierto]);
    // Si no hay conexión la pregunta simplemente vuelve a salir otro día.
    post('/perfil/repaso', { pregunta: p.clave, acierto }).catch(() => {});
  };

  return (
    <section className="cd mq" id="repaso">
      <div className="mqh">
        <h2>Un minuto para repasar</h2>
        <Puntos hechos={Math.min(total, previas + aciertos.length)} total={total} texto={`${Math.min(total, previas + aciertos.length)} de ${total} preguntas de hoy`} />
      </div>
      {!examenes && <p role="status">Cargando las preguntas…</p>}
      {examenes && p && (
        <>
          <p className="mqq">{p.enunciado}</p>
          <div className="mqs">
            {p.opciones.map((o, n) => (
              <button
                key={o} type="button" aria-pressed={elegida === n} disabled={elegida !== null}
                className={cx(elegida !== null && (n === p.correcta ? 'bi' : n === elegida ? 'ma' : 'apg'))}
                onClick={() => responder(n)}
              >
                {o}
              </button>
            ))}
          </div>
          {elegida !== null && (
            <>
              <p className="mqw" role="status"><b>{elegida === p.correcta ? 'Correcto. ' : 'Todavía no. '}</b>{p.explicacion}</p>
              <button type="button" className="lkb" onClick={() => { setI(i + 1); setElegida(null); }}>
                {i + 1 < preguntas.length ? 'Siguiente pregunta' : 'Terminar'}<ArrowRight className="i" aria-hidden="true" />
              </button>
            </>
          )}
        </>
      )}
      {examenes && !p && (
        <>
          <p className="mqq" role="status">Listo por hoy.</p>
          <p>Estas preguntas vuelven en unos días, para que no se te olviden.</p>
          <Link className="lk" to="/examenes">Hacer un examen completo<ArrowRight className="i" aria-hidden="true" /></Link>
        </>
      )}
    </section>
  );
}
