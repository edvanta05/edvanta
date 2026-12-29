/** Dificultad, tema, competencia, nivel de Bloom y fuentes de una pregunta. No cambia lo que ve el estudiante. */
import { useState } from 'react';
import { BookMarked, Trash2 } from 'lucide-react';
import { Button, IconButton } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { errorsFrom, Select, TextInput } from '../../aula/ui/Form';
import { Alert, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { put, useStudioGet } from '../api';
import ElegirReferencia from '../editor/ElegirReferencia';
import { FichaRef } from '../referencias/piezas';
import { BLOOM, DIFICULTAD } from './comunes';

export function CamposDeClasificacion({ valor, onChange, errores = {}, soloLectura = false }) {
  const [elegir, setElegir] = useState(false);
  const [nuevas, setNuevas] = useState([]);
  const { data } = useStudioGet(valor.referencias.length ? `/referencias/varias?ids=${valor.referencias.join(',')}` : null);
  const de = new Map([...(data?.referencias || []), ...nuevas].map((r) => [Number(r.id), r]));
  const poner = (k) => (e) => onChange({ ...valor, [k]: e.target.value });
  return (
    <div className="flex flex-col gap-4">
      <Select label="Dificultad" disabled={soloLectura} placeholder="Sin clasificar" options={DIFICULTAD} value={valor.dificultad} onChange={poner('dificultad')} error={errores['clasificacion.dificultad']} />
      <Select label="Nivel de Bloom" disabled={soloLectura} placeholder="Sin clasificar" options={BLOOM} value={valor.bloom} onChange={poner('bloom')} error={errores['clasificacion.bloom']} />
      <TextInput label="Tema" readOnly={soloLectura} maxLength={300} value={valor.tema} onChange={poner('tema')} />
      <TextInput label="Competencia" readOnly={soloLectura} maxLength={300} value={valor.competencia} onChange={poner('competencia')} />
      <div>
        <p className="mb-1.5 text-sm font-semibold">Fuentes</p>
        {valor.referencias.length === 0 && <p className="text-sm text-[var(--aula-muted)]">Sin fuentes de la biblioteca.</p>}
        <ul className="divide-y divide-[var(--aula-border)]">
          {valor.referencias.map((id) => (
            <li key={id} className="flex items-start gap-2 py-2">
              <div className="min-w-0 flex-1">{de.get(id) ? <FichaRef refe={de.get(id)} /> : <span className="text-sm text-[var(--aula-muted)]">Referencia {id}</span>}</div>
              {!soloLectura && <IconButton size="sm" icon={Trash2} label="Quitar la fuente" onClick={() => onChange({ ...valor, referencias: valor.referencias.filter((x) => x !== id) })} />}
            </li>
          ))}
        </ul>
        {!soloLectura && valor.referencias.length < 50 && <Button size="sm" variant="secondary" icon={BookMarked} className="mt-2" onClick={() => setElegir(true)}>Agregar una fuente</Button>}
      </div>
      <Modal open={elegir} size="lg" onClose={() => setElegir(false)} title="Agregar una fuente a la pregunta">
        <ElegirReferencia onElegir={(r) => { const id = Number(r.id); setNuevas((l) => [...l, r]); if (!valor.referencias.includes(id)) onChange({ ...valor, referencias: [...valor.referencias, id] }); setElegir(false); }} />
      </Modal>
    </div>
  );
}

/** Clasificar desde la lista, sin abrir el editor. */
export default function DialogoClasificar({ id, onCerrar, onListo }) {
  const { data, error: fallo, reload } = useStudioGet(`/preguntas/${id}`);
  const toast = useToast();
  const [valor, setValor] = useState(null);
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const v = valor || data?.clasificacion;
  const { fields, general } = errorsFrom(error, ['clasificacion.dificultad', 'clasificacion.bloom']);
  const guardar = async () => {
    setOcupado(true); setError(null);
    try { await put(`/preguntas/${id}/clasificacion`, v); toast.success('Clasificación guardada.'); onListo(); } catch (e) { setError(e); setOcupado(false); }
  };
  return (
    <Modal open onClose={onCerrar} dismissable={!ocupado} title="Clasificar la pregunta" description="Sirve para buscarla y para armar evaluaciones equilibradas. El estudiante no lo ve." footer={<><Button variant="ghost" onClick={onCerrar} disabled={ocupado}>Cancelar</Button><Button onClick={guardar} loading={ocupado} disabled={!valor}>Guardar</Button></>}>
      {fallo ? <ErrorState error={fallo} onRetry={reload} /> : !v ? <LoadingBlock rows={3} /> : <>{general && <Alert tone="danger" className="mb-4">{general}</Alert>}<CamposDeClasificacion valor={v} onChange={setValor} errores={fields} /></>}
    </Modal>
  );
}
