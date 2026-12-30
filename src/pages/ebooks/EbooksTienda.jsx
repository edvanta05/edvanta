import PortadaStudio from '../../components/PortadaStudio';
/**
 * ============================================================
 *  EbooksTienda.jsx — /ebooks · La Biblioteca Edvanta en ebooks
 *
 *  Todos los ebooks a la venta, con filtros por área, público y
 *  colección (?coleccion=<slug>) y un buscador por título. Cada tarjeta
 *  lleva a /ebooks/:slug, donde se compra con Mercado Pago.
 *  Datos: src/data/ebooks/catalogo.js (lo genera la fábrica de ebooks).
 * ============================================================
 */
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Lock, Mail, Search } from 'lucide-react';
import { Migas } from '../../components/edvanta/instituciones';
import { BotonMas, Pagina, Pg } from '../../components/edvanta/biblioteca';
import { COLECCIONES_EBOOKS, EBOOKS } from '../../data/ebooks/catalogo';
import { GRUPOS, GRUPO_DEL_AREA, PUBLICO_CORTO, SITIO, pesos } from '../../lib/ebooks';
import { updatePageSeo } from '../../utils/seo';
import '../../styles/edvanta-ebooks.css';

const A_LA_VISTA = 24;
const seVende = (e) => ['aprobado', 'revisado'].includes(e.estado) && e.precio;
const A_LA_VENTA = EBOOKS.filter(seVende);
const COLECCION = Object.fromEntries(COLECCIONES_EBOOKS.map((c) => [c.slug, c]));
const ORDEN_GRUPO = Object.fromEntries(GRUPOS.map(([k], i) => [k, i]));
// Por área, luego colección y volumen: los de una serie quedan juntos.
const ORDENADOS = [...A_LA_VENTA].sort((a, b) => (ORDEN_GRUPO[GRUPO_DEL_AREA[a.area]] ?? 9) - (ORDEN_GRUPO[GRUPO_DEL_AREA[b.area]] ?? 9)
  || COLECCION[a.coleccion].nombre.localeCompare(COLECCION[b.coleccion].nombre, 'es')
  || (a.volumen?.n || 0) - (b.volumen?.n || 0));
const PRECIOS = [...new Set(A_LA_VENTA.map((e) => e.precio))];
const PUBLICOS = ['profesionales', 'universitarios', 'estudiantes', 'pacientes'];
const normal = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export default function EbooksTienda() {
  const [params, setParams] = useSearchParams();
  const coleccion = COLECCION[params.get('coleccion')] || null;
  const [grupo, setGrupo] = useState('todos');
  const [publico, setPublico] = useState('todos');
  const [buscar, setBuscar] = useState('');
  const [todas, setTodas] = useState(false);

  useEffect(() => {
    updatePageSeo({
      title: coleccion ? `${coleccion.nombre}: ebooks | Edvanta` : `Ebooks de farmacia y salud: ${A_LA_VENTA.length} títulos | Edvanta`,
      description: coleccion
        ? `${coleccion.ebooks.length} ebooks de la colección ${coleccion.nombre}, en PDF para leer o imprimir. Pago con Mercado Pago y descarga inmediata.`
        : `${A_LA_VENTA.length} ebooks para químicos farmacéuticos, estudiantes y pacientes: farmacología clínica, calidad, marketing farmacéutico y salud. PDF con descarga inmediata.`,
      canonical: `${SITIO}/ebooks`,
      jsonLdId: 'ebooks',
      jsonLd: [{
        '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Ebooks de Edvanta', url: `${SITIO}/ebooks`,
        mainEntity: { '@type': 'ItemList', numberOfItems: A_LA_VENTA.length, itemListElement: ORDENADOS.slice(0, 30).map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITIO}/ebooks/${e.slug}`, name: e.titulo })) },
      }],
    });
  }, [coleccion]);

  const lista = useMemo(() => {
    const q = normal(buscar.trim());
    return ORDENADOS.filter((e) => (!coleccion || e.coleccion === coleccion.slug)
      && (grupo === 'todos' || GRUPO_DEL_AREA[e.area] === grupo)
      && (publico === 'todos' || e.publico === publico)
      && (!q || normal(`${e.titulo} ${e.subtitulo || ''} ${COLECCION[e.coleccion].nombre}`).includes(q)));
  }, [coleccion, grupo, publico, buscar]);

  const cuenta = (k, campo) => A_LA_VENTA.filter((e) => (campo === 'grupo' ? GRUPO_DEL_AREA[e.area] === k : e.publico === k)).length;
  const verTodas = () => { setParams({}); setGrupo('todos'); setPublico('todos'); setBuscar(''); };

  return (
    <Pagina>
      <Pg className="eb">
        <section className="hb in-h bp-hart eb-heroe-tienda">
          <Migas items={[{ label: 'Inicio', to: '/' }, { label: 'Ebooks', ...(coleccion ? { to: '/ebooks' } : {}) }, ...(coleccion ? [{ label: coleccion.nombre }] : [])]} />
          <div className="wrap">
            <div className="tx">
              <h1>{coleccion ? coleccion.nombre : <>{A_LA_VENTA.length} ebooks para aprender y <em>cuidar mejor</em></>}</h1>
              <p className="ld">
                {coleccion
                  ? `${coleccion.ebooks.length} ${coleccion.ebooks.length === 1 ? 'ebook' : 'volúmenes'} · ${coleccion.area} · ${PUBLICO_CORTO[coleccion.publico]}`
                  : 'Farmacología clínica, calidad, marketing farmacéutico y guías para pacientes. Escritos desde los cursos y artículos de Edvanta, con imágenes de revistas científicas y referencias.'}
              </p>
              {PRECIOS.length === 1 && <p className="bp-precio"><strong>{pesos(PRECIOS[0])}</strong> <span>COP por ebook · PDF para leer o imprimir</span></p>}
              <ul className="pf">
                <li><Lock className="i" aria-hidden="true" />Pago seguro con Mercado Pago</li>
                <li><Mail className="i" aria-hidden="true" />Descarga en tu correo apenas se aprueba el pago</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="s2 pl" id="vitrina">
          <div className="wrap">
            {coleccion ? (
              <p className="eb-filtro-col">Colección: <strong>{coleccion.nombre}</strong> · <button type="button" className="ul" onClick={verTodas}>Ver todos los ebooks</button></p>
            ) : (
              <>
                <div className="tb2" role="group" aria-label="Filtrar por área">
                  {[['todos', 'Todos'], ...GRUPOS].map(([k, t]) => (
                    <button key={k} type="button" className={grupo === k ? 'on' : undefined} aria-pressed={grupo === k} onClick={() => { setGrupo(k); setTodas(false); }}>
                      {t}<em>{k === 'todos' ? A_LA_VENTA.length : cuenta(k, 'grupo')}</em>
                    </button>
                  ))}
                </div>
                <div className="eb-filtros">
                  <label className="eb-buscar">
                    <Search className="i" aria-hidden="true" />
                    <span className="sr-only">Buscar un ebook</span>
                    <input type="search" value={buscar} onChange={(ev) => { setBuscar(ev.target.value); setTodas(false); }} placeholder="Busca por tema: diabetes, auditoría, tiroides…" />
                  </label>
                  <label className="eb-select">
                    <span>Para</span>
                    <select value={publico} onChange={(ev) => { setPublico(ev.target.value); setTodas(false); }}>
                      <option value="todos">Todos los públicos</option>
                      {PUBLICOS.map((p) => <option key={p} value={p}>{PUBLICO_CORTO[p]} ({cuenta(p, 'publico')})</option>)}
                    </select>
                  </label>
                </div>
              </>
            )}
            <p className="eb-resultado" aria-live="polite">{lista.length} {lista.length === 1 ? 'ebook' : 'ebooks'}</p>
            <ul className="bp-est eb-lista">
              {lista.map((e, i) => (
                <li key={e.slug} hidden={!todas && i >= A_LA_VISTA}>
                  <Link to={`/ebooks/${e.slug}`}>
                    <span className="bk3"><PortadaStudio src={e.portada} alt="" width="640" height="904" loading={i < 8 ? 'eager' : 'lazy'} decoding="async" /></span>
                    <small>{COLECCION[e.coleccion].nombre}{e.volumen ? ` · Vol. ${e.volumen.n}` : ''}</small>
                    <h3>{e.titulo}</h3>
                    <p>{PUBLICO_CORTO[e.publico]} · {e.paginas} páginas</p>
                    <span className="ul">{pesos(e.precio)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {!todas && lista.length > A_LA_VISTA && <BotonMas onClick={() => setTodas(true)} faltan={lista.length - A_LA_VISTA}>Mostrar más ebooks</BotonMas>}
            {lista.length === 0 && <p className="eb-vacio">No hay ebooks con ese filtro. <button type="button" className="ul" onClick={verTodas}>Ver todos</button></p>}
          </div>
        </section>
      </Pg>
    </Pagina>
  );
}
