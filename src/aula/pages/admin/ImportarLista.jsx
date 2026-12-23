/**
 * Cargar una lista de correos (/aula/admin/contactos/importar).
 * Primero se ve qué entraría y qué no; nada se guarda hasta confirmar.
 * Acepta un CSV, una tabla pegada desde Excel o correos sueltos.
 */
import { useState } from 'react';
import { FileUp, ListChecks, ShieldCheck, UserPlus, Users } from 'lucide-react';
import { get, post } from '../../api';
import { entero } from '../../formato';
import { useAsync } from '../../hooks';
import { Button } from '../../ui/Button';
import { TextArea } from '../../ui/Form';
import { Card, PageHeader, StatCard } from '../../ui/Page';
import { Alert } from '../../ui/States';
import { useToast } from '../../ui/Toast';

const CORREO = /[^\s<>,;:"'()[\]]+@[^\s<>,;:"'()[\]]+\.[a-z]{2,}/gi;

/** Si la primera línea ya trae un correo, no hay títulos: se arma la columna «Email». */
export function conTitulos(texto) {
  const t = String(texto).replace(/^\uFEFF/, '').trim();
  if (!t) return '';
  const primera = t.split(/\r?\n/, 1)[0];
  if (!/@/.test(primera)) return t;
  return ['Email', ...(t.match(CORREO) || [])].join('\n');
}

export default function ImportarLista() {
  const [texto, setTexto] = useState('');
  const [archivo, setArchivo] = useState('');
  const [previa, setPrevia] = useState(null);
  const [origen, setOrigen] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState('');
  const cargadas = useAsync(({ signal }) => get('/admin/contactos/importaciones', { signal }), []);
  const toast = useToast();

  const cambiar = (t, nombre = '') => { setTexto(t); setArchivo(nombre); setPrevia(null); setError(''); };
  const elegir = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (/\.xlsx?$/i.test(f.name)) { setError('Ese archivo es de Excel. Ábrelo, copia la tabla con sus títulos y pégala abajo, o guárdalo como CSV UTF-8.'); return; }
    if (f.size > 2_000_000) { setError('El archivo pesa más de 2 MB. Divídelo en dos.'); return; }
    cambiar(await f.text(), f.name);
  };
  const enviar = async (confirmar) => {
    setOcupado(true); setError('');
    try {
      const nombre = archivo || `lista-pegada-${new Date().toISOString().slice(0, 10)}.csv`;
      const r = await post('/admin/contactos/importar', { archivo: nombre, contenido: conTitulos(texto), ...(confirmar ? { confirmar: true, origen } : {}) });
      if (confirmar) { toast.success(`Lista cargada. Contactos: ${entero(r.importables)}.`); cambiar(''); setOrigen(''); cargadas.reload(); }
      else setPrevia(r);
    } catch (err) { setError(err.message); } finally { setOcupado(false); }
  };
  const fuera = previa ? Object.entries(previa.omitidos).filter(([, n]) => n > 0) : [];

  return (
    <div className="max-w-4xl">
      <PageHeader back={{ to: '/aula/admin/contactos', label: 'Contactos y correos' }} title="Cargar una lista de correos"
        description="Reúne aquí las listas que tienes en Excel, formularios o eventos. Si alguien ya está registrado, se une a su ficha: no se duplica." />
      <Card title="1. Trae tu lista" description="Sube un CSV, pega una tabla de Excel con sus títulos o pega solo los correos. Hasta 5.000 personas por vez.">
        <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--aula-border-strong)] bg-white px-5 text-sm font-semibold text-[var(--aula-primary)] focus-within:ring-2 focus-within:ring-[#0F7480] hover:bg-[#F0FAF9]">
          <FileUp className="h-4 w-4" aria-hidden="true" /> Elegir un archivo CSV
          <input type="file" accept=".csv,.txt,.tsv,.xlsx,.xls,text/csv" onChange={elegir} className="sr-only" />
        </label>
        {archivo && <span className="ml-3 text-sm text-[var(--aula-muted)]">{archivo}</span>}
        <TextArea className="mt-4" label="O pégala aquí" rows={7} value={texto} onChange={(e) => cambiar(e.target.value)} placeholder={'Email\tNombre\tProfesión\tCiudad\nana@correo.com\tAna Ruiz\tQuímica farmacéutica\tMedellín'} hint="Columnas que reconoce: Email, Nombre, País, Ciudad, Perfil o Profesión, Intereses, Segmento, Fecha de registro y Fuente. Solo Email es obligatoria." />
        {error && <div className="mt-4"><Alert tone="danger">{error}</Alert></div>}
        <div className="mt-4"><Button icon={ListChecks} loading={ocupado && !previa} disabled={!texto.trim()} onClick={() => enviar(false)}>Revisar la lista</Button></div>
      </Card>

      {previa && (
        <Card className="mt-6" title="2. Revisa antes de guardar" description="Todavía no se ha guardado nada.">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Entran" value={entero(previa.importables)} icon={Users} tone="primary" hint={`de ${entero(previa.filas)} filas`} />
            <StatCard label="Son nuevos" value={entero(previa.nuevos)} icon={UserPlus} tone="success" hint={`${entero(previa.yaEnCrm)} ya estaban registrados`} />
            <StatCard label="No entran" value={entero(fuera.reduce((t, [, n]) => t + n, 0))} hint={fuera.map(([k, n]) => `${previa.motivos[k] || k}: ${n}`).join(' · ') || 'Todas las filas sirven'} />
          </div>
          {previa.muestra?.length > 0 && (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-sm">
                <caption className="pb-2 text-left font-semibold">Así quedarían los primeros</caption>
                <thead className="bg-[var(--aula-surface-muted)] text-left text-xs uppercase tracking-wide text-[var(--aula-muted)]"><tr>{['Correo', 'Nombre', 'Profesión', 'Lugar'].map((c) => <th key={c} className="px-3 py-2">{c}</th>)}</tr></thead>
                <tbody className="divide-y divide-[var(--aula-border)]">{previa.muestra.map((m) => <tr key={m.correo}><td className="px-3 py-2">{m.correo}</td><td className="px-3 py-2">{m.nombre || '—'}</td><td className="px-3 py-2">{m.perfil || '—'}</td><td className="px-3 py-2">{[m.ciudad, m.pais].filter(Boolean).join(', ') || '—'}</td></tr>)}</tbody>
              </table>
            </div>
          )}
          {previa.yaImportada ? <div className="mt-5"><Alert tone="warning" title="Esta lista ya se cargó">Es la carga número {previa.yaImportada.id}. No hace falta repetirla.</Alert></div> : previa.importables > 0 && (
            <div className="mt-5 border-t border-[var(--aula-border)] pt-5">
              <TextArea label="¿De dónde salieron estos correos?" required rows={2} maxLength={500} value={origen} onChange={(e) => setOrigen(e.target.value)} placeholder="Formulario del webinar de farmacovigilancia, marzo de 2026" hint="Queda guardado como respaldo. Mínimo 10 letras." />
              <div className="mt-4"><Button loading={ocupado} disabled={origen.trim().length < 10} onClick={() => enviar(true)}>{previa.importables === 1 ? 'Guardar 1 contacto' : `Guardar ${entero(previa.importables)} contactos`}</Button></div>
            </div>
          )}
        </Card>
      )}

      <div className="mt-6"><Alert tone="info" title="Cargar una lista no envía correos">Tampoco da permiso para enviar publicidad. En Colombia, cada persona debe haber aceptado antes recibirla. Quedan en tu base, y solo pasan a «aptos para correo comercial» cuando lo aceptan.</Alert></div>

      {cargadas.data?.importaciones.length > 0 && (
        <Card className="mt-6" title="Listas que ya cargaste" bodyClassName="!p-0">
          <ul className="divide-y divide-[var(--aula-border)]">
            {cargadas.data.importaciones.map((i) => (
              <li key={i.id} className="flex flex-wrap items-start justify-between gap-3 px-5 py-3.5 text-sm">
                <div className="min-w-0"><p className="font-semibold">{i.archivo}</p><p className="text-[var(--aula-muted)]">{i.origen}</p></div>
                <p className="inline-flex items-center gap-2 text-[var(--aula-muted)]"><ShieldCheck className="h-4 w-4" aria-hidden="true" />Contactos: {entero(i.importados ?? i.personas)} · Aceptaron correos: {entero(i.confirmaron)}</p>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
