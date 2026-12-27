/**
 * ============================================================
 *  Materiales.jsx — Materiales de campo del visitador
 *
 *  Lo que el equipo de una empresa se lleva a la visita: láminas,
 *  fichas, trípticos y formatos, cada uno con los sellos que dicen qué
 *  se puede hacer con la pieza: mostrarla en consulta, imprimirla,
 *  enviarla por correo. Lo que aparece tachado no se puede hacer.
 *
 *  Abajo, el pedido de material a la medida: producto, público, formato,
 *  cantidad y para cuándo. Llega al panel de Edvanta.
 * ============================================================
 */
import { useState } from 'react';
import {
  Check, Download, ExternalLink, FolderOpen, Mail, Printer, Send, Smartphone, X,
} from 'lucide-react';
import { get, post } from '../api';
import { useAsync } from '../hooks';
import { fmtDate } from '../labels';

const CANALES = [
  { clave: 'mostrar', label: 'Mostrar en consulta', Icono: Smartphone },
  { clave: 'imprimir', label: 'Imprimir y dejar', Icono: Printer },
  { clave: 'correo', label: 'Enviar por correo', Icono: Mail },
  { clave: 'mensajeria', label: 'WhatsApp', Icono: Send },
  { clave: 'redes', label: 'Redes', Icono: Send },
];
const TIPOS = {
  lamina: 'Lámina', ficha: 'Ficha', triptico: 'Tríptico', guia: 'Guía',
  video: 'Video', formato: 'Formato', otro: 'Material',
};
const PUBLICOS = {
  medico: 'Médico', farmaceutico: 'Químico farmacéutico', paciente: 'Paciente', interno: 'Equipo interno',
};
const ESTADOS = { nueva: 'Nueva', en_proceso: 'En proceso', entregada: 'Entregada', rechazada: 'Rechazada' };

function Sellos({ canales }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Qué puedes hacer con esta pieza">
      {CANALES.map(({ clave, label, Icono }) => {
        const puede = Boolean(canales?.[clave]);
        return (
          <li
            key={clave}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
              puede ? 'bg-[#ECFDF3] text-[#067647]' : 'bg-[#F4F4F6] text-[#6B7085]'
            }`}
          >
            {puede ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <X className="h-3.5 w-3.5" aria-hidden="true" />}
            <Icono className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{label}</span>
            <span className="sr-only">{puede ? ': permitido' : ': no permitido'}</span>
          </li>
        );
      })}
    </ul>
  );
}

function Pedido({ onEnviado }) {
  const [form, setForm] = useState({ product: '', audience: 'medico', format: 'impreso', quantity: '', neededBy: '', details: '' });
  const [estado, setEstado] = useState({ enviando: false, error: null, ok: false });

  const enviar = async (e) => {
    e.preventDefault();
    setEstado({ enviando: true, error: null, ok: false });
    try {
      await post('/me/materiales/solicitudes', {
        ...form,
        quantity: form.quantity === '' ? null : Number(form.quantity),
        neededBy: form.neededBy || null,
      });
      setForm({ product: '', audience: 'medico', format: 'impreso', quantity: '', neededBy: '', details: '' });
      setEstado({ enviando: false, error: null, ok: true });
      onEnviado();
    } catch (err) {
      setEstado({ enviando: false, error: err.message, ok: false });
    }
  };

  return (
    <form onSubmit={enviar} className="cd p-4 sm:p-5">
      <h2 className="text-lg font-bold">Pedir material para la visita</h2>
      <p className="mt-1 text-sm text-[var(--aula-muted)]">
        Dinos qué necesitas y para cuándo. Lo revisa Edvanta con el titular y te responde en esta misma página.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold">Producto
          <input className="mt-1 w-full rounded-[var(--aula-radius-sm)] border border-[var(--aula-border)] px-3 py-2 font-normal"
            value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} placeholder="Liraglutida" />
        </label>
        <label className="text-sm font-semibold">Para quién
          <select className="mt-1 w-full rounded-[var(--aula-radius-sm)] border border-[var(--aula-border)] px-3 py-2 font-normal"
            value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })}
          >
            {Object.entries(PUBLICOS).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">Formato
          <select className="mt-1 w-full rounded-[var(--aula-radius-sm)] border border-[var(--aula-border)] px-3 py-2 font-normal"
            value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value })}
          >
            <option value="impreso">Impreso</option>
            <option value="digital">Digital</option>
            <option value="tableta">Para la tableta</option>
            <option value="otro">Otro</option>
          </select>
        </label>
        <label className="text-sm font-semibold">Cantidad
          <input type="number" min="1" className="mt-1 w-full rounded-[var(--aula-radius-sm)] border border-[var(--aula-border)] px-3 py-2 font-normal"
            value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
        </label>
        <label className="text-sm font-semibold sm:col-span-2">¿Para cuándo?
          <input type="date" className="mt-1 w-full rounded-[var(--aula-radius-sm)] border border-[var(--aula-border)] px-3 py-2 font-normal"
            value={form.neededBy} onChange={(e) => setForm({ ...form, neededBy: e.target.value })} />
        </label>
        <label className="text-sm font-semibold sm:col-span-2">Lo que necesitas
          <textarea required rows={3} minLength={10}
            className="mt-1 w-full rounded-[var(--aula-radius-sm)] border border-[var(--aula-border)] px-3 py-2 font-normal"
            value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })}
            placeholder="50 láminas impresas de los dos esquemas de dosis para la gira de Medellín." />
        </label>
      </div>
      {estado.error && <p role="alert" className="mt-3 text-sm font-semibold text-[#B42318]">{estado.error}</p>}
      {estado.ok && <p role="status" className="mt-3 text-sm font-semibold text-[#067647]">Pedido enviado. Te respondemos por aquí.</p>}
      <button type="submit" className="btn mt-4" disabled={estado.enviando}>
        {estado.enviando ? 'Enviando…' : 'Enviar el pedido'}
      </button>
    </form>
  );
}

export default function Materiales() {
  const materiales = useAsync(({ signal }) => get('/me/materiales', { signal }), []);
  const pedidos = useAsync(({ signal }) => get('/me/materiales/solicitudes', { signal }), []);
  const items = materiales.data?.items || [];
  const porProducto = items.reduce((acc, m) => {
    const clave = m.product || 'Otros materiales';
    acc[clave] = acc[clave] || [];
    acc[clave].push(m);
    return acc;
  }, {});

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-bold">Materiales de campo</h1>
        <p className="mt-1 text-[var(--aula-muted)]">
          Lo que puedes llevar a la visita. Cada pieza dice qué se puede hacer con ella: lo tachado, no.
        </p>
      </header>

      {materiales.loading && !materiales.data && <p>Cargando el material…</p>}
      {materiales.error && <p role="alert">No pudimos cargar el material. {materiales.error.message}</p>}

      {materiales.data && !items.length && (
        <div className="cd p-6 text-center">
          <FolderOpen className="mx-auto h-8 w-8 text-[var(--aula-muted)]" aria-hidden="true" />
          <p className="mt-2 font-semibold">Todavía no hay material publicado</p>
          <p className="text-sm text-[var(--aula-muted)]">Cuando tu empresa cargue sus piezas, las verás aquí.</p>
        </div>
      )}

      {Object.entries(porProducto).map(([producto, piezas]) => (
        <section key={producto}>
          <h2 className="mb-3 text-lg font-bold">{producto}</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {piezas.map((m) => (
              <li key={m.id} className="cd flex flex-col p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--aula-muted)]">
                  {TIPOS[m.kind]} · {PUBLICOS[m.audience]}
                </p>
                <h3 className="mt-1 text-base font-bold">{m.title}</h3>
                {m.summary && <p className="mt-1 text-sm text-[var(--aula-muted)]">{m.summary}</p>}
                <Sellos canales={m.canales} />
                {m.channelNote && <p className="mt-2 text-xs text-[var(--aula-muted)]">{m.channelNote}</p>}
                <p className="mt-3 text-xs text-[var(--aula-muted)]">
                  {[m.code, m.version, m.validUntil ? `Vigente hasta el ${fmtDate(m.validUntil)}` : null].filter(Boolean).join(' · ')}
                </p>
                <div className="mt-3 flex gap-2">
                  {m.externalUrl && (
                    <a className="btn s" href={m.externalUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="i" aria-hidden="true" /> Abrir
                    </a>
                  )}
                  {m.fileId && (
                    <a className="btn s" href={`/api/aula/files/${m.fileId}?download=1`}>
                      <Download className="i" aria-hidden="true" /> Descargar
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <Pedido onEnviado={pedidos.reload} />

      {pedidos.data?.items?.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-bold">Mis pedidos</h2>
          <ul className="flex flex-col gap-2">
            {pedidos.data.items.map((s) => (
              <li key={s.id} className="cd p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">{s.product || 'Material'} · {s.quantity || 'cantidad por definir'}</p>
                  <span className="rounded-full bg-[var(--aula-neutral-soft)] px-2.5 py-1 text-xs font-bold">{ESTADOS[s.status]}</span>
                </div>
                <p className="mt-1 text-sm text-[var(--aula-muted)]">{s.details}</p>
                {s.response && <p className="mt-2 rounded-[var(--aula-radius-sm)] bg-[var(--aula-neutral-soft)] p-2 text-sm">{s.response}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
