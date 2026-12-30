/**
 * ============================================================
 *  navEdvanta.js — Mapa de navegación de edvanta.co
 *
 *  Una sola fuente para el encabezado y el pie de página (diseño de
 *  dic-2026): la franja azul elige el público, y el botón «Explorar» abre
 *  un menú con las escuelas, los recursos y la carrera. Ese menú es el
 *  mismo en todo el sitio; los enlaces de pacientes, instituciones y
 *  Edvanta van debajo, con los del público de la página primero.
 *
 *  Feliz Sin Tiroides y AtenFarmaClinic usan este mismo encabezado y,
 *  debajo, la barra de su programa (config/navProgramas.js).
 * ============================================================
 */

import {
  BookMarked, BookOpenCheck, Briefcase, CalendarDays, ClipboardList, Compass, FileBadge, FileText, FlaskConical,
  GraduationCap, Library, Megaphone, MessagesSquare, MonitorPlay, Newspaper, Pill, Route,
  Stethoscope, UserRoundSearch, Users, Wrench,
} from 'lucide-react';
import { ESCUELAS } from '../data/edvanta/escuelas';

const ICONOS_ESCUELA = {
  HeartPulse: Stethoscope, ShieldCheck: FlaskConical, FileCheck2: FileBadge, Megaphone, MessagesSquare,
};

/* ── Menú «Explorar» (diseño de dic-2026) ─────────────────────
   Es el mismo en todo el sitio: tres columnas y, debajo, los enlaces de
   cada público y de Edvanta (EXPLORAR_MAS). */
export const EXPLORAR = [
  {
    title: 'Escuelas',
    items: [
      ...ESCUELAS.map((e) => ({ label: e.corto, to: `/escuelas/${e.slug}`, icon: ICONOS_ESCUELA[e.icono] || GraduationCap })),
      { label: 'Ver las cinco escuelas', to: '/escuelas', icon: GraduationCap },
      { label: 'Todos los cursos', to: '/cursos', icon: MonitorPlay },
    ],
  },
  {
    title: 'Recursos',
    items: [
      { label: 'Exámenes', to: '/examenes', icon: BookOpenCheck },
      { label: 'Casos clínicos', to: '/casos-clinicos', icon: ClipboardList },
      { label: 'Vademécum', to: '/vademecum', icon: Pill },
      { label: 'Ebooks', to: '/ebooks', icon: BookOpenCheck },
      { label: 'Guías y kits', to: '/guias', icon: BookMarked },
      { label: 'Artículos', to: '/articulos', icon: Newspaper },
      { label: 'Biblioteca profesional', to: '/recursos', icon: Library },
      { label: 'Herramientas', to: '/herramientas', icon: Wrench },
    ],
  },
  {
    title: 'Carrera',
    items: [
      { label: 'Rutas de aprendizaje', to: '/rutas', icon: Route },
      { label: 'Centro de empleo', to: '/empleo', icon: Briefcase },
      { label: 'Hoja de vida ATS', to: '/hoja-de-vida', icon: FileText },
      { label: 'Vitrina de talento', to: '/vitrina-de-talento-farmaceutico', icon: UserRoundSearch },
      { label: 'Carreras farmacéuticas', to: '/carreras', icon: Compass },
      { label: 'Comunidad', to: '/comunidad', icon: Users },
      { label: 'Webinars en vivo', to: '/webinars', icon: CalendarDays },
    ],
  },
];

/* ── Franja de públicos ───────────────────────────────────────
   Es la misma idea de la antigua franja Personal / Empresas, que la
   usuaria pidió conservar: elige a quién le habla el sitio. */
export const PUBLICOS_NAV = [
  { id: 'profesionales', label: 'Profesionales', to: '/escuelas' },
  { id: 'pacientes', label: 'Pacientes', to: '/contigo' },
  { id: 'instituciones', label: 'Instituciones', to: '/instituciones' },
];

/** Páginas de Feliz Sin Tiroides: son de pacientes. */
const FST = /^\/(feliz-sin-tiroides|academia|recetas|nutrifst|recurso|enfermedades|levotiroxina|nutricion-tiroidea)(\/|$)/;

export const contextoDe = (pathname) => {
  if (/^\/(pacientes|contigo|mi-cuidado|comunidades|medicamentos|salud)(\/|$)/.test(pathname) || FST.test(pathname)) return 'pacientes';
  if (/^\/(instituciones|empresas|alianzas)(\/|$)/.test(pathname)) return 'instituciones';
  // La Escuela de Marketing vende servicios a empresas; sus programas son de formación.
  if (/^\/escuelas\/marketing-y-comunicacion-farmaceutica(\/(?!programas(\/|$))|$)/.test(pathname)) return 'instituciones';
  // Páginas de la empresa: ninguna pestaña de público queda marcada.
  if (/^\/(sobre-edvanta|contacto|prensa)(\/|$)/.test(pathname)) return 'edvanta';
  return 'profesionales';
};

export const NAV_PACIENTES = [
  { label: 'Edvanta Contigo', to: '/contigo' },
  { label: 'Salud tiroidea', to: '/contigo/tiroides' },
  { label: 'Comunidades', to: '/comunidades' },
  { label: 'Medicamentos', to: '/medicamentos' },
  { label: 'Biblioteca de salud', to: '/salud' },
  { label: 'Mi cuidado', to: '/mi-cuidado' },
  { label: 'Planes', to: '/contigo/planes' },
];

export const NAV_INSTITUCIONES = [
  { label: 'Capacitación', to: '/instituciones#catalogo' },
  { label: 'Visitadores médicos', to: '/instituciones/visitadores-medicos' },
  { label: 'Webinars', to: '/webinars' },
  { label: 'Marketing', to: '/empresas/marketing' },
  { label: 'Paquetes', to: '/instituciones#paquetes' },
  { label: 'Talento', to: '/empresas/recluta-talento-farmaceutico' },
  { label: 'Propuesta', to: '/instituciones#solicitar-propuesta' },
];

export const NAV_EDVANTA = [
  { label: 'Sobre Edvanta', to: '/sobre-edvanta' },
  { label: 'Contacto', to: '/contacto' },
  { label: 'Verificar certificado', to: '/certificados' },
  { label: 'Edvanta Brasil', to: '/br' },
  { label: 'Buscar en Edvanta', to: '/buscar' },
];

/** Debajo de las tres columnas del menú Explorar. */
export const EXPLORAR_MAS = [
  { id: 'pacientes', title: 'Para pacientes', items: NAV_PACIENTES },
  { id: 'instituciones', title: 'Para instituciones', items: NAV_INSTITUCIONES },
  { id: 'edvanta', title: 'Edvanta', items: NAV_EDVANTA },
];

/** Lo que propone el buscador antes de escribir: cursos con página propia. */
export const CURSOS_PARA_EMPEZAR = [
  { label: 'Farmacoterapia de la Hipertensión Arterial', to: '/curso-de-farmacoterapia-de-la-hipertension-arterial' },
  { label: 'Farmacoterapia de la Diabetes', to: '/curso-de-farmacoterapia-de-la-diabetes' },
  { label: 'Buenas Prácticas de Manufactura, BPM', to: '/curso-de-buenas-practicas-de-manufactura-bpm' },
  { label: 'Farmacología Oncológica', to: '/curso-de-farmacologia-oncologica' },
  { label: 'Registro Sanitario de Medicamentos Biológicos', to: '/curso-de-registro-sanitario-de-medicamentos-biologicos' },
  { label: 'Presentaciones Efectivas y Storytelling', to: '/curso-de-presentaciones-efectivas-y-storytelling' },
];

/* ── Pie de página ────────────────────────────────────────── */
/** Las tres columnas de arriba (diseño de dic-2026). */
export const FOOTER_PRINCIPAL = [
  {
    title: 'Aprende',
    links: [
      { label: 'Cursos', to: '/cursos' },
      { label: 'Escuelas', to: '/escuelas' },
      { label: 'Rutas de aprendizaje', to: '/rutas' },
      { label: 'Guías y kits', to: '/guias' },
      { label: 'Concurso de artículos', to: '/concurso-de-articulos-cientificos' },
    ],
  },
  {
    title: 'Edvanta',
    links: [
      { label: 'Pacientes y cuidadores', to: '/contigo' },
      { label: 'Instituciones', to: '/instituciones' },
      { label: 'Alianzas', to: '/alianzas' },
      { label: 'Programa de afiliados', to: '/programa-de-afiliados' },
      { label: 'Sobre Edvanta', to: '/sobre-edvanta' },
    ],
  },
  {
    title: 'Ayuda',
    links: [
      { label: 'Contacto', to: '/contacto' },
      { label: 'Verificar certificado', to: '/certificados' },
      { label: 'Privacidad', to: '/privacidad' },
      { label: 'Términos de uso', to: '/terminos' },
    ],
  },
];

/** El mapa completo, debajo de las tres columnas. */
export const FOOTER_COLUMNS = [
  {
    title: 'Escuelas',
    links: [
      ...ESCUELAS.map((e) => ({ label: e.corto, to: `/escuelas/${e.slug}` })),
      { label: 'Todas las escuelas', to: '/escuelas' },
    ],
  },
  {
    title: 'Aprende',
    links: [
      { label: 'Cursos', to: '/cursos' },
      { label: 'Exámenes interactivos', to: '/examenes' },
      { label: 'Recursos para estudiantes', to: '/recursos-para-estudiantes-de-quimica-farmaceutica' },
      { label: 'Curso en vivo para auxiliares y regentes', to: '/curso-de-operacion-segura-del-servicio-farmaceutico' },
      { label: 'Guías y kits', to: '/guias' },
      { label: 'Artículos', to: '/articulos' },
      { label: 'Comunidad de químicos farmacéuticos', to: '/comunidad' },
      { label: 'Webinars y sesiones en vivo', to: '/webinars' },
      { label: 'Temas de la comunidad', to: '/comunidad/temas' },
      { label: 'Salas de estudio', to: '/aula/salas' },
      { label: 'Publicaciones de proyectos', to: '/publicaciones' },
      { label: 'Vademécum', to: '/vademecum' },
      { label: 'Casos clínicos para practicar', to: '/casos-clinicos' },
      { label: 'Biblioteca de referencias', to: '/recursos' },
    ],
  },
  {
    title: 'Pacientes',
    links: [
      { label: 'Edvanta Contigo', to: '/contigo' },
      { label: 'Salud tiroidea', to: '/contigo/tiroides' },
      { label: 'Comunidades por enfermedad', to: '/comunidades' },
      { label: 'Fichas de medicamentos', to: '/medicamentos' },
      { label: 'Biblioteca de salud', to: '/salud' },
      { label: 'Mi cuidado', to: '/mi-cuidado' },
      { label: 'Planes', to: '/contigo/planes' },
      { label: 'Feliz Sin Tiroides', to: '/feliz-sin-tiroides' },
    ],
  },
  {
    title: 'Instituciones',
    links: [
      { label: 'Capacitación para organizaciones', to: '/instituciones' },
      { label: 'Áreas de capacitación', to: '/instituciones#catalogo' },
      { label: 'Marketing y comunicación', to: '/empresas/marketing' },
      { label: 'Equipo que Cuida', to: '/instituciones/paquetes/equipo-que-cuida' },
      { label: 'Solicitar una propuesta', to: '/instituciones#solicitar-propuesta' },
      { label: 'Directorio de talento', to: '/empresas/recluta-talento-farmaceutico' },
      { label: 'Aula virtual', to: '/aula' },
    ],
  },
  {
    title: 'Para tu carrera',
    links: [
      { label: 'Hoja de vida ATS', to: '/hoja-de-vida' },
      { label: 'Centro de empleo', to: '/empleo' },
      { label: 'Vitrina de talento', to: '/vitrina-de-talento-farmaceutico' },
      { label: 'Carreras', to: '/carreras' },
      { label: 'Comunidad', to: '/comunidad' },
    ],
  },
  {
    title: 'Edvanta',
    links: [
      { label: 'Sobre Edvanta', to: '/sobre-edvanta' },
      { label: 'Alianzas académicas', to: '/alianzas' },
      { label: 'Prensa y citas', to: '/prensa' },
      { label: 'Contacto', to: '/contacto' },
      { label: 'Buscar en Edvanta', to: '/buscar' },
    ],
  },
  {
    title: 'Transparencia',
    links: [
      { label: 'Autora y revisora', to: '/autores/karla-hernandez' },
      { label: 'Política editorial', to: '/politica-editorial' },
      { label: 'Revisión clínica', to: '/politica-de-revision-clinica' },
      { label: 'Equipo editorial', to: '/equipo-editorial' },
      { label: 'Fuentes', to: '/fuentes' },
      { label: 'Metodología', to: '/metodologia' },
    ],
  },
];

export const FOOTER_LEGAL = [
  { label: 'Política de privacidad', to: '/privacidad' },
  { label: 'Tratamiento de datos', to: '/tratamiento-de-datos' },
  { label: 'Términos y condiciones', to: '/terminos' },
  { label: 'Reembolsos', to: '/reembolsos' },
  { label: 'Descargo médico', to: '/descargo-medico' },
  { label: 'Aviso de afiliados', to: '/afiliados' },
];

