/**
 * /cursos y /cursos/{coursera|udemy|edutin} — El catálogo.
 *
 * Primero los cursos que dicta Edvanta, con buscador y filtro por
 * escuela. Después, en su propia sección y con el aviso de afiliados,
 * los de otras plataformas: esos filtros se guardan en la dirección
 * porque las rutas y las competencias enlazan aquí ya filtradas.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Award, BookOpenCheck, ChevronDown, ExternalLink, GraduationCap, PlayCircle, Radio } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import ExternalCourseCard from '../components/ExternalCourseCard';
import { Boton, Flecha, HeroeFoto, Titulo } from '../components/edvanta/instituciones';
import {
  BotonMas, CargandoTarjetas, HeroeInicio, Lista, NoCargo, Pestanas, SinResultados, TarjetaCurso, contiene, cuantos, useCursos,
} from '../components/edvanta/piezasCatalogo';
import { apiUrl } from '../config/api';
import { updatePageSeo } from '../utils/seo';
import { META_CURSOS, metaDeCursosDe } from '../lib/seo/titulos';
import { ESCUELAS, cursoEnEscuela, escuelaDelArea } from '../data/edvanta/escuelas';
import { PRODUCTO_DESTACADO, productoPorSlug } from '../data/edvanta/productos';

const PROVIDER_LABELS = {
  coursera: 'Coursera',
  udemy: 'Udemy',
  edutin: 'Edutin',
};

const VISTA_INICIAL = 12;
const POR_PAGINA = 12;

const PRICE_TYPE_LABELS = {
  free: 'Gratis',
  free_audit: 'Auditoría gratuita',
  paid: 'De pago',
  subscription: 'Suscripción',
  financial_aid: 'Ayuda financiera',
  unknown: 'Consultar',
};

const LEVEL_LABELS = {
  beginner: 'Básico',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
  mixed: 'Mixto',
};

/**
 * Reparte los cursos entre escuelas, uno de cada una, para que la primera
 * vista no sea de un solo tema. Los que no tienen portada van al final.
 */
function repartir(cursos) {
  const grupos = [...new Set(cursos.map((c) => c.area))].map((a) => {
    const deEsta = cursos.filter((c) => c.area === a);
    return [...deEsta.filter((c) => c.coverUrl), ...deEsta.filter((c) => !c.coverUrl)];
  });
  const largo = Math.max(0, ...grupos.map((g) => g.length));
  return Array.from({ length: largo }, (_, i) => grupos.map((g) => g[i]).filter(Boolean)).flat();
}

const IDIOMAS = { Spanish: 'Español', English: 'Inglés' };

export default function CursosCatalog({ defaultProvider = '' }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fallo, setFallo] = useState(false);
  const [intento, setIntento] = useState(0);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [filterOptions, setFilterOptions] = useState({
    providers: [],
    categories: [],
    professional_areas: [],
    languages: [],
    levels: [],
    price_types: [],
    careers: [],
    skills: [],
  });

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [provider, setProvider] = useState(searchParams.get('provider') || defaultProvider);
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [professionalArea, setProfessionalArea] = useState(searchParams.get('area') || '');
  const [career, setCareer] = useState(searchParams.get('career') || '');
  const [skill, setSkill] = useState(searchParams.get('skill') || '');
  const [language, setLanguage] = useState(searchParams.get('language') || '');
  const [level, setLevel] = useState(searchParams.get('level') || '');
  const [priceType, setPriceType] = useState(searchParams.get('price_type') || '');
  const [certificate, setCertificate] = useState(searchParams.get('certificate') || '');
  const buscando = useRef(false);
  const [page, setPage] = useState(parseInt(searchParams.get('page'), 10) || 1);

  // Quien llega desde una ruta o una competencia trae el filtro puesto:
  // esos filtros son de los cursos de otras plataformas.
  const llegaFiltrado = useRef(!defaultProvider && ['career', 'skill', 'category', 'area', 'provider', 'page'].some((k) => searchParams.get(k)));
  useEffect(() => {
    if (llegaFiltrado.current) document.getElementById('otras-plataformas')?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, []);

  // Los cursos que dicta Edvanta encabezan el catálogo general. En las
  // páginas de un proveedor concreto no pintan nada.
  const { cursos: publicados, cargando: cargandoPropios, error: falloPropios, recargar } = useCursos({ activo: !defaultProvider });
  const propios = useMemo(() => repartir(publicados), [publicados]);
  const [escuela, setEscuela] = useState('');
  const [todos, setTodos] = useState(false);
  const buscados = useMemo(
    () => propios.filter((c) => contiene([c.title, c.shortDescription, c.category, c.area].join(' '), search)),
    [propios, search],
  );
  const pestanas = useMemo(() => [
    { id: '', nombre: 'Todas las escuelas', n: buscados.length },
    ...ESCUELAS.map((e) => ({ id: e.slug, nombre: e.corto, n: buscados.filter((c) => cursoEnEscuela(c, e)).length, hay: propios.some((c) => cursoEnEscuela(c, e)) }))
      .filter((o) => o.hay),
  ], [buscados, propios]);
  const visibles = useMemo(() => {
    const e = ESCUELAS.find((x) => x.slug === escuela);
    const pasan = buscados.filter((c) => !e || cursoEnEscuela(c, e));
    return { total: pasan.length, ids: new Set(pasan.slice(0, todos || search.trim() ? undefined : VISTA_INICIAL).map((c) => c.id)) };
  }, [buscados, escuela, todos, search]);

  const enVivo = productoPorSlug(PRODUCTO_DESTACADO);

  const metaCursos = defaultProvider ? metaDeCursosDe(PROVIDER_LABELS[defaultProvider] || defaultProvider) : META_CURSOS;
  const pageTitle = metaCursos.titulo;
  const pageDescription = metaCursos.descripcion;

  useEffect(() => {
    updatePageSeo({
      title: pageTitle,
      description: pageDescription,
      canonical: `https://edvanta.co/cursos${defaultProvider ? `/${defaultProvider}` : ''}`,
      jsonLdId: 'courses-catalog',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: pageTitle,
        url: `https://edvanta.co/cursos${defaultProvider ? `/${defaultProvider}` : ''}`,
        publisher: { '@type': 'Organization', name: 'Edvanta' },
      },
    });
  }, [defaultProvider, pageTitle, pageDescription]);

  // Load filter options
  useEffect(() => {
    fetch(apiUrl('/api/courses/filters/options'))
      .then(r => r.json())
      .then(d => { if (d.ok) setFilterOptions(d.data); })
      .catch(() => {});
  }, []);

  // Sync URL params
  const syncUrl = useCallback((updates) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (v) params.set(k, v);
      else params.delete(k);
    });
    setSearchParams(params, { replace: true });
  }, [searchParams, setSearchParams]);

  // Fetch courses
  useEffect(() => {
    let vivo = true;
    setLoading(true);
    setFallo(false);
    const params = new URLSearchParams();
    if (search) params.set('q', search);
    if (provider) params.set('provider', provider);
    if (category) params.set('category', category);
    if (professionalArea) params.set('professional_area', professionalArea);
    if (career) params.set('career', career);
    if (skill) params.set('skill', skill);
    if (language) params.set('language', language);
    if (level) params.set('level', level);
    if (priceType) params.set('price_type', priceType);
    if (certificate === 'true') params.set('certificate_available', 'true');
    params.set('page', String(page));
    params.set('limit', String(POR_PAGINA));

    // Se espera a que la persona termine de escribir antes de preguntar.
    const t = setTimeout(() => {
      fetch(apiUrl(`/api/courses?${params.toString()}`))
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((d) => {
          if (!vivo || !d.ok) return;
          setCourses(d.data);
          setPagination(d.pagination);
        })
        .catch(() => { if (vivo) setFallo(true); })
        .finally(() => { if (vivo) setLoading(false); });
    }, buscando.current ? 350 : 0);
    return () => { vivo = false; clearTimeout(t); };
  }, [search, provider, category, professionalArea, career, skill, language, level, priceType, certificate, page, intento]);

  const handleFilterChange = (setter, key) => (value) => {
    setter(value);
    setPage(1);
    syncUrl({ [key]: value, page: null });
  };

  const buscar = (texto) => {
    buscando.current = true;
    setSearch(texto);
    setPage(1);
    syncUrl({ q: texto, page: null });
  };

  const irAPagina = (n) => {
    setPage(n);
    syncUrl({ page: n > 1 ? String(n) : null });
    document.getElementById('resultados')?.scrollIntoView();
  };

  const clearFilters = () => {
    setSearch('');
    setProvider(defaultProvider);
    setCategory('');
    setProfessionalArea('');
    setCareer('');
    setSkill('');
    setLanguage('');
    setLevel('');
    setPriceType('');
    setCertificate('');
    setPage(1);
    setSearchParams({}, { replace: true });
  };

  const hasFilters = search || (provider && !defaultProvider) || category || professionalArea || career || skill || language || level || priceType || certificate;

  const nombrePlataforma = PROVIDER_LABELS[defaultProvider];
  const limpiar = <button type="button" onClick={clearFilters}>Quitar los filtros</button>;
  const masFiltros = Boolean(career || skill || language || certificate);
  const buscador = {
    valor: search,
    onCambio: buscar,
    nombre: 'q',
  };

  const otras = (
    <>
      <nav aria-label="Cursos por plataforma">
        <ul className="cat-plat">
          {!defaultProvider && <li><Link to="/cursos#otras-plataformas" aria-current="true" onClick={clearFilters}>Todas</Link></li>}
          {defaultProvider && <li><Link to="/cursos">Todos los cursos</Link></li>}
          {Object.entries(PROVIDER_LABELS).map(([id, nombre]) => (
            <li key={id}><Link to={`/cursos/${id}`} aria-current={defaultProvider === id ? 'page' : undefined}>{nombre}</Link></li>
          ))}
        </ul>
      </nav>
      <div className="cat-filtros" role="group" aria-label="Filtrar los cursos de otras plataformas">
        <Lista etiqueta="Tema" valor={category} onCambio={handleFilterChange(setCategory, 'category')} todas="Todos los temas" opciones={filterOptions.categories.map((c) => [c, c])} />
        <Lista etiqueta="Nivel" valor={level} onCambio={handleFilterChange(setLevel, 'level')} todas="Todos los niveles" opciones={filterOptions.levels.map((l) => [l, LEVEL_LABELS[l] || l])} />
        <Lista etiqueta="Acceso" valor={priceType} onCambio={handleFilterChange(setPriceType, 'price_type')} todas="Todos" opciones={filterOptions.price_types.map((p) => [p, PRICE_TYPE_LABELS[p] || p])} />
        <Lista etiqueta="Idioma" valor={language} onCambio={handleFilterChange(setLanguage, 'language')} todas="Todos los idiomas" opciones={filterOptions.languages.map((l) => [l, IDIOMAS[l] || l])} />
      </div>
      <details className="cat-mas-f" open={masFiltros || undefined}>
        <summary>Más filtros<ChevronDown aria-hidden="true" /></summary>
        <div className="cat-filtros">
          <Lista etiqueta="Carrera" valor={career} onCambio={handleFilterChange(setCareer, 'career')} todas="Todas las carreras" opciones={(filterOptions.careers || []).map((i) => [i.slug, i.name])} />
          <Lista etiqueta="Competencia" valor={skill} onCambio={handleFilterChange(setSkill, 'skill')} todas="Todas las competencias" opciones={(filterOptions.skills || []).map((i) => [i.slug, i.name])} />
          <Lista etiqueta="Certificado" valor={certificate} onCambio={handleFilterChange(setCertificate, 'certificate')} todas="Con y sin certificado" opciones={[['true', 'Con certificado']]} />
        </div>
      </details>

      <div className="cat-linea" id="resultados" style={{ scrollMarginTop: 110 }}>
        <p role="status">{loading ? 'Buscando cursos' : fallo ? '' : `${cuantos(pagination.total, 'curso', 'cursos')}${search.trim() ? ` con «${search.trim()}»` : ''}`}</p>
        {hasFilters && limpiar}
      </div>

      {fallo ? (
        <div className="cat-caja0" role="alert">
          <h3>No pudimos cargar los cursos</h3>
          <p>Revisa tu conexión e inténtalo de nuevo.</p>
          <button type="button" className="cat-bt" onClick={() => setIntento((n) => n + 1)}>Reintentar</button>
        </div>
      ) : loading && !courses.length ? <CargandoTarjetas n={6} /> : courses.length === 0 && !loading ? (
        <div className="cat-caja0">
          <h3>No encontramos cursos con esos filtros</h3>
          <p>Prueba con otra palabra o quita algún filtro.</p>
          {hasFilters && <button type="button" className="cat-bt" onClick={clearFilters}>Ver todos los cursos</button>}
        </div>
      ) : (
        <div className="cat-ext" aria-busy={loading || undefined}>
          {courses.map((course) => <ExternalCourseCard key={course.id} course={course} hideProvider={Boolean(defaultProvider)} />)}
        </div>
      )}

      {!fallo && pagination.totalPages > 1 && (
        <nav className="cat-pag" aria-label="Páginas de resultados">
          <button type="button" onClick={() => irAPagina(Math.max(1, page - 1))} disabled={page === 1}>Anterior</button>
          <span>Página {pagination.page} de {pagination.totalPages}</span>
          <button type="button" onClick={() => irAPagina(Math.min(pagination.totalPages, page + 1))} disabled={page >= pagination.totalPages}>Siguiente</button>
        </nav>
      )}

      <div className="in-nota">
        <p><strong>Transparencia de afiliados:</strong> Algunos enlaces de esta página son enlaces de afiliado. Edvanta puede recibir una comisión si realizas una compra, sin costo adicional para ti.</p>
        <p style={{ marginTop: 8 }}>El curso, el acceso, el precio, el certificado y las condiciones dependen de la plataforma correspondiente (Coursera, Udemy, Edutin). Edvanta no emite certificados de estas plataformas. Los precios en Udemy pueden variar según promociones vigentes.</p>
      </div>
    </>
  );

  if (defaultProvider) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <main>
          <div className="pg">
            <HeroeFoto
              angosto
              carpeta="/img/recursos"
              foto="estudiantes"
              alt="Tres estudiantes con bata blanca miran juntas una tableta en un corredor con plantas"
              icono={ExternalLink}
              etiqueta="Curso de otra plataforma"
              titulo={<>Cursos de <em>{nombrePlataforma}</em></>}
              lead={`Explora nuestra selección de cursos de ${nombrePlataforma} en farmacia, calidad, datos, IA, gestión de proyectos y más.`}
              buscador={{ ...buscador, etiqueta: `Buscar en los cursos de ${nombrePlataforma}`, ejemplo: 'Busca por tema o título', destino: 'lista' }}
              migas={[{ label: 'Inicio', to: '/' }, { label: 'Cursos', to: '/cursos' }, { label: nombrePlataforma }]}
            />
          </div>
          <section id="lista" className="in-sec">
            <div className="in-wrap">
              <Titulo desc={`Los dicta ${nombrePlataforma}, no Edvanta. El acceso, el precio y el certificado dependen de esa plataforma.`}>Elige tu curso</Titulo>
              {otras}
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeInicio
            foto="aprende-a-tu-ritmo"
            alt="Química farmacéutica con bata estudia en su portátil junto a una biblioteca"
            icono={GraduationCap}
            etiqueta="Catálogo de cursos"
            titulo={<>Cursos de Edvanta <em>y recomendados</em></>}
            lead="Encuentra tu próximo curso de farmacia: primero los de Edvanta, por escuela; después, los de otras plataformas que recomendamos."
            buscador={{ ...buscador, etiqueta: 'Buscar cursos', ejemplo: 'Busca por tema: diabetes, BPM, INVIMA', destino: 'cursos-edvanta', sugerencias: ['Farmacovigilancia', 'Validación', 'Oratoria'] }}
            puntos={[{ icono: PlayCircle, texto: 'Primera unidad gratis' }, { icono: Award, texto: 'Certificado verificable' }]}
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Cursos' }]}
          />

          <section className="s2" id="cursos-edvanta">
            <div className="wrap">
              <div className="s2h">
                <h2>Cursos de Edvanta</h2>
                <Boton to="/escuelas" tono="s">Conocer las escuelas</Boton>
              </div>
              {enVivo && (
                <Link to={enVivo.to} className="cat-vivo">
                  <span className="ci"><Radio className="i" aria-hidden="true" /></span>
                  <span>
                    <small>Curso en vivo, próxima apertura</small>
                    <b>{enVivo.nombre}</b>
                    <em>Para auxiliares y regentes. Fecha y valor por confirmar.</em>
                  </span>
                  <Flecha />
                </Link>
              )}
              {cargandoPropios ? <div style={{ marginTop: 40 }}><CargandoTarjetas /></div> : falloPropios ? (
                <div style={{ marginTop: 40 }}><NoCargo que="los cursos de Edvanta" onReintentar={recargar} /></div>
              ) : (
                <>
                  <Pestanas etiqueta="Filtrar por escuela" opciones={pestanas} activa={escuela} onCambio={(id) => { setEscuela(id); setTodos(false); }} />
                  <p className={search.trim() || escuela ? 'cat-cta' : 'cat-cta cat-oculto'} role="status">{cuantos(visibles.total, 'curso', 'cursos')}{search.trim() && ` con «${search.trim()}»`}</p>
                  {visibles.total === 0 && (
                    <SinResultados que="cursos de Edvanta" busqueda={search.trim()} todo="Ver todos los cursos" onTodo={() => { buscar(''); setEscuela(''); }}>
                      {!loading && pagination.total > 0 && <a className="cat-bt" href="#otras-plataformas">Ver {cuantos(pagination.total, 'curso', 'cursos')} de otras plataformas</a>}
                    </SinResultados>
                  )}
                  <ul className="cat-gr">
                    {propios.map((c) => (
                      <TarjetaCurso key={c.id} curso={c} hidden={!visibles.ids.has(c.id)} etiqueta={escuelaDelArea(c.area)?.corto || c.category} />
                    ))}
                  </ul>
                  {visibles.ids.size < visibles.total && <BotonMas onClick={() => setTodos(true)}>Mostrar los {visibles.total} cursos</BotonMas>}
                </>
              )}
            </div>
          </section>
        </div>

        <section id="otras-plataformas" className="in-sec in-sec--lila">
          <div className="in-wrap">
            <Titulo desc="No son de Edvanta: los dictan Coursera, Udemy y Edutin. El acceso, el precio y el certificado dependen de cada plataforma. Algunos enlaces son de afiliado: Edvanta puede recibir una comisión sin costo adicional para ti.">
              Cursos recomendados de otras plataformas
            </Titulo>
            {otras}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
