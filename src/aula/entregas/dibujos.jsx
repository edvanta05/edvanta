/**
 * Los dibujos de los botones de entrega: una hoja PDF, un cuaderno y una
 * ventana con un enlace. Parecen el objeto real para que el botón se
 * entienda antes de leerlo. Son decorativos: el nombre lo da el texto.
 */
import { useEffect, useId, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { cargarPdfJs, OPCIONES_DOCUMENTO } from '../../lib/pdfjs';
import { fileUrl } from '../api';

const Hoja = ({ id, children }) => (
  <>
    <defs>
      <linearGradient id={`${id}p`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#e9edf2" /></linearGradient>
      <linearGradient id={`${id}d`} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#fdfdfe" /><stop offset="1" stopColor="#c3ccd8" /></linearGradient>
    </defs>
    <ellipse cx="49" cy="113" rx="34" ry="4" fill="#152d60" opacity=".14" />
    <path d="M16 10a5 5 0 0 1 5-5h41l22 22v78a5 5 0 0 1-5 5H21a5 5 0 0 1-5-5z" fill={`url(#${id}p)`} stroke="#b7c1ce" />
    <path d="M62 5v17a5 5 0 0 0 5 5h17z" fill={`url(#${id}d)`} stroke="#b7c1ce" strokeLinejoin="round" />
    {children}
  </>
);

const TIPOS = { pdf: ['PDF', '#c8202f'], docx: ['DOC', '#2456a6'], doc: ['DOC', '#2456a6'], xlsx: ['XLS', '#1d7044'], pptx: ['PPT', '#c4481c'] };

/** Una hoja con la banda de su formato. */
export function DibujoArchivo({ extension = 'pdf', className = 'ac-dj' }) {
  const id = useId().replace(/:/g, '');
  const [nombre, color] = TIPOS[extension] || [String(extension || 'ARCH').slice(0, 4).toUpperCase(), '#1f666c'];
  return (
    <svg className={className} viewBox="0 0 100 120" aria-hidden="true">
      <Hoja id={id}>
        <path d="M27 24h24M27 33h30M27 42h46M27 51h46M27 89h46M27 98h32" stroke="#bcc6d2" strokeWidth="3" strokeLinecap="round" />
        <rect x="6" y="58" width="66" height="25" rx="4" fill={color} />
        <text x="39" y="76.5" textAnchor="middle" fill="#fff" fontFamily="Inter,Arial,sans-serif" fontWeight="800" fontSize="18" letterSpacing=".5">{nombre}</text>
      </Hoja>
    </svg>
  );
}

/** Un cuaderno a medio escribir, con su lápiz. */
export function DibujoEscribir() {
  const id = useId().replace(/:/g, '');
  return (
    <svg className="ac-dj" viewBox="0 0 100 120" aria-hidden="true">
      <Hoja id={id}>
        <path d="M27 38h46M27 51h46M27 64h46M27 77h46M27 90h46" stroke="#cfd7e0" strokeWidth="1.5" />
        <path d="M28 35c3-5 5 3 8-1s5 3 9-1 5 2 9 0 6 1 10-1M28 48c4-5 5 3 9-1s6 3 9-1 6 2 12-1M28 61c3-5 6 3 9-1s5 2 8 0" fill="none" stroke="#152d60" strokeWidth="2.2" strokeLinecap="round" />
      </Hoja>
      <g transform="translate(47 66) rotate(-45)">
        <path d="M0 0l12-6v12z" fill="#f1d3a8" /><path d="M0 0l5-2.5v5z" fill="#26324a" />
        <path d="M12-6h37v4H12z" fill="#f7c94b" /><path d="M12-2h37v4H12z" fill="#eeb325" /><path d="M12 2h37v4H12z" fill="#d6961a" />
        <path d="M49-6h6V6h-6z" fill="#aab4c0" /><path d="M55-6h4a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-4z" fill="#e58a96" />
      </g>
    </svg>
  );
}

/** Una ventana del navegador con la dirección a la vista. */
export function DibujoEnlace() {
  return (
    <svg className="ac-dj" viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="60" cy="108" rx="46" ry="4" fill="#152d60" opacity=".14" />
      <rect x="6" y="18" width="108" height="86" rx="8" fill="#fff" stroke="#b7c1ce" />
      <path d="M6 26a8 8 0 0 1 8-8h92a8 8 0 0 1 8 8v20H6z" fill="#dfe5ec" />
      <circle cx="16" cy="25" r="2.6" fill="#e2635c" /><circle cx="24" cy="25" r="2.6" fill="#edb73e" /><circle cx="32" cy="25" r="2.6" fill="#53b060" />
      <rect x="12" y="31" width="96" height="11" rx="5.5" fill="#fff" />
      <text x="18" y="39.3" fill="#152d60" fontFamily="Inter,Arial,sans-serif" fontWeight="600" fontSize="7.5">https://drive…</text>
      <g fill="none" strokeLinecap="round" strokeWidth="7" transform="rotate(-40 60 75)">
        <rect x="32" y="66" width="32" height="18" rx="9" stroke="#1f666c" /><rect x="56" y="66" width="32" height="18" rx="9" stroke="#152d60" /><path d="M41 84h14a9 9 0 0 0 9-9" stroke="#1f666c" />
      </g>
    </svg>
  );
}

/**
 * La primera página del PDF que la persona subió, para que confirme de un
 * vistazo que es el correcto. Si no se puede dibujar, queda la hoja.
 */
const MAX_VISTA = 12 * 1024 * 1024;
export function MiniaturaPdf({ archivo }) {
  const lienzo = useRef(null);
  const [lista, setLista] = useState(false);
  const extension = archivo.extension || /\.([a-z0-9]+)$/i.exec(archivo.name || '')?.[1]?.toLowerCase();
  const sePuede = extension === 'pdf' && !(archivo.size > MAX_VISTA);
  useEffect(() => {
    if (!sePuede) return undefined;
    let vivo = true;
    let tarea;
    setLista(false);
    (async () => {
      const pdfjs = await cargarPdfJs();
      if (!vivo) return;
      tarea = pdfjs.getDocument({ url: fileUrl(archivo.id), withCredentials: true, ...OPCIONES_DOCUMENTO });
      const pagina = await (await tarea.promise).getPage(1);
      const c = lienzo.current;
      if (!vivo || !c) return;
      const viewport = pagina.getViewport({ scale: 260 / pagina.getViewport({ scale: 1 }).width });
      c.width = Math.round(viewport.width);
      c.height = Math.round(viewport.height);
      await pagina.render({ canvasContext: c.getContext('2d', { alpha: false }), viewport, intent: 'print' }).promise;
      if (vivo) setLista(true);
    })().catch(() => {});
    return () => { vivo = false; tarea?.destroy(); };
  }, [archivo.id, sePuede]);
  return (
    <span className="ac-mi">
      {!lista && <DibujoArchivo extension={extension} />}
      <i><Check aria-hidden="true" /></i>
      {sePuede && <canvas ref={lienzo} hidden={!lista} aria-hidden="true" />}
    </span>
  );
}
