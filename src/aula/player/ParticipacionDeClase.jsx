/**
 * ============================================================
 *  ParticipacionDeClase.jsx — Minicaso, comentarios y nota de UNA clase
 *
 *  Debajo del contenido de la clase, no en la barra lateral: se
 *  pregunta cuando ya se leyó o se vio el video, no antes.
 *
 *  La nota de la clase es independiente de la del curso y NO entra en
 *  su media. Son dos cosas distintas: una clase puede estar floja en un
 *  curso buenísimo, y esa información se pierde si se mezclan.
 * ============================================================
 */

import { useEffect, useState } from 'react';
import { ElegirEstrellas, Estrellas } from '../../components/opiniones/Estrellas';
import ForoDeClase from '../../components/clase/ForoDeClase';
import { guardarNotaDeClase, participacionDeClase } from '../../lib/opiniones';

/** Nota de esta clase. Vive aparte de la del curso. */
function NotaDeLaClase({ cursoId, claseId, nota, onGuardada }) {
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');
  const [aviso, setAviso] = useState('');

  const elegir = async (n) => {
    setGuardando(true);
    setError('');
    const r = await guardarNotaDeClase(cursoId, claseId, n);
    setGuardando(false);
    if (!r.ok) { setError(r.error); return; }
    setAviso('Gracias por tu nota.');
    onGuardada(r.datos);
  };

  return (
    <div className="c-no2">
      <ElegirEstrellas
        valor={nota.mia || 0}
        onChange={elegir}
        disabled={guardando}
        etiqueta="¿Qué tal esta clase?"
        tamano="md"
      />
      <p className="mt-2 text-sm leading-5 text-[#4a5a73]">
        Es solo de esta clase y no cuenta para la valoración del curso.
      </p>
      {nota.total > 0 && (
        <p className="mt-2 flex items-center gap-2 text-sm text-[#4a5a73]">
          <Estrellas valor={nota.promedio} tamano="sm" />
          <span>
            {nota.promedio} de 5 · {nota.total} {nota.total === 1 ? 'nota' : 'notas'}
          </span>
        </p>
      )}
      {aviso && <p role="status" className="mt-2 text-sm font-semibold text-emerald-700">{aviso}</p>}
      {error && <p role="alert" className="mt-2 text-sm font-semibold text-[#a1283b]">{error}</p>}
    </div>
  );
}

export default function ParticipacionDeClase({ cursoId, claseId, cierre: cierreInicial = null }) {
  const [cierre, setCierre] = useState(cierreInicial);
  const [yaRespondi, setYaRespondi] = useState(false);
  const [nota, setNota] = useState(null);
  const [puedo, setPuedo] = useState({ comentar: false, opinar: false, moderar: false });
  const [fallo, setFallo] = useState('');

  // Se pide una vez para saber la nota y los permisos. Los comentarios
  // los recarga el propio hilo, que lleva su paginación.
  useEffect(() => {
    let vivo = true;
    setNota(null);
    setCierre(cierreInicial);
    setYaRespondi(false);
    participacionDeClase(cursoId, claseId).then((r) => {
      if (!vivo) return;
      if (!r.ok) { setFallo(r.error); return; }
      setFallo('');
      setNota(r.datos.nota);
      setPuedo(r.datos.puedo);
      if (r.datos.cierre) setCierre(r.datos.cierre);
      setYaRespondi(Boolean(r.datos.yaRespondi));
      // Quien llega desde el aviso «Te respondieron» cae en la conversación.
      if (window.location.hash === '#preguntas') setTimeout(() => document.getElementById('preguntas')?.scrollIntoView?.(), 0);
    });
    return () => { vivo = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cursoId, claseId]);

  if (fallo) return <p className="text-sm text-[#4a5a73]">{fallo}</p>;

  return (
    <ForoDeClase cursoId={cursoId} claseId={claseId} puedo={puedo} cierre={cierre} yaRespondi={yaRespondi}>
      {nota && <NotaDeLaClase cursoId={cursoId} claseId={claseId} nota={nota} onGuardada={setNota} />}
    </ForoDeClase>
  );
}
