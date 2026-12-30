/**
 * Marco del aula de quien estudia: menú desplegable, buscador, avisos y
 * menú de la persona. En el celular, la barra de abajo.
 *
 * El menú no está siempre abierto: se abre con el botón de la barra de
 * arriba y se cierra solo al entrar a una página, con Escape o al tocar
 * fuera. Así el ancho completo queda para los cursos y las guías.
 */
import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useNavigate } from '../navegacion';
import {
  BadgePercent, BarChart3, Bell, Building2, ClipboardCheck, FolderOpen, GraduationCap, KeyRound, LayoutDashboard, LogOut, MessageCircle, MessagesSquare, Menu, NotebookText, Route as RouteIcon, MessageSquareText, UserRound, Users, X,
} from 'lucide-react';
import GlobalSearch from '../../components/edvanta/GlobalSearch';
import { waLink } from '../../config/links';
import LogoWhatsApp from '../../components/edvanta/LogoWhatsApp';
import { trackEvent } from '../../utils/analytics';
import { AyudaFlotante, mensajeDeAyuda } from '../components/AyudaWhatsApp';
import { get, post } from '../api';
import { Avatar, Carga, cx, haceCuanto, inicialesDe } from '../comunidad/piezas';
import { homeFor, useAulaSession } from '../session';
import { esDeInstitucion } from '../institucion';
import { marcaDeEmpresa } from '../../data/marcasDeEmpresa';
import { AULA_INSTITUCIONAL, Link, LinkDeOtraAula, NavLink, useBaseAula } from '../navegacion';
import '../aula-nueva.css';
import '../aula-red.css';
import '../aula-extras.css';
import '../aula-cuarto.css';

const MENU = [
  { to: '/aula/equipo', texto: 'Mi equipo', Icono: Building2, soloRol: 'empresa' },
  { to: '/aula', texto: 'Mi aula', Icono: LayoutDashboard, exacto: true, enCampus: 'Mi capacitación' },
  { to: '/aula/muro', texto: 'Muro', Icono: MessageCircle, salvo: '/aula/muro/estadisticas' },
  { to: '/aula/colegas', texto: 'Colegas', Icono: Users },
  { to: '/aula/salas', texto: 'Salas', Icono: MessagesSquare, tambien: ['/aula/proyectos', '/aula/concurso'] },
  { to: '/aula/materiales', texto: 'Materiales', Icono: FolderOpen, soloEmpresa: true },
  { to: '/aula/perfil', texto: 'Mi perfil', Icono: UserRound },
  // En el celular, Mensajes va arriba, junto a la campana.
  { to: '/aula/mensajes', texto: 'Mensajes', Icono: MessageSquareText, soloLateral: true },
  // En el celular la barra de abajo tiene cinco lugares; Estadísticas se abre desde el perfil, el muro y cada publicación.
  { to: '/aula/muro/estadisticas', texto: 'Estadísticas', Icono: BarChart3, soloLateral: true },
  // En el celular se llega desde el menú de la persona.
  // Del profesional por su cuenta: las instituciones no tienen afiliados.
  { to: '/aula/afiliados', texto: 'Afiliados', Icono: BadgePercent, soloLateral: true, soloProfesional: true },
];
const APRENDER = [
  { to: '/cursos', texto: 'Cursos', Icono: GraduationCap },
  { to: '/rutas', texto: 'Rutas', Icono: RouteIcon },
  { to: '/examenes', texto: 'Exámenes', Icono: ClipboardCheck },
  { to: '/guias', texto: 'Guías y kits', Icono: NotebookText },
];

/** Cierra un panel al hacer clic fuera o con Escape. */
function useCierre(abierto, cerrar) {
  const ref = useRef(null);
  useEffect(() => {
    if (!abierto) return undefined;
    const clic = (e) => { if (!ref.current?.contains(e.target)) cerrar(); };
    const tecla = (e) => {
      if (e.key !== 'Escape') return;
      cerrar();
      ref.current?.querySelector('button')?.focus();
    };
    document.addEventListener('mousedown', clic);
    document.addEventListener('keydown', tecla);
    return () => { document.removeEventListener('mousedown', clic); document.removeEventListener('keydown', tecla); };
  }, [abierto, cerrar]);
  return ref;
}

const CADA = 90_000;

function Avisos() {
  const [avisos, setAvisos] = useState({ data: undefined, error: null });
  const [abierto, setAbierto] = useState(false);
  const cerrar = useCallback(() => setAbierto(false), []);
  const ref = useCierre(abierto, cerrar);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const cargar = useCallback(() => get('/avisos')
    .then((data) => setAvisos({ data, error: null }))
    .catch((error) => setAvisos((a) => ({ ...a, error }))), []);

  // Al cambiar de página y cada minuto y medio, solo con la pestaña a la vista.
  useEffect(() => { cargar(); }, [cargar, pathname]);
  useEffect(() => {
    const id = setInterval(() => { if (!document.hidden) cargar(); }, CADA);
    return () => clearInterval(id);
  }, [cargar]);

  const sinLeer = avisos.data?.sinLeer || 0;
  const leer = async (id) => { await post('/avisos/leidos', id ? { id } : {}).catch(() => {}); cargar(); };
  const abrir = (a) => {
    setAbierto(false);
    if (!a.leido) leer(a.id);
    if (a.enlace) navigate(a.enlace);
  };

  return (
    <div className="nt" ref={ref}>
      <button className="bl" type="button" aria-label={sinLeer ? `Notificaciones, ${sinLeer} sin leer` : 'Notificaciones'} aria-expanded={abierto} onClick={() => setAbierto((v) => !v)}>
        <Bell className="i" aria-hidden="true" />{sinLeer > 0 && <i />}
      </button>
      {abierto && (
        <div className="sug np">
          <b>Notificaciones</b>
          <Carga estado={{ ...avisos, reload: cargar }} etiqueta="Cargando tus notificaciones">
            {({ items }) => (items.length ? (
              <>
                <ul>
                  {items.map((a) => (
                    <li key={a.id}>
                      <button type="button" className={cx('av1', !a.leido && 'nuevo')} onClick={() => abrir(a)}>
                        <span><b>{a.titulo}</b>{a.detalle && <em>{a.detalle}</em>}</span><small>{haceCuanto(a.creadoEl)}</small>
                      </button>
                    </li>
                  ))}
                </ul>
                {sinLeer > 0 && <button type="button" className="lkb" onClick={() => leer()}>Marcar todas como leídas</button>}
              </>
            ) : <p>No tienes notificaciones. Aquí te contamos cuando alguien te responda o tu sala agende una sesión.</p>)}
          </Carga>
        </div>
      )}
    </div>
  );
}

/** Cuántas conversaciones tienen algo sin leer: al cambiar de página, cada minuto y medio y cuando Mensajes avisa. */
function useMensajesSinLeer() {
  const [n, setN] = useState(0);
  const { pathname } = useLocation();
  const cargar = useCallback(() => get('/mensajes/sin-leer').then((d) => setN(d.sinLeer || 0)).catch(() => {}), []);
  useEffect(() => { cargar(); }, [cargar, pathname]);
  useEffect(() => {
    const id = setInterval(() => { if (!document.hidden) cargar(); }, CADA);
    window.addEventListener('aula:mensajes', cargar);
    return () => { clearInterval(id); window.removeEventListener('aula:mensajes', cargar); };
  }, [cargar]);
  return n;
}

function BotonMensajes({ sinLeer, activo }) {
  return (
    <Link to="/aula/mensajes" className={cx('bl msj', activo && 'on')} aria-current={activo ? 'page' : undefined} aria-label={sinLeer ? `Mensajes, ${sinLeer} sin leer` : 'Mensajes'}>
      <MessageSquareText className="i" aria-hidden="true" />{sinLeer > 0 && <em aria-hidden="true">{sinLeer > 9 ? '9+' : sinLeer}</em>}
    </Link>
  );
}

function MenuDePersona() {
  const { user, logout } = useAulaSession();
  const [abierto, setAbierto] = useState(false);
  const [saliendo, setSaliendo] = useState(false);
  const cerrar = useCallback(() => setAbierto(false), []);
  const ref = useCierre(abierto, cerrar);
  // Al salir se va al inicio de Edvanta y se recarga entero, para que no
  // quede nada de la sesión en memoria.
  const salir = async () => { setSaliendo(true); await logout(); window.location.replace('/'); };

  return (
    <div className="nt per" ref={ref}>
      <button type="button" className="me" aria-expanded={abierto} aria-label={`Menú de ${user.firstName}`} onClick={() => setAbierto((v) => !v)}>
        <Avatar iniciales={inicialesDe(user)} foto={user.fotoId} tam={46} />
        <span><b>{user.firstName}</b><small>Ver mi perfil</small></span>
      </button>
      {abierto && (
        <div className="sug np menu-per">
          <b>{user.fullName}</b>
          <Link to="/aula/perfil" onClick={cerrar}><UserRound className="i" aria-hidden="true" />Mi perfil</Link>
          {!esDeInstitucion(user) && <Link to="/aula/afiliados" onClick={cerrar}><BadgePercent className="i" aria-hidden="true" />Programa de afiliados</Link>}
          <Link to="/aula/cuenta" onClick={cerrar}><KeyRound className="i" aria-hidden="true" />Mi cuenta y contraseña</Link>
          {user.role !== 'participant' && (
            <Link to={homeFor(user)} onClick={cerrar}><LayoutDashboard className="i" aria-hidden="true" />{user.role === 'admin' ? 'Administración' : 'Mis cursos como docente'}</Link>
          )}
          <button type="button" onClick={salir} disabled={saliendo}><LogOut className="i" aria-hidden="true" />{saliendo ? 'Cerrando sesión…' : 'Cerrar sesión'}</button>
        </div>
      )}
    </div>
  );
}

export default function MarcoAula({ children }) {
  const { pathname } = useLocation();
  const { user } = useAulaSession();
  const principal = useRef(null);
  const primera = useRef(true);
  const [menu, setMenu] = useState(false);
  const botonMenu = useRef(null);
  const panel = useRef(null);

  // Al pasar de página el foco va al contenido, como al cargar una nueva.
  useEffect(() => {
    if (primera.current) { primera.current = false; return; }
    window.scrollTo(0, 0);
    setMenu(false);
    principal.current?.focus({ preventScroll: true });
  }, [pathname]);

  // Con el menú abierto: Escape lo cierra y el foco entra al panel, para
  // que quien navega con el teclado no se quede detrás.
  useEffect(() => {
    if (!menu) return undefined;
    const alTeclear = (e) => { if (e.key === 'Escape') { setMenu(false); botonMenu.current?.focus(); } };
    document.addEventListener('keydown', alTeclear);
    panel.current?.querySelector('a')?.focus();
    return () => document.removeEventListener('keydown', alTeclear);
  }, [menu]);

  const inicio = homeFor(user);
  const base = useBaseAula();
  const campus = base === AULA_INSTITUCIONAL;
  // En el campus manda la institución: su nombre en el menú y un acento
  // propio, para que nadie confunda su capacitación con el aula abierta.
  const institucion = user.companyName || 'tu institución';
  const marca = campus ? marcaDeEmpresa(institucion) : null;
  // «Materiales» es de las empresas: quien no pertenece a una no lo ve.
  const visibles = MENU.filter((m) => !(m.exacto && user.role === 'empresa') && (!m.soloEmpresa || user.companyId) && (!m.soloRol || m.soloRol === user.role)
    && !(m.soloProfesional && esDeInstitucion(user)));
  // Cinco lugares a lo sumo: al equipo de una empresa el perfil le queda arriba, en su foto.
  const mensajes = useMensajesSinLeer();
  const delCelular = visibles.filter((m) => !m.soloLateral && !(user.companyId && m.to === '/aula/perfil'));
  const dentro = (r) => r && (pathname === r || pathname.startsWith(`${r}/`));
  const activo = (m) => (m.exacto ? pathname === m.to : [m.to, ...(m.tambien || [])].some(dentro) && !dentro(m.salvo));
  const enlaces = (lista) => lista.map((m) => (
    <Link key={m.to} to={m.exacto ? inicio : m.to} className={activo(m) ? 'on' : undefined} aria-current={activo(m) ? 'page' : undefined}>
      <m.Icono className="i" aria-hidden="true" /><span>{(campus && m.enCampus) || m.texto}</span>
      {m.to === '/aula/mensajes' && mensajes > 0 && <em className="cnt">{mensajes > 9 ? '9+' : mensajes}<span className="sr-only"> sin leer</span></em>}
    </Link>
  ));

  return (
    <div className={cx('aula-root pa aula-nueva', campus && 'campus')}>
      <a className="saltar" href="#contenido-aula">Ir al contenido</a>
      <div className={cx('ap', menu && 'ap-menu')}>
        {menu && <button type="button" className="sdbg" aria-label="Cerrar el menú" onClick={() => setMenu(false)} />}
        <aside className={cx('sd', menu && 'on')} ref={panel} id="menu-del-aula" aria-hidden={menu ? undefined : true} inert={menu ? undefined : ''}>
          <div className="sdt">
            <Link className="logo" to="/" aria-label="Edvanta, ir al inicio"><img src="/img/logo-edvanta.png" width="124" height="68" alt="Edvanta" /></Link>
            <button type="button" className="mb" onClick={() => { setMenu(false); botonMenu.current?.focus(); }}>
              <X className="i" aria-hidden="true" /><span className="sr-only">Cerrar el menú</span>
            </button>
          </div>
          {campus && (
            <p className="sdi">
              {marca ? <img src={marca.logo} width={marca.ancho} height={marca.alto} alt={marca.nombre} /> : <><Building2 className="i" aria-hidden="true" /><b>{institucion}</b></>}
              <small>Capacitación empresarial</small>
            </p>
          )}
          <nav className="nv" aria-label={campus ? 'Campus' : 'Aula'}>{enlaces(visibles)}</nav>
          <nav className="n2" aria-label="Aprender">
            <b>{campus ? 'Por tu cuenta' : 'Aprender'}</b>
            {campus && <LinkDeOtraAula to="/aula"><LayoutDashboard className="i" aria-hidden="true" />Mi aula personal</LinkDeOtraAula>}
            {APRENDER.map((m) => <NavLink key={m.to} to={m.to}><m.Icono className="i" aria-hidden="true" />{m.texto}</NavLink>)}
          </nav>
          <a className="ay" href={waLink(mensajeDeAyuda({ nombre: user.firstName }))} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { origen: 'aula-menu', ruta: pathname })}>
            <LogoWhatsApp className="ayk-m" /><span><b>¿Tienes una duda?</b>Escríbele a Karla</span>
          </a>
        </aside>
        <div className="mn">
          <header className="tb">
            <button
              type="button" className="mb" ref={botonMenu} aria-expanded={menu} aria-controls="menu-del-aula"
              onClick={() => setMenu((x) => !x)}
            >
              <Menu className="i" aria-hidden="true" />
              <span className="sr-only">{menu ? 'Cerrar el menú' : 'Abrir el menú'}</span>
            </button>
            <Link className="logo lm" to="/" aria-label="Edvanta, ir al inicio"><img src="/img/logo-edvanta.png" width="84" height="46" alt="Edvanta" /></Link>
            {campus && (
              <span className={cx('tbi', marca && 'tbi-m')} title={institucion}>
                {marca ? <img src={marca.logo} width={marca.ancho} height={marca.alto} alt={marca.nombre} /> : <><Building2 className="i" aria-hidden="true" />{institucion}</>}
              </span>
            )}
            <GlobalSearch />
            <BotonMensajes sinLeer={mensajes} activo={/^\/(?:aula|campus)\/mensajes(?:\/|$)/.test(pathname)} />
            <Avisos />
            <MenuDePersona />
          </header>
          <div id="contenido-aula" ref={principal} tabIndex={-1} className="cont">
            <Suspense fallback={<main className="bd"><div className="espera" role="status"><span className="sr-only">Cargando la página</span><span /><span /><span /></div></main>}>
              {children || <Outlet />}
            </Suspense>
          </div>
        </div>
      </div>
      <nav className="bt" aria-label="Aula, móvil">{enlaces(delCelular)}</nav>
      <AyudaFlotante />
    </div>
  );
}
