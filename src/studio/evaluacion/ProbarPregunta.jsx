/** La pregunta como la ve el estudiante, con la misma calificación del aula. No guarda nada. */
import { useMemo, useState } from 'react';
import { calificar, completa, DE_UNA_OPCION, publica, servir, solucionDe, tipoDe } from '../../../api/lib/aula/tipos-de-pregunta.js';
import { ControlDeRespuesta, SolucionDePregunta } from '../../aula/entregas/pregunta';
import { Texto } from '../../aula/entregas/piezas';
import { Button } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { ErrorState, LoadingBlock } from '../../aula/ui/States';
import { useStudioGet } from '../api';

/** De como la guarda el editor a como la sirve el aula. */
export const paraMotor = (p) => ({
  id: p.id || 0, type: p.tipo, promptHtml: p.enunciadoHtml, points: Number(String(p.puntos).replace(',', '.')) || 0, explanation: p.explicacion, config: p.config,
  options: ['unica', 'multiple', 'verdadero_falso', 'relacionar', 'ordenar'].includes(p.tipo) ? p.opciones.map((o, i) => ({ id: i + 1, text: o.texto, isCorrect: o.correcta, feedback: o.retro, matchText: o.pareja })) : [],
});

export default function ProbarPregunta({ pregunta }) {
  // Se sirve una sola vez: si no, las opciones se mezclarían en cada dibujado.
  const servida = useMemo(() => servir(paraMotor(pregunta)), [pregunta]);
  const q = useMemo(() => publica(servida), [servida]);
  const [valor, setValor] = useState(null);
  const [visto, setVisto] = useState(false);
  const respuesta = DE_UNA_OPCION.has(tipoDe(q)) && valor !== null ? { optionId: valor } : valor;
  const nota = visto ? calificar(servida, respuesta) : null;
  return (
    <div className="ent !bg-transparent">
      <section className="e-pq">
        <Texto html={q.promptHtml} />
        {!visto ? <ControlDeRespuesta q={q} valor={valor} onChange={setValor} nombre="probar" /> : (
          <div className="e-fb" style={{ marginTop: 20 }}>
            <article>
              <header><small>{nota.needsReview ? 'La califica un docente' : `${String(nota.pointsAwarded).replace('.', ',')} de ${String(nota.maxPoints).replace('.', ',')} puntos`}</small></header>
              <SolucionDePregunta q={q} respuesta={valor} conSolucion f={{ ...nota, options: ['unica', 'verdadero_falso', 'multiple'].includes(q.type) ? servida.options : [], solution: solucionDe(servida, respuesta) }} />
              {servida.explanation && <p className="e-ex"><b>Por qué:</b> {servida.explanation}</p>}
            </article>
          </div>
        )}
      </section>
      <div className="mt-5 flex justify-end gap-2">
        {visto ? <Button variant="secondary" onClick={() => { setVisto(false); setValor(null); }}>Responder otra vez</Button> : <Button disabled={!completa(q, valor)} onClick={() => setVisto(true)}>Ver la calificación</Button>}
      </div>
    </div>
  );
}

export function VentanaProbar({ id, pregunta, onCerrar }) {
  const { data, error, reload } = useStudioGet(id ? `/preguntas/${id}` : null);
  const p = pregunta || data;
  return (
    <Modal open size="lg" onClose={onCerrar} title="Vista previa" description="Así la ve el estudiante. Lo que respondas aquí no se guarda.">
      {error ? <ErrorState error={error} onRetry={reload} /> : p ? <ProbarPregunta pregunta={p} /> : <LoadingBlock rows={3} />}
    </Modal>
  );
}
