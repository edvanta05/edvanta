/** Lista de diferencias legibles: qué bloque cambió, antes y después. */
import { useMemo, useState } from 'react';
import { BLOQUES } from '../../../api/lib/estudio/bloques.js';
import { BLOCK_META } from '../../aula/blocks/meta';
import { Button } from '../../aula/ui/Button';
import { legible, porPalabras } from './diferencia';
import { useCitas } from './citas';

const CLASE = { agregado: 'Agregado', cambiado: 'Cambiado', quitado: 'Quitado' };
const nombre = (ruta, formato, datos) => {
  const m = /^(bloques|secciones)\.(\d+)/.exec(ruta || '');
  if (!m) return { titulo: 'Título', title: 'Título', subtitle: 'Subtítulo', resumen: 'Resumen' }[ruta] || (formato === 'ficha' ? 'Texto de la página' : ruta.split('.')[0].replace(/^./, (c) => c.toUpperCase()));
  const x = datos?.[m[1]]?.[Number(m[2])];
  return m[1] === 'secciones' ? `Sección ${Number(m[2]) + 1}${x?.titulo ? `: ${x.titulo}` : ''}` : `Bloque ${Number(m[2]) + 1} · ${BLOQUES[x?.tipo]?.etiqueta || BLOCK_META[x?.type]?.label || 'Contenido'}`;
};
/** Lo que cambió sin ser texto: orden, bloques nuevos o quitados, imágenes, opciones. */
export function otrosCambios(a, b) {
  const A = a?.bloques; const B = b?.bloques; const notas = [];
  if (!Array.isArray(A) || !Array.isArray(B)) return notas;
  const k = (x) => x.id ?? x.clave; const ia = A.map(k).filter((x) => B.some((y) => k(y) === x)); const ib = B.map(k).filter((x) => A.some((y) => k(y) === x));
  const nuevos = B.length - ib.length; const menos = A.length - ia.length;
  if (nuevos) notas.push(nuevos === 1 ? '1 bloque nuevo' : `${nuevos} bloques nuevos`);
  if (menos) notas.push(menos === 1 ? '1 bloque quitado' : `${menos} bloques quitados`);
  if (ia.join() !== ib.join()) notas.push('cambió el orden de los bloques');
  if (JSON.stringify(a.portada ?? null) !== JSON.stringify(b.portada ?? null)) notas.push('cambió la portada');
  return notas;
}

export default function Cambios({ cambios, formato, datosA, datosB, vacio = 'Los textos son iguales.' }) {
  const { numeros } = useCitas();
  const [hasta, setHasta] = useState(30);
  const notas = useMemo(() => otrosCambios(datosA, datosB), [datosA, datosB]);
  if (!cambios.length && !notas.length) return <p className="text-sm text-[var(--aula-muted)]">{JSON.stringify(datosA) === JSON.stringify(datosB) ? 'No hay diferencias en el contenido.' : `${vacio} Cambiaron ajustes que no son texto (imágenes, enlaces u opciones).`}</p>;
  return (
    <div className="flex flex-col gap-4">
      {notas.length > 0 && <p className="text-sm font-semibold">{notas.join(', ').replace(/^./, (c) => c.toUpperCase())}.</p>}
      {cambios.slice(0, hasta).map((c) => (
        <section key={`${c.clase}${c.ruta}`} className="border-t border-[var(--aula-border)] pt-3">
          <p className="mb-1 flex flex-wrap justify-between gap-2 text-xs font-bold text-[var(--aula-muted)]"><span>{nombre(c.ruta, formato, c.clase === 'quitado' ? datosA : datosB)}</span><span>{CLASE[c.clase]}</span></p>
          <p className="dif whitespace-pre-wrap break-words text-sm leading-relaxed">
            {c.clase === 'agregado' ? <ins>{legible(c.despues, numeros)}</ins> : c.clase === 'quitado' ? <del>{legible(c.antes, numeros)}</del>
              : porPalabras(legible(c.antes, numeros), legible(c.despues, numeros)).map((p, i) => (p.t === 'mas' ? <ins key={i}>{p.texto}</ins> : p.t === 'menos' ? <del key={i}>{p.texto}</del> : <span key={i}>{p.texto}</span>))}
          </p>
        </section>
      ))}
      {cambios.length > hasta && <Button size="sm" variant="secondary" onClick={() => setHasta((n) => n + 50)}>Ver más cambios ({cambios.length - hasta})</Button>}
    </div>
  );
}
