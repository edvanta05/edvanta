/** Publicar, duplicar y archivar una evaluación o una actividad, con las reglas del aula. */
import { useState } from 'react';
import { Archive, Copy, Rocket } from 'lucide-react';
import { Button } from '../../aula/ui/Button';
import { ConfirmDialog } from '../../aula/ui/Dialog';
import { ActionMenu } from '../../aula/ui/Menu';
import { useToast } from '../../aula/ui/Toast';
import { post } from '../api';
import { useStudio } from '../contexto';

export default function AccionesDeEvaluacion({ clase, item, sucio, publicable, onListo, abrir }) {
  const { puede } = useStudio();
  const toast = useToast();
  const [que, setQue] = useState(null);
  const base = `/preguntas/${clase === 'quiz' ? 'evaluaciones' : 'actividades'}/${item.id}`;
  const nombre = clase === 'quiz' ? 'evaluación' : 'actividad';
  const duplicar = async () => { try { const r = await post(`${base}/duplicar`); toast.success('Copia creada en borrador.'); abrir({ [clase]: r.id }); } catch (e) { toast.error(e.message); } };
  const publica = puede('contenido.publicar');
  return (
    <>
      {publica && item.estado === 'borrador' && <Button variant="secondary" icon={Rocket} disabled={sucio || !publicable} title={sucio ? 'Guarda primero los cambios' : undefined} onClick={() => setQue('publicar')}>Publicar</Button>}
      {(puede('preguntas.editar') || publica) && (
        <ActionMenu label="Más acciones" items={[
          ...(puede('preguntas.editar') ? [{ label: 'Duplicar', icon: Copy, disabled: sucio, onSelect: duplicar }] : []),
          ...(publica && item.estado !== 'archivado' ? [{ label: 'Archivar', icon: Archive, onSelect: () => setQue('archivar') }] : [])]} />
      )}
      <ConfirmDialog open={que === 'publicar'} onClose={() => setQue(null)} title={`Publicar la ${nombre}`} confirmLabel="Publicar" description={`Quienes están inscritos en «${item.curso}» la verán enseguida, dentro de su unidad.`} onConfirm={async () => { await post(`${base}/publicar`); toast.success(`La ${nombre} quedó publicada.`); onListo(null); }} />
      <ConfirmDialog open={que === 'archivar'} onClose={() => setQue(null)} title={`Archivar la ${nombre}`} confirmLabel="Archivar" tone="danger" requireReason description="Deja de estar disponible en el curso. Las notas ya puestas se conservan." onConfirm={async (motivo) => { await post(`${base}/archivar`, { motivo }); toast.success(`La ${nombre} quedó archivada.`); onListo(null); }} />
    </>
  );
}
