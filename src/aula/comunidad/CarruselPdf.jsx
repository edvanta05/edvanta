/**
 * Un PDF del muro, como en una red social: se ve dentro de la
 * publicación y se pasa de página con las flechas o deslizando el dedo.
 * pdf.js se carga solo cuando la publicación se acerca a la pantalla.
 * «Pantalla completa» abre el visor del aula en otra pestaña, donde la
 * API vuelve a verificar el permiso. Si el PDF no se puede dibujar,
 * queda la tarjeta con el nombre, la descarga y el visor.
 */
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, FileText, Maximize2 } from 'lucide-react';
import { fileUrl } from '../api';
import { fmtBytes } from '../labels';
import { cargarPdfJs, OPCIONES_DOCUMENTO } from '../../lib/pdfjs';

/** Desplazamiento horizontal mínimo, en píxeles, para que deslizar cambie de página. */
const DESLIZAR = 40;
/** Alto máximo del documento en el muro: en pantallas anchas no ocupa toda la vista. */
const ALTO_MAXIMO = 680;
/** Las páginas muy altas no pasan de una vez y media el ancho. */
const MAS_ALTA = 1.5;

export default function CarruselPdf({ doc, alAbrir }) {
  const caja = useRef(null);
  const lienzo = useRef(null);
  const dibujo = useRef(null);
  const toque = useRef(null);
  const abierto = useRef(false);
  const [cerca, setCerca] = useState(false);
  const [pdf, setPdf] = useState(null);
  const [pagina, setPagina] = useState(1);
  const [ancho, setAncho] = useState(0);
  const [proporcion, setProporcion] = useState(null);
  const [falla, setFalla] = useState(false);

  // Solo se carga cuando la publicación está por aparecer.
  useEffect(() => {
    const el = caja.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setCerca(true); return undefined; }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setCerca(true); obs.disconnect(); } }, { rootMargin: '600px 0px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!cerca) return undefined;
    let vivo = true;
    let tarea = null;
    cargarPdfJs()
      .then((lib) => {
        if (!vivo) return null;
        tarea = lib.getDocument({ url: fileUrl(doc.fileId), withCredentials: true, ...OPCIONES_DOCUMENTO });
        return tarea.promise;
      })
      .then(async (cargado) => {
        if (!vivo || !cargado) return;
        const primera = (await cargado.getPage(1)).getViewport({ scale: 1 });
        if (!vivo) return;
        setProporcion(primera.height / primera.width);
        setPdf(cargado);
      })
      .catch(() => { if (vivo) setFalla(true); });
    return () => { vivo = false; tarea?.destroy(); };
  }, [cerca, doc.fileId]);

  useEffect(() => {
    const el = caja.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const obs = new ResizeObserver(([e]) => setAncho(Math.floor(e.contentRect.width)));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!pdf || !ancho) return undefined;
    let cancelado = false;
    (async () => {
      const pag = await pdf.getPage(pagina);
      if (cancelado) return;
      const base = pag.getViewport({ scale: 1 });
      const escala = Math.min(ancho / base.width, Math.min(ancho * MAS_ALTA, ALTO_MAXIMO) / base.height);
      const vista = pag.getViewport({ scale: escala });
      const ratio = window.devicePixelRatio || 1;
      const c = lienzo.current;
      if (!c) return;
      dibujo.current?.cancel();
      c.width = Math.floor(vista.width * ratio);
      c.height = Math.floor(vista.height * ratio);
      c.style.width = `${Math.floor(vista.width)}px`;
      c.style.height = `${Math.floor(vista.height)}px`;
      const tarea = pag.render({ canvas: c, viewport: vista, transform: ratio !== 1 ? [ratio, 0, 0, ratio, 0, 0] : undefined });
      dibujo.current = tarea;
      await tarea.promise.catch((e) => { if (e?.name !== 'RenderingCancelledException') throw e; });
    })().catch(() => { if (!cancelado) setFalla(true); });
    return () => { cancelado = true; };
  }, [pdf, pagina, ancho]);

  const total = pdf?.numPages || 0;
  const ir = (n) => {
    if (!total) return;
    setPagina(Math.min(total, Math.max(1, n)));
    if (!abierto.current) { abierto.current = true; alAbrir?.(); }
  };
  const visor = `/aula/visor/${encodeURIComponent(doc.fileId)}?modo=presentacion`;
  const pie = (
    <div className="rs-pdfp">
      <FileText className="i" aria-hidden="true" />
      <span><b>{doc.nombre}</b><small>{total ? `${total} ${total === 1 ? 'página' : 'páginas'} · ` : 'PDF · '}{fmtBytes(doc.tamano)}</small></span>
      <a className="rs-ib" href={fileUrl(doc.fileId, { download: true })} onClick={alAbrir} aria-label={`Descargar ${doc.nombre}`} title="Descargar"><Download className="i" aria-hidden="true" /></a>
      <a className="rs-ib" href={visor} target="_blank" rel="noopener" onClick={alAbrir} aria-label={`Ver ${doc.nombre} en pantalla completa`} title="Pantalla completa"><Maximize2 className="i" aria-hidden="true" /></a>
    </div>
  );

  if (falla) return <div className="rs-pdf rs-pdf-sin" ref={caja}>{pie}</div>;
  return (
    <div className="rs-pdf" ref={caja}>
      <div
        className="rs-pdfv" role="group" aria-roledescription="carrusel" aria-label={doc.nombre}
        style={ancho ? { height: Math.round(Math.min(ancho * Math.min(proporcion || 0.75, MAS_ALTA), ALTO_MAXIMO)) } : { aspectRatio: '4 / 3' }}
        tabIndex={total > 1 ? 0 : undefined}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); ir(pagina + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); ir(pagina - 1); } }}
        onTouchStart={(e) => { toque.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (toque.current === null) return;
          const dx = e.changedTouches[0].clientX - toque.current;
          toque.current = null;
          if (Math.abs(dx) > DESLIZAR) ir(pagina + (dx < 0 ? 1 : -1));
        }}
      >
        {!pdf && <span className="rs-pdfc" role="status"><span className="sr-only">Cargando el documento</span></span>}
        <canvas ref={lienzo} aria-hidden="true" />
        {total > 1 && (
          <>
            <span className="rs-pdfn" aria-live="polite">{pagina} / {total}</span>
            {pagina > 1 && <button type="button" className="rs-pdfa ant" onClick={() => ir(pagina - 1)} aria-label="Página anterior"><ChevronLeft aria-hidden="true" /></button>}
            {pagina < total && <button type="button" className="rs-pdfa sig" onClick={() => ir(pagina + 1)} aria-label="Página siguiente"><ChevronRight aria-hidden="true" /></button>}
            <span className="rs-pdfb" aria-hidden="true"><i style={{ width: `${(pagina / total) * 100}%` }} /></span>
          </>
        )}
      </div>
      {pie}
    </div>
  );
}
