/** Los bloques de una sección del vademécum, descritos con las mismas clases de campo del editor universal. */
const ICONOS = [['Activity', 'Actividad'], ['AlertTriangle', 'Alerta'], ['Atom', 'Átomo'], ['Baby', 'Bebé'], ['Ban', 'Prohibido'], ['Bone', 'Hueso'], ['BookOpen', 'Libro'], ['Brain', 'Cerebro'], ['Bug', 'Microorganismo'], ['CalendarClock', 'Calendario'], ['ClipboardCheck', 'Lista de control'], ['Clock', 'Reloj'], ['Droplet', 'Gota'], ['Droplets', 'Gotas'], ['Eye', 'Ojo'], ['Flame', 'Llama'], ['FlaskConical', 'Matraz'], ['Gauge', 'Medidor'], ['GraduationCap', 'Birrete'], ['Hand', 'Mano'], ['Heart', 'Corazón'], ['HeartPulse', 'Pulso'], ['Hourglass', 'Reloj de arena'], ['Layers', 'Capas'], ['LineChart', 'Gráfica'], ['Lock', 'Candado'], ['Moon', 'Luna'], ['Network', 'Red'], ['PersonStanding', 'Persona'], ['Pill', 'Medicamento'], ['RefreshCw', 'Recambio'], ['Repeat', 'Repetir'], ['Scale', 'Balanza'], ['Search', 'Lupa'], ['Shield', 'Escudo'], ['ShieldAlert', 'Escudo con alerta'], ['ShieldCheck', 'Escudo verificado'], ['Shuffle', 'Intercambio'], ['Siren', 'Urgencia'], ['Snowflake', 'Frío'], ['Sparkles', 'Destello'], ['Sprout', 'Brote'], ['Stethoscope', 'Fonendoscopio'], ['Sun', 'Sol'], ['Sunrise', 'Amanecer'], ['Syringe', 'Jeringa'], ['Target', 'Blanco'], ['TestTube', 'Tubo de ensayo'], ['Thermometer', 'Termómetro'], ['Timer', 'Cronómetro'], ['Users', 'Personas'], ['Utensils', 'Comida'], ['Waves', 'Ondas'], ['Wind', 'Aire'], ['Zap', 'Rayo']];
const icono = () => ({ campo: 'icono', clase: 'opcion', etiqueta: 'Icono', defecto: '', opciones: [['', 'El general'], ...ICONOS] });
const t = (campo, etiqueta, max, extra = {}) => ({ campo, clase: 'texto', etiqueta, max, ...extra });
const l = (campo, etiqueta, max, extra = {}) => ({ campo, clase: 'largo', etiqueta, max, ...extra });
const conTexto = (campo, etiqueta, uno, maximo, extra = {}) => ({ campo, clase: 'lista', etiqueta, uno, maximo, de: [t('titulo', 'Título', 200), icono(), l('texto', 'Texto', 1500)], ...extra });

/** clase → { nombre, nuevo, campos?, a?, de? }. `a` y `de` traducen el dato a los campos del formulario y de vuelta. */
export const CLASES = {
  parrafo: { nombre: 'Párrafo', nuevo: () => '' },
  subtitulo: { nombre: 'Subtítulo', nuevo: () => ({ subtitulo: '' }) },
  nota: { nombre: 'Nota destacada', nuevo: () => ({ nota: '' }) },
  lista: { nombre: 'Lista', nuevo: () => ({ lista: [''] }) },
  pasos: { nombre: 'Pasos numerados', nuevo: () => ({ pasos: [''] }) },
  tabla: { nombre: 'Tabla', nuevo: () => ({ tabla: { columnas: ['', ''], filas: [['', '']] } }) },
  alerta: { nombre: 'Alerta', nuevo: () => ({ alerta: { tono: 'medio', titulo: '', texto: '' } }), campos: [{ campo: 'tono', clase: 'opcion', etiqueta: 'Riesgo', opciones: [['alto', 'Alto'], ['medio', 'Medio'], ['bajo', 'Bajo'], ['info', 'Informativo']], defecto: 'medio' }, t('titulo', 'Título', 300), l('texto', 'Texto', 3000)] },
  claves: { nombre: 'Tarjetas de ideas clave', nuevo: () => ({ claves: [{ titulo: '', texto: '' }] }), campos: [conTexto('items', 'Tarjetas', 'tarjeta', 12)], a: (v) => ({ items: v }), de: (f) => f.items },
  mapa: { nombre: 'Mapa conceptual', nuevo: () => ({ mapa: { centro: '', ramas: [{ titulo: '', nodos: [''] }] } }), campos: [t('centro', 'Concepto central', 200), { campo: 'ramas', clase: 'lista', etiqueta: 'Ramas', uno: 'rama', maximo: 10, de: [t('titulo', 'Título', 200), icono(), { campo: 'nodos', clase: 'textos', etiqueta: 'Ideas', max: 300, maximo: 10 }] }] },
  triangulo: { nombre: 'Triángulo de relaciones', nuevo: () => ({ triangulo: { titulo: '', centro: '', vertices: [1, 2, 3].map(() => ({ titulo: '', texto: '' })) } }), campos: [t('titulo', 'Título', 300), t('centro', 'Texto central', 200), conTexto('vertices', 'Vértices', 'vértice', 3)] },
  ciclo: { nombre: 'Ciclo', nuevo: () => ({ ciclo: { titulo: '', centro: '', pasos: [1, 2, 3].map(() => ({ titulo: '', texto: '' })) } }), campos: [t('titulo', 'Título', 300), t('centro', 'Texto central', 200), conTexto('pasos', 'Pasos', 'paso', 8)] },
  barras: {
    nombre: 'Gráfica de barras', nuevo: () => ({ barras: { titulo: '', datos: [{ etiqueta: '', valor: 0 }] } }),
    campos: [t('titulo', 'Título', 300), t('unidad', 'Unidad', 40, { ayuda: 'Por ejemplo %, mg o semana.' }), t('plural', 'Unidad en plural', 40, { ayuda: 'Solo si cambia: semanas.' }), { campo: 'datos', clase: 'lista', etiqueta: 'Datos', uno: 'dato', maximo: 20, de: [t('etiqueta', 'Etiqueta', 200), { campo: 'valor', clase: 'numero', etiqueta: 'Valor' }, l('texto', 'Explicación', 600)] }, l('nota', 'Nota y fuente', 1500)],
    a: (v) => ({ ...v, unidad: Array.isArray(v.unidad) ? v.unidad[0] : v.unidad, plural: Array.isArray(v.unidad) ? v.unidad[1] : '' }),
    de: ({ plural, ...v }) => ({ ...v, unidad: plural ? [v.unidad || '', plural] : v.unidad }),
  },
  quiz: { nombre: 'Pregunta para practicar', nuevo: () => ({ quiz: { pregunta: '', opciones: [{ texto: '', correcta: true, retro: '' }, { texto: '', correcta: false, retro: '' }] } }), campos: [l('pregunta', 'Pregunta', 1500), { campo: 'opciones', clase: 'lista', etiqueta: 'Opciones', uno: 'opción', maximo: 6, de: [l('texto', 'Respuesta', 800), l('retro', 'Explicación', 1500), { campo: 'correcta', clase: 'si', etiqueta: 'Es la correcta' }] }] },
  cta: { nombre: 'Invitación a un curso o guía', nuevo: () => ({ cta: { titulo: '', texto: '', url: '' } }), campos: [t('titulo', 'Título', 200), l('texto', 'Texto', 1200), { campo: 'url', clase: 'enlace', etiqueta: 'Dirección', obligatorio: true }, t('etiqueta', 'Texto pequeño', 120), t('boton', 'Botón', 80), icono(), { campo: 'compra', clase: 'si', etiqueta: 'Mostrar los botones de compra del curso' }] },
};
export const claseDe = (b) => (typeof b === 'string' ? 'parrafo' : Object.keys(b)[0]);
/** Los campos de una clase, con el icono que ya tenga aunque no esté en la lista corta. */
export function camposDe(clase, valor) {
  const usados = [...new Set([...JSON.stringify(valor || '').matchAll(/"icono":"([A-Za-z0-9]+)"/g)].map((m) => m[1]))].filter((x) => !ICONOS.some(([v]) => v === x));
  if (!usados.length) return CLASES[clase].campos;
  const con = (c) => (c.campo === 'icono' ? { ...c, opciones: [...c.opciones, ...usados.map((x) => [x, x])] } : c.de ? { ...c, de: c.de.map(con) } : c);
  return CLASES[clase].campos.map(con);
}
