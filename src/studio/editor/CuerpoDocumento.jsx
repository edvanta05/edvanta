/** Editor de los contenidos en formato documento: presentación, bloques y cierre. */
import { useState } from 'react';
import { FileInput, FileOutput, Plus, Trash2 } from 'lucide-react';
import { enlaceSeguro } from '../../../api/lib/estudio/documento.js';
import { Button, IconButton } from '../../aula/ui/Button';
import { ActionMenu } from '../../aula/ui/Menu';
import { TextArea, TextInput } from '../../aula/ui/Form';
import { useToast } from '../../aula/ui/Toast';
import EditorDeBloques from './EditorDeBloques';
import ImportarDocumento from './ImportarDocumento';
import CampoMedio from './bloques/CampoMedio';
import { useCitas } from './citas';
import { descargar, paginaHtml } from './exportar';

function Seccion({ titulo, resumen, abierta, children }) {
  return (
    <details open={abierta} className="group rounded-2xl border border-[var(--aula-border)] bg-white">
      <summary className="flex cursor-pointer items-baseline justify-between gap-3 px-4 py-3 text-sm font-bold">{titulo}<span className="truncate text-xs font-normal text-[var(--aula-muted)]">{resumen}</span></summary>
      <div className="flex flex-col gap-4 border-t border-[var(--aula-border)] p-4">{children}</div>
    </details>
  );
}

export default function CuerpoDocumento({ datos, onChange, soloLectura = false, problemas = [], contenido }) {
  const toast = useToast();
  const { pedirCita, referencias, numeros } = useCitas();
  const [importar, setImportar] = useState(false);
  const poner = (k) => (v) => onChange((d) => ({ ...d, [k]: typeof v === 'function' ? v(d[k]) : v }));
  const errorDe = (r) => problemas.find((p) => p.ruta === r)?.mensaje;
  const relacionados = datos.relacionados || [];
  const biblio = datos.bibliografia || [];
  const nombre = contenido?.slug?.replace(/\//g, '-') || 'documento';
  const ordenadas = () => [...numeros.keys()].map((id) => referencias.get(id)).filter(Boolean);
  const conComponentes = datos.bloques.some((b) => b.tipo === 'componente');

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap justify-end gap-2">
        {!soloLectura && <Button size="sm" variant="ghost" icon={FileInput} onClick={() => setImportar(true)}>Importar</Button>}
        <ActionMenu label="Exportar" icon={FileOutput} size="md" items={[
          { label: 'Página HTML', hint: conComponentes ? 'Los componentes reutilizables no se incluyen.' : 'Se abre en cualquier navegador.', onSelect: async () => { try { descargar(`${nombre}.html`, await paginaHtml({ titulo: contenido?.titulo || nombre, doc: datos, referencias: ordenadas() }), 'text/html'); } catch { toast.error('No se pudo preparar el archivo. Intenta otra vez.'); } } },
          { label: 'JSON de Studio', hint: 'Copia completa para volver a importarla.', onSelect: () => descargar(`${nombre}.json`, JSON.stringify({ titulo: contenido?.titulo, datos }, null, 2), 'application/json') }]} />
      </div>
      <div data-ruta="resumen">
        <TextArea label="Resumen" rows={2} maxLength={600} readOnly={soloLectura} value={datos.resumen || ''} onChange={(e) => poner('resumen')(e.target.value)} hint="Aparece bajo el título y en las listas del sitio." error={errorDe('resumen')} />
      </div>
      <Seccion titulo="Portada y autoría" resumen={[datos.portada ? 'Con portada' : 'Sin portada', datos.autor, datos.revisor && `Revisa: ${datos.revisor}`].filter(Boolean).join(' · ')} abierta={Boolean(errorDe('portada.alt'))}>
        <div data-ruta="portada" className="flex flex-col gap-3">
          <CampoMedio etiqueta="Imagen de portada" clase="imagen" valor={datos.portada?.src || ''} soloLectura={soloLectura} onChange={(src) => poner('portada')((p) => (src ? { alt: '', ...p, src } : null))} onMedio={(m) => poner('portada')((p) => ({ src: m.ref, alt: m.alt || p?.alt || '' }))} />
          {datos.portada && <TextInput label="Texto alternativo de la portada" required maxLength={300} readOnly={soloLectura} value={datos.portada.alt} error={errorDe('portada.alt')} onChange={(e) => poner('portada')((p) => ({ ...p, alt: e.target.value }))} />}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="Autor" maxLength={160} readOnly={soloLectura} value={datos.autor || ''} onChange={(e) => poner('autor')(e.target.value)} />
          <TextInput label="Revisión científica" maxLength={160} readOnly={soloLectura} value={datos.revisor || ''} onChange={(e) => poner('revisor')(e.target.value)} hint="Nombre y profesión de quien revisó." />
        </div>
        <TextInput label="Página de quien revisa" inputMode="url" readOnly={soloLectura} value={datos.revisorUrl || ''} placeholder="https://… o /ruta-del-sitio" onChange={(e) => poner('revisorUrl')(e.target.value.trim())} error={datos.revisorUrl && !enlaceSeguro(datos.revisorUrl) ? 'Escribe una dirección completa (https://…) o una ruta del sitio.' : null} />
      </Seccion>

      <EditorDeBloques raiz bloques={datos.bloques} soloLectura={soloLectura} problemas={problemas} onChange={poner('bloques')} />

      <Seccion titulo="Fuentes sin número" resumen={biblio.length ? `${biblio.length} en la lista` : 'Las que el texto no cita'}>
        <p className="text-sm text-[var(--aula-muted)]">Las fuentes citadas en el texto se numeran y se listan solas. Aquí van las que solo quieres dejar en la bibliografía.</p>
        {biblio.length > 0 && (
          <ul className="flex flex-col gap-2 text-sm">
            {biblio.map((id) => (
              <li key={id} className="flex items-start justify-between gap-3 border-b border-[var(--aula-border)] pb-2">
                <span className="min-w-0 break-words">{referencias.get(id)?.cita || 'Cargando la referencia…'}</span>
                {!soloLectura && <IconButton size="sm" icon={Trash2} label="Quitar de la bibliografía" onClick={() => poner('bibliografia')((l) => l.filter((x) => x !== id))} />}
              </li>
            ))}
          </ul>
        )}
        {!soloLectura && pedirCita && <Button size="sm" variant="secondary" icon={Plus} className="self-start" onClick={async () => { const id = await pedirCita(); if (id) poner('bibliografia')((l) => [...new Set([...(l || []), Number(id)])]); }}>Agregar una fuente</Button>}
      </Seccion>

      <Seccion titulo="Sigue leyendo" resumen={relacionados.length ? `${relacionados.length} enlaces` : 'Sin enlaces'}>
        {relacionados.map((r, i) => (
          <div key={i} className="grid items-start gap-3 sm:grid-cols-[1fr_1fr_auto]">
            <TextInput label={`Título ${i + 1}`} maxLength={200} readOnly={soloLectura} value={r.titulo} onChange={(e) => poner('relacionados')((l) => l.map((x, k) => (k === i ? { ...x, titulo: e.target.value } : x)))} />
            <TextInput label="Dirección" readOnly={soloLectura} value={r.url} placeholder="/ruta-del-sitio" onChange={(e) => poner('relacionados')((l) => l.map((x, k) => (k === i ? { ...x, url: e.target.value.trim() } : x)))} error={r.url && !enlaceSeguro(r.url) ? 'Usa https://… o una ruta que empiece por /.' : !r.url && r.titulo ? 'Sin dirección no se guarda.' : null} />
            {!soloLectura && <IconButton icon={Trash2} label={`Quitar el enlace ${i + 1}`} className="sm:mt-7" onClick={() => poner('relacionados')((l) => l.filter((_, k) => k !== i))} />}
          </div>
        ))}
        {!soloLectura && relacionados.length < 12 && <Button size="sm" variant="secondary" icon={Plus} className="self-start" onClick={() => poner('relacionados')((l) => [...(l || []), { titulo: '', url: '' }])}>Agregar un enlace</Button>}
      </Seccion>

      {importar && <ImportarDocumento actuales={datos.bloques.length} onCerrar={() => setImportar(false)} onImportar={({ bloques, sueltas, reemplazar }) => {
        onChange((d) => ({ ...d, bloques: reemplazar ? bloques : [...d.bloques, ...bloques], bibliografia: [...new Set([...(d.bibliografia || []), ...sueltas])] }));
        setImportar(false); toast.success(`${bloques.length} bloques importados.`);
      }} />}
    </div>
  );
}
