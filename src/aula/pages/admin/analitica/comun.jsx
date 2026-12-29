/**
 * Piezas compartidas del panel de analítica (/aula/admin/analitica):
 * nombres legibles de canales, áreas y eventos, formatos de tiempo y
 * el periodo elegido, que vive en la dirección (?dias=) para que el
 * enlace se pueda compartir y las pestañas lo conserven.
 */
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowDownRight, ArrowLeft, ArrowUpRight, Minus } from 'lucide-react';
import { Link } from '../../../navegacion';

export const PERIODOS = [
  { value: 1, label: 'Hoy' },
  { value: 7, label: '7 días' },
  { value: 30, label: '30 días' },
  { value: 90, label: '90 días' },
  { value: 365, label: '1 año' },
];

/** Periodo en la dirección: ?dias=30 (30 por defecto). */
export function usePeriodo(porDefecto = 30) {
  const [params, setParams] = useSearchParams();
  const n = Number(params.get('dias'));
  const dias = PERIODOS.some((p) => p.value === n) ? n : porDefecto;
  const setDias = (d) => {
    const siguiente = new URLSearchParams(params);
    if (d === porDefecto) siguiente.delete('dias'); else siguiente.set('dias', String(d));
    setParams(siguiente, { replace: true });
  };
  return [dias, setDias];
}

/** Lleva el periodo actual a otra pestaña. */
export const conPeriodo = (ruta, dias) => (dias && dias !== 30 ? `${ruta}${ruta.includes('?') ? '&' : '?'}dias=${dias}` : ruta);

export const CANAL = {
  organico: 'Buscadores (orgánico)',
  ia: 'Asistentes de IA',
  directo: 'Directo',
  social: 'Redes sociales',
  email: 'Correo',
  pagado: 'Publicidad pagada',
  afiliado: 'Afiliados',
  referido: 'Otros sitios',
  campana: 'Otras campañas',
};
export const nombreCanal = (c) => CANAL[c] || c || 'Sin dato';

export const AREA = {
  inicio: 'Inicio',
  aula: 'Aula: estudio',
  cursos: 'Cursos y fichas',
  tienda: 'Tienda, guías y ebooks',
  contenidos: 'Artículos y recursos',
  carrera: 'Carrera y empleo',
  comunidad: 'Comunidad y webinars',
  instituciones: 'Empresas e instituciones',
  atenfarma: 'AtenFarmaClinic y Vida 360 Pro',
  pacientes: 'Pacientes y salud',
  medicamentos: 'Medicamentos y vademécum',
  brasil: 'Edvanta Brasil',
  institucional: 'Sobre Edvanta y legales',
  otras: 'Otras páginas',
};
export const nombreArea = (a) => AREA[a] || a || 'Otras páginas';

/** Una ruta guardada sin detalle (páginas de salud de una persona identificable) llega como «(área)». */
export function nombreRuta(ruta) {
  if (!ruta) return '—';
  const m = /^\((.+)\)$/.exec(ruta);
  return m ? `${nombreArea(m[1])} (sin detalle)` : ruta;
}

export const DISPOSITIVO = { celular: 'Celular', computador: 'Computador', tableta: 'Tableta' };
export const ETAPA = {
  visitante: 'Visitante', lead: 'Contacto', cuenta: 'Con cuenta', estudiante: 'Estudiante', cliente: 'Cliente',
};
export const TEMPERATURA = {
  caliente: { label: 'Caliente', tone: 'danger' },
  tibio: { label: 'Tibio', tone: 'warning' },
  frio: { label: 'Frío', tone: 'info' },
};

// Los eventos que manda el sitio, con un nombre que se entiende.
const EVENTO = {
  pagina: 'Vio una página',
  lectura: 'Tiempo de lectura',
  clic: 'Clic marcado',
  clic_externo: 'Salió a otro sitio',
  descarga: 'Descargó un archivo',
  correo_click: 'Clic en un correo',
  llamada_click: 'Clic para llamar',
  identificado: 'Se identificó (dejó su correo)',
  whatsapp_click: 'Clic a WhatsApp',
  lead_enviado: 'Envió un formulario de contacto',
  lead_form_submit: 'Envió un formulario de recurso',
  lead_form_view: 'Vio un formulario de recurso',
  lead_form_start: 'Empezó un formulario de recurso',
  solicitud_enviada: 'Envió una solicitud',
  signup_completed: 'Creó su cuenta',
  signup_error: 'Error al crear la cuenta',
  signup_existing_account: 'Ya tenía cuenta',
  signup_help_whatsapp: 'Pidió ayuda con la cuenta',
  signup_confirmation_pending: 'Cuenta sin confirmar',
  signup_confirmation_resent: 'Reenvió la confirmación',
  signup_open_inbox: 'Abrió su correo para confirmar',
  catalogo_click: 'Clic en el catálogo',
  catalogo_filtro: 'Filtró el catálogo',
  curso_cta_click: 'Clic para inscribirse a un curso',
  hotmart_click: 'Clic a Hotmart',
  hotmart_clicked: 'Clic a Hotmart',
  guia_compra_click: 'Clic para comprar una guía',
  guia_ver_click: 'Clic para ver una guía',
  guia_venta_click: 'Clic de venta de guía',
  guia_vista: 'Vio una guía',
  guide_clicked: 'Clic en una guía',
  guide_viewed: 'Vio una guía',
  free_resource_download: 'Descargó un recurso gratis',
  free_guide_requested: 'Pidió una guía gratis',
  community_signup: 'Se inscribió a un grupo de apoyo',
  community_join_clicked: 'Clic para unirse a un grupo',
  community_clicked: 'Clic en comunidad',
  community_click: 'Clic en comunidad',
  webinar_registro_click: 'Clic para inscribirse a un webinar',
  nav_click: 'Clic en el menú',
  hero_cta_click: 'Clic en la portada',
  hero_cta_clicked: 'Clic en la portada',
  ofertas_click: 'Clic en ofertas',
  franja_promo_click: 'Clic en la franja de promoción',
  product_view: 'Vio un producto',
  ruta_comprar: 'Clic para comprar una ruta',
  program_contact_click: 'Clic para contactar un programa',
  servicio_abierto: 'Abrió un servicio',
  review_submit: 'Dejó una opinión',
  resource_saved: 'Guardó un recurso',
  tutorial_play: 'Reprodujo un tutorial',
  checkout_iniciado: 'Empezó un pago',
  compra: 'Compró',
};
export const nombreEvento = (t) => EVENTO[t] || String(t || '').replaceAll('_', ' ');

/** 75 → «1 min 15 s». */
export function duracion(seg) {
  const s = Math.round(Number(seg) || 0);
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  if (m < 60) return s % 60 ? `${m} min ${s % 60} s` : `${m} min`;
  const h = Math.floor(m / 60);
  return m % 60 ? `${h} h ${m % 60} min` : `${h} h`;
}

const FECHA_HORA = new Intl.DateTimeFormat('es-CO', { timeZone: 'America/Bogota', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
const HORA = new Intl.DateTimeFormat('es-CO', { timeZone: 'America/Bogota', hour: 'numeric', minute: '2-digit', second: '2-digit' });
const FECHA = new Intl.DateTimeFormat('es-CO', { timeZone: 'America/Bogota', day: 'numeric', month: 'short', year: 'numeric' });
export const fechaHora = (iso) => (iso ? FECHA_HORA.format(new Date(iso)) : '—');
export const hora = (iso) => (iso ? HORA.format(new Date(iso)) : '—');
export const fecha = (iso) => (iso ? FECHA.format(new Date(iso)) : '—');

export function haceCuanto(iso, ahora = Date.now()) {
  if (!iso) return '—';
  const s = Math.max(0, Math.round((ahora - new Date(iso).getTime()) / 1000));
  if (s < 60) return 'hace un momento';
  if (s < 3600) return `hace ${Math.floor(s / 60)} min`;
  if (s < 86400) return `hace ${Math.floor(s / 3600)} h`;
  const d = Math.floor(s / 86400);
  return d === 1 ? 'ayer' : `hace ${d} días`;
}

/** Los datos de un evento en una línea: «curso: Farmacología · origen: ficha». */
export function datosEnLinea(datos) {
  if (!datos || typeof datos !== 'object') return '';
  return Object.entries(datos)
    .filter(([, v]) => v !== null && v !== undefined && v !== '')
    .slice(0, 5)
    .map(([k, v]) => `${k}: ${String(v).slice(0, 60)}`)
    .join(' · ');
}

/** Cambio frente al periodo anterior, con flecha y texto (nunca solo color). */
export function Cambio({ actual, anterior, menosEsMejor = false }) {
  if (!anterior) {
    return <span className="text-xs text-[var(--aula-muted)]">{actual ? 'Sin datos del periodo anterior' : 'Igual que el periodo anterior'}</span>;
  }
  const p = Math.round(((actual - anterior) / Math.abs(anterior)) * 100);
  const Icono = p > 0 ? ArrowUpRight : p < 0 ? ArrowDownRight : Minus;
  const bueno = p === 0 ? null : (p > 0) !== menosEsMejor;
  const tono = bueno === null ? 'text-[var(--aula-muted)]' : bueno ? 'text-[var(--aula-success)]' : 'text-[var(--aula-danger)]';
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold ${tono}`}>
      <Icono className="h-3.5 w-3.5" aria-hidden="true" />
      {p > 0 ? '+' : p < 0 ? '−' : ''}{Math.abs(p)} % frente al periodo anterior
    </span>
  );
}

/** Tabla liviana para listas cortas (sin paginación ni orden). */
export function Lista({ columnas, filas, vacio = 'Sin datos en el periodo.', clave = (f, i) => i, limite = null }) {
  const [todas, setTodas] = useState(false);
  if (!filas?.length) return <p className="text-sm text-[var(--aula-muted)]">{vacio}</p>;
  const corta = limite && !todas && filas.length > limite;
  const visibles = corta ? filas.slice(0, limite) : filas;
  return (
    <>
    <div className="-mx-5 overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-[var(--aula-surface-muted)] text-left text-xs uppercase tracking-wide text-[var(--aula-muted)]">
          <tr>{columnas.map((c) => <th key={c.titulo} scope="col" className={`whitespace-nowrap px-5 py-2 font-semibold ${c.derecha ? 'text-right' : ''}`}>{c.titulo}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-[var(--aula-border)]">
          {visibles.map((f, i) => (
            <tr key={clave(f, i)}>
              {columnas.map((c) => (
                <td key={c.titulo} className={`px-5 py-2 align-top ${c.derecha ? 'whitespace-nowrap text-right tabular-nums' : ''} ${c.clase || ''}`}>{c.valor(f)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {corta && (
      <button type="button" onClick={() => setTodas(true)} className="mt-3 text-sm font-semibold text-[var(--aula-primary)] hover:underline">
        Ver {filas.length - limite} más
      </button>
    )}
    </>
  );
}

/** Fracción como porcentaje entero, o «—» sin base. */
export const porcentaje = (n, base) => (base ? `${Math.round((n / base) * 100)} %` : '—');

/** Encabezado de una ficha dentro del panel (el título grande ya lo pone el marco). */
export function SubEncabezado({ volver, titulo, descripcion, acciones, children }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {volver && (
          <Link to={volver.to} className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--aula-muted)] hover:text-[var(--aula-primary)]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />{volver.label}
          </Link>
        )}
        <h2 className="break-all text-xl font-extrabold text-[var(--aula-primary)]">{titulo}</h2>
        {descripcion && <p className="mt-1 text-sm text-[var(--aula-muted)]">{descripcion}</p>}
        {children}
      </div>
      {acciones && <div className="flex flex-wrap gap-2">{acciones}</div>}
    </div>
  );
}
