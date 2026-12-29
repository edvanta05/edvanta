/** Lo que comparten el banco de preguntas, las evaluaciones y las actividades en Studio. */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../aula/ui/Button';
import { ConfirmDialog } from '../../aula/ui/Dialog';
import { TextInput } from '../../aula/ui/Form';
import { RichText } from '../../aula/ui/RichText';
import { RichTextField } from '../../aula/ui/RichTextField';

export const DIFICULTAD = [{ value: 'basica', label: 'Básica' }, { value: 'media', label: 'Media' }, { value: 'alta', label: 'Alta' }];
export const BLOOM = [['recordar', 'Recordar'], ['comprender', 'Comprender'], ['aplicar', 'Aplicar'], ['analizar', 'Analizar'], ['evaluar', 'Evaluar'], ['crear', 'Crear']].map(([value, label]) => ({ value, label }));
export const nombreDe = (lista, v) => lista.find((x) => x.value === v)?.label || '';

/** Abre y cierra un editor dentro de la misma dirección, sin perder los filtros de la lista. */
export function useAbierto(...claves) {
  const [params] = useSearchParams();
  const ir = useNavigate();
  const abrir = useCallback((cambios, { reemplazar = false } = {}) => {
    const q = new URLSearchParams(window.location.search);
    claves.forEach((k) => q.delete(k));
    Object.entries(cambios || {}).forEach(([k, v]) => q.set(k, v));
    ir({ search: q.toString() }, { replace: reemplazar });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ir]);
  return { de: (k) => params.get(k), abrir };
}

/** Formulario con guardado explícito: avisa antes de perder lo escrito. */
export function useFormulario(inicial) {
  const [antes, setAntes] = useState(inicial);
  const [f, setF] = useState(inicial);
  const sucio = useMemo(() => JSON.stringify(f) !== JSON.stringify(antes), [f, antes]);
  useEffect(() => {
    if (!sucio) return undefined;
    const avisar = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', avisar);
    return () => window.removeEventListener('beforeunload', avisar);
  }, [sucio]);
  const poner = (k) => (e) => setF((x) => ({ ...x, [k]: e?.target ? e.target.value : e }));
  return { f, setF, poner, sucio, asentar: (nuevo) => { setAntes(nuevo); setF(nuevo); } };
}

/** Barra superior de un editor: volver, título, estado y acciones. */
export function BarraDeEditor({ titulo, volver, onVolver, sucio, guardar, ocupado, soloLectura, children, detalle }) {
  const [salir, setSalir] = useState(false);
  return (
    <>
      <div className="sticky top-16 z-20 -mx-4 mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-[var(--aula-border)] bg-white px-4 py-3 sm:-mx-6 sm:px-6">
        <Button variant="ghost" size="sm" icon={ArrowLeft} onClick={() => (sucio ? setSalir(true) : onVolver())}>{volver}</Button>
        <div className="min-w-0 flex-1 basis-48"><h1 className="truncate text-lg font-bold">{titulo}</h1><p className="text-xs text-[var(--aula-muted)]" aria-live="polite">{sucio ? 'Hay cambios sin guardar' : detalle}</p></div>
        <div className="flex flex-wrap items-center gap-2">{children}{!soloLectura && <Button loading={ocupado} disabled={!sucio} onClick={guardar}>Guardar</Button>}</div>
      </div>
      <ConfirmDialog open={salir} onClose={() => setSalir(false)} onConfirm={onVolver} title="Salir sin guardar" description="Se pierde lo que cambiaste desde la última vez que guardaste." confirmLabel="Salir sin guardar" tone="danger" />
    </>
  );
}

export const entero = (v, max) => { const n = String(v).replace(/\D/g, ''); return n === '' ? '' : String(Math.min(Number(n), max)); };
export const decimal = (v) => String(v).replace(/[^\d.,]/g, '');
export const aNumero = (v) => Number(String(v).replace(',', '.'));
export const conComa = (n) => (n === null || n === undefined ? '' : String(n).replace('.', ','));

/** Número con coma: el texto se conserva mientras se escribe y afuera sale siempre un número. */
export function Decimal({ value, onChange, ...resto }) {
  const [texto, setTexto] = useState(conComa(value));
  const n = aNumero(texto || 0);
  // Cambió desde afuera (repartir puntos, deshacer): se muestra lo nuevo.
  useEffect(() => { if (Number(value || 0) !== n) setTexto(conComa(value)); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [value]);
  return <TextInput inputMode="decimal" maxLength={8} value={texto} onChange={(e) => { const t = decimal(e.target.value); setTexto(t); onChange(Number.isFinite(aNumero(t || 0)) ? aNumero(t || 0) : 0); }} {...resto} />;
}

/** Texto enriquecido que, sin permiso de editar, solo se lee. */
export function Rico({ soloLectura, ...p }) {
  if (!soloLectura) return <RichTextField {...p} />;
  return <div><p className="mb-1.5 text-sm font-semibold">{p.label}</p>{p.value ? <RichText html={p.value} /> : <p className="text-sm text-[var(--aula-muted)]">Vacío.</p>}</div>;
}
