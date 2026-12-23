/**
 * ============================================================
 *  plantilla-clase.js — La plantilla fija de la clase en texto
 *
 *  Toda clase nueva se arma con las mismas piezas y en el mismo orden
 *  (decisión de Karla, 22-dic-2026: «debe llevar imágenes, diagramas,
 *  figuras, cta»; y después: imágenes realistas de revistas científicas, un
 *  texto que se entienda al escucharlo como un podcast y abrir con
 *  Bienvenida, Objetivo y Empecemos). Aquí se dice qué lleva y cuánto; lo usan:
 *
 *    scripts/nueva-clase.mjs          crea la clase con las piezas vacías
 *    scripts/revisar-clases-texto.mjs no la deja pasar si falta alguna
 *    docs/PLANTILLA-CLASE.md          la explica
 *
 *  Lo que se automatiza es la forma. El contenido de cada clase se
 *  escribe con sus propias fuentes.
 * ============================================================
 */
import { sinCitas } from './citas-vancouver.js';

export const DIAGRAMAS = ['esquema', 'flujo', 'linea_de_tiempo'];
export const FIGURAS_DE_DATOS = ['tabla', 'grafico'];

const palabras = (t) => sinCitas(String(t || '')).replaceAll('**', '').split(/\s+/).filter(Boolean).length;
export const palabrasDeLectura = (d) => palabras((d.secciones || []).flatMap((s) => s.parrafos).join(' '));
const tipoDe = (d, tipos) => (d.figuras || []).filter((f) => tipos.includes(f.tipo)).length;
const imagenes = (d, tipo) => (d.ilustraciones || []).filter((m) => m.tipo === tipo).length;

/**
 * Las piezas, en el orden en que se leen. `cuenta` dice cuántas trae la
 * clase; van de `min` a `max`.
 */
export const PLANTILLA_CLASE = [
  { clave: 'bienvenida', nombre: 'Bienvenida al curso', para: 'Recibe, dice de qué va la clase y qué se necesita', min: 1, max: 1, cuenta: (d) => (d.bienvenida?.texto ? 1 : 0) },
  // La portada es la imagen debajo de la bienvenida (despuesDe 0). Desde el
  // 23-dic-2026 toda imagen de clase es científica: la portada puede ser una
  // figura de revista; las clases ya escritas conservan su foto de contexto.
  { clave: 'foto', nombre: 'Imagen de portada', para: 'La imagen científica que abre la clase', min: 1, max: 2, cuenta: (d) => (d.ilustraciones || []).filter((m) => m.despuesDe === 0).length },
  { clave: 'objetivo', nombre: 'Objetivo', para: 'Para qué sirve la clase, en una o dos frases habladas', min: 1, max: 1, cuenta: (d) => (d.objetivo ? 1 : 0) },
  { clave: 'objetivos', nombre: 'Al terminar podrás', para: 'Lo que la persona podrá hacer', min: 3, max: 5, cuenta: (d) => (d.objetivos || []).length },
  { clave: 'gancho', nombre: 'Empecemos', para: 'Un caso verosímil que plantea el problema', min: 1, max: 1, cuenta: (d) => (d.gancho?.texto ? 1 : 0) },
  { clave: 'activacion', nombre: 'Preguntas para empezar', para: 'Conectan con lo que ya se sabe', min: 1, max: 2, cuenta: (d) => (d.activacion || []).length },
  { clave: 'conceptos', nombre: 'Conceptos clave', para: 'Definiciones con su cita', min: 3, max: 6, cuenta: (d) => (d.conceptos || []).length },
  { clave: 'lectura', nombre: 'Palabras de lectura', para: 'De cuatro a seis secciones citadas', min: 1100, max: 1900, cuenta: palabrasDeLectura },
  { clave: 'secciones', nombre: 'Secciones de la lectura', para: 'Una idea por sección', min: 4, max: 6, cuenta: (d) => (d.secciones || []).length },
  { clave: 'revista', nombre: 'Imágenes de revistas científicas', para: 'Fotos, radiografías o microscopías reales del tema, con su crédito', min: 2, max: 4, cuenta: (d) => imagenes(d, 'revista') },
  { clave: 'diagramas', nombre: 'Diagramas', para: 'Esquema, flujo de decisión o línea de tiempo', min: 1, max: 4, cuenta: (d) => tipoDe(d, DIAGRAMAS) },
  { clave: 'figuras', nombre: 'Tablas o gráficos', para: 'Datos con su fuente', min: 1, max: 4, cuenta: (d) => tipoDe(d, FIGURAS_DE_DATOS) },
  { clave: 'claves', nombre: 'Recuadro clave', para: 'La alerta o el dato que hay que recordar', min: 1, max: 2, cuenta: (d) => tipoDe(d, ['clave']) },
  { clave: 'pausas', nombre: 'Pausas para comprobar', para: 'Una pregunta cada dos secciones', min: 2, max: 3, cuenta: (d) => (d.pausas || []).length },
  { clave: 'accionEnClase', nombre: 'Llamado dentro de la clase', para: 'Consultar o practicar lo que se acaba de leer', min: 1, max: 2, cuenta: (d) => (d.acciones || []).filter((a) => a.despuesDe !== null).length },
  { clave: 'ejemploResuelto', nombre: 'Ejemplo resuelto', para: 'El razonamiento paso a paso', min: 1, max: 1, cuenta: (d) => (d.ejemploResuelto ? 1 : 0) },
  { clave: 'practica', nombre: 'Práctica con pistas', para: 'Un problema parecido con menos ayuda', min: 1, max: 1, cuenta: (d) => (d.practica ? 1 : 0) },
  { clave: 'caso', nombre: 'Caso para decidir', para: 'Una decisión con retroalimentación', min: 1, max: 1, cuenta: (d) => (d.caso ? 1 : 0) },
  { clave: 'errores', nombre: 'Errores frecuentes', para: 'El error y su corrección', min: 3, max: 5, cuenta: (d) => (d.errores || []).length },
  { clave: 'comprueba', nombre: 'Tarjetas de repaso', para: 'Recordar y aplicar', min: 4, max: 8, cuenta: (d) => (d.comprueba || []).length },
  { clave: 'mapa', nombre: 'Mapa de ideas', para: 'Recoge lo visto y cómo se relaciona', min: 1, max: 1, cuenta: (d) => (d.mapa ? 1 : 0) },
  { clave: 'resumen', nombre: 'Resumen', para: 'Lo que hay que llevarse', min: 3, max: 5, cuenta: (d) => (d.resumen || []).length },
  { clave: 'accionFinal', nombre: 'Llamado al final', para: 'El siguiente paso para practicar', min: 1, max: 2, cuenta: (d) => (d.acciones || []).filter((a) => a.despuesDe === null).length },
  { clave: 'referencias', nombre: 'Referencias Vancouver', para: 'Con enlace que funciona', min: 4, max: 25, cuenta: (d) => (d.referencias || []).length },
];

/** Lo que le falta (o le sobra) a una clase. Vacío: cumple la plantilla. */
export function revisarPlantilla(d) {
  return PLANTILLA_CLASE.flatMap((p) => {
    const n = p.cuenta(d);
    if (n >= p.min && n <= p.max) return [];
    return [`${p.nombre}: tiene ${n}; ${p.min === p.max ? `va ${p.min}` : `van de ${p.min} a ${p.max}`}`];
  });
}

/** ¿La clase ya está escrita con la plantilla? (citas, imágenes y llamados) */
export const conPlantilla = (d) => Boolean(d?.estiloCitas === 'vancouver' && d.ilustraciones?.length && d.acciones?.length);

const RESUMEN_ANTERIOR = new Set(['En esta clase', 'Ejemplo aplicado', 'Puntos clave']);

/**
 * Los bloques que se muestran. Una clase con plantilla ya trae objetivos,
 * ejemplo, resumen y referencias: el resumen de la versión anterior no se
 * repite debajo. No se borra: sigue guardado y se ve si se retira la nueva.
 */
export function bloquesVisibles(blocks = []) {
  if (!blocks.some((b) => b.type === 'experiencia' && conPlantilla(b.data))) return blocks;
  return blocks.filter((b) => !(b.type === 'destacado' && RESUMEN_ANTERIOR.has(String(b.data?.title || '').trim())));
}
