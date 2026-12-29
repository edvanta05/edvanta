/** Pasos del flujo editorial: qué se ofrece según el estado y los permisos, y sus diálogos. */
import { useState } from 'react';
import { Archive, CalendarClock, Check, ClipboardCheck, FlaskConical, RotateCcw, Scale, Send, Undo2 } from 'lucide-react';
import { Button } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { Checkbox, TextArea, TextInput } from '../../aula/ui/Form';
import { Alert } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { fmtDateTime } from '../../aula/labels';
import { post } from '../api';
import { useStudio } from '../contexto';

const REVISION = ['pendiente_revision', 'en_revision_cientifica', 'en_revision_regulatoria'];
/** Nombre de cada paso: el mismo destino se llama distinto según de dónde viene. */
export function pasoDe(de, a) {
  const p = {
    pendiente_revision: ['Enviar a revisión', Send], en_investigacion: ['Marcar en investigación', FlaskConical], en_revision_cientifica: ['Pasar a revisión científica', FlaskConical],
    en_revision_regulatoria: ['Pasar a revisión regulatoria', Scale], aprobado: ['Aprobar', Check], archivado: ['Archivar', Archive], requiere_actualizacion: ['Marcar para actualizar', ClipboardCheck], borrador: ['Volver a borrador', Undo2],
  }[a];
  if (a === 'borrador' && [...REVISION, 'aprobado'].includes(de)) return ['Devolver con comentario', Undo2];
  if (a === 'borrador' && de === 'archivado') return ['Restaurar', RotateCcw];
  if (a === 'aprobado' && de === 'programado') return ['Cancelar la programación', CalendarClock];
  return p;
}
export function pasosDe(contenido, puede) {
  const { estado, formato } = contenido;
  const s = contenido.siguientes.filter((a) => !(a === 'archivado' && formato === 'clase'));
  const publicable = puede('contenido.publicar') && (['aprobado', 'programado'].includes(estado) || s.includes('aprobado'));
  const principal = publicable && ['aprobado', 'programado'].includes(estado) ? 'publicar' : estado === 'archivado' ? s.find((a) => a === 'borrador') : REVISION.includes(estado) ? s.find((a) => a === 'aprobado') : s.find((a) => a === 'pendiente_revision');
  return { publicable, principal: principal || null, otros: s.filter((a) => a !== principal) };
}

const local = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

/** Publicar o programar. Si falta la aprobación y quien publica puede darla, la da en el mismo paso y lo dice. */
export function DialogoPublicar({ contenido, guardarYa, onListo, onCerrar, onProblemas, inicial = 'publicar' }) {
  const [cuando, setCuando] = useState(inicial);
  const [motivo, setMotivo] = useState('');
  const [fecha, setFecha] = useState(() => local(new Date(Date.now() + 864e5)));
  const [avisos, setAvisos] = useState(null);
  const [acepta, setAcepta] = useState(false);
  const [forzar, setForzar] = useState(false);
  const [fuera, setFuera] = useState(false);
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const aprueba = !['aprobado', 'programado'].includes(contenido.estado);
  const enviar = async () => {
    setOcupado(true); setError(null);
    const r = `/contenidos/${contenido.id}`;
    try {
      await guardarYa();
      const publicar = () => (cuando === 'programar' ? post(`${r}/programar`, { programadoPara: new Date(fecha).toISOString() }) : post(`${r}/publicar`, { motivo, aceptarAvisos: acepta, forzar }));
      if (aprueba) await post(`${r}/estado`, { a: 'aprobado', comentario: motivo }).catch((e) => { if (e.code === 'incompleto' || !/no se pasa a/.test(e.message)) throw e; });
      onListo(await publicar(), cuando);
    } catch (e) {
      if (e.code === 'incompleto') { onProblemas(e.details.problemas || []); return; }
      if (e.code === 'con_avisos') setAvisos(e.details.avisos || [{ mensaje: e.message }]);
      else if (e.code === 'aula_cambio') setFuera(true);
      setError(e); setOcupado(false);
    }
  };
  const traer = async () => { setOcupado(true); try { await post(`/contenidos/${contenido.id}/traer-del-aula`); onListo(null, 'traer'); } catch (e) { setError(e); setOcupado(false); } };
  return (
    <Modal open onClose={onCerrar} dismissable={!ocupado} title={cuando === 'programar' ? 'Programar la publicación' : 'Publicar'}
      description={contenido.formato === 'clase' ? 'La clase cambia en el curso para quienes estudian ahora.' : `Quedará visible en ${contenido.ruta}`}
      footer={<><Button variant="ghost" onClick={onCerrar} disabled={ocupado}>Cancelar</Button><Button onClick={enviar} loading={ocupado} disabled={(cuando === 'publicar' && avisos && !acepta) || (fuera && !forzar)}>{cuando === 'programar' ? 'Programar' : 'Publicar ahora'}</Button></>}>
      <div className="flex flex-col gap-4">
        {aprueba && <Alert tone="info">Este contenido no está aprobado. Al continuar queda aprobado por ti, con tu nombre y la fecha.</Alert>}
        <fieldset className="flex flex-wrap gap-4 text-sm font-semibold"><legend className="sr-only">Cuándo</legend>
          {[['publicar', 'Ahora'], ['programar', 'En una fecha']].map(([v, t]) => <label key={v} className="flex items-center gap-2"><input type="radio" name="cuando" checked={cuando === v} onChange={() => { setCuando(v); setError(null); }} /> {t}</label>)}
        </fieldset>
        {cuando === 'programar' && <TextInput type="datetime-local" label="Fecha y hora" value={fecha} min={local(new Date())} onChange={(e) => setFecha(e.target.value)} hint="Hora de este equipo." required />}
        {cuando === 'publicar' && <TextArea label="Qué cambió" rows={2} maxLength={500} value={motivo} onChange={(e) => setMotivo(e.target.value)} hint="Queda en el historial de versiones." data-autofocus />}
        {avisos && <Alert tone="warning" title="Antes de publicar"><ul className="list-disc pl-4">{avisos.map((a) => <li key={a.mensaje}>{a.mensaje}</li>)}</ul></Alert>}
        {avisos && cuando === 'publicar' && <Checkbox label="Ya lo revisé; publicar así" checked={acepta} onChange={(e) => setAcepta(e.target.checked)} />}
        {fuera && <Alert tone="warning" title="La clase cambió en el aula después de abrirla aquí" action={<Button size="sm" variant="secondary" onClick={traer} disabled={ocupado}>Traer lo del aula</Button>}>Trae la versión del aula (tu borrador queda guardado como versión) o publica la tuya encima.</Alert>}
        {fuera && <Checkbox label="Publicar la mía y reemplazar lo que hay en el aula" checked={forzar} onChange={(e) => setForzar(e.target.checked)} />}
        {error && !['con_avisos', 'aula_cambio'].includes(error.code) && <Alert tone="danger">{error.message}</Alert>}
      </div>
    </Modal>
  );
}

const EXPLICA = {
  archivado: (c) => (c.publicado ? (c.origen === 'studio' ? 'La página deja de verse en el sitio. Se puede restaurar.' : 'El sitio vuelve a mostrar la página original. Se puede restaurar.') : 'Sale de las listas. Se puede restaurar.'),
  aprobado: () => 'Queda aprobado con tu nombre y la fecha. Si alguien lo edita después, habrá que aprobarlo otra vez.',
  pendiente_revision: () => 'Quien revisa lo verá en su lista.',
  requiere_actualizacion: () => 'Sigue publicado y aparece en el tablero para actualizarlo.',
  borrador: (c) => (['archivado', 'publicado', 'requiere_actualizacion'].includes(c.estado) ? 'Lo publicado no cambia hasta que publiques de nuevo.' : 'Quien lo escribió verá tu comentario en Comentarios.'),
};
export function DialogoEstado({ contenido, a, guardarYa, onListo, onCerrar, onProblemas }) {
  const toast = useToast();
  const { estados } = useStudio();
  const [comentario, setComentario] = useState('');
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [nombre] = pasoDe(contenido.estado, a);
  const obliga = a === 'borrador' && [...REVISION, 'aprobado'].includes(contenido.estado);
  const enviar = async (e) => {
    e.preventDefault();
    if (obliga && !comentario.trim()) { setError({ message: 'Escribe qué hay que corregir.', field: 'comentario' }); return; }
    setOcupado(true); setError(null);
    try {
      if (contenido.estado !== 'archivado') await guardarYa();
      await post(`/contenidos/${contenido.id}/estado`, { a, comentario });
      toast.success(`Ahora está en «${estados[a]}».`); onListo();
    } catch (err) {
      if (err.code === 'incompleto') { onProblemas(err.details.problemas || []); return; }
      setError(err); setOcupado(false);
    }
  };
  return (
    <Modal open onClose={onCerrar} dismissable={!ocupado} size="sm" title={nombre} description={EXPLICA[a]?.(contenido)}
      footer={<><Button variant="ghost" onClick={onCerrar} disabled={ocupado}>Cancelar</Button><Button type="submit" form="st-estado" loading={ocupado} variant={a === 'archivado' ? 'danger' : 'primary'}>{nombre}</Button></>}>
      <form id="st-estado" onSubmit={enviar} className="flex flex-col gap-3" noValidate>
        <TextArea label={obliga ? 'Qué hay que corregir' : 'Comentario (opcional)'} required={obliga} rows={3} maxLength={4000} value={comentario} onChange={(e) => setComentario(e.target.value)} error={error?.field === 'comentario' ? error.message : null} data-autofocus />
        {error && error.field !== 'comentario' && <Alert tone="danger">{error.message}</Alert>}
      </form>
    </Modal>
  );
}
export const textoDeProgramado = (c) => (c.programadoPara ? `Se publica el ${fmtDateTime(c.programadoPara)}.` : null);
