/** Comentarios del equipo y todo lo que ha pasado con el contenido. */
import { useEffect, useState } from 'react';
import { Button } from '../../../aula/ui/Button';
import { TextArea } from '../../../aula/ui/Form';
import { EmptyState, ErrorState, LoadingBlock } from '../../../aula/ui/States';
import { Segmented } from '../../../aula/ui/Tabs';
import { fmtDateTime } from '../../../aula/labels';
import { post, useStudioGet } from '../../api';
import { useStudio } from '../../contexto';

const TIPO = { restaurar: 'Restauró una versión', sincronizar: 'Trajo el contenido del aula', ia: 'Aplicó una propuesta de IA' };
export default function PanelComentarios({ contenido, marca }) {
  const { puede, estados } = useStudio();
  const { data, error, loading, reload } = useStudioGet(`/contenidos/${contenido.id}/historial`);
  const [ver, setVer] = useState('todo');
  const [texto, setTexto] = useState('');
  const [falla, setFalla] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  useEffect(() => { if (marca) reload(); }, [marca, reload]);
  const enviar = async (e) => { e.preventDefault(); if (!texto.trim()) { setFalla('Escribe el comentario.'); return; } setOcupado(true); setFalla(null); try { await post(`/contenidos/${contenido.id}/comentarios`, { comentario: texto }); setTexto(''); reload(); } catch (err) { setFalla(err.message); } setOcupado(false); };
  const eventos = (data?.eventos || []).filter((x) => ver === 'todo' || x.tipo === 'comentario' || (x.comentario && x.a === 'borrador'));
  return (
    <div className="flex flex-col gap-4">
      {puede('contenido.comentar') && <form onSubmit={enviar} className="flex flex-col gap-2"><TextArea label="Nuevo comentario" rows={3} maxLength={4000} value={texto} onChange={(e) => setTexto(e.target.value)} error={falla} hint="Lo ve el equipo de Studio, no los lectores." /><Button type="submit" size="sm" loading={ocupado} className="self-start">Comentar</Button></form>}
      <Segmented label="Mostrar" value={ver} onChange={setVer} options={[{ value: 'todo', label: 'Todo' }, { value: 'comentarios', label: 'Comentarios' }]} />
      {error ? <ErrorState error={error} onRetry={reload} /> : loading && !data ? <LoadingBlock rows={3} /> : !eventos.length ? <EmptyState title={ver === 'todo' ? 'Sin movimientos todavía' : 'Sin comentarios'} /> : (
        <ol className="flex flex-col">
          {eventos.map((x) => (
            <li key={x.id} className="border-b border-[var(--aula-border)] py-2.5 text-sm">
              <p className="flex flex-wrap justify-between gap-x-2 text-xs text-[var(--aula-muted)]"><span className="font-semibold">{x.autor || 'Sistema'}</span><time dateTime={x.fecha}>{fmtDateTime(x.fecha)}</time></p>
              {x.tipo !== 'comentario' && <p className="mt-0.5">{x.a && x.a !== x.de ? `Pasó de «${estados[x.de] || x.de}» a «${estados[x.a] || x.a}»` : TIPO[x.tipo] || (x.a ? `Sigue en «${estados[x.a]}»` : 'Cambio registrado')}{x.version ? ` (versión ${x.version})` : ''}</p>}
              {x.comentario && !/^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(x.comentario) && <p className="mt-0.5 whitespace-pre-wrap break-words">{x.comentario}</p>}
              {/^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(x.comentario || '') && <p className="mt-0.5">Para el {fmtDateTime(x.comentario)}</p>}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
