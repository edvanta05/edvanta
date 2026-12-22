/**
 * ============================================================
 *  ResourcesHub.jsx — /recursos (diseño de diciembre de 2026)
 *
 *  Seis tipos de recurso en una lista con foto. «Regulación» e
 *  «Investigación» abren, en esta misma página, los recursos
 *  verificados que publica la API (/recursos?tipo=…#verificados).
 * ============================================================
 */

import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Landmark, Library } from 'lucide-react';
import { Boton, Foto, HeroeFoto } from '../components/edvanta/instituciones';
import { coincide, FOTOS_RECURSOS, Pagina, Pg, SinResultados } from '../components/edvanta/biblioteca';
import { apiUrl } from '../config/api';
import { useAuth } from '../context/AuthContext';
import { useProfessional } from '../context/ProfessionalContext';
import { updatePageSeo } from '../utils/seo';

const TIPOS = [
  { nombre: 'Artículos', texto: 'Explicaciones profundas sobre carreras, habilidades y formación.', foto: 'tipo-articulos', to: '/articulos' },
  { nombre: 'Guías', texto: 'Materiales para orientar decisiones y organizar procesos profesionales.', foto: 'tipo-guias', to: '/guias' },
  { nombre: 'Plantillas', texto: 'Documentos editables para aplicar lo aprendido en contextos reales.', foto: 'tipo-plantillas', to: '/guias#lista' },
  { nombre: 'Herramientas', texto: 'Recursos prácticos para calidad, farmacia y crecimiento profesional.', foto: 'hoja-de-vida', to: '/herramientas' },
  { nombre: 'Regulación', texto: 'Fuentes oficiales y contenido contextualizado por país cuando esté verificado.', foto: 'regulacion', to: '/recursos?tipo=regulation#verificados', tipo: 'regulation' },
  { nombre: 'Investigación', texto: 'Lecturas y referencias que conectan evidencia con práctica profesional.', foto: 'investigacion', to: '/recursos?tipo=research#verificados', tipo: 'research' },
];

const NOMBRE_DE_TIPO = {
  article: 'Artículo',
  guide: 'Guía',
  template: 'Plantilla',
  tool: 'Herramienta',
  regulation: 'Regulación',
  research: 'Investigación',
  case_study: 'Caso',
};

/** Si aún no hay recursos de ese tipo, a dónde seguir. */
const MIENTRAS = {
  regulation: { to: '/noticias', cta: 'Ver las noticias regulatorias' },
  research: { to: '/articulos', cta: 'Ver los artículos' },
};

export default function ResourcesHub() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedType = searchParams.get('tipo') || '';
  const { user } = useAuth();
  const { savedResources, saveResource, removeResource } = useProfessional();
  const [resources, setResources] = useState([]);
  const [loadingResources, setLoadingResources] = useState(true);
  const [message, setMessage] = useState('');
  const [q, setQ] = useState('');
  const [abierto, setAbierto] = useState(() => (TIPOS.find((t) => t.tipo && t.tipo === selectedType) || TIPOS[0]).nombre);

  const tipos = useMemo(() => TIPOS.filter((t) => coincide(`${t.nombre} ${t.texto}`, q)), [q]);
  // Si la búsqueda deja fuera al tipo abierto, se abre el primero que queda.
  const visible = tipos.some((t) => t.nombre === abierto) ? abierto : tipos[0]?.nombre;

  useEffect(() => updatePageSeo({
    title: 'Recursos profesionales farmacéuticos | Edvanta',
    description: 'Artículos, guías, plantillas, regulación, casos y lecturas conectados con carreras y competencias farmacéuticas.',
    canonical: 'https://edvanta.co/recursos',
    jsonLdId: 'resources-hub',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Recursos profesionales Edvanta',
      url: 'https://edvanta.co/recursos',
    },
  }), []);

  useEffect(() => {
    const controller = new AbortController();
    const query = selectedType ? `?type=${encodeURIComponent(selectedType)}` : '';
    setLoadingResources(true);
    fetch(apiUrl(`/api/resources${query}`), { signal: controller.signal })
      .then(response => response.ok ? response.json() : { data: [] })
      .then(payload => setResources(Array.isArray(payload.data) ? payload.data : []))
      .catch(() => setResources([]))
      .finally(() => setLoadingResources(false));
    return () => controller.abort();
  }, [selectedType]);

  const handleSave = async resource => {
    if (!user) {
      const next = encodeURIComponent(`/recursos${selectedType ? `?tipo=${selectedType}` : ''}`);
      navigate(`/cuenta?modo=registro&next=${next}`);
      return;
    }

    const resourceId = String(resource.id || resource.slug);
    const isSaved = savedResources.some(item => item.resource_id === resourceId);
    const result = isSaved ? await removeResource(resourceId) : await saveResource(resource);
    setMessage(result.error || (isSaved ? 'Recurso retirado de tu biblioteca.' : 'Recurso guardado en tu panel.'));
  };

  const conVerificados = loadingResources || resources.length > 0 || Boolean(selectedType);

  return (
    <Pagina>
      <Pg>
        <HeroeFoto
          fondo="m"
          carpeta={FOTOS_RECURSOS}
          foto="recursos"
          alt="Un médico organiza sus documentos en su oficina"
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Recursos' }]}
          icono={Library}
          etiqueta="Biblioteca profesional"
          titulo={<>Encuentra contexto para <em>aprender, aplicar y decidir mejor</em></>}
          talla="sm"
          lead="Recursos conectados con problemas profesionales concretos, fuentes identificables y próximos pasos útiles."
          buscador={{ etiqueta: 'Busca un tipo de recurso', valor: q, onCambio: setQ, sugerencias: ['Guías', 'Plantillas', 'Regulación'] }}
          ficha={{ icono: Landmark, linea: 'ICH, EMA, FDA, OMS e INVIMA', destacado: 'Fuentes identificables' }}
        />

        <section className="s2 ix pl" id="lista">
          <div className="wrap">
            <div className="s2h"><h2>Elige un tipo de recurso</h2></div>
            {tipos.length === 0 && (
              <SinResultados titulo={`No encontramos un tipo de recurso con «${q.trim()}»`} texto="Prueba con guías, plantillas o herramientas." onClick={() => setQ('')} />
            )}
            <ol>
              {tipos.map((t) => {
                const on = t.nombre === visible;
                return (
                  <li key={t.nombre}>
                    <button type="button" className={on ? 'on' : undefined} aria-pressed={on} onClick={() => setAbierto(t.nombre)}>
                      <b>{t.nombre}</b>
                    </button>
                    <article className={on ? 'on' : undefined} aria-label={t.nombre}>
                      <Foto carpeta={FOTOS_RECURSOS} foto={t.foto} sizes="(max-width: 760px) 90vw, 610px" />
                      <div>
                        <p>{t.texto}</p>
                        <Boton tono="w" to={t.to} aria-label={`Explorar ${t.nombre.toLowerCase()}`}>Explorar</Boton>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {conVerificados && (
          <section className="s2 dr3 bp-ver" id="verificados">
            <div className="wrap">
              <div className="s2h">
                <h2>{selectedType ? NOMBRE_DE_TIPO[selectedType] || 'Recursos' : 'Recursos verificados recientes'}</h2>
                {selectedType && <p className="bp-txt"><Link to="/recursos">Ver todos los recursos</Link></p>}
              </div>
              {message && <p className="bp-aviso" role="status">{message}</p>}
              {loadingResources ? (
                <p className="bp-nota" role="status">Cargando recursos…</p>
              ) : resources.length > 0 ? (
                <ul>
                  {resources.slice(0, 12).map((resource) => {
                    const resourceId = String(resource.id || resource.slug);
                    const isSaved = savedResources.some((item) => item.resource_id === resourceId);
                    const texto = (
                      <>
                        <b>{resource.title}</b>
                        <small>{NOMBRE_DE_TIPO[resource.resource_type] || resource.resource_type || 'Recurso'}</small>
                        <em>{resource.excerpt}</em>
                      </>
                    );
                    return (
                      <li key={resourceId} className="bp-rec">
                        {resource.source_url
                          ? <a href={resource.source_url} target="_blank" rel="noopener noreferrer">{texto}</a>
                          : <div>{texto}</div>}
                        <button type="button" className="bp-guardar" aria-pressed={isSaved} onClick={() => handleSave(resource)} aria-label={isSaved ? `Quitar ${resource.title} de mi biblioteca` : `Guardar ${resource.title} en mi biblioteca`}>
                          {isSaved ? <BookmarkCheck className="i" aria-hidden="true" /> : <Bookmark className="i" aria-hidden="true" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <SinResultados
                  titulo="Aún no hay recursos verificados en esta categoría"
                  texto="Publicaremos materiales cuando tengan una fuente identificable y un uso profesional claro."
                  {...(MIENTRAS[selectedType] || { to: '/articulos', cta: 'Ver los artículos' })}
                />
              )}
            </div>
          </section>
        )}
      </Pg>
    </Pagina>
  );
}
