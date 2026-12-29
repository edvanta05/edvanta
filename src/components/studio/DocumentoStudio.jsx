/**
 * Un documento de Edvanta Studio tal como se publica. El mismo HTML para
 * el sitio, la clase del aula y la vista previa (api/lib/estudio/html.js).
 * Los campos con formato vuelven a limpiarse aquí: segunda barrera.
 *
 *   doc          { bloques }, con los componentes ya expandidos
 *   referencias  [{ id, cita, url }] en el orden en que se citan
 *   medio        (src) => dirección del archivo
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import DOMPurify from 'dompurify';
import { mapearTextos } from '../../../api/lib/estudio/documento.js';
import { BLOQUES } from '../../../api/lib/estudio/bloques.js';
import { htmlDeDocumento } from '../../../api/lib/estudio/html.js';
import { apiUrl } from '../../config/api';
import '../../styles/studio-documento.css';

const CONFIG = {
  ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 's', 'code', 'pre', 'blockquote', 'ul', 'ol', 'li', 'hr', 'h2', 'h3', 'h4', 'h5', 'h6', 'a',
    'table', 'caption', 'thead', 'tbody', 'tr', 'th', 'td', 'sup', 'sub', 'mark', 'small', 'abbr', 'dl', 'dt', 'dd'],
  ALLOWED_ATTR: ['href', 'target', 'rel', 'start', 'scope', 'colspan', 'rowspan', 'title'], ALLOW_DATA_ATTR: false, ALLOW_ARIA_ATTR: false,
};
const direccion = (src) => (/^medio:/.test(src) ? apiUrl(`/api/contenido/medio/${src.slice(6)}`) : src);
const SIN = [];

export default function DocumentoStudio({ doc, referencias = SIN, medio = direccion, conReferencias = true, className = '' }) {
  const caja = useRef(null);
  const [formula, setFormula] = useState(null);
  const tieneFormula = (doc?.bloques || SIN).some((b) => b.tipo === 'formula');
  useEffect(() => {
    if (!tieneFormula || formula) return undefined;
    let vivo = true;
    import('../../../api/lib/estudio/formula.js').then((m) => { if (vivo) setFormula(() => m.formulaMathML); }).catch(() => {});
    return () => { vivo = false; };
  }, [tieneFormula, formula]);

  const html = useMemo(() => {
    const limpio = mapearTextos({ bloques: (doc?.bloques || SIN).filter((b) => BLOQUES[b?.tipo]) }, (t, info) => (info.html ? DOMPurify.sanitize(t, CONFIG) : t));
    return htmlDeDocumento(limpio, { medio, referencias, conReferencias, ...(formula ? { formula } : {}) });
  }, [doc, referencias, medio, conReferencias, formula]);

  // Al imprimir se abren las respuestas y transcripciones; después vuelven a como estaban.
  useEffect(() => {
    let abiertos = [];
    const abrir = () => { abiertos = [...(caja.current?.querySelectorAll('details:not([open])') || [])]; abiertos.forEach((d) => { d.open = true; }); };
    const cerrar = () => { abiertos.forEach((d) => { d.open = false; }); abiertos = []; };
    window.addEventListener('beforeprint', abrir); window.addEventListener('afterprint', cerrar);
    return () => { window.removeEventListener('beforeprint', abrir); window.removeEventListener('afterprint', cerrar); };
  }, []);

  // eslint-disable-next-line react/no-danger
  return <div ref={caja} className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
