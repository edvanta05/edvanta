/**
 * Carga la clase (GET /docs/clases/:id), decide con qué documento abre el
 * editor y lo monta. En el celular abre en modo lectura.
 *
 * Con qué documento se abre (CONTRATO.md, punto 4.4):
 * - el documento guardado por Docs, si los bloques no cambiaron fuera;
 * - si cambiaron fuera (editor clásico del Aula), se arma desde los bloques;
 * - si además el borrador de Docs no había pasado a la plataforma, se
 *   pregunta cuál conservar.
 */
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, FileWarning } from 'lucide-react';
import { Button } from '../../aula/ui/Button';
import { ErrorState } from '../../aula/ui/States';
import { ToastProvider } from '../../aula/ui/Toast';
import { leerClase } from '../api';
import { ruta } from '../base';
import { useTitulo } from '../piezas';
import { bloquesADocumento } from './conversion';
import { esquemaDeClase } from './esquema';
import Editor from './Editor';
import './editor.css';

function useMovil() {
  const consulta = '(max-width: 767px)';
  const [movil, setMovil] = useState(() => typeof window !== 'undefined' && window.matchMedia?.(consulta).matches);
  useEffect(() => {
    const mq = window.matchMedia?.(consulta);
    if (!mq) return undefined;
    const cambio = () => setMovil(mq.matches);
    mq.addEventListener?.('change', cambio);
    return () => mq.removeEventListener?.('change', cambio);
  }, []);
  return movil;
}

/** El documento guardado, si es válido para el esquema actual. */
function documentoValido(json) {
  if (!json || typeof json !== 'object' || json.type !== 'doc') return null;
  try {
    const nodo = esquemaDeClase().nodeFromJSON(json);
    nodo.check();
    return json;
  } catch {
    return null;
  }
}

function Eleccion({ datos, onElegir }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#EEF1F6] p-6">
      <div className="w-full max-w-xl rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-6 shadow-[var(--aula-shadow)]">
        <FileWarning className="h-8 w-8 text-[var(--aula-warning)]" aria-hidden="true" />
        <h1 className="mt-3 text-xl font-extrabold">Esta clase cambió en dos lugares</h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--aula-muted)]">
          Alguien la editó en el editor clásico del Aula, y aquí en Docs había un borrador que todavía no había pasado a la plataforma.
          ¿Con cuál quieres seguir? La otra versión no se pierde: queda en el historial.
        </p>
        <div className="mt-5 flex flex-col gap-3">
          <button type="button" className="ed-eleccion" onClick={() => onElegir('bloques')}>
            <span className="text-sm font-bold">Lo que está en la plataforma (recomendado)</span>
            <span className="text-xs text-[var(--aula-muted)]">Los bloques que ve el Aula ahora, con los cambios del editor clásico.</span>
          </button>
          <button type="button" className="ed-eleccion" onClick={() => onElegir('documento')}>
            <span className="text-sm font-bold">Mi borrador de Docs</span>
            <span className="text-xs text-[var(--aula-muted)]">
              Lo último que se escribió aquí{datos.clase?.actualizadoPor?.nombre ? ` (${datos.clase.actualizadoPor.nombre})` : ''}. Al guardar, reemplaza lo de la plataforma.
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Cargador({ courseId, lessonId }) {
  const [intento, setIntento] = useState(0);
  const [estado, setEstado] = useState({ cargando: true, error: null, datos: null });
  const [eleccion, setEleccion] = useState(null);
  const movil = useMovil();

  useEffect(() => {
    let vivo = true;
    setEstado((e) => ({ ...e, cargando: true, error: null }));
    setEleccion(null);
    leerClase(lessonId)
      .then((datos) => { if (vivo) setEstado({ cargando: false, error: null, datos }); })
      .catch((error) => { if (vivo) setEstado({ cargando: false, error, datos: null }); });
    return () => { vivo = false; };
  }, [lessonId, intento]);

  const datos = estado.datos;
  const guardado = useMemo(() => documentoValido(datos?.documento), [datos]);
  const preguntar = Boolean(datos && guardado && datos.bloquesCambiaronFuera && datos.documentoSincronizado === false);
  const documentoInicial = useMemo(() => {
    if (!datos) return null;
    if (guardado && !datos.bloquesCambiaronFuera) return guardado;
    if (preguntar && eleccion === 'documento') return guardado;
    return bloquesADocumento(datos.bloques || []);
  }, [datos, guardado, preguntar, eleccion]);

  useTitulo(datos?.clase?.title || 'Clase');

  if (estado.error) {
    const e = estado.error;
    const noExiste = e.status === 404;
    const sinAcceso = e.status === 403;
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#EEF1F6] p-6">
        <div className="w-full max-w-lg">
          {noExiste || sinAcceso ? (
            <div className="rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-6 text-center">
              <h1 className="text-lg font-extrabold">{noExiste ? 'No encontramos esta clase' : 'No tienes acceso a esta clase'}</h1>
              <p className="mt-2 text-sm text-[var(--aula-muted)]">{noExiste ? 'Puede que la hayan borrado o movido a otro curso.' : 'Solo la ven quienes tienen el curso asignado.'}</p>
              <Button className="mt-4" variant="secondary" icon={ArrowLeft} to={ruta(courseId ? `/cursos/${courseId}` : '/cursos')}>Volver al curso</Button>
            </div>
          ) : (
            <ErrorState error={e} onRetry={() => setIntento((i) => i + 1)} />
          )}
        </div>
      </div>
    );
  }
  if (estado.cargando || !datos) {
    return (
      <div className="flex min-h-screen flex-col bg-[#EEF1F6]" role="status" aria-label="Cargando la clase">
        <div className="h-14 border-b border-[var(--aula-border)] bg-white" />
        <div className="mx-auto mt-8 w-full max-w-[816px] flex-1 rounded-t-md bg-white p-16 shadow-sm">
          <div className="h-9 w-2/3 animate-pulse rounded bg-[var(--aula-neutral-soft)]" />
          <div className="mt-8 flex flex-col gap-3">
            {[92, 100, 96, 84].map((w) => <div key={w} className="h-4 animate-pulse rounded bg-[var(--aula-neutral-soft)]" style={{ width: `${w}%` }} />)}
          </div>
        </div>
      </div>
    );
  }
  if (preguntar && !eleccion) return <Eleccion datos={datos} onElegir={setEleccion} />;

  const soloLectura = movil || !datos.permisos?.editar;
  const curso = datos.clase?.courseId ?? courseId;
  return (
    <Editor
      key={`${lessonId}-${intento}-${eleccion || ''}`}
      datos={datos}
      documentoInicial={documentoInicial}
      soloLectura={soloLectura}
      avisoMovil={movil}
      courseId={curso}
      lessonId={lessonId}
      recargar={() => setIntento((i) => i + 1)}
    />
  );
}

export default function PaginaDelEditor() {
  const { courseId, lessonId } = useParams();
  return (
    <ToastProvider>
      <div className="aula-root ed-pagina">
        <Cargador key={lessonId} courseId={courseId} lessonId={lessonId} />
      </div>
    </ToastProvider>
  );
}
