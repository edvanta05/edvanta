/** Menú de Studio. `permiso` oculta lo que no puedes usar; `externo` es una pantalla que ya existe en el aula; `sitio` no aplica a quien solo tiene cursos asignados. */
import {
  Archive, BookMarked, BookOpen, Bot, Building2, ClipboardList, FileText, FolderTree, GraduationCap, HeartHandshake, History, ImageIcon,
  LayoutDashboard, Library, LayoutTemplate, Megaphone, Pill, Quote, Route, School, Search, Settings, ShieldCheck, Stethoscope, Users, Wrench, Award, CircleHelp,
} from 'lucide-react';

export const NAV = [
  { titulo: 'Inicio', items: [{ a: '/studio', nombre: 'Dashboard', icono: LayoutDashboard, fin: true }] },
  { titulo: 'Formación', items: [
    { a: '/studio/escuelas', nombre: 'Escuelas', icono: School },
    { a: '/studio/cursos', nombre: 'Cursos', icono: GraduationCap },
    { a: '/studio/unidades', nombre: 'Unidades y módulos', icono: FolderTree },
    { a: '/studio/clases', nombre: 'Clases', icono: BookOpen },
    { a: '/studio/evaluaciones', nombre: 'Evaluaciones', icono: ClipboardList },
    { a: '/studio/preguntas', nombre: 'Banco de preguntas', icono: CircleHelp },
    { a: '/studio/rutas', nombre: 'Rutas de aprendizaje', icono: Route, sitio: true },
  ] },
  { titulo: 'Contenido científico', items: [
    { a: '/studio/vademecum', nombre: 'Vademécum', icono: Pill, sitio: true },
    { a: '/studio/articulos', nombre: 'Artículos científicos', icono: FileText, sitio: true },
    { a: '/studio/casos', nombre: 'Casos clínicos', icono: Stethoscope, sitio: true },
    { a: '/studio/referencias', nombre: 'Referencias científicas', icono: Quote },
  ] },
  { titulo: 'Sitio y comunidad', items: [
    { a: '/studio/guias', nombre: 'Guías y libros', icono: BookMarked, sitio: true },
    { a: '/studio/recursos', nombre: 'Recursos descargables', icono: Archive, sitio: true },
    { a: '/studio/herramientas', nombre: 'Herramientas profesionales', icono: Wrench, sitio: true },
    { a: '/studio/comunidades', nombre: 'Comunidades', icono: Users, sitio: true },
    { a: '/studio/contigo', nombre: 'Edvanta Contigo', icono: HeartHandshake, sitio: true },
    { a: '/studio/instituciones', nombre: 'Instituciones', icono: Building2, sitio: true },
    { a: '/studio/landings', nombre: 'Landing pages', icono: LayoutTemplate, sitio: true },
    { a: '/studio/marketing', nombre: 'Marketing', icono: Megaphone, sitio: true },
  ] },
  { titulo: 'Producción', items: [
    { a: '/studio/ia', nombre: 'Superagentes IA', icono: Bot, permiso: 'ia.usar' },
    { a: '/studio/medios', nombre: 'Biblioteca multimedia', icono: ImageIcon },
    { a: '/studio/plantillas', nombre: 'Plantillas y componentes', icono: Library },
    { a: '/studio/seo', nombre: 'SEO', icono: Search, sitio: true },
    { a: '/studio/historial', nombre: 'Historial editorial', icono: History },
  ] },
  { titulo: 'Administración', items: [
    { a: '/aula/admin/participantes', nombre: 'Estudiantes', icono: Users, externo: true },
    { a: '/studio/certificaciones', nombre: 'Certificaciones', icono: Award },
    { a: '/studio/permisos', nombre: 'Usuarios y permisos', icono: ShieldCheck, permiso: 'permisos.administrar' },
    { a: '/studio/configuracion', nombre: 'Configuración', icono: Settings, permiso: 'ia.ajustes' },
  ] },
];
