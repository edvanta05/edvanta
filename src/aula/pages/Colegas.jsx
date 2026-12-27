/**
 * ============================================================
 *  /aula/colegas — Colegas, el directorio de la red
 *
 *  Diseño «Edvanta, rediseño de landings - Red de Químicos
 *  Farmacéuticos» (dic-2026), páginas 9 y 15. Personas con el perfil
 *  visible, en «Descubrir» o «Siguiendo», por área y por nombre, área o
 *  ciudad. Cada tarjeta lleva su portada, su foto, su titular, su ciudad y
 *  el botón para seguir.
 *
 *  La API (GET /red/colegas) filtra y pagina; los filtros viven en la
 *  dirección (?ver=siguiendo&area=calidad&q=…) para que «atrás» funcione.
 *  El botón redondo abre la conversación con esa persona en Mensajes.
 * ============================================================
 */
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EyeOff, MapPin, MessageCircle, Plus, Search, UserCheck, Users } from 'lucide-react';
import { get, put } from '../api';
import { Avatar, Carga, cx, useAccion, Vacio } from '../comunidad/piezas';
import { useAsync } from '../hooks';
import { Link } from '../navegacion';
import { fotoDePortada } from '../perfil/portadaDelPerfil';
import '../aula-red.css';

const ESPERA_BUSQUEDA = 300;

function Tarjeta({ p, alCambiar }) {
  const { ocupado, error, correr } = useAccion();
  const portada = fotoDePortada(p.portadaId, p.portadaLista, 'media');
  const perfil = `/aula/perfil/${p.id}?origen=colegas`;
  const seguir = () => correr(async () => {
    const r = await put(`/red/seguir/${p.id}`, { activo: !p.loSigo });
    alCambiar({ ...p, loSigo: r.loSigo });
  });
  return (
    <li className="cg-tj">
      <div className={cx('cg-port', !portada && 'v')} aria-hidden="true">
        {portada && <img src={portada} alt="" width="800" height="200" loading="lazy" />}
      </div>
      <div className="cg-cu">
        <Link to={perfil} className="cg-av" tabIndex={-1} aria-hidden="true">
          <Avatar iniciales={p.iniciales} foto={p.foto} tam={88} disponible={p.disponible} />
        </Link>
        <h2><Link to={perfil}>{p.nombre}</Link></h2>
        {p.titular && <p className="cg-tit">{p.titular}</p>}
        {p.ciudad && <p className="cg-ciu"><MapPin className="i" aria-hidden="true" />{p.ciudad}</p>}
        <div className="cg-acc">
          <button
            type="button" className={cx('cg-seg', p.loSigo && 'on')} onClick={seguir} disabled={ocupado}
            aria-pressed={p.loSigo} aria-label={p.loSigo ? `Dejar de seguir a ${p.nombre}` : `Seguir a ${p.nombre}`}
          >
            {p.loSigo ? <><UserCheck className="i" aria-hidden="true" />Siguiendo</> : <><Plus className="i" aria-hidden="true" />Seguir</>}
          </button>
          <Link to={`/aula/mensajes/${p.id}`} className="cg-ver" aria-label={`Escribirle a ${p.nombre}`} title="Mensaje"><MessageCircle className="i" aria-hidden="true" /></Link>
        </div>
        {error && <p className="rs-errm" role="alert">{error}</p>}
      </div>
    </li>
  );
}

function Lista({ datos, filtros, alLimpiar }) {
  const [items, setItems] = useState(datos.items);
  const [pagina, setPagina] = useState(datos.pagina);
  const mas = useAccion();
  useEffect(() => { setItems(datos.items); setPagina(datos.pagina); }, [datos]);

  // En «Siguiendo», quien deja de seguir a alguien lo sigue viendo hasta
  // recargar: así puede deshacerlo con el mismo botón.
  const cambiar = (nuevo) => setItems((xs) => xs.map((x) => (x.id === nuevo.id ? nuevo : x)));
  const verMas = () => mas.correr(async () => {
    const siguiente = await get(`/red/colegas?${new URLSearchParams({ ...filtros, pagina: String(pagina + 1) })}`);
    setItems((xs) => [...xs, ...siguiente.items.filter((n) => !xs.some((x) => x.id === n.id))]);
    setPagina(siguiente.pagina);
  });

  if (!items.length) {
    if (filtros.q || filtros.area) {
      return (
        <Vacio icono={Search} titulo="Nadie coincide con tu búsqueda" accion={<button type="button" className="btn o" onClick={alLimpiar}>Ver todas las áreas</button>}>
          Prueba con otro nombre, otra área u otra ciudad.
        </Vacio>
      );
    }
    if (filtros.ver === 'siguiendo') {
      return (
        <Vacio icono={Users} titulo="Todavía no sigues a nadie" accion={<Link className="btn g" to="/aula/colegas">Descubrir colegas</Link>}>
          Cuando sigues a alguien, ves primero sus publicaciones en el muro.
        </Vacio>
      );
    }
    return (
      <Vacio icono={Users} titulo="Todavía no hay colegas con el perfil visible" accion={<Link className="btn g" to="/aula/perfil">Completar mi perfil</Link>}>
        Aquí aparecen quienes deciden mostrar su perfil a la comunidad.
      </Vacio>
    );
  }
  return (
    <>
      <ul className="cg-red">{items.map((p) => <Tarjeta key={p.id} p={p} alCambiar={cambiar} />)}</ul>
      {pagina < datos.paginas && (
        <div className="cg-mas">
          <button type="button" className="btn o" onClick={verMas} disabled={mas.ocupado}>{mas.ocupado ? 'Cargando…' : 'Ver más colegas'}</button>
          {mas.error && <p className="rs-errm" role="alert">{mas.error}</p>}
        </div>
      )}
    </>
  );
}

export default function Colegas() {
  const [params, setParams] = useSearchParams();
  const ver = params.get('ver') === 'siguiendo' ? 'siguiendo' : 'descubrir';
  const area = params.get('area') || '';
  const q = params.get('q') || '';
  const [texto, setTexto] = useState(q);

  // Cada cambio parte de lo último que se pidió, no del último render: la
  // navegación va en una transición y la búsqueda llega con espera, así que
  // escribir justo después de elegir un área no puede devolver la anterior.
  const ultimos = useRef(params);
  useEffect(() => { ultimos.current = params; }, [params]);
  const cambiar = (cambios) => {
    const siguiente = new URLSearchParams(ultimos.current);
    for (const [k, v] of Object.entries(cambios)) { if (v) siguiente.set(k, v); else siguiente.delete(k); }
    ultimos.current = siguiente;
    setParams(siguiente, { replace: 'q' in cambios });
  };

  // La búsqueda espera a que la persona deje de escribir.
  useEffect(() => { setTexto(q); }, [q]);
  useEffect(() => {
    if (texto.trim() === q) return undefined;
    const t = setTimeout(() => cambiar({ q: texto.trim() }), ESPERA_BUSQUEDA);
    return () => clearTimeout(t);
  }, [texto]); // eslint-disable-line react-hooks/exhaustive-deps

  const filtros = { ver, ...(area ? { area } : {}), ...(q ? { q } : {}) };
  const lista = useAsync(({ signal }) => get(`/red/colegas?${new URLSearchParams(filtros)}`, { signal }), [ver, area, q]);
  const d = lista.data;

  useEffect(() => { document.title = 'Colegas | Aula Edvanta'; }, []);

  return (
    <main className="bd cg">
      <header className="cg-cab">
        <h1>Colegas</h1>
        <label className="cg-bus">
          <Search className="i" aria-hidden="true" />
          <span className="sr-only">Buscar colegas por nombre, área o ciudad</span>
          <input type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Nombre, área o ciudad" maxLength={80} autoComplete="off" />
        </label>
      </header>

      <nav className="cg-tabs" aria-label="Colegas">
        <button type="button" aria-current={ver === 'descubrir' ? 'page' : undefined} onClick={() => cambiar({ ver: '' })}>Descubrir</button>
        <button type="button" aria-current={ver === 'siguiendo' ? 'page' : undefined} onClick={() => cambiar({ ver: 'siguiendo' })}>
          Siguiendo{d ? <span className="cg-n">{d.siguiendo}</span> : null}
        </button>
      </nav>

      {d && !d.yoVisible && (
        <p className="cg-aviso">
          <EyeOff className="i" aria-hidden="true" />
          <span>Tu perfil está oculto: tus colegas no te encuentran aquí. <Link to="/aula/perfil">Hacerlo visible</Link></span>
        </p>
      )}

      <div className="cg-cols">
        <nav className="cg-areas" aria-label="Áreas">
          <ul>
            <li><button type="button" aria-pressed={!area} onClick={() => cambiar({ area: '' })}>Todas las áreas</button></li>
            {(d?.areas || []).map((a) => (
              <li key={a.clave}>
                <button type="button" aria-pressed={area === a.clave} onClick={() => cambiar({ area: a.clave })}>
                  {a.nombre}{a.total ? <span className="cg-c">{a.total}</span> : null}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <section className="cg-lista" aria-label="Personas" aria-busy={lista.loading || undefined}>
          <Carga estado={lista} etiqueta="Cargando colegas" filas={3}>
            {(datos) => <Lista datos={datos} filtros={filtros} alLimpiar={() => { setTexto(''); cambiar({ area: '', q: '' }); }} />}
          </Carga>
        </section>
      </div>
    </main>
  );
}
