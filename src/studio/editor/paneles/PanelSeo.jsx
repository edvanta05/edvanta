/** Cómo se ve la página en buscadores y al compartirla, y si compite con otra del sitio. */
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { recortarDescripcion, tituloCorto } from '../../../../api/lib/meta-seo.js';
import { MAX_DESCRIPCION, MAX_TITULO, repetidasDe } from '../../../../api/lib/aula/studio/seo/metadatos.js';
import { sugerirEnlaces } from '../../../../api/lib/aula/studio/seo/sugerencias.js';
import { Field, TextArea, TextInput, Toggle } from '../../../aula/ui/Form';
import { Alert } from '../../../aula/ui/States';
import { plural } from '../../../aula/labels';
import { urlDeMedioPublico } from '../../api';
import CampoMedio from '../bloques/CampoMedio';
import { porDefecto, SITIO, textoYEnlaces, usePaginas } from '../../seo/paginas';

const CANONICA = /^(https:\/\/(www\.)?edvanta\.co)?\/[^\s]*$/i;
const cuenta = (n, max) => (n ? `${n} de ${max} caracteres${n > max ? ': se publicará más corto, como en la vista previa' : ''}.` : null);
const normal = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const SALUD = { articulo: 'Los artículos de salud solo aparecen en Google cuando nombran a quien hizo la revisión científica y tienen su fecha.', monografia: 'Las monografías solo aparecen en Google cuando nombran a quien hizo la revisión científica y tienen su fecha.', caso_clinico: 'Los casos nuevos solo aparecen en Google con su revisión científica.' };

const Repetida = ({ que, paginas }) => (
  <Alert tone="warning" className="mt-1.5">Otra página tiene {que}: {paginas.slice(0, 3).map((p, i) => <span key={p.ruta}>{i > 0 && ', '}{p.id ? <Link to={`/studio/contenido/${p.id}`} className="font-semibold underline">{p.nombre || p.ruta}</Link> : <a href={p.ruta} target="_blank" rel="noopener" className="font-semibold underline">{p.nombre || p.ruta}</a>}</span>)}{paginas.length > 3 && ` y ${paginas.length - 3} más`}. Google puede mostrar solo una.</Alert>
);

export default function PanelSeo({ contenido, seo, onChange, soloLectura = false }) {
  const s = seo || {};
  const { data: paginas, error } = usePaginas();
  const [canonica, setCanonica] = useState(s.canonica || '');
  useEffect(() => setCanonica(s.canonica || ''), [s.canonica]);
  const poner = (k) => (v) => onChange({ ...s, [k]: v });
  const base = porDefecto(contenido);
  const titulo = s.titulo || base.titulo;
  const descripcion = s.descripcion || base.descripcion;
  const rep = useMemo(() => (paginas && s.indexar !== false ? repetidasDe(paginas, { ruta: contenido.ruta, titulo, descripcion }) : { titulo: [], descripcion: [] }), [paginas, contenido.ruta, titulo, descripcion, s.indexar]);
  const sugeridos = useMemo(() => (paginas && contenido.formato !== 'ficha' ? sugerirEnlaces({ ...textoYEnlaces(contenido.datos), ruta: contenido.ruta, paginas: paginas.filter((p) => p.indexar !== false && (p.origen === 'sitio' || p.publicado)), max: 8 }) : []), [paginas, contenido]);
  const imagen = s.imagen || contenido.datos?.portada?.src || '/img/og-edvanta.png';
  const falta = s.palabraClave ? [['el título', titulo], ['la descripción', descripcion]].filter(([, t]) => !normal(t).includes(normal(s.palabraClave))).map(([n]) => n) : [];
  const canonicaMal = canonica && !CANONICA.test(canonica);

  return (
    <div className="flex flex-col gap-5">
      <section aria-label="Vista previa en Google">
        <h2 className="mb-1.5 text-sm font-bold">En Google</h2>
        <div className="rounded-xl border border-[var(--aula-border)] bg-white p-3.5" style={{ fontFamily: 'Arial, sans-serif' }}>
          <p className="truncate text-xs text-[#4d5156]">{SITIO.replace('https://', '')}{contenido.ruta?.replace(/\//g, ' › ')}</p>
          <p className="mt-1 text-lg leading-snug text-[#1a0dab]">{tituloCorto(titulo) || 'Sin título'}</p>
          <p className="mt-1 text-[13px] leading-normal text-[#4d5156]">{descripcion ? recortarDescripcion(descripcion) : 'Sin descripción: Google elegirá un fragmento de la página.'}</p>
        </div>
        {s.indexar === false && <p className="mt-1.5 text-xs font-semibold text-[var(--aula-warning)]">Está oculta para los buscadores.</p>}
      </section>

      <TextInput label="Título" maxLength={160} readOnly={soloLectura} value={s.titulo || ''} placeholder={base.titulo} onChange={(e) => poner('titulo')(e.target.value)} hint={cuenta(titulo?.length, MAX_TITULO)} />
      {rep.titulo.length > 0 && <Repetida que="el mismo título" paginas={rep.titulo} />}
      <TextArea label="Descripción" rows={3} maxLength={400} readOnly={soloLectura} value={s.descripcion || ''} placeholder={base.descripcion} onChange={(e) => poner('descripcion')(e.target.value)} hint={cuenta(descripcion?.length, MAX_DESCRIPCION) || 'Una o dos frases con lo que se encuentra en la página.'} />
      {rep.descripcion.length > 0 && <Repetida que="la misma descripción" paginas={rep.descripcion} />}
      <TextInput label="Palabra clave" maxLength={120} readOnly={soloLectura} value={s.palabraClave || ''} onChange={(e) => poner('palabraClave')(e.target.value)} hint={falta.length ? `No está en ${falta.join(' ni en ')}.` : 'Solo la ve el equipo. Sirve para revisar el título y la descripción.'} />

      <section aria-label="Vista previa al compartir" className="flex flex-col gap-2 border-t border-[var(--aula-border)] pt-4">
        <h2 className="text-sm font-bold">Al compartirla</h2>
        <div className="overflow-hidden rounded-xl border border-[var(--aula-border)]">
          <img src={urlDeMedioPublico(imagen)} alt="" className="aspect-[1.91/1] w-full bg-[var(--aula-surface-muted)] object-cover" />
          <div className="bg-[var(--aula-surface-muted)] px-3 py-2"><p className="text-[11px] text-[var(--aula-muted)]">edvanta.co</p><p className="line-clamp-2 text-sm font-bold leading-snug">{titulo}</p><p className="line-clamp-1 text-xs text-[var(--aula-muted)]">{descripcion}</p></div>
        </div>
        <CampoMedio etiqueta="Imagen para compartir" clase="imagen" valor={s.imagen || ''} soloLectura={soloLectura} onChange={poner('imagen')} onMedio={(m) => poner('imagen')(m.ref)} />
        <p className="text-xs text-[var(--aula-muted)]">Horizontal, de 1200 × 630. Sin ella se usa la portada o la imagen general de Edvanta.</p>
      </section>

      <section className="flex flex-col gap-4 border-t border-[var(--aula-border)] pt-4">
        <Toggle label="Mostrar en buscadores" description={SALUD[contenido.tipo] || (contenido.formato === 'ficha' ? 'Aquí puedes ocultarla. Si la página ya estaba oculta en el sitio, sigue oculta.' : null)} checked={s.indexar !== false} disabled={soloLectura} onChange={poner('indexar')} />
        <Field label="Dirección canónica" hint="Solo si el mismo contenido vive en otra página de Edvanta. Vacía, es la propia." error={canonicaMal ? 'Escribe una página de Edvanta, como /articulos/mi-articulo. Así no se guarda.' : null}>
          {(a11y) => <input {...a11y} readOnly={soloLectura} value={canonica} placeholder={contenido.ruta} onChange={(e) => { const v = e.target.value.trim(); setCanonica(v); if (!v || CANONICA.test(v)) poner('canonica')(v); }} className="h-11 w-full rounded-[var(--aula-radius)] border border-[var(--aula-border-strong)] bg-white px-3.5 text-sm" />}
        </Field>
      </section>

      {contenido.formato !== 'ficha' && (
        <section aria-label="Enlaces internos" className="border-t border-[var(--aula-border)] pt-4">
          <h2 className="text-sm font-bold">Enlaces que podría llevar</h2>
          <p className="mt-0.5 text-xs text-[var(--aula-muted)]">Páginas que el último texto guardado nombra y no enlaza.</p>
          {error ? <p className="mt-2 text-sm">No se pudo leer la lista de páginas. Cierra y abre este panel para intentarlo otra vez.</p> : !paginas ? <p role="status" className="mt-2 text-sm text-[var(--aula-muted)]">Buscando…</p> : sugeridos.length ? (
            <ul className="mt-2 flex flex-col">{sugeridos.map((x) => <li key={x.ruta} className="border-b border-[var(--aula-border)] py-2 text-sm last:border-0"><a href={x.ruta} target="_blank" rel="noopener" className="break-all font-semibold hover:underline">{x.ruta}</a><span className="block text-xs text-[var(--aula-muted)]">Nombra «{x.termino}» {plural(x.veces, 'vez', 'veces')}</span></li>)}</ul>
          ) : <p className="mt-2 text-sm">Ninguna.</p>}
        </section>
      )}
    </div>
  );
}
