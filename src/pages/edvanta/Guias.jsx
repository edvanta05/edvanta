/**
 * ============================================================
 *  Guias.jsx — /guias · Guías y kits (propuesta de Karla, 31-dic-2026)
 *
 *    · Dos públicos con un selector: pacientes de tiroides y químicos
 *      farmacéuticos. #pacientes, #profesionales y #lista abren el suyo.
 *    · Las guías van a /guia/:slug. Los kits sin archivo listo para entregar
 *      se piden por WhatsApp; cuando lo haya, se agregan al carrito.
 *    · Lo que la persona toca en «¿Qué quieres resolver hoy?» y lo que
 *      escribe en el buscador no se mide ni se guarda: es información de salud.
 *
 *  Textos y precios: src/data/edvanta/landingGuias.js
 * ============================================================
 */
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Check, Search } from 'lucide-react';
import PortadaStudio from '../../components/PortadaStudio';
import { Pagina } from '../../components/edvanta/biblioteca';
import { FORM_ENDPOINT, PRIVACY_POLICY_URL } from '../../config/fst';
import { waLink } from '../../config/links';
import { useCart } from '../../context/CartContext';
import {
  buscarGuias, COLECCION_TIROIDES, GUIA_GRATIS, META_GUIAS, precioDesde, PUBLICOS_DE_GUIAS,
} from '../../data/edvanta/landingGuias';
import { GUIAS } from '../../data/edvanta/paginasInstitucionales';
import { seCobraEnLinea } from '../../data/entregaInmediata';
import { portadaChica } from '../../data/portadas';
import { rememberLeadEmail } from '../../lib/leadIdentity';
import { getAttribution, trackEvent } from '../../utils/analytics';
import { updatePageSeo } from '../../utils/seo';
import '../../styles/edvanta-guias.css';

const DEL_ANCLA = (hash) => {
  if (hash === '#pacientes') return 'pacientes';
  return /^#(profesionales|lista|kit-)/.test(hash) ? 'profesionales' : null;
};
const ABANICO = ['alimentacion-antiinflamatoria', 'nutrir-tu-tiroides-hashimoto', 'desinflama-tu-estomago-21-dias', 'jugos-digestivos-para-tu-tiroides', 'aprende-a-comer-con-hipotiroidismo'];

function Portada({ item, alt = `Portada: ${item.titulo}`, ...resto }) {
  return <PortadaStudio src={portadaChica(item.portada)} alt={alt} width="400" height="600" loading="lazy" decoding="async" {...resto} />;
}

/** Un enlace a la página de la guía o al kit dentro de esta misma página. */
function Destino({ item, children, ...resto }) {
  return item.kit ? <a href={item.to} {...resto}>{children}</a> : <Link to={item.to} {...resto}>{children}</Link>;
}

function Buscador({ publico, texto, setTexto }) {
  const [abierto, setAbierto] = useState(false);
  const hallados = buscarGuias(publico.items, texto);
  const irAlCatalogo = (e) => {
    e.preventDefault();
    setAbierto(false);
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <form className="bus" role="search" onSubmit={irAlCatalogo} onKeyDown={(e) => e.key === 'Escape' && setAbierto(false)}>
      <label htmlFor="buscar-guia">Buscar guías</label>
      <div className="bf">
        <Search size={24} aria-hidden="true" />
        <input id="buscar-guia" type="search" autoComplete="off" placeholder={publico.buscador} value={texto} onChange={(e) => { setTexto(e.target.value); setAbierto(true); }} />
        <button type="submit" className="bt">Buscar</button>
      </div>
      {abierto && texto.trim() && (
        <div className="sug">
          {hallados.slice(0, 4).map((i) => (
            <Destino key={i.clave} item={i} onClick={() => setAbierto(false)}>
              <Portada item={i} alt="" /><span>{i.titulo}</span><b>{i.precio}</b>
            </Destino>
          ))}
          {hallados.length === 0 && <p role="status">No encontramos una guía con esas palabras. Prueba con otra o mira la lista completa.</p>}
        </div>
      )}
      <div className="pop">
        <span>Prueba con:</span>
        {publico.sugerencias.map((s) => <button key={s} type="button" onClick={() => { setTexto(s); setAbierto(true); }}>{s}</button>)}
      </div>
    </form>
  );
}

function PedirKit({ item }) {
  const { addItem } = useCart();
  const navegar = useNavigate();
  const { kit, nombre } = item.producto;
  return seCobraEnLinea(kit.id)
    ? <button type="button" onClick={() => { addItem(kit); navegar('/carrito'); }} aria-label={`Agregar ${nombre} al carrito`}>Agregar al carrito</button>
    : <a href={waLink(`Hola, equipo Edvanta. Me interesa el ${nombre}. ¿Pueden darme más información?`)} target="_blank" rel="noopener noreferrer" aria-label={`Pedir ${nombre} por WhatsApp`}>Pedir por WhatsApp</a>;
}

function Catalogo({ publico, texto, setTexto, hash }) {
  const [tema, setTema] = useState('todas');
  const deKit = hash.startsWith('#kit-');
  useEffect(() => { if (texto || deKit) setTema('todas'); }, [texto, deKit]);
  const lista = buscarGuias(publico.items, texto).filter((i) => tema === 'todas' || i.tema === tema);
  return (
    <section className="cat" id="catalogo">
      <div className="w">
        <div className="hd">
          <div><h2>{publico.catalogo.titulo}</h2><p>{publico.catalogo.desc}</p></div>
          <div className="tabs" role="group" aria-label="Filtrar por tema">
            {publico.temas.map(([k, t]) => <button key={k} type="button" className={tema === k ? 'on' : undefined} aria-pressed={tema === k} onClick={() => setTema(k)}>{t}</button>)}
          </div>
        </div>
        {publico.id === 'pacientes' ? (
          <ul className="gr">
            {lista.map((i) => (
              <li key={i.clave}>
                <Link to={i.to}><Portada item={i} /><h3>{i.titulo}</h3><span className="pp"><b>{i.precio}</b><i>{i.accion}</i></span></Link>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="pl">
            {lista.map((i) => (
              <li key={i.clave} id={i.kit ? i.clave : undefined}>
                <Portada item={i} />
                <div>
                  <h3>{i.nombre}</h3>
                  <p>{i.desc}</p>
                  <dl><dt>Para</dt><dd>{i.para}</dd><dt>Formato</dt><dd>{i.formato}</dd></dl>
                  <p className="bu"><b>{i.precio}</b>{i.kit ? <PedirKit item={i} /> : <Link to={i.to} aria-label={`${i.accion}: ${i.titulo}`}>{i.accion}</Link>}</p>
                  {i.kit && <details className="kitd" open={hash === i.to || undefined}><summary>Qué incluye</summary><ul>{i.producto.kit.items.map((x) => <li key={x}>{x}</li>)}</ul></details>}
                </div>
              </li>
            ))}
          </ul>
        )}
        {lista.length === 0 && (
          <p className="vac" role="status">No hay guías con ese filtro. <button type="button" onClick={() => { setTexto(''); setTema('todas'); }}>Ver todas</button></p>
        )}
      </div>
    </section>
  );
}

function GuiaGratis() {
  const [correo, setCorreo] = useState('');
  const [acepta, setAcepta] = useState(false);
  const [estado, setEstado] = useState('listo'); // listo | enviando | enviado | error
  const enviar = async (e) => {
    e.preventDefault();
    setEstado('enviando');
    try {
      const r = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: correo, interest: 'levotiroxina', consent: acepta, resource: 'guia-como-tomar-levotiroxina', ...getAttribution() }),
      });
      if (!r.ok) throw new Error('respuesta');
      rememberLeadEmail(correo);
      trackEvent('lead_form_submit', { form: 'guias_guia_gratis' });
      setEstado('enviado');
    } catch { setEstado('error'); }
  };
  return (
    <section className="fr">
      <div className="w">
        <div>
          <h2>{GUIA_GRATIS.titulo}</h2>
          <p>{GUIA_GRATIS.desc}</p>
          {estado === 'enviado' ? <p role="status"><strong>Listo. Revisa tu correo:</strong> si no la ves, busca en la carpeta de spam.</p> : (
            <form onSubmit={enviar}>
              <label htmlFor="correo-guia">Tu correo</label>
              <div className="fl">
                <input id="correo-guia" type="email" required autoComplete="email" placeholder="nombre@correo.com" value={correo} onChange={(e) => setCorreo(e.target.value)} />
                <button type="submit" className="bt" disabled={estado === 'enviando'}>{estado === 'enviando' ? 'Enviando…' : 'Enviármela gratis'}</button>
              </div>
              <label className="ok">
                <input type="checkbox" required checked={acepta} onChange={(e) => setAcepta(e.target.checked)} />
                <span>He leído y autorizo el tratamiento de mis datos para recibir esta guía y comunicaciones educativas de Feliz Sin Tiroides, según la <a href={PRIVACY_POLICY_URL}>política de privacidad</a>. Puedo darme de baja cuando quiera.</span>
              </label>
              {estado === 'error' && <p role="alert" className="err">No pudimos enviarla. Intenta de nuevo o <Link to="/recurso/levotiroxina">descárgala aquí</Link>.</p>}
            </form>
          )}
        </div>
        <Portada item={{ ...GUIA_GRATIS, titulo: '¿Tomas bien tu levotiroxina? Guía gratis' }} />
      </div>
    </section>
  );
}

function Landing({ publico, elegir, hash }) {
  const [texto, setTexto] = useState('');
  const [cual, setCual] = useState(0);
  const paciente = publico.id === 'pacientes';
  const necesidad = publico.necesidades[cual];
  const item = publico.items.find((i) => (necesidad.kit ? i.kit === necesidad.kit : i.guia === necesidad.guia));
  return (
    <div className={`lg ${paciente ? 'p' : 'q'}`}>
      <div className="pub w" id={publico.id}>
        <div className="sw" role="group" aria-label="Para quién es">
          <button type="button" className={paciente ? 'on' : undefined} aria-pressed={paciente} onClick={() => elegir('pacientes')}>Soy paciente</button>
          <button type="button" className={paciente ? undefined : 'on'} aria-pressed={!paciente} onClick={() => elegir('profesionales')}>Soy químico farmacéutico</button>
        </div>
      </div>
      <section className="hero">
        {!paciente && (
          <picture>
            <source media="(max-width:1000px)" srcSet="/img/guias-landing/heroe-profesionales-movil.webp" width="900" height="923" />
            <img className="bg" src="/img/guias-landing/heroe-profesionales.webp" alt="" width="2400" height="1200" />
          </picture>
        )}
        <div className="w">
          <div className="htx">
            <h1><span>{publico.h1[0]}</span> <em>{publico.h1[1]}</em></h1>
            <p className="ld">{publico.lead}</p>
            <Buscador publico={publico} texto={texto} setTexto={setTexto} />
            <ul className="tr"><li>Desde <b>{precioDesde(publico)}</b></li><li>Escrito por Karla Hernández, química farmacéutica</li></ul>
          </div>
          {paciente && (
            <div className="fan" aria-hidden="true">
              {ABANICO.map((g) => <Portada key={g} item={publico.items.find((i) => i.guia === g)} alt="" loading="eager" />)}
            </div>
          )}
        </div>
      </section>

      <section className="need" id="resolver">
        <div className="w">
          <div className="nl">
            <h2>{publico.resolver.titulo}</h2>
            <p>{publico.resolver.desc}</p>
            <div className="chips">
              {publico.necesidades.map((n, i) => <button key={n.necesidad} type="button" className={i === cual ? 'on' : undefined} aria-pressed={i === cual} onClick={() => setCual(i)}>{n.necesidad}</button>)}
            </div>
          </div>
          <div className="res" aria-live="polite" style={{ background: necesidad.fondo }}>
            <Portada item={item} />
            <div>
              <h3>{item.titulo}</h3>
              <ul>{necesidad.puntos.map((p) => <li key={p}><Check size={24} aria-hidden="true" /><span>{p}</span></li>)}</ul>
              {!paciente && <p className="pq">{item.para}</p>}
              <p className="pr">{item.precio} <small>COP</small></p>
              <Destino item={item} className="bt">{publico.resolver.boton}</Destino>
            </div>
          </div>
        </div>
      </section>

      <Catalogo publico={publico} texto={texto} setTexto={setTexto} hash={hash} />

      {paciente && (
        <section className="col">
          <div className="w">
            <Portada item={{ ...COLECCION_TIROIDES, titulo: 'Tiroides desde cero' }} />
            <div>
              <h2>{COLECCION_TIROIDES.titulo}</h2>
              <p>{COLECCION_TIROIDES.desc}</p>
              <p className="pr">{COLECCION_TIROIDES.precio} <small>COP por la colección completa</small></p>
              <Link className="bt" to={COLECCION_TIROIDES.to}>Quiero la colección</Link>
            </div>
          </div>
        </section>
      )}
      {publico.criterio && (
        <section className="cr">
          <div className="w">
            <h2>{publico.criterio.titulo}</h2>
            <dl>{publico.criterio.puntos.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          </div>
        </section>
      )}

      <section className="au">
        <div className="w">
          <div className="ph"><img src="/img/guias-landing/karla-hernandez.webp" alt="Karla Hernández, química farmacéutica" width="800" height="1000" loading="lazy" decoding="async" /></div>
          <div>
            <h2>Lo escribe quien conoce el tema</h2>
            <p>{publico.autora}</p>
            {publico.especialidades && <ul className="ar">{publico.especialidades.map((e) => <li key={e}>{e}</li>)}</ul>}
            <p className="fi"><b>Karla Hernández</b><span>Química farmacéutica</span></p>
          </div>
        </div>
      </section>

      {paciente && <GuiaGratis />}

      <section className="fq">
        <div className="w">
          <h2>Antes de pagar</h2>
          <div>{publico.preguntas.map(([p, r], i) => <details key={p} open={i === 0 || undefined}><summary>{p}</summary><p>{r}</p></details>)}</div>
        </div>
      </section>
      <div className="w nota">
        <p>{publico.aviso}</p>
        {!paciente && <p>{GUIAS.otrasPlataformas} <Link to="/cursos#otras-plataformas">Ver los cursos recomendados</Link> · <Link to="/afiliados">Aviso de afiliados</Link></p>}
      </div>

      <div className="bar"><span>Desde <b>{precioDesde(publico)}</b></span><a className="bt" href="#resolver">{publico.resolver.movil}</a></div>
    </div>
  );
}

export default function Guias() {
  const { hash } = useLocation();
  const [id, setId] = useState(() => DEL_ANCLA(hash) || 'pacientes');
  useEffect(() => {
    const pedido = DEL_ANCLA(hash);
    if (pedido) setId(pedido);
  }, [hash]);
  // Al llegar con ancla, el destino se pinta después de elegir el público.
  useEffect(() => {
    if (hash.startsWith('#kit-')) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, id]);
  useEffect(() => updatePageSeo({ ...META_GUIAS, canonical: 'https://edvanta.co/guias' }), []);

  return <Pagina><Landing key={id} publico={PUBLICOS_DE_GUIAS[id]} elegir={setId} hash={hash} /></Pagina>;
}
