/**
 * Piezas que comparten los paneles de empresa (Edvanta y la empresa
 * cliente) y la página de materiales del equipo.
 */
import { useState } from 'react';
import {
  Check, Download, ExternalLink, Lock, Mail, Printer, Send, Smartphone, X,
} from 'lucide-react';
import { fileUrl } from './api';
import { Button } from './ui/Button';
import { TextArea } from './ui/Form';

export const TIPOS_MATERIAL = {
  lamina: 'Lámina', ficha: 'Ficha', triptico: 'Tríptico', guia: 'Guía',
  video: 'Video', formato: 'Formato', otro: 'Otro',
};
export const PUBLICOS_MATERIAL = {
  medico: 'Médico', farmaceutico: 'Químico farmacéutico', paciente: 'Paciente', interno: 'Equipo interno',
};
export const FORMATOS_PEDIDO = { impreso: 'Impreso', digital: 'Digital', tableta: 'Para la tableta', otro: 'Otro formato' };
export const ESTADOS_PEDIDO = { nueva: 'Nueva', en_proceso: 'En proceso', entregada: 'Entregada', rechazada: 'No se puede atender' };
export const CANALES = [
  { clave: 'mostrar', label: 'Mostrar en consulta', Icono: Smartphone },
  { clave: 'imprimir', label: 'Imprimir y dejar', Icono: Printer },
  { clave: 'correo', label: 'Enviar por correo', Icono: Mail },
  { clave: 'mensajeria', label: 'Enviar por WhatsApp', Icono: Send },
  { clave: 'redes', label: 'Publicar en redes', Icono: Send },
];

/** Qué se puede hacer con la pieza, y qué no. */
export function Canales({ canales }) {
  if (!CANALES.some(({ clave }) => canales?.[clave])) {
    return (
      <p className="inline-flex items-center gap-1.5 rounded-full bg-[var(--aula-neutral-soft)] px-2.5 py-1 text-xs font-semibold">
        <Lock className="h-3.5 w-3.5" aria-hidden="true" />Solo para estudiar en el aula
      </p>
    );
  }
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Qué se puede hacer con esta pieza">
      {CANALES.map(({ clave, label }) => {
        const si = Boolean(canales?.[clave]);
        const Marca = si ? Check : X;
        return (
          <li
            key={clave}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
              si ? 'bg-[#ECFDF3] text-[#067647]' : 'bg-[var(--aula-neutral-soft)] text-[var(--aula-muted)] line-through'
            }`}
          >
            <Marca className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{label}</span>
            <span className="sr-only">{si ? ': permitido' : ': no permitido'}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Abrir la pieza y, si se puede imprimir o enviar, descargarla. */
export function AbrirMaterial({ material: m }) {
  const descarga = m.canales?.imprimir || m.canales?.correo || m.canales?.mensajeria || m.canales?.redes;
  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" variant="secondary" icon={ExternalLink} href={m.fileId ? fileUrl(m.fileId) : m.externalUrl} target="_blank" rel="noopener noreferrer">
        Abrir<span className="sr-only"> {m.title}</span>
      </Button>
      {m.fileId && descarga && (
        <Button size="sm" variant="secondary" icon={Download} href={fileUrl(m.fileId, { download: true })}>
          Descargar<span className="sr-only"> {m.title}</span>
        </Button>
      )}
    </div>
  );
}

/** Responder un pedido: una nota para quien lo hizo y su nuevo estado. */
export function ResponderPedido({ pedido, onResponder }) {
  const [nota, setNota] = useState(pedido.response || '');
  const [ocupado, setOcupado] = useState(null);
  const [error, setError] = useState(null);
  if (['entregada', 'rechazada'].includes(pedido.status)) return null;

  const enviar = async (status) => {
    if (status === 'rechazada' && !nota.trim()) { setError('Escribe por qué no se puede atender.'); return; }
    setOcupado(status);
    setError(null);
    try {
      await onResponder(pedido, { status, response: nota.trim() || null });
    } catch (e) {
      setError(e.message);
    } finally {
      setOcupado(null);
    }
  };

  return (
    <div className="mt-3 flex flex-col gap-3">
      <TextArea label="Respuesta" rows={2} value={nota} onChange={(e) => setNota(e.target.value)} error={error || undefined} />
      <div className="flex flex-wrap gap-2">
        <Button size="sm" loading={ocupado === 'entregada'} onClick={() => enviar('entregada')}>Marcar entregada</Button>
        <Button size="sm" variant="secondary" loading={ocupado === 'en_proceso'} onClick={() => enviar('en_proceso')}>
          {pedido.status === 'en_proceso' ? 'Guardar respuesta' : 'Marcar en proceso'}
        </Button>
        <Button size="sm" variant="ghost" loading={ocupado === 'rechazada'} onClick={() => enviar('rechazada')}>No se puede atender</Button>
      </div>
    </div>
  );
}
