import { useEffect, useMemo, useState } from 'react';
import { Check, Clock3, RotateCcw, Share2, Users, X } from 'lucide-react';
import { waLink } from '../../config/links';
import { trackEvent } from '../../utils/analytics';

const NOMBRES = ['Equipo 1', 'Equipo 2', 'Equipo 3', 'Equipo 4'];
/** Fondo de cada equipo en el marcador. */
const COLORES = ['#e6f4f4', '#efecf9', '#fdf1dc', '#e7ebf5'];

const equiposIniciales = (cantidad) => Array.from({ length: cantidad }, (_, i) => ({
  id: i,
  nombre: NOMBRES[i],
  puntos: 0,
}));

function mezclar(items) {
  const copia = [...items];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

const porcentaje = (actual, total) => (total ? Math.round((actual / total) * 100) : 0);

function Marcador({ equipos, turno, activo }) {
  return (
    <div className="es-marcador" role="group" aria-label="Marcador por equipos">
      {equipos.map((equipo, i) => (
        <div key={equipo.id} aria-current={activo && i === turno ? 'true' : undefined} style={{ '--c': COLORES[i % COLORES.length] }}>
          <p>{equipo.nombre}</p>
          <p><span>{equipo.puntos}</span> <small>puntos</small></p>
        </div>
      ))}
    </div>
  );
}

export default function QuizGrupal({ examen }) {
  const [fase, setFase] = useState('config');
  const [cantidad, setCantidad] = useState(2);
  const [equipos, setEquipos] = useState(() => equiposIniciales(2));
  const [conTiempo, setConTiempo] = useState(true);
  const [segundos, setSegundos] = useState(30);
  const [orden, setOrden] = useState(() => examen.preguntas.map((_, i) => i));
  const [indice, setIndice] = useState(0);
  const [turno, setTurno] = useState(0);
  const [seleccion, setSeleccion] = useState(null);
  const [respondida, setRespondida] = useState(false);
  const [tiempo, setTiempo] = useState(30);
  const [historial, setHistorial] = useState([]);

  const total = examen.preguntas.length;
  const pregunta = examen.preguntas[orden[indice]];
  const equipo = equipos[turno];

  useEffect(() => {
    if (fase !== 'juego' || respondida || !conTiempo) return undefined;
    if (tiempo <= 0) {
      setRespondida(true);
      setHistorial((prev) => [...prev, { indice, equipo: turno, acierto: false, agotado: true }]);
      trackEvent('group_quiz_timeout', { examen: examen.slug, pregunta: pregunta?.id });
      return undefined;
    }
    const temporizador = setTimeout(() => setTiempo((actual) => actual - 1), 1000);
    return () => clearTimeout(temporizador);
  }, [fase, respondida, conTiempo, tiempo, indice, turno, pregunta?.id, examen.slug]);

  const cambiarCantidad = (n) => {
    setCantidad(n);
    setEquipos((prev) => Array.from({ length: n }, (_, i) => prev[i] || { id: i, nombre: NOMBRES[i], puntos: 0 }));
  };

  const cambiarNombre = (i, nombre) => {
    setEquipos((prev) => prev.map((e, n) => (n === i ? { ...e, nombre: nombre.slice(0, 24) } : e)));
  };

  const empezar = () => {
    setOrden(mezclar(examen.preguntas.map((_, i) => i)));
    setEquipos((prev) => prev.map((e) => ({ ...e, puntos: 0 })));
    setIndice(0);
    setTurno(0);
    setSeleccion(null);
    setRespondida(false);
    setTiempo(segundos);
    setHistorial([]);
    setFase('juego');
    trackEvent('group_quiz_started', { examen: examen.slug, equipos: equipos.length, conTiempo, segundos });
  };

  const responder = (opcion) => {
    if (respondida || fase !== 'juego') return;
    const acierto = opcion === pregunta.correcta;
    setSeleccion(opcion);
    setRespondida(true);
    if (acierto) {
      setEquipos((prev) => prev.map((e, i) => (i === turno ? { ...e, puntos: e.puntos + 10 } : e)));
    }
    setHistorial((prev) => [...prev, { indice, equipo: turno, acierto, agotado: false }]);
    trackEvent('group_quiz_answered', {
      examen: examen.slug,
      categoria: examen.categoria,
      pregunta: pregunta.id,
      acierto,
    });
  };

  const siguiente = () => {
    if (indice + 1 >= total) {
      setFase('final');
      trackEvent('group_quiz_completed', {
        examen: examen.slug,
        equipos: equipos.length,
        puntos: equipos.map((e) => e.puntos),
      });
      return;
    }
    setIndice((actual) => actual + 1);
    setTurno((actual) => (actual + 1) % equipos.length);
    setSeleccion(null);
    setRespondida(false);
    setTiempo(segundos);
  };

  const ranking = useMemo(
    () => [...equipos].sort((a, b) => b.puntos - a.puntos || a.nombre.localeCompare(b.nombre)),
    [equipos],
  );
  const maximaPuntuacion = ranking[0]?.puntos ?? 0;
  const ganadores = ranking.filter((e) => e.puntos === maximaPuntuacion);

  if (fase === 'config') {
    return (
      <section id="quiz-grupal" className="es-tarjeta es-grupal">
        <h2>Practiquen juntos, por turnos</h2>
        <p className="es-grupal__texto">
          Formen de 2 a 4 equipos. Cada pregunta es para un equipo, con opciones, tiempo y explicación
          después de responder. Gana el equipo con más puntos al terminar las {total} preguntas.
        </p>

        <div className="es-grupal__config">
          <div>
            <p className="es-campo">Número de equipos</p>
            <div className="es-elegir" role="group" aria-label="Número de equipos">
              {[2, 3, 4].map((n) => (
                <button key={n} type="button" onClick={() => cambiarCantidad(n)} aria-pressed={cantidad === n}>{n} equipos</button>
              ))}
            </div>
          </div>
          <div className="es-campo">
            <p>Tiempo por pregunta</p>
            <label className="es-casilla">
              <input type="checkbox" checked={conTiempo} onChange={(event) => setConTiempo(event.target.checked)} />
              Usar temporizador
            </label>
            <select value={segundos} onChange={(event) => setSegundos(Number(event.target.value))} disabled={!conTiempo} aria-label="Segundos por pregunta">
              <option value={20}>20 segundos</option>
              <option value={30}>30 segundos</option>
              <option value={45}>45 segundos</option>
            </select>
          </div>
          {equipos.map((e, i) => (
            <label key={e.id} className="es-campo">
              Equipo {i + 1}
              <input type="text" value={e.nombre} onChange={(event) => cambiarNombre(i, event.target.value)} maxLength={24} />
            </label>
          ))}
        </div>

        <div className="es-botones">
          <button type="button" onClick={empezar} className="es-boton"><Users size={18} aria-hidden="true" /> Comenzar quiz en grupos</button>
        </div>
        <p className="es-nota">Sin registro. El puntaje es educativo y no genera certificado.</p>
      </section>
    );
  }

  if (fase === 'final') {
    const compartir = waLink(`Terminamos el ${examen.titulo} en Edvanta. Puntajes: ${ranking.map((e) => `${e.nombre} ${e.puntos}`).join(', ')}. Practica gratis: https://edvanta.co${examen.ruta}`);
    return (
      <section id="quiz-grupal" className="es-tarjeta es-grupal" aria-live="polite">
        <h2>{ganadores.length > 1 ? 'Empate en el primer lugar' : `Ganó ${ganadores[0].nombre}`}</h2>
        <p className="es-grupal__texto">
          {ganadores.length > 1
            ? `Los equipos empataron con ${maximaPuntuacion} puntos.`
            : `Con ${maximaPuntuacion} puntos de ${total * 10} posibles.`}
        </p>
        <ol className="es-puestos">
          {ranking.map((e, i) => (
            <li key={e.id}><span>{i + 1}.º</span><span>{e.nombre}</span><b>{e.puntos}</b></li>
          ))}
        </ol>
        <div className="es-botones">
          <button type="button" onClick={empezar} className="es-boton"><RotateCcw size={18} aria-hidden="true" /> Jugar otra vez</button>
          <button type="button" onClick={() => setFase('config')} className="es-boton es-boton--suave"><Users size={18} aria-hidden="true" /> Cambiar equipos</button>
          <a href={compartir} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('group_quiz_shared', { examen: examen.slug })} className="es-boton es-boton--texto"><Share2 size={18} aria-hidden="true" /> Compartir resultado</a>
        </div>
      </section>
    );
  }

  const acierto = respondida && seleccion === pregunta.correcta;
  const sinRespuesta = respondida && seleccion === null;

  return (
    <section id="quiz-grupal">
      <div className="es-barra">
        <p>Turno de {equipo.nombre}</p>
        {conTiempo && (
          <p className={`es-reloj ${tiempo <= 5 && !respondida ? 'es-reloj--poco' : ''}`}><Clock3 size={18} aria-hidden="true" /> {respondida ? '—' : `${tiempo}s`}</p>
        )}
      </div>
      <div className="es-linea" role="progressbar" aria-label="Avance del quiz" aria-valuemin={0} aria-valuemax={100} aria-valuenow={porcentaje(indice, total)}>
        <span style={{ width: `${porcentaje(indice, total)}%` }} />
      </div>
      <Marcador equipos={equipos} turno={turno} activo />

      <div className="es-pregunta">
        <p className="es-pregunta__cabeza"><span>Pregunta {indice + 1} de {total}</span><span>{equipo.nombre}</span></p>
        <h3 className="es-enunciado">{pregunta.enunciado}</h3>
        <div className="es-opciones">
          {pregunta.opciones.map((opcion, n) => {
            const estado = !respondida ? '' : n === pregunta.correcta ? 'es-opcion--bien' : n === seleccion ? 'es-opcion--mal' : 'es-opcion--apagada';
            return (
              <button key={opcion} type="button" onClick={() => responder(n)} disabled={respondida} aria-pressed={seleccion === n} className={`es-opcion ${estado}`}>
                <span className="es-letra" aria-hidden="true">
                  {estado === 'es-opcion--bien' ? <Check size={16} /> : estado === 'es-opcion--mal' ? <X size={16} /> : String.fromCharCode(65 + n)}
                </span>
                <span>{opcion}</span>
              </button>
            );
          })}
        </div>

        {respondida && (
          <div className={`es-retro es-retro--${acierto ? 'bien' : 'mal'}`} aria-live="polite">
            <p className="es-retro__titulo"><span>{acierto ? `Correcta: ${equipo.nombre} suma 10 puntos` : sinRespuesta ? 'Se agotó el tiempo' : 'Respuesta incorrecta'}</span></p>
            <p><strong>Respuesta correcta:</strong> {pregunta.opciones[pregunta.correcta]}</p>
            <p><strong>Por qué:</strong> {pregunta.explicacion}</p>
            <p className="es-fuente">Fuente: {pregunta.fuente}</p>
          </div>
        )}
      </div>

      <div className="es-acciones items-center">
        <p className="es-nota !mt-0">{respondida ? 'El turno cambia después de cada pregunta.' : 'Elige una opción para responder.'}</p>
        {respondida && <button type="button" onClick={siguiente} className="es-boton whitespace-nowrap">{indice + 1 >= total ? 'Ver resultados' : 'Siguiente pregunta'}</button>}
      </div>
    </section>
  );
}
