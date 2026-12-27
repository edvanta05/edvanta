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
import { useLocation } from 'react-router-dom';
import { Check, Download, ExternalLink, FolderOpen, X } from 'lucide-react';
import { fileUrl, get, post } from '../api';
import { hoyBogota } from '../formato';
import { useAncla, useAsync } from '../hooks';
import { fmtDate, plural } from '../labels';
import { CANALES, ESTADOS_PEDIDO, FORMATOS, PUBLICOS, TIPOS } from '../materiales';
import { Button } from '../ui/Button';
import { Select, TextArea, TextInput } from '../ui/Form';

const opciones = (o) => Object.entries(o).map(([value, label]) => ({ value, label }));

/** Dónde se abre la pieza sin descargarla; Word, Excel y PowerPoint no se ven en el navegador. */
function seVe({ fileId, extension }) {
  if (extension === 'pdf') return `/aula/visor/${fileId}`;
  return ['png', 'jpg', 'jpeg', 'webp', 'mp4'].includes(extension) ? fileUrl(fileId) : null;
}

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
            <span className={puede ? undefined : 'line-through'}>{label}</span>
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

  const poner = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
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
    <section className="cd">
      <form onSubmit={enviar}>
      <h2 className="text-lg font-bold">Pedir material para la visita</h2>
      <p className="mt-1 text-sm text-[var(--aula-muted)]">
        Dinos qué necesitas y para cuándo. Lo revisa Edvanta con tu empresa y te responde en esta misma página.
      </p>
      <div className="mt-2 grid gap-4 sm:grid-cols-2">
        <TextInput label="Producto" maxLength={120} value={form.product} onChange={poner('product')} placeholder="Liraglutida" />
        <Select label="Para quién" value={form.audience} onChange={poner('audience')} options={opciones(PUBLICOS)} />
        <Select label="Formato" value={form.format} onChange={poner('format')} options={opciones(FORMATOS)} />
        <TextInput label="Cantidad" type="number" min="1" value={form.quantity} onChange={poner('quantity')} />
        <TextInput label="¿Para cuándo?" type="date" min={hoyBogota()} value={form.neededBy} onChange={poner('neededBy')} className="sm:col-span-2" />
        <TextArea label="Lo que necesitas" required rows={3} minLength={10} maxLength={2000} value={form.details} onChange={poner('details')} className="sm:col-span-2"
          placeholder="50 láminas impresas de los dos esquemas de dosis para la gira de Medellín." />
      </div>
      {estado.error && <p role="alert" className="mt-3 text-sm font-semibold text-[#B42318]">{estado.error}</p>}
      {estado.ok && <p role="status" className="mt-3 text-sm font-semibold text-[#067647]">Pedido enviado. Te respondemos por aquí.</p>}
      <div className="mt-4"><Button type="submit" loading={estado.enviando} loadingLabel="Enviando…">Enviar el pedido</Button></div>
      </form>
    </section>
  );
}

export default function Materiales() {
  const materiales = useAsync(({ signal }) => get('/me/materiales', { signal }), []);
  const { key } = useLocation(); // el aviso de la campana trae aquí: se vuelve a leer
  const pedidos = useAsync(({ signal }) => get('/me/materiales/solicitudes', { signal }), [key]);
  const items = materiales.data?.items || [];
  useAncla('pedidos', Boolean(pedidos.data && materiales.data));
  const porProducto = items.reduce((acc, m) => {
    const clave = m.product || 'Otros materiales';
    acc[clave] = acc[clave] || [];
    acc[clave].push(m);
    return acc;
  }, {});

  return (
    <main className="bd flex flex-col gap-6">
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
              <li key={m.id}><article className="cd h-full">
                <p className="!m-0 !text-xs font-bold uppercase tracking-wide text-[var(--aula-muted)]">
                  {TIPOS[m.kind]} · {PUBLICOS[m.audience]}
                </p>
                <h3 className="mt-1 text-base font-bold">{m.title}</h3>
                {m.summary && <p className="mt-1 text-sm text-[var(--aula-muted)]">{m.summary}</p>}
                <Sellos canales={m.canales} />
                {m.channelNote && <p className="!mb-0 !mt-3 !text-sm">{m.channelNote}</p>}
                <p className="!mt-2 !text-xs text-[var(--aula-muted)]">
                  {[m.code, m.version, m.validUntil ? `Vigente hasta el ${fmtDate(m.validUntil)}` : null].filter(Boolean).join(' · ')}
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {m.externalUrl && <Button size="sm" variant="secondary" icon={ExternalLink} href={m.externalUrl} target="_blank" rel="noopener noreferrer">Abrir el enlace</Button>}
                  {m.fileId && seVe(m) && <Button size="sm" variant="secondary" icon={ExternalLink} href={seVe(m)} target="_blank" rel="noopener noreferrer">Ver</Button>}
                  {m.fileId && m.allowDownload && <Button size="sm" variant="secondary" icon={Download} href={fileUrl(m.fileId, { download: true })}>Descargar</Button>}
                </div>
              </article></li>
            ))}
          </ul>
        </section>
      ))}

      <Pedido onEnviado={pedidos.reload} />

      {pedidos.error && <p role="alert">No pudimos cargar tus pedidos. {pedidos.error.message}</p>}
      {pedidos.data?.items?.length > 0 && (
        <section id="pedidos">
          <h2 className="mb-3 text-lg font-bold">Mis pedidos</h2>
          <ul className="flex flex-col gap-2">
            {pedidos.data.items.map((s) => (
              <li key={s.id}><article className="cd">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">{s.product || 'Material'} · {s.quantity ? plural(s.quantity, 'unidad', 'unidades') : 'cantidad por definir'}</p>
                  <span className="rounded-full bg-[var(--aula-neutral-soft)] px-2.5 py-1 text-xs font-bold">{ESTADOS_PEDIDO[s.status]}</span>
                </div>
                <p className="mt-1 text-sm text-[var(--aula-muted)]">{s.details}</p>
                {s.response && <p className="mt-2 rounded-[var(--aula-radius-sm)] bg-[var(--aula-neutral-soft)] p-2 text-sm">{s.response}</p>}
              </article></li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
