/** Las fuentes del contenido abierto, en el orden en que se leen y con lo que les falta. */
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { idsCitados, numerosEn } from '../../../../api/lib/estudio/citas.js';
import { fuentesSinCitar } from '../../../../api/lib/estudio/citas-de-clase.js';
import { textosDeDocumento } from '../../../../api/lib/estudio/documento.js';
import { textosCitables } from '../../../../api/lib/estudio/monografia.js';
import { Alert } from '../../../aula/ui/States';
import { idsDe, useCitas } from '../citas';
import { EnlaceFuente, FichaRef } from '../../referencias/piezas';

const Enlace = ({ id }) => <Link to={`/studio/referencias?ver=${id}`} className="font-bold text-[var(--studio-morado)] hover:underline">Ficha</Link>;
const intentar = (f, si) => { try { return f(); } catch { return si; } };

function Avisos({ refs, faltan }) {
  const n = (e) => refs.filter((r) => r.estado === e).length;
  const mal = n('retractada') + n('no_encontrada'); const pendientes = n('pendiente');
  if (!mal && !pendientes && !faltan) return null;
  return (
    <Alert tone={mal || faltan ? 'danger' : 'warning'} className="mb-4">
      {[mal && `${mal} ${mal === 1 ? 'fuente fue retractada o no se encontró' : 'fuentes fueron retractadas o no se encontraron'}.`, faltan && `${faltan} ${faltan === 1 ? 'cita apunta' : 'citas apuntan'} a una referencia que no existe.`, pendientes && `${pendientes} ${pendientes === 1 ? 'fuente está' : 'fuentes están'} sin verificar.`].filter(Boolean).join(' ')}
    </Alert>
  );
}
const Lista = ({ titulo, children }) => <section className="mb-5"><h3 className="mb-1 text-sm font-bold">{titulo}</h3><ol className="flex flex-col">{children}</ol></section>;
const fila = 'border-b border-[var(--aula-border)] py-3 last:border-0';

/** Listas con número propio: la monografía y las clases con experiencia. */
function Escritas({ titulo, lista, sinCitar, referencias }) {
  return (
    <Lista titulo={titulo}>
      {lista.map((r, i) => {
        const ref = referencias.get(r.refId);
        return (
          <li key={i} className={fila}>
            {ref ? <FichaRef refe={ref} numero={i + 1}><Enlace id={ref.id} /></FichaRef> : <><p className="break-words text-sm leading-relaxed"><strong className="mr-1.5 tabular-nums">{i + 1}.</strong>{r.texto}</p><p className="mt-1 flex flex-wrap gap-3 text-xs text-[var(--aula-muted)]"><span>Escrita en este contenido, sin ficha en la biblioteca</span><EnlaceFuente url={/^https?:/i.test(r.url || '') ? r.url : null} /></p></>}
            {sinCitar.includes(i + 1) && <p className="mt-1 text-xs font-semibold text-[var(--aula-warning)]">El texto no la cita.</p>}
          </li>
        );
      })}
    </Lista>
  );
}

export default function PanelReferencias({ contenido, datos }) {
  const { referencias } = useCitas();
  const { formato } = contenido;
  const ids = useMemo(() => idsDe(formato, datos), [formato, datos]);
  const citadas = useMemo(() => (formato === 'documento' ? new Set(intentar(() => idsCitados(textosDeDocumento(datos).map((t) => t.texto)), [])) : new Set(ids)), [formato, datos, ids]);
  const refs = ids.map((id) => referencias.get(id)).filter(Boolean);
  // Pasado un momento, la que no llegó es que no existe.
  const sinFicha = ids.length - refs.length;
  const [tarde, setTarde] = useState(false);
  useEffect(() => { setTarde(false); if (!sinFicha) return undefined; const t = setTimeout(() => setTarde(true), 5000); return () => clearTimeout(t); }, [sinFicha]);

  const listas = useMemo(() => {
    if (formato === 'monografia') {
      const total = datos.referencias?.length || 0; const vistas = new Set(intentar(() => textosCitables(datos).flatMap(numerosEn), []));
      return total ? [{ titulo: 'Referencias', lista: datos.referencias, sinCitar: Array.from({ length: total }, (_x, i) => i + 1).filter((n) => !vistas.has(n)) }] : [];
    }
    if (formato !== 'clase') return [];
    return (datos.bloques || []).filter((b) => b.type === 'experiencia' && b.data?.referencias?.length).map((b) => ({ titulo: 'Referencias de la clase', lista: b.data.referencias.map((r) => ({ texto: r.cita, url: r.url })), sinCitar: intentar(() => fuentesSinCitar(b.data), []) }));
  }, [formato, datos]);

  const enOrden = formato === 'monografia' ? [] : ids;
  const enTexto = enOrden.filter((id) => citadas.has(id)); const aparte = enOrden.filter((id) => !citadas.has(id));
  const item = (id, numero) => { const r = referencias.get(id); return <li key={id} className={fila}>{r ? <FichaRef refe={r} numero={numero}><Enlace id={r.vigenteId || id} /></FichaRef> : <p className="text-sm text-[var(--aula-muted)]">{numero}. {tarde ? 'No se encontró en la biblioteca. Quita la cita o reemplázala.' : 'Cargando la referencia…'}</p>}</li>; };
  if (!enOrden.length && !listas.length) return <p className="text-sm leading-relaxed text-[var(--aula-muted)]">{formato === 'monografia' ? 'Esta monografía no tiene referencias.' : 'Este contenido no cita ninguna fuente. Usa «Citar» en la barra del texto: el número se pone solo.'}</p>;
  return (
    <div>
      <Avisos refs={refs} faltan={tarde ? sinFicha : 0} />
      {enTexto.length > 0 && <Lista titulo="Citadas, en el orden en que se leen">{enTexto.map((id) => item(id, ids.indexOf(id) + 1))}</Lista>}
      {aparte.length > 0 && <Lista titulo="En la bibliografía, sin cita en el texto">{aparte.map((id) => item(id, ids.indexOf(id) + 1))}</Lista>}
      {listas.map((l, i) => <Escritas key={i} {...l} referencias={referencias} />)}
      <Link to="/studio/referencias" className="text-sm font-bold text-[var(--studio-morado)] hover:underline">Abrir la biblioteca de referencias</Link>
    </div>
  );
}
