/**
 * Un documento o una presentación del aula en su propia pestaña, más grande
 * (/aula/visor/:fileId, con ?modo=presentacion para diapositivas). Se llega
 * con el botón «Abrir» del visor de la clase.
 *
 * El permiso no depende de esta página: la API verifica en cada lectura
 * que la persona pueda ver el archivo, y la descarga solo aparece si la
 * API dice que está habilitada.
 */
import { lazy, Suspense, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { get } from '../api';
import { useAsync } from '../hooks';
import { ErrorState, Spinner } from '../ui/States';

const PdfViewer = lazy(() => import('../blocks/PdfViewer'));

const sinExtension = (nombre) => String(nombre || '').replace(/\.pdf$/i, '');

export default function Visor() {
  const { fileId } = useParams();
  const [params] = useSearchParams();
  const modo = params.get('modo') === 'presentacion' ? 'presentacion' : 'documento';
  const meta = useAsync(({ signal }) => get(`/files/${encodeURIComponent(fileId)}/meta`, { signal }), [fileId]);
  const titulo = sinExtension(meta.data?.name) || (modo === 'presentacion' ? 'Presentación' : 'Documento');

  useEffect(() => {
    if (meta.data) document.title = `${titulo} · Aula Edvanta`;
  }, [meta.data, titulo]);

  return (
    <main className="min-h-[100dvh] bg-[#1b2438] p-2 sm:p-4">
      {meta.loading && <div className="flex min-h-[60vh] items-center justify-center text-white"><Spinner label="Abriendo el documento…" /></div>}
      {meta.error && <ErrorState error={meta.error} onRetry={meta.reload} className="mx-auto mt-10 max-w-xl" />}
      {meta.data && (
        <Suspense fallback={<div className="flex min-h-[60vh] items-center justify-center text-white"><Spinner label="Abriendo el documento…" /></div>}>
          {meta.data.mime === 'application/pdf' || /pdf/i.test(meta.data.extension || '')
            ? <PdfViewer fileId={fileId} title={titulo} canDownload={meta.data.canDownload === true} mode={modo} aparte />
            : <ErrorState error={{ status: 404 }} className="mx-auto mt-10 max-w-xl" />}
        </Suspense>
      )}
    </main>
  );
}
