/**
 * Las filas de cursos que se deslizan, por área, y su orden.
 *
 * El orden lo decidió Karla el 30-dic-2026: primero Calidad, luego
 * Farmacología y luego Asuntos regulatorios. Esas tres (`primera`) abren el
 * inicio; las demás áreas van más abajo.
 *
 * Lo usan el inicio, /escuelas, Mi aula y el inicio estático del build
 * (scripts/lib/enlaces-del-inicio.mjs): por eso no importa nada de React.
 */
import { CURSOS_EDUTIN } from './catalogoInicio.js';

export const FILAS_DE_CURSOS = [
  { id: 'calidad', primera: true, titulo: 'Calidad farmacéutica', texto: 'Gestión y aseguramiento de calidad, BPM, control, validación y auditoría.', areas: ['calidad'], to: '/escuelas/calidad-y-produccion-farmaceutica' },
  { id: 'farmacologia', primera: true, titulo: 'Farmacología y farmacia clínica', texto: 'Farmacología por sistemas, oncología y farmacoterapia, con casos.', areas: ['farmacologia', 'farmacia-clinica', 'auxiliares'], to: '/escuelas/salud-y-farmacia-clinica' },
  { id: 'regulatorios', primera: true, titulo: 'Asuntos regulatorios', texto: 'Registro sanitario, expedientes y productos especiales ante el INVIMA.', areas: ['regulatorios'], to: '/escuelas/asuntos-regulatorios' },
  { id: 'habilidades-blandas', titulo: 'Habilidades blandas', texto: 'Oratoria, comunicación, liderazgo y servicio al paciente.', areas: ['habilidades-blandas'], to: '/escuelas/habilidades-blandas' },
  { id: 'marketing', titulo: 'Marketing farmacéutico', texto: 'Promoción ética, visita médica, canales digitales y droguerías.', areas: ['marketing'], to: '/escuelas/marketing-y-comunicacion-farmaceutica' },
  { id: 'datos-ia', titulo: 'Datos e inteligencia artificial', texto: 'Power BI e IA aplicada a la operación, en Edutin.', areas: ['datos-ia'], to: '/cursos/edutin' },
  { id: 'hseq', titulo: 'Seguridad, salud en el trabajo y ambiente', texto: 'SST, riesgo químico y gestión ambiental, en Edutin.', areas: ['hseq'], to: '/cursos/edutin' },
  { id: 'gestion', titulo: 'Gestión', texto: 'Proyectos, administración y finanzas, en Edutin.', areas: ['gestion'], to: '/cursos/edutin' },
];

/** Los que abren su fila. El resto sigue en el orden en que se numeraron. */
const ABREN = [
  '/curso-de-gestion-de-calidad-farmaceutica',
  '/curso-de-aseguramiento-de-la-calidad-farmaceutica',
  '/curso-de-control-de-calidad-de-medicamentos',
  '/curso-de-buenas-practicas-de-manufactura-bpm',
  '/curso-de-buenas-practicas-de-laboratorio-bpl',
  '/curso-de-validaciones-y-calificaciones',
];
const lugar = (c) => { const n = ABREN.indexOf(c.to); return n < 0 ? ABREN.length : n; };

/** Dentro de una fila: primero los que ya tienen portada. */
const enOrden = (a, b) => (Number(!a.portada) - Number(!b.portada)) || (lugar(a) - lugar(b)) || (a.numero - b.numero);

/**
 * Las filas con sus cursos: los propios y, al final, los de Edutin de la
 * misma área y los `extras` (el curso en vivo). Las filas vacías no salen.
 */
export function filasDeCursos(propios, { extras = [], edutin = CURSOS_EDUTIN } = {}) {
  return FILAS_DE_CURSOS.map((f) => {
    const es = (c) => f.areas.includes(c.area);
    return { ...f, cursos: [...propios.filter(es).sort(enOrden), ...edutin.filter(es), ...extras.filter(es)] };
  }).filter((f) => f.cursos.length);
}

/**
 * La fila de un curso por su categoría: el catálogo del aula (/me/catalog)
 * no trae el área. Null si no es de ninguna.
 */
export function filaDeCategoria(categoria) {
  const t = String(categoria || '');
  if (/^(calidad|servicio farmac)/i.test(t)) return 'calidad';
  if (/^farmaco/i.test(t)) return 'farmacologia';
  if (/^asuntos regulatorios/i.test(t)) return 'regulatorios';
  if (/^(oratoria|comunicaci[oó]n|liderazgo|servicio al paciente)/i.test(t)) return 'habilidades-blandas';
  if (/^marketing/i.test(t)) return 'marketing';
  return null;
}

/** El catálogo del aula en filas por área, en el mismo orden; lo demás, al final. */
export function filasDelAula(catalogo) {
  const enSuFila = (c) => ({ portada: c.coverUrl || c.coverFileId, to: `/${c.slug}`, numero: 0 });
  const de = (id) => catalogo.filter((c) => filaDeCategoria(c.category) === id).sort((a, b) => enOrden(enSuFila(a), enSuFila(b)));
  return [
    ...FILAS_DE_CURSOS.map(({ id, titulo }) => ({ id, titulo, cursos: de(id) })),
    { id: 'otros', titulo: 'Más cursos', cursos: de(null) },
  ].filter((f) => f.cursos.length);
}
