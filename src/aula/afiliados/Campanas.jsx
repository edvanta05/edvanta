/** Campañas: todo lo que se puede promocionar, por escuela, con su comisión. */
import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, FileCheck2, GraduationCap, HeartPulse, Megaphone, MessagesSquare, Rocket, ShieldCheck } from 'lucide-react';
import { apiUrl } from '../../config/api';
import { ESCUELAS } from '../../data/edvanta/escuelas';
import { get } from '../api';
import { cop, entero } from '../formato';
import { useAsync } from '../hooks';
import { Button } from '../ui/Button';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../ui/States';
import { SearchInput } from '../ui/Table';
import { Segmented } from '../ui/Tabs';
import { SITIOS, buscar, categorias, deEscuela, fotoDe, grupos, gruposDeGuias, recientes, respaldoDe } from './datos';
import { ganado } from './comunes';
import { traerProductos } from './productos';

const ICONOS = { HeartPulse, ShieldCheck, FileCheck2, Megaphone, MessagesSquare };
const VER = [['todos', 'Todos'], ['sitios', 'Sitios'], ['escuelas', 'Escuelas'], ['cursos', 'Cursos'], ['guias', 'Guías'], ['ebooks', 'Ebooks']].map(([value, label]) => ({ value, label }));
const REJILLA = 'grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4';
const propia = (src) => (src?.startsWith('/api/') ? apiUrl(src) : src);

function Foto({ p }) {
  const [falla, setFalla] = useState(false);
  const { src, srcSet } = falla ? { src: respaldoDe(p) } : fotoDe(p);
  return (
    <img src={propia(src)} srcSet={srcSet} sizes={srcSet ? '(min-width: 1280px) 250px, (min-width: 768px) 30vw, 45vw' : undefined} alt="" width="320" height="180" loading="lazy" decoding="async"
      onError={() => setFalla(true)} className={`aspect-video w-full rounded-[var(--aula-radius)] bg-[var(--aula-primary-soft)] ${['ebook', 'guia'].includes(p.tipo) ? 'object-contain py-1.5' : 'object-cover'}`} />
  );
}

function Tarjeta({ p, onPromocionar }) {
  return (
    <li className="flex">
      <button type="button" onClick={() => onPromocionar(p)} aria-label={`Promocionar: ${p.nombre}`}
        className="group flex w-full flex-col rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-2.5 text-left transition-shadow hover:shadow-md">
        <Foto p={p} />
        <span className="mt-2.5 line-clamp-3 px-1 text-sm font-semibold leading-snug text-[var(--aula-text)]">{p.nombre}</span>
        <span className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1 pb-1 pt-2 text-xs">
          {p.comision ? <span className="font-semibold text-[var(--aula-success)]">Ganas {cop(p.comision)}</span> : p.sinComision ? <span className="text-[var(--aula-muted)]">Aún sin comisión</span> : <span />}
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--aula-primary)] group-hover:underline"><Rocket className="h-3.5 w-3.5" aria-hidden="true" />Promocionar</span>
        </span>
      </button>
    </li>
  );
}
const Rejilla = ({ lista, onPromocionar }) => <ul className={REJILLA}>{lista.map((p) => <Tarjeta key={p.id} p={p} onPromocionar={onPromocionar} />)}</ul>;

function Seccion({ titulo, accion, children, id }) {
  return (
    <section aria-labelledby={id}>
      <div className="mb-3 flex min-h-10 items-center justify-between gap-4"><h2 id={id} className="text-lg font-bold text-[var(--aula-primary)]">{titulo}</h2>{accion}</div>
      {children}
    </section>
  );
}

function Chips({ etiqueta, opciones, valor, onCambio }) {
  if (opciones.length < 2) return null;
  return (
    <div role="group" aria-label={etiqueta} className="mb-3 flex flex-wrap gap-2">
      {opciones.map((o) => (
        <button key={o} type="button" aria-pressed={valor === o} onClick={() => onCambio(valor === o ? null : o)}
          className={`min-h-9 rounded-full border px-3.5 py-1 text-sm font-medium ${valor === o ? 'border-[var(--aula-primary)] bg-[var(--aula-primary)] text-white' : 'border-[var(--aula-border-strong)] bg-white text-[var(--aula-text)] hover:bg-[var(--aula-primary-soft)]'}`}>{o}</button>
      ))}
    </div>
  );
}

function Grupo({ grupo, completo, onVerTodo, onPromocionar }) {
  const [chip, setChip] = useState(null);
  const lista = chip ? grupo.productos.filter((p) => p.categoria === chip) : grupo.productos;
  return (
    <Seccion id={grupo.id} titulo={grupo.nombre} accion={(
      <span className="flex shrink-0 gap-1">
        {completo && grupo.escuela && <Button size="sm" variant="secondary" icon={Rocket} onClick={() => onPromocionar(deEscuela(grupo.escuela))}>Promocionar la escuela</Button>}
        {!completo && grupo.productos.length > 4 && <Button size="sm" variant="ghost" onClick={onVerTodo} aria-label={`Ver todo: ${grupo.nombre}`}>Ver todo ({grupo.productos.length})</Button>}
      </span>
    )}>
      <Chips etiqueta={`Temas de ${grupo.nombre}`} opciones={categorias(grupo.productos)} valor={chip} onCambio={setChip} />
      <Rejilla lista={completo ? lista : lista.slice(0, 4)} onPromocionar={onPromocionar} />
    </Seccion>
  );
}

function Lanzamientos({ lista, onPromocionar }) {
  const [desde, setDesde] = useState(0);
  if (!lista.length) return null;
  return (
    <Seccion id="lanzamientos" titulo="Nuevos lanzamientos" accion={lista.length > 4 && (
      <span className="flex gap-1">
        <Button size="sm" variant="ghost" aria-label="Anteriores" disabled={desde === 0} onClick={() => setDesde(desde - 4)}><ChevronLeft className="h-5 w-5" aria-hidden="true" /></Button>
        <Button size="sm" variant="ghost" aria-label="Siguientes" disabled={desde + 4 >= lista.length} onClick={() => setDesde(desde + 4)}><ChevronRight className="h-5 w-5" aria-hidden="true" /></Button>
      </span>
    )}><Rejilla lista={lista.slice(desde, desde + 4)} onPromocionar={onPromocionar} /></Seccion>
  );
}

function Principales({ productos, onPromocionar }) {
  const { data } = useAsync(({ signal }) => get('/afiliados/campanas', { signal }), []);
  if (!data?.campanas.length) return null;
  const todo = [...productos, ...SITIOS, ...ESCUELAS.map(deEscuela)];
  return (
    <Seccion id="principales" titulo="Tus principales campañas">
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.campanas.map((c) => {
          const p = todo.find((x) => x.destino === c.destino) || { id: c.destino, tipo: 'sitio', nombre: c.nombre, destino: c.destino };
          return (
            <li key={c.destino} className="rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-3">
              <div className="flex items-start gap-3"><span className="w-20 shrink-0"><Foto p={p} /></span><p className="line-clamp-2 min-w-0 flex-1 text-sm font-semibold">{p.nombre}</p></div>
              <p className="mt-3 text-xs text-[var(--aula-muted)]">Últimos 7 días</p>
              <dl className="mt-1 flex items-end gap-5">
                {[['Clics', entero(c.clics)], ['Ventas', entero(c.ventas)], ['Comisión', ganado(c.ganado)]].map(([t, v]) => <div key={t}><dt className="text-xs text-[var(--aula-muted)]">{t}</dt><dd className="text-lg font-bold tabular-nums">{v}</dd></div>)}
              </dl>
              <Button className="mt-2" size="sm" variant="ghost" icon={Rocket} onClick={() => onPromocionar(p)} aria-label={`Promocionar en otra red: ${p.nombre}`}>Promocionar en otra red</Button>
            </li>
          );
        })}
      </ul>
    </Seccion>
  );
}

const Escuelas = ({ onVer, onPromocionar, conCursos }) => (
  <Seccion id="escuelas" titulo="Conoce nuestras escuelas">
    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {ESCUELAS.map((e) => {
        const Icono = ICONOS[e.icono] || GraduationCap;
        return (
          <li key={e.slug} className="flex items-center gap-3 rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-4">
            <Icono className="h-7 w-7 shrink-0 text-[var(--aula-secondary)]" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold leading-snug">{e.corto}</p>
              <span className="mt-1 flex flex-wrap gap-x-4 text-sm font-semibold text-[var(--aula-primary)]">
                {conCursos.has(e.slug) && <button type="button" className="min-h-8 hover:underline" onClick={() => onVer(e.slug)} aria-label={`Ver cursos: ${e.corto}`}>Ver cursos</button>}
                <button type="button" className="min-h-8 hover:underline" onClick={() => onPromocionar(deEscuela(e))} aria-label={`Promocionar: ${e.nombre}`}>Promocionar</button>
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  </Seccion>
);

const PUBLICO = [['pacientes', 'Pacientes'], ['profesionales', 'Profesionales'], ['universitarios', 'Universitarios'], ['estudiantes', 'Técnicos y tecnólogos']];
function Ebooks({ lista, completo, onVerTodo, onPromocionar }) {
  const [mapa, setMapa] = useState(null);
  const [chip, setChip] = useState(null);
  const [ver, setVer] = useState(24);
  // El catálogo de ebooks pesa: se pide solo al abrir esta sección completa.
  useEffect(() => {
    if (!completo) return undefined;
    let vivo = true;
    import('../../data/ebooks/catalogo').then((m) => { if (vivo) setMapa(new Map(m.EBOOKS.map((e) => [e.id, e.publico]))); }).catch(() => {});
    return () => { vivo = false; };
  }, [completo]);
  if (!lista.length) return completo ? <EmptyState title="Aún no hay ebooks a la venta" description="Cuando se publiquen, aparecerán aquí con su comisión." /> : null;
  const publico = PUBLICO.find(([, t]) => t === chip)?.[0];
  const filtrada = publico ? lista.filter((e) => mapa.get(e.id) === publico) : lista;
  return (
    <Seccion id="ebooks" titulo="Ebooks" accion={!completo && lista.length > 4 && <Button size="sm" variant="ghost" onClick={onVerTodo}>Ver todo ({lista.length})</Button>}>
      {completo && mapa && <Chips etiqueta="Público" opciones={PUBLICO.filter(([k]) => lista.some((e) => mapa.get(e.id) === k)).map(([, t]) => t)} valor={chip} onCambio={(v) => { setChip(v); setVer(24); }} />}
      <Rejilla lista={filtrada.slice(0, completo ? ver : 4)} onPromocionar={onPromocionar} />
      {completo && filtrada.length > ver && <Button className="mt-4" variant="secondary" onClick={() => setVer(ver + 24)}>Ver más ({filtrada.length - ver})</Button>}
    </Seccion>
  );
}

export function Campanas({ onPromocionar }) {
  const consulta = useAsync(() => traerProductos(), []);
  const [params, setParams] = useSearchParams();
  const [texto, setTexto] = useState('');
  const q = useDeferredValue(texto);
  const productos = consulta.data;
  const lista = useMemo(() => (productos ? grupos(productos) : []), [productos]);
  const guias = useMemo(() => (productos ? gruposDeGuias(productos) : []), [productos]);
  const resultados = useMemo(() => (q.trim() && productos ? buscar([...productos, ...SITIOS, ...ESCUELAS.map(deEscuela)], q) : null), [productos, q]);
  const nuevos = useMemo(() => (productos ? recientes(productos) : []), [productos]);
  if (consulta.error) return <ErrorState error={consulta.error} onRetry={consulta.reload} />;
  if (!productos) return <LoadingBlock rows={6} label="Cargando las campañas" />;

  const ver = VER.some((v) => v.value === params.get('ver')) ? params.get('ver') : 'todos';
  const grupo = [...lista, ...guias].find((g) => g.id === params.get('grupo'));
  const ir = (p) => { setTexto(''); setParams(p); };
  const ebooks = productos.filter((p) => p.tipo === 'ebook');
  const en = (...v) => v.includes(ver);
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput className="w-full sm:w-80" label="¿Qué quieres promocionar?" placeholder="¿Qué quieres promocionar?" value={texto} onChange={setTexto} />
        {!grupo && !resultados && <div className="max-w-full overflow-x-auto"><Segmented label="Mostrar" value={ver} onChange={(v) => ir(v === 'todos' ? {} : { ver: v })} options={VER} /></div>}
        {grupo && !resultados && <Button size="sm" variant="ghost" icon={ChevronLeft} onClick={() => ir({})}>Todas las campañas</Button>}
      </div>
      {resultados ? (
        <Seccion id="resultados" titulo={`${entero(resultados.length)} ${resultados.length === 1 ? 'resultado' : 'resultados'}`}>
          {resultados.length ? <Rejilla lista={resultados.slice(0, 40)} onPromocionar={onPromocionar} /> : <EmptyState title="Sin resultados" description="Prueba con otra palabra o pega abajo la dirección de la página." />}
          {resultados.length > 40 && <p className="mt-3 text-sm text-[var(--aula-muted)]">Se muestran los primeros 40. Escribe otra palabra para afinar.</p>}
        </Seccion>
      ) : grupo ? <Grupo key={grupo.id} grupo={grupo} completo onPromocionar={onPromocionar} /> : (
        <>
          {en('todos') && <Principales productos={productos} onPromocionar={onPromocionar} />}
          {en('todos', 'cursos') && <Lanzamientos lista={nuevos} onPromocionar={onPromocionar} />}
          {en('todos', 'sitios') && <Seccion id="sitios" titulo="Sitios"><Rejilla lista={SITIOS} onPromocionar={onPromocionar} /></Seccion>}
          {en('todos', 'escuelas') && <Escuelas conCursos={new Set(lista.map((g) => g.id))} onVer={(slug) => { ir({ grupo: slug }); window.scrollTo({ top: 0 }); }} onPromocionar={onPromocionar} />}
          {en('todos', 'cursos') && lista.map((g) => <Grupo key={g.id} grupo={g} onVerTodo={() => { ir({ grupo: g.id }); window.scrollTo({ top: 0 }); }} onPromocionar={onPromocionar} />)}
          {en('todos', 'guias') && guias[0]?.productos[0].sinComision && <Alert tone="info" title="Las guías todavía no generan comisión">Ya puedes crear y compartir sus enlaces y ver los clics. La comisión empieza cuando Edvanta active el reporte de ventas de Hotmart. Los cursos y ebooks que compren por tu enlace sí cuentan.</Alert>}
          {en('todos', 'guias') && guias.map((g) => <Grupo key={g.id} grupo={g} completo={ver === 'guias'} onVerTodo={() => { ir({ grupo: g.id }); window.scrollTo({ top: 0 }); }} onPromocionar={onPromocionar} />)}
          {en('todos', 'ebooks') && <Ebooks lista={ebooks} completo={ver === 'ebooks'} onVerTodo={() => { ir({ ver: 'ebooks' }); window.scrollTo({ top: 0 }); }} onPromocionar={onPromocionar} />}
        </>
      )}
      <p className="text-sm text-[var(--aula-muted)]">La comisión es un estimado con el precio de hoy en Colombia. La real se calcula sobre lo que pague la persona.</p>
    </div>
  );
}
