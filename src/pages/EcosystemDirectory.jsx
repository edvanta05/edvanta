/**
 * ============================================================
 *  EcosystemDirectory.jsx — /oportunidades, /proyectos,
 *  /certificaciones y /empresas
 *
 *  Listas que vienen de la API y que solo muestran lo publicado y
 *  verificado. Cada una carga, falla o queda vacía con una salida.
 * ============================================================
 */

import { useEffect, useState } from 'react';
import { Award, Building2, FlaskConical, SearchCheck } from 'lucide-react';
import { HeroeFoto } from '../components/edvanta/instituciones';
import { FOTOS_RECURSOS, Lista, Pagina, Pestanas, Pg, SinResultados } from '../components/edvanta/biblioteca';
import { apiUrl } from '../config/api';
import { updatePageSeo } from '../utils/seo';

const configs = {
  opportunities: {
    endpoint: '/api/opportunities',
    canonical: '/oportunidades',
    eyebrow: 'Oportunidades profesionales',
    title: 'Encuentra oportunidades con contexto y fuente verificable',
    description: 'Empleo, prácticas, investigación, becas, eventos y retos conectados con carreras y competencias farmacéuticas.',
    icon: SearchCheck,
    resalta: 'contexto y fuente verificable',
    foto: ['empleo', 'Una mujer sostiene una carpeta junto a un portátil'],
    lista: 'Convocatorias publicadas',
    emptyTitle: 'Aún no hay oportunidades verificadas publicadas',
    emptyText: 'Solo mostraremos convocatorias con fuente, enlace de aplicación y fecha de verificación. Mientras tanto, fortalece tu perfil y define tu carrera objetivo.',
    action: ['Explorar carreras', '/carreras'],
  },
  companies: {
    endpoint: '/api/companies',
    canonical: '/empresas',
    eyebrow: 'Ecosistema empresarial',
    title: 'Conoce organizaciones relacionadas con el sector farmacéutico',
    description: 'Perfiles empresariales verificados para comprender sectores, presencia regional y oportunidades publicadas.',
    icon: Building2,
    resalta: 'sector farmacéutico',
    foto: ['comunidad-colegas', 'Tres colegas miran un teléfono'],
    lista: 'Organizaciones',
    emptyTitle: 'Estamos preparando el directorio verificado',
    emptyText: 'Las empresas aparecerán cuando su identidad, sitio oficial y sector hayan sido revisados. No publicamos perfiles empresariales simulados.',
    action: ['Ver oportunidades', '/oportunidades'],
  },
  projects: {
    endpoint: '/api/projects',
    canonical: '/proyectos',
    eyebrow: 'Práctica y portafolio',
    title: 'Construye evidencia con proyectos claramente identificados',
    description: 'Proyectos educativos, de investigación, innovación y retos que declaran su alcance y las competencias que permiten practicar.',
    icon: FlaskConical,
    resalta: 'proyectos claramente identificados',
    foto: ['comunidad', 'Cuatro colegas conversan en una sala'],
    lista: 'Proyectos abiertos',
    emptyTitle: 'Aún no hay proyectos verificados abiertos',
    emptyText: 'Los proyectos deberán indicar si son ejercicios educativos o experiencia real. Esa diferencia nunca quedará implícita.',
    action: ['Explorar rutas', '/rutas'],
  },
  certifications: {
    endpoint: '/api/certifications',
    canonical: '/certificaciones',
    eyebrow: 'Credenciales profesionales',
    title: 'Evalúa certificaciones antes de invertir tiempo y dinero',
    description: 'Información editorial sobre proveedor, alcance, nivel y relación con carreras o competencias específicas.',
    icon: Award,
    resalta: 'invertir tiempo y dinero',
    foto: ['webinars', 'Una mujer con micrófono habla frente a su portátil'],
    lista: 'Certificaciones',
    emptyTitle: 'No hay certificaciones verificadas publicadas',
    emptyText: 'Antes de recomendar una credencial revisaremos el emisor, el enlace oficial y su utilidad profesional. Los cursos disponibles siguen en el catálogo.',
    action: ['Comparar cursos', '/cursos'],
  },
};

const typeLabels = {
  job: 'Empleo', internship: 'Práctica', trainee: 'Trainee', scholarship: 'Beca', research: 'Investigación',
  project: 'Proyecto', event: 'Evento', volunteer: 'Voluntariado', freelance: 'Freelance', challenge: 'Reto',
  practice: 'Práctica educativa', startup: 'Emprendimiento', industry: 'Industria', innovation: 'Innovación',
};

const FILTROS = {
  opportunities: [['all', 'Todas'], ['job', 'Empleo'], ['internship', 'Prácticas'], ['research', 'Investigación'], ['scholarship', 'Becas'], ['event', 'Eventos']],
  projects: [['all', 'Todos'], ['practice', 'Práctica'], ['research', 'Investigación'], ['innovation', 'Innovación'], ['challenge', 'Retos']],
};

const tipoDe = (item) => item.opportunity_type || item.project_type;
const junta = (...datos) => datos.filter(Boolean).join(' · ');

/** Cada tipo de ficha, llevado a la misma fila. */
function aFila(kind, item) {
  const clave = item.id || item.slug;
  if (kind === 'companies') {
    return { clave, href: item.website_url, titulo: item.name, dato: junta(item.industry?.name, item.country?.name, item.website_url && 'Sitio oficial'), desc: item.description };
  }
  if (kind === 'certifications') {
    return { clave, href: item.official_url, titulo: item.name, dato: junta(item.provider_name || 'Entidad certificadora', item.official_url && 'Fuente oficial'), desc: item.summary, nota: item.editorial_note };
  }
  const lugar = item.country?.name && `${item.city ? `${item.city}, ` : ''}${item.country.name}`;
  return {
    clave,
    href: item.application_url,
    titulo: item.title,
    dato: junta(
      typeLabels[tipoDe(item)] || tipoDe(item),
      item.company?.name || item.organization_name || item.company_name,
      lugar,
      (item.remote_type === 'remote' || item.remote) && 'Remoto',
      item.deadline && `Hasta el ${new Date(item.deadline).toLocaleDateString('es-CO')}`,
    ),
    desc: item.description,
    nota: item.educational_disclosure && 'Proyecto educativo o práctico. No equivale a experiencia laboral.',
  };
}

export default function EcosystemDirectory({ kind }) {
  const config = configs[kind] || configs.opportunities;
  const Icon = config.icon;
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  const [filter, setFilter] = useState('all');

  useEffect(() => updatePageSeo({
    title: `${config.title} | Edvanta`,
    description: config.description,
    canonical: `https://edvanta.co${config.canonical}`,
    jsonLdId: `${kind}-directory`,
    jsonLd: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: config.title, url: `https://edvanta.co${config.canonical}` },
  }), [config, kind]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError('');
    fetch(apiUrl(config.endpoint), { signal: controller.signal })
      .then(response => response.ok ? response.json() : Promise.reject(new Error('No fue posible consultar el directorio.')))
      .then(payload => setItems(Array.isArray(payload.data) ? payload.data : []))
      .catch(requestError => { if (requestError.name !== 'AbortError') setError(requestError.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [config.endpoint, reload]);


  const filtros = (FILTROS[kind] || [])
    .map(([id, label]) => ({ id, label, total: id === 'all' ? items.length : items.filter((x) => tipoDe(x) === id).length }))
    .filter((f) => f.id === 'all' || f.total > 0);
  const visibles = filter === 'all' ? items : items.filter((x) => tipoDe(x) === filter);
  const [foto, alt] = config.foto;

  return (
    <Pagina>
      <Pg>
        <div className="bp-corto">
          <HeroeFoto
            angosto
            carpeta={FOTOS_RECURSOS}
            foto={foto}
            alt={alt}
            migas={[{ label: 'Inicio', to: '/' }, { label: config.eyebrow }]}
            icono={Icon}
            etiqueta={config.eyebrow}
            titulo={<>{config.title.replace(config.resalta, '')}<em>{config.resalta}</em></>}
            talla="sm"
            lead={config.description}
          />
        </div>

        <section className="s2 dr3 bp-entero" id="lista">
          <div className="wrap">
            <div className="s2h"><h2>{config.lista}</h2></div>
            {loading && (
              <div className="bp-carga" role="status">
                <span className="bp-fuera">Cargando…</span>
                {[0, 1, 2, 3].map((i) => <span key={i} aria-hidden="true" />)}
              </div>
            )}
            {!loading && error && (
              <SinResultados titulo="No pudimos cargar el directorio" texto={error} cta="Reintentar" onClick={() => setReload((v) => v + 1)} />
            )}
            {!loading && !error && items.length === 0 && (
              <SinResultados titulo={config.emptyTitle} texto={config.emptyText} cta={config.action[0]} to={config.action[1]} />
            )}
            {!loading && !error && items.length > 0 && (
              <>
                {filtros.length > 2 && <Pestanas etiqueta="Filtrar por tipo" activa={filter} onCambio={setFilter} items={filtros} />}
                <Lista items={visibles.map((x) => aFila(kind, x))} />
              </>
            )}
          </div>
        </section>
      </Pg>
    </Pagina>
  );
}
