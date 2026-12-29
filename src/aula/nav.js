/**
 * Navegación del aula. Cada módulo agrega aquí sus secciones cuando su
 * funcionalidad está completa: no se enlaza nada que no funcione.
 */
import { Activity, BadgePercent, BookOpen, Briefcase, Building2, ChartColumn, Compass, GraduationCap, Handshake, HeartHandshake, History, Inbox, LayoutDashboard, LifeBuoy, MailCheck, MailPlus, MessageSquare, MessagesSquare, PanelsTopLeft, PenLine, Send, Target, Users, UsersRound, Wallet } from 'lucide-react';

export const DOCENTE_NAV = [
  { to: '/aula/docente', label: 'Mis cursos', icon: BookOpen, end: true },
  { to: '/aula/muro', label: 'Comunidad', icon: MessagesSquare },
];

// Un solo menú, en el orden en que se trabaja: vender, cobrar, escribir, enseñar.
export const ADMIN_NAV = [
  {
    title: 'Inicio',
    items: [{ to: '/aula/admin', label: 'Resumen', icon: LayoutDashboard, end: true }],
  },
  {
    title: 'Ventas',
    items: [
      { to: '/aula/admin/estrategia', label: 'Estrategia comercial', icon: Compass },
      { to: '/aula/admin/embudo', label: 'Embudo de ventas', icon: Handshake },
      { to: '/aula/admin/analitica', label: 'Analítica y segmentos', icon: Activity },
      { to: '/aula/admin/solicitudes', label: 'Solicitudes de la web', icon: Inbox },
      { to: '/aula/admin/assist', label: 'Atención y ventas', icon: LifeBuoy },
      { to: '/aula/admin/afiliados', label: 'Afiliados', icon: BadgePercent },
      { to: '/aula/admin/seguimiento', label: 'Seguimiento', icon: Target },
    ],
  },
  {
    title: 'Finanzas',
    items: [
      { to: '/aula/admin/finanzas', label: 'Ingresos y gastos', icon: Wallet },
      { to: '/aula/admin/estadistica', label: 'Estadística', icon: ChartColumn },
    ],
  },
  {
    title: 'Correos',
    items: [
      { to: '/aula/admin/contactos', label: 'Contactos y correos', icon: MailCheck, end: true },
      { to: '/aula/admin/correos', label: 'Automáticos y campañas', icon: Send },
      { to: '/aula/admin/contactos/importar', label: 'Cargar una lista', icon: MailPlus },
    ],
  },
  {
    title: 'Formación',
    items: [
      { to: '/aula/admin/cursos', label: 'Cursos', icon: GraduationCap },
      { to: '/studio', label: 'Editar contenidos (Studio)', icon: PenLine },
      { to: '/aula/admin/participantes', label: 'Participantes', icon: Users },
      { to: '/aula/admin/grupos', label: 'Grupos', icon: UsersRound },
      { to: '/aula/admin/empresas', label: 'Empresas', icon: Building2 },
      { to: '/aula/admin/empresarial', label: 'Capacitación empresarial', icon: Briefcase },
      { to: '/aula/docente', label: 'Docencia', icon: BookOpen },
    ],
  },
  {
    title: 'Comunidad',
    items: [
      { to: '/aula/admin/comunidad', label: 'Muro, salas y proyectos', icon: MessagesSquare },
      { to: '/aula/admin/comunidades', label: 'Grupos de apoyo', icon: HeartHandshake },
      { to: '/aula/admin/comentarios', label: 'Comentarios', icon: MessageSquare },
    ],
  },
  {
    title: 'Control',
    items: [
      { to: '/aula/admin/auditoria', label: 'Bitácora', icon: History },
      { to: '/admin-paneles', label: 'Otros paneles', icon: PanelsTopLeft },
    ],
  },
];
