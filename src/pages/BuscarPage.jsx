/**
 * ============================================================
 *  BuscarPage.jsx — /buscar?q=…
 *
 *  Busca en cursos, áreas, rutas, herramientas y artículos. Los
 *  resultados cambian mientras escribes y la búsqueda queda en la
 *  dirección, para poder compartirla.
 * ============================================================
 */

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Boton, HeroeFoto } from '../components/edvanta/instituciones';
import {
  BotonMas, FOTOS_RECURSOS, Lista, Pagina, Pestanas, Pg, SinResultados,
} from '../components/edvanta/biblioteca';
import { searchContent, orderedTypeGroups } from '../lib/edvanta/search';
import { AREA_OPTIONS, TYPE_LABELS, TYPE_ORDER } from '../lib/edvanta/contentGraph';
import { EDVANTA_WHATSAPP_URL } from '../config/links';
import { updatePageSeo } from '../utils/seo';

const POR_GRUPO = 6;
const POR_PAGINA = 24;
const PLURAL = { careerArea: 'Áreas profesionales' };
const plural = (tipo) => PLURAL[tipo] || `${TYPE_LABELS[tipo]}s`;

const aFila = ({ node: n }) => ({
  clave: n.id,
  // Los cursos de otras plataformas conservan su enlace de afiliado.
  ...(n.externalUrl ? { href: n.externalUrl, afiliado: true } : { to: n.route || '/' }),
  titulo: n.title,
  dato: [n.typeLabel, n.areaLabels?.[0]].filter(Boolean).join(' · '),
  desc: n.description,
});

export default function BuscarPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const [input, setInput] = useState(q);
  const [type, setType] = useState('all');
  const [area, setArea] = useState('all');
  const [visibles, setVisibles] = useState(POR_PAGINA);

  useEffect(() => setInput(q), [q]);
  useEffect(() => { setType('all'); setArea('all'); }, [q]);
  useEffect(() => { setVisibles(POR_PAGINA); }, [q, type, area]);
  // Lo escrito pasa a la dirección tras una pausa corta.
  useEffect(() => {
    const termino = input.trim();
    if (termino === q) return undefined;
    const t = setTimeout(() => setParams(termino ? { q: termino } : {}, { replace: true }), 450);
    return () => clearTimeout(t);
  }, [input, q, setParams]);

  useEffect(() => {
    updatePageSeo({
      title: q ? `Resultados para “${q}” | Edvanta` : 'Buscar en Edvanta',
      description: 'Busca cursos, áreas profesionales, rutas, herramientas y artículos para químicos farmacéuticos en el ecosistema Edvanta.',
      canonical: 'https://edvanta.co/buscar',
      jsonLdId: 'buscar',
      jsonLd: { '@context': 'https://schema.org', '@type': 'SearchResultsPage', name: 'Buscador Edvanta', url: 'https://edvanta.co/buscar' },
    });
  }, [q]);

  const res = useMemo(() => searchContent(q, { limit: 200 }), [q]);

  // Áreas presentes en los resultados (para el filtro).
  const areasInResults = useMemo(() => {
    const present = new Set();
    res.flat.forEach(({ node }) => node.areaIds.forEach((id) => present.add(id)));
    return AREA_OPTIONS.filter((a) => present.has(a.id));
  }, [res]);

  const afterArea = useMemo(
    () => res.flat.filter(({ node }) => area === 'all' || node.areaIds.includes(area)),
    [res, area],
  );

  const typeCounts = useMemo(() => {
    const c = { all: afterArea.length };
    afterArea.forEach(({ node }) => { c[node.type] = (c[node.type] || 0) + 1; });
    return c;
  }, [afterArea]);

  const visible = useMemo(
    () => afterArea.filter(({ node }) => type === 'all' || node.type === type),
    [afterArea, type],
  );

  const groups = useMemo(() => {
    if (type !== 'all') return null;
    const byType = {};
    visible.forEach((item) => (byType[item.node.type] ||= []).push(item));
    return orderedTypeGroups(byType);
  }, [visible, type]);

  return (
    <Pagina>
      <Pg>
        <div className={`bp-corto${q ? ' bp-sinfoto' : ''}`}>
          <HeroeFoto
            carpeta={FOTOS_RECURSOS}
            foto="vademecum"
            alt="Una farmacéutica consulta un libro de referencia"
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Buscar' }]}
            icono={Search}
            etiqueta="Buscador"
            titulo={q ? <>Resultados para <em>«{q}»</em></> : <>Busca en <em>todo Edvanta</em></>}
            talla="md"
            lead={q
              ? `${res.total} ${res.total === 1 ? 'resultado' : 'resultados'} en cursos, áreas, rutas, herramientas y artículos.`
              : 'Cursos, áreas profesionales, rutas, herramientas y artículos.'}
            buscador={{
              etiqueta: 'Qué quieres buscar',
              ejemplo: 'Curso, tema o herramienta',
              valor: input,
              onCambio: setInput,
              nombre: 'q',
              sugerencias: q ? [] : ['Validaciones', 'Farmacovigilancia', 'Power BI', 'Hoja de vida'],
            }}
          />
        </div>

        <section className="s2 dr3" id="lista">
          <div className="wrap">
            {!q && (
              <div className="s2h">
                <h2>¿Por dónde empezar?</h2>
                <p>Escribe qué necesitas aprender o resolver, o entra directo a una sección.</p>
                <div className="act">
                  <Boton to="/cursos">Ver los cursos</Boton>
                  <Boton to="/articulos" tono="s">Ver los artículos</Boton>
                  <Boton to="/herramientas" tono="s">Ver las herramientas</Boton>
                </div>
              </div>
            )}

            {q && res.total === 0 && (
              <SinResultados
                nivel="h2"
                titulo={`No encontramos resultados para «${q}»`}
                texto="Prueba con un área (Calidad, Validaciones, Regulatorio) o una competencia (GMP, CAPA, HPLC, CSV)."
                cta="Pedir orientación por WhatsApp"
                href={EDVANTA_WHATSAPP_URL}
                externo
              />
            )}

            {q && res.total > 0 && (
              <>
                <h2 className="bp-fuera">Resultados</h2>
                <Pestanas
                  etiqueta="Tipo de contenido"
                  activa={type}
                  onCambio={setType}
                  items={[
                    { id: 'all', label: 'Todos', total: typeCounts.all },
                    ...TYPE_ORDER.filter((x) => typeCounts[x]).map((x) => ({ id: x, label: plural(x), total: typeCounts[x] })),
                  ]}
                />
                {/* Filtro por área */}
                {areasInResults.length > 1 && (
                  <p className="bp-area">
                    <label htmlFor="area-filter">Área</label>
                    <select id="area-filter" value={area} onChange={(e) => setArea(e.target.value)}>
                      <option value="all">Todas las áreas</option>
                      {areasInResults.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
                    </select>
                  </p>
                )}
                {visible.length === 0 && (
                  <SinResultados
                    titulo="No hay resultados con estos filtros"
                    cta="Quitar los filtros"
                    onClick={() => { setType('all'); setArea('all'); }}
                  />
                )}
                {groups?.map((g) => (
                  <div className="bp-res" key={g.type}>
                    <h3 className="bp-h3">{plural(g.type)}</h3>
                    <Lista items={g.items.slice(0, POR_GRUPO).map(aFila)} />
                    {g.items.length > POR_GRUPO && (
                      <div className="bp-mas">
                        <Boton tono="s" onClick={() => { setType(g.type); document.getElementById('lista')?.scrollIntoView(); }}>
                          Ver los {g.items.length} resultados
                        </Boton>
                      </div>
                    )}
                  </div>
                ))}
                {!groups && (
                  <>
                    <Lista items={visible.map(aFila)} visibles={visibles} />
                    {visible.length > visibles && (
                      <BotonMas onClick={() => setVisibles((v) => v + POR_PAGINA)} faltan={visible.length - visibles} />
                    )}
                  </>
                )}
              </>
            )}
          </div>
        </section>
      </Pg>
    </Pagina>
  );
}
