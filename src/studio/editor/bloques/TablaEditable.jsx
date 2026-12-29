/** Tabla del bloque «Tabla»: encabezados y filas juntos. Se puede pegar desde Excel o Sheets. */
import { memo } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Columns3, Plus, Trash2 } from 'lucide-react';
import { ActionMenu } from '../../../aula/ui/Menu';
import { Button } from '../../../aula/ui/Button';
import CampoRico from '../CampoRico';

const MAX_COLUMNAS = 10; const MAX_FILAS = 80;
const Celda = memo(({ valor, etiqueta, max, poner, i, j, pegar, soloLectura }) => (
  <CampoRico plano filas={1} variante="celda" sinEtiqueta etiqueta={etiqueta} valor={valor} max={max} soloLectura={soloLectura} onChange={(v) => poner(i, j, v)} onPegarTexto={(t) => pegar(i, j, t)} />
), (a, b) => a.valor === b.valor && a.etiqueta === b.etiqueta && a.soloLectura === b.soloLectura);

const mover = (l, a, b) => { const n = [...l]; const [x] = n.splice(a, 1); n.splice(b, 0, x); return n; };
const intercalar = (l, i, x) => [...l.slice(0, i), x, ...l.slice(i)];

export default function TablaEditable({ datos, onDatos, soloLectura, error }) {
  const columnas = datos.columnas.length ? datos.columnas : ['', ''];
  const n = columnas.length;
  const filas = datos.filas.map((f) => Array.from({ length: n }, (_, k) => f[k] ?? ''));
  // onDatos recibe una función: varias celdas pueden cambiar seguidas.
  const cambiar = (fn) => onDatos((d) => { const c = d.columnas.length ? d.columnas : ['', '']; return { ...d, ...fn(c, d.filas.map((f) => Array.from({ length: c.length }, (_, k) => f[k] ?? ''))) }; });
  const poner = (i, j, v) => cambiar((c, fs) => (i < 0 ? { columnas: c.map((x, k) => (k === j ? v : x)), filas: fs } : { filas: fs.map((f, k) => (k === i ? f.map((x, h) => (h === j ? v : x)) : f)) }));
  const pegar = (i, j, texto) => {
    if (!/[\t\n]/.test(texto.trim())) return false;
    const m = texto.replace(/\r/g, '').replace(/\n+$/, '').split('\n').map((l) => l.split('\t').map((t) => t.trim()));
    cambiar((c0, f0) => {
      const ancho = Math.min(MAX_COLUMNAS, Math.max(c0.length, j + Math.max(...m.map((f) => f.length))));
      const todo = [c0, ...f0].map((f) => Array.from({ length: ancho }, (_, k) => f[k] ?? ''));
      m.forEach((f, a) => { const y = i + 1 + a; if (y > MAX_FILAS) return; while (todo.length <= y) todo.push(Array(ancho).fill('')); f.forEach((t, b) => { if (j + b < ancho) todo[y][j + b] = t.slice(0, y === 0 ? 160 : 1500); }); });
      return { columnas: todo[0], filas: todo.slice(1) };
    });
    return true;
  };
  return (
    <div className="ed-campo">
      <div className={`ed-tabla ${error ? 'border-[var(--aula-danger)]' : ''}`}>
        <table>
          <thead>
            <tr>
              {columnas.map((c, j) => (
                <th key={j} scope="col">
                  <div className="flex items-start">
                    <div className="min-w-0 flex-1"><Celda valor={c} etiqueta={`Encabezado de la columna ${j + 1}`} max={160} i={-1} j={j} poner={poner} pegar={pegar} soloLectura={soloLectura} /></div>
                    {!soloLectura && <ActionMenu size="sm" icon={Columns3} label={`Acciones de la columna ${j + 1}`} align={j > 1 ? 'right' : 'left'} items={[
                      { label: 'Insertar una columna a la derecha', icon: Plus, disabled: n >= MAX_COLUMNAS, onSelect: () => cambiar((x, f) => ({ columnas: intercalar(x, j + 1, ''), filas: f.map((r) => intercalar(r, j + 1, '')) })) },
                      { label: 'Mover a la izquierda', icon: ArrowLeft, disabled: j === 0, onSelect: () => cambiar((x, f) => ({ columnas: mover(x, j, j - 1), filas: f.map((r) => mover(r, j, j - 1)) })) },
                      { label: 'Mover a la derecha', icon: ArrowRight, disabled: j === n - 1, onSelect: () => cambiar((x, f) => ({ columnas: mover(x, j, j + 1), filas: f.map((r) => mover(r, j, j + 1)) })) },
                      'separator', { label: 'Eliminar la columna', icon: Trash2, tone: 'danger', disabled: n <= 2, onSelect: () => cambiar((x, f) => ({ columnas: x.filter((_, k) => k !== j), filas: f.map((r) => r.filter((_, k) => k !== j)) })) }]} />}
                  </div>
                </th>
              ))}
              {!soloLectura && <th className="ed-mando"><span className="sr-only">Acciones de la fila</span></th>}
            </tr>
          </thead>
          <tbody>
            {filas.map((f, i) => (
              <tr key={i}>
                {f.map((c, j) => <td key={j}><Celda valor={c} etiqueta={`Fila ${i + 1}, ${columnas[j] || `columna ${j + 1}`}`} max={1500} i={i} j={j} poner={poner} pegar={pegar} soloLectura={soloLectura} /></td>)}
                {!soloLectura && (
                  <td className="ed-mando"><ActionMenu size="sm" label={`Acciones de la fila ${i + 1}`} items={[
                    { label: 'Insertar una fila debajo', icon: Plus, disabled: filas.length >= MAX_FILAS, onSelect: () => cambiar((x, fs) => ({ filas: intercalar(fs, i + 1, x.map(() => '')) })) },
                    { label: 'Subir la fila', icon: ArrowUp, disabled: i === 0, onSelect: () => cambiar((x, fs) => ({ filas: mover(fs, i, i - 1) })) },
                    { label: 'Bajar la fila', icon: ArrowDown, disabled: i === filas.length - 1, onSelect: () => cambiar((x, fs) => ({ filas: mover(fs, i, i + 1) })) },
                    'separator', { label: 'Eliminar la fila', icon: Trash2, tone: 'danger', disabled: filas.length <= 1, onSelect: () => cambiar((x, fs) => ({ filas: fs.filter((_, k) => k !== i) })) }]} /></td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!soloLectura && (
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="ghost" icon={Plus} disabled={filas.length >= MAX_FILAS} onClick={() => cambiar((c, f) => ({ filas: [...f, c.map(() => '')] }))}>Agregar fila</Button>
          <Button size="sm" variant="ghost" icon={Plus} disabled={n >= MAX_COLUMNAS} onClick={() => cambiar((c, f) => ({ columnas: [...c, ''], filas: f.map((r) => [...r, '']) }))}>Agregar columna</Button>
          <span className="text-xs text-[var(--aula-muted)]">También puedes pegar celdas de Excel o Sheets.</span>
        </div>
      )}
      {error && <p role="alert" className="ed-error">{error}</p>}
    </div>
  );
}
