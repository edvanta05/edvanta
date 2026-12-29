/**
 * Vista previa con el render real, dentro de un marco del ancho elegido:
 * así responden los estilos de celular y tableta como en el dispositivo.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Monitor, Smartphone, Tablet, X } from 'lucide-react';
import { expandirComponentes } from '../../../api/lib/estudio/documento.js';
import DocumentoStudio from '../../components/studio/DocumentoStudio';
import { BlockList } from '../../aula/blocks/BlockView';
import { IconButton } from '../../aula/ui/Button';
import { ErrorState } from '../../aula/ui/States';
import { Segmented } from '../../aula/ui/Tabs';
import { urlDeMedioPublico, useStudioGet } from '../api';
import { useCitas } from './citas';

const ANCHOS = { computador: 1280, tableta: 820, movil: 390 };

function Marco({ ancho, children }) {
  const ref = useRef(null);
  const [cuerpo, setCuerpo] = useState(null);
  useEffect(() => {
    const doc = ref.current.contentDocument;
    doc.documentElement.lang = 'es';
    const copias = new Map();
    const poner = () => {
      const vivos = [...document.head.querySelectorAll('style, link[rel="stylesheet"]')];
      copias.forEach((c, n) => { if (!vivos.includes(n)) { c.remove(); copias.delete(n); } });
      vivos.forEach((n) => { const c = copias.get(n); if (!c) { const k = n.cloneNode(true); if (n.href) k.href = n.href; copias.set(n, k); doc.head.appendChild(k); } else if (c.textContent !== n.textContent) c.textContent = n.textContent; });
    };
    poner();
    const m = new MutationObserver(poner);
    m.observe(document.head, { childList: true, subtree: true, characterData: true });
    doc.body.style.cssText = 'margin:0;background:#fff';
    // Los enlaces no sacan de la vista previa.
    const clic = (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a) return;
      e.preventDefault();
      const href = a.getAttribute('href');
      if (href.startsWith('#')) doc.getElementById(decodeURIComponent(href.slice(1)))?.scrollIntoView({ block: 'center' });
      else window.open(a.href, '_blank', 'noopener');
    };
    doc.addEventListener('click', clic, true);
    setCuerpo(doc.body);
    return () => { m.disconnect(); doc.removeEventListener('click', clic, true); };
  }, []);
  return <iframe ref={ref} title="Vista previa" className="mx-auto block h-full max-w-full rounded-lg border border-[var(--aula-border)] bg-white" style={{ width: ancho }}>{cuerpo && createPortal(children, cuerpo)}</iframe>;
}

export default function VistaPrevia({ contenido, local, archivos, onCerrar }) {
  const [ancho, setAncho] = useState('computador');
  const { numeros, referencias } = useCitas();
  const caja = useRef(null);
  const { datos } = local;
  const doc = contenido.formato === 'documento';
  const conComponentes = doc && datos.bloques.some((b) => b.tipo === 'componente');
  const { data, error, reload } = useStudioGet(conComponentes ? '/plantillas?clase=componente' : null);
  const refs = useMemo(() => [...numeros.keys()].map((id) => referencias.get(id)).filter(Boolean), [numeros, referencias]);
  const expandido = useMemo(() => (doc ? expandirComponentes({ bloques: datos.bloques }, new Map((data?.plantillas || []).map((p) => [p.id, p.datos]))) : null), [doc, datos, data]);
  const bloques = useMemo(() => (doc ? [] : datos.bloques.map((b, i) => ({ ...b, id: b.id ?? b.clave ?? `n${i}`, data: b.type === 'documento' ? { ...b.data, referencias: refs } : b.data }))), [doc, datos, refs]);
  useEffect(() => {
    const antes = document.activeElement;
    caja.current?.querySelector('button')?.focus();
    const tecla = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onCerrar(); } };
    document.addEventListener('keydown', tecla, true);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', tecla, true); document.body.style.overflow = ''; antes?.focus?.(); };
  }, [onCerrar]);
  return (
    <div ref={caja} role="dialog" aria-modal="true" aria-label="Vista previa" className="fixed inset-0 z-[70] flex flex-col bg-[#EEF1F6]">
      <div className="flex items-center gap-3 border-b border-[var(--aula-border)] bg-white px-3 py-2">
        <Segmented label="Tamaño" value={ancho} onChange={setAncho} options={[
          { value: 'computador', label: <span className="flex items-center gap-1.5"><Monitor className="h-4 w-4" aria-hidden="true" /><span className="max-sm:sr-only">Computador</span></span> },
          { value: 'tableta', label: <span className="flex items-center gap-1.5"><Tablet className="h-4 w-4" aria-hidden="true" /><span className="max-sm:sr-only">Tableta</span></span> },
          { value: 'movil', label: <span className="flex items-center gap-1.5"><Smartphone className="h-4 w-4" aria-hidden="true" /><span className="max-sm:sr-only">Móvil</span></span> }]} />
        <p className="hidden flex-1 truncate text-sm text-[var(--aula-muted)] md:block">Así se lee el borrador. El menú y el pie son los de su página.</p>
        <IconButton icon={X} label="Cerrar la vista previa" className="ml-auto" onClick={onCerrar} />
      </div>
      {error && <div className="p-4"><ErrorState error={error} onRetry={reload} /></div>}
      <div className="min-h-0 flex-1 p-3">
        <Marco ancho={ANCHOS[ancho]}>
          {doc ? (
            <article className="mx-auto max-w-3xl px-5 py-10" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
              <h1 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 1.4rem + 2vw, 2.7rem)', lineHeight: 1.12, letterSpacing: '-.02em', color: '#082E86' }}>{local.titulo}</h1>
              {datos.resumen && <p style={{ marginTop: 14, fontSize: '1.15rem', lineHeight: 1.6, color: '#4A5A73' }}>{datos.resumen}</p>}
              {(datos.autor || datos.revisor) && <p style={{ marginTop: 12, fontSize: '.92rem', color: '#4A5A73' }}>{[datos.autor && `Por ${datos.autor}`, datos.revisor && `Revisión científica: ${datos.revisor}`].filter(Boolean).join(' · ')}</p>}
              {datos.portada?.src && <img src={urlDeMedioPublico(datos.portada.src)} alt={datos.portada.alt} style={{ marginTop: 24, width: '100%', borderRadius: 18 }} />}
              <div style={{ marginTop: 32 }}><DocumentoStudio doc={expandido} referencias={refs} medio={urlDeMedioPublico} /></div>
              {datos.relacionados?.length > 0 && <nav className="sd-doc" style={{ marginTop: 40 }} aria-label="Sigue leyendo"><h2>Sigue leyendo</h2><ul>{datos.relacionados.filter((r) => r.url && r.titulo).map((r) => <li key={r.url}><a href={r.url}>{r.titulo}</a></li>)}</ul></nav>}
            </article>
          ) : (
            <div className="aula-root"><div className="mx-auto max-w-4xl px-5 py-8"><h1 className="text-3xl font-extrabold text-[var(--aula-primary)]">{datos.title}</h1>{datos.subtitle && <p className="mt-2 text-lg text-[var(--aula-muted)]">{datos.subtitle}</p>}<div className="mt-6"><BlockList blocks={bloques} files={archivos} /></div></div></div>
          )}
        </Marco>
      </div>
    </div>
  );
}
