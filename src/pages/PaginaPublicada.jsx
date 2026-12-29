/**
 * ============================================================
 *  PaginaPublicada.jsx — /p/:slug
 *
 *  Las guías, landings, recursos y casos clínicos que nacen en Edvanta
 *  Studio. No existen en el código: su texto viene de /api/contenido (o
 *  del propio HTML, si ya estaba publicada al compilar el sitio).
 * ============================================================
 */
import { Suspense, lazy, useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { CalendarDays, ShieldCheck } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { HeroeTexto } from '../components/edvanta/piezasCatalogo';
import Relacionado from '../components/studio/Relacionado';
import { urlDeMedio, useDireccionMovida, usePublicado } from '../lib/contenidoStudio';
import { relacionesDe } from '../lib/studio/fichas.js';
import { seoDePagina } from '../lib/studio/mezcla.js';
import { updatePageSeo } from '../utils/seo';
import NotFound from './NotFound';
import '../styles/edvanta-biblioteca.css';

const DocumentoStudio = lazy(() => import('../components/studio/DocumentoStudio'));

const fechaLarga = (iso) => new Date(`${String(iso).slice(0, 10)}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
const Renglones = () => (
  <div className="space-y-3" role="status" aria-label="Cargando página">
    {[90, 100, 84, 96, 70].map((w) => <div key={w} className="h-4 animate-pulse rounded bg-edvanta-bg" style={{ width: `${w}%` }} />)}
  </div>
);

export default function PaginaPublicada() {
  const slug = useParams()['*'];
  const { contenido: c, listo } = usePublicado('p', slug);
  const pagina = c?.doc ? c : null;
  const movida = useDireccionMovida(!pagina && listo ? `/p/${slug}` : null);

  useEffect(() => {
    if (!pagina) return undefined;
    const s = seoDePagina(pagina, urlDeMedio);
    return updatePageSeo({ title: s.titulo, description: s.descripcion, canonical: s.canonica, image: s.imagen, imageAlt: s.imagenAlt, type: 'article', robots: s.robots, keywords: pagina.etiquetas, jsonLdId: 'pagina-studio', jsonLd: s.jsonLd });
  }, [pagina]);

  if (movida) return <Navigate to={movida} replace />;
  if (!pagina && movida === null) return <NotFound />;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        {pagina && (
          <div className="pg">
            <HeroeTexto titulo={pagina.titulo} lead={pagina.resumen} migas={[{ label: 'Inicio', to: '/' }, { label: pagina.titulo }]} />
          </div>
        )}
        <div className="bp-lee">
          <article className="mx-auto w-full max-w-[46rem]">
            {pagina ? (
              <>
                <p className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-edvanta-muted">
                  {pagina.autor && <span>Por {pagina.autor}</span>}
                  {pagina.revisor && (
                    <span className="inline-flex items-start gap-1.5"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Revisado por {pagina.revisorUrl ? <a className="underline" href={pagina.revisorUrl} target="_blank" rel="noopener noreferrer">{pagina.revisor}</a> : pagina.revisor}{pagina.revisadoEn ? ` el ${fechaLarga(pagina.revisadoEn)}` : ''}</span>
                    </span>
                  )}
                  <span className="inline-flex items-start gap-1.5"><CalendarDays className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />Actualizado el {fechaLarga(pagina.actualizado)}</span>
                </p>
                {pagina.portada?.src && <img src={urlDeMedio(pagina.portada.src)} alt={pagina.portada.alt || ''} className="mb-10 h-auto w-full rounded-[24px]" fetchpriority="high" decoding="async" />}
                <Suspense fallback={<Renglones />}>
                  <DocumentoStudio doc={pagina.doc} referencias={pagina.referencias} medio={urlDeMedio} />
                </Suspense>
                <Relacionado grupos={relacionesDe(pagina)} lista={pagina.relacionados} className="bp-cuadro" listaClase="bp-enl2" />
                {pagina.tipo === 'caso_clinico' && <p className="mt-10 text-[15px] leading-7 text-edvanta-muted">Caso con fines educativos. No reemplaza el juicio clínico ni la atención de un profesional de la salud.</p>}
              </>
            ) : <Renglones />}
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
