/**
 * ============================================================
 *  landingGuias.js — Los textos de /guias (propuesta de Karla, 31-dic-2026)
 *
 *  Dos públicos: pacientes de tiroides y químicos farmacéuticos. La página
 *  (pages/edvanta/Guias.jsx) y su HTML para buscadores leen de aquí.
 *
 *   · Precio: nunca se escribe aquí. Sale de preciosGuias.js (Hotmart) o de
 *     products.js (kits).
 *   · Títulos: los de la portada de cada guía.
 *   · «necesidad» es algo de salud: tocarla no se mide ni se guarda.
 * ============================================================
 */
import { PRECIOS_GUIAS } from '../preciosGuias.js';
import { portadaDe } from '../portadas.js';
import { KITS_PROFESIONALES, formatoPrecio } from './productos.js';

const KIT = Object.fromEntries(KITS_PROFESIONALES.map((k) => [k.kitId, k]));

/** Suma precio, portada y destino a cada guía o kit. */
function completar(item) {
  if (item.kit) {
    const producto = KIT[item.kit];
    return {
      ...item, clave: `kit-${item.kit}`, producto, valor: producto.precio, precio: formatoPrecio(producto.precio),
      portada: portadaDe(`kit-${item.kit}`), to: `#kit-${item.kit}`, accion: 'Ver el kit',
      desc: item.desc || producto.objetivo, para: item.para || producto.dirigidoA, formato: item.formato || producto.modalidad,
    };
  }
  const { valor } = PRECIOS_GUIAS[item.guia];
  return {
    ...item, clave: item.guia, valor, precio: formatoPrecio(valor), portada: portadaDe(item.guia), to: `/guia/${item.guia}`,
    accion: item.guia.startsWith('diario-') ? 'Ver el diario' : 'Ver la guía',
  };
}

const PACIENTES = {
  id: 'pacientes',
  h1: ['Guías para hipotiroidismo,', 'Hashimoto e hipertiroidismo'],
  lead: 'Alimentación, síntomas y levotiroxina en ebooks PDF, escritos por una química farmacéutica que también vive sin tiroides.',
  buscador: 'Busca tu ebook',
  sugerencias: ['Alimentación', 'Levotiroxina', 'Cabello', 'Insomnio'],
  resolver: { titulo: '¿Qué quieres resolver hoy?', desc: 'Toca lo que te pasa y te mostramos la guía para empezar.', boton: 'La quiero', movil: 'Encontrar mi guía' },
  catalogo: { titulo: 'Guías en PDF para pacientes de tiroides', desc: 'Para leer en el celular o imprimir.' },
  autora: 'Karla Hernández es química farmacéutica clínica de la Universidad del Atlántico y también vive sin tiroides. Escribe en lenguaje de paciente, con información verificada y sin promesas.',
  aviso: 'Material educativo. No reemplaza la consulta con tu equipo de salud.',
  temas: [['todas', 'Todas'], ['comer', 'Alimentación'], ['sintomas', 'Síntomas'], ['tratamiento', 'Tratamiento'], ['emociones', 'Emociones']],
  necesidades: [
    { necesidad: 'No sé qué comer', guia: 'aprende-a-comer-con-hipotiroidismo', puntos: ['Qué favorece tu metabolismo', 'Qué conviene evitar, y por qué', 'Cómo organizar tu alimentación cada día'], fondo: '#D9E88A' },
    { necesidad: 'Vivo con el estómago inflamado', guia: 'desinflama-tu-estomago-21-dias', puntos: ['Un plan alimentario de 21 días', 'Hábitos que acompañan tu digestión', 'Un seguimiento de tu avance'], fondo: '#BFE6E6' },
    { necesidad: 'Se me está cayendo el cabello', guia: 'caida-del-cabello-y-tiroides', puntos: ['Los factores que pueden influir', 'Hábitos útiles, sin productos milagro', 'Las preguntas para tu equipo de salud'], fondo: '#FBC9D2' },
    { necesidad: 'Me acuesto cansada y no duermo', guia: 'insomnio-y-tiroides', puntos: ['Un registro sencillo de tu descanso', 'Una rutina nocturna paso a paso', 'Cuándo conviene consultar'], fondo: '#CFC9F5' },
    { necesidad: 'No sé si tomo bien la levotiroxina', guia: 'levotiroxina-sin-sorpresas', puntos: ['Cómo organizar la toma diaria', 'Qué interfiere: café, desayuno y suplementos', 'Qué dudas llevar a tu médico'], fondo: '#FFD3A6' },
    { necesidad: 'Me acaban de diagnosticar', guia: 'guia-recien-diagnosticados-hipotiroidismo', puntos: ['Tu diagnóstico en palabras sencillas', 'Cómo organizar tus controles', 'Qué preguntar en la próxima cita'], fondo: '#FFD9BF' },
  ],
  items: [
    { guia: 'aprende-a-comer-con-hipotiroidismo', titulo: 'Qué comer con hipotiroidismo', tema: 'comer', claves: 'dieta comida alimentacion recetas desayuno metabolismo' },
    { guia: 'desinflama-tu-estomago-21-dias', titulo: 'Tu estómago: plan de alimentación de 21 días', tema: 'comer', claves: 'alimentacion dieta digestion inflamacion gastritis colon plan antiinflamatorio' },
    { guia: 'nutrir-tu-tiroides-hashimoto', titulo: 'Qué comer con Hashimoto', tema: 'comer', claves: 'alimentacion dieta comida autoinmune antiinflamatorio' },
    { guia: 'jugos-digestivos-para-tu-tiroides', titulo: 'Jugos antiinflamatorios para tu tiroides', tema: 'comer', claves: 'recetas alimentacion digestion bebidas' },
    { guia: 'alimentacion-antiinflamatoria', titulo: 'Alimentación antiinflamatoria para tu tiroides', tema: 'comer', claves: 'dieta comida recetas alimentacion inflamacion' },
    { guia: 'aprende-a-comer-con-hipertiroidismo-y-graves', titulo: 'Qué comer con hipertiroidismo y Graves', tema: 'comer', claves: 'alimentacion dieta comida' },
    { guia: 'caida-del-cabello-y-tiroides', titulo: 'Tiroides y caída del cabello', tema: 'sintomas', claves: 'pelo alopecia sintomas' },
    { guia: 'insomnio-y-tiroides', titulo: 'Tiroides e insomnio: vuelve a dormir', tema: 'sintomas', claves: 'sueno descanso cansancio sintomas' },
    { guia: 'sana-tu-metabolismo', titulo: 'Activa tu metabolismo lento', tema: 'sintomas', claves: 'peso habitos energia adelgazar sintomas' },
    { guia: 'maneja-los-sintomas-de-la-tiroides', titulo: 'Tiroides: cansancio, frío y niebla mental', tema: 'sintomas', claves: 'sintomas fatiga memoria' },
    { guia: 'levotiroxina-sin-sorpresas', titulo: 'Levotiroxina: lo que le quita efecto', tema: 'tratamiento', claves: 'medicamento eutirox pastilla cafe desayuno suplementos interacciones tratamiento' },
    { guia: 'guia-recien-diagnosticados-hipotiroidismo', titulo: 'Hipotiroidismo: qué hacer primero', tema: 'tratamiento', claves: 'diagnostico tsh examenes tratamiento' },
    { guia: 'guia-yodoterapia-i-131', titulo: 'Yodoterapia sin miedo', tema: 'tratamiento', claves: 'yodo radiactivo i-131 tratamiento cancer' },
    { guia: 'guia-de-probioticos', titulo: 'Probióticos: aprende a elegir el tuyo', tema: 'comer', claves: 'digestion flora intestinal suplementos' },
    { guia: 'diario-de-emociones-hipotiroidismo', titulo: 'Hipotiroidismo y emociones', tema: 'emociones', claves: 'diario animo ansiedad depresion salud mental' },
    { guia: 'diario-de-emociones-hipertiroidismo', titulo: 'Hipertiroidismo y ansiedad', tema: 'emociones', claves: 'diario animo emociones salud mental' },
  ].map(completar),
  preguntas: [
    ['¿Cómo lo recibo?', 'Pagas en Hotmart y recibes el acceso en el correo con el que compraste.'],
    ['¿Con qué puedo pagar?', 'Hotmart te muestra los medios disponibles en tu país antes de pagar.'],
    ['¿Y si no es lo que esperaba?', 'Las compras en Hotmart tienen garantía: puedes pedir el reembolso dentro del plazo que indica la página de pago.'],
    ['¿Reemplaza a mi médico?', 'No. Es material educativo en lenguaje de paciente. No reemplaza la valoración, el diagnóstico ni el tratamiento de tu equipo de salud.'],
  ],
};

const PROFESIONALES = {
  id: 'profesionales',
  h1: ['Guías y kits para', 'químicos farmacéuticos'],
  lead: 'Ebooks de POE, CAPA, control de calidad e inteligencia artificial, y formatos editables de BPM, ISO 9001 y KPI.',
  buscador: 'Busca tu ebook o kit',
  sugerencias: ['POE y CAPA', 'ISO 9001', 'HPLC', 'KPI'],
  resolver: { titulo: '¿En qué área trabajas?', desc: 'Cada área tiene un recurso para empezar.', boton: 'Ver contenido completo', movil: 'Buscar por área' },
  catalogo: { titulo: 'Guías y kits de calidad farmacéutica', desc: 'Qué incluye cada uno, para quién es y en qué formato lo recibes.' },
  autora: 'Karla Hernández es química farmacéutica clínica, egresada de la Universidad del Atlántico. En Edvanta dirige la línea editorial y la revisión clínica.',
  aviso: 'Material educativo. No reemplaza el criterio profesional ni los procedimientos de tu empresa.',
  temas: [['todas', 'Todos'], ['ia', 'Guías de IA'], ['kits', 'Kits editables']],
  necesidades: [
    { necesidad: 'Aseguramiento de calidad', guia: 'claude-aseguramiento-de-calidad-farmaceutica', puntos: ['Hallazgos y desviaciones redactados sin juicios', 'Causa raíz que no termina en «error humano»', 'CAPA medibles, con verificación de eficacia'], fondo: '#D9F0EE' },
    { necesidad: 'Auditoría interna', kit: 'calidad-auditoria', puntos: ['Programa anual, plan y lista de verificación ISO 9001', 'No conformidad y análisis de causa', 'Acta de revisión por la dirección'], fondo: '#D9F0EE' },
    { necesidad: 'Gestión documental', kit: 'calidad-farmaceutica', puntos: ['Plantillas de POE, instructivo y registro controlado', 'Listado maestro y control de versiones', 'Control de cambios, desviaciones y CAPA'], fondo: '#D9F0EE' },
    { necesidad: 'Control de calidad', guia: 'claude-control-de-calidad-farmaceutica', puntos: ['Valoración por HPLC, disolución y Karl Fischer', 'Cartas de control, Cp y Cpk', 'Investigación fuera de especificación, fase I'], fondo: '#D9F0EE' },
    { necesidad: 'Farmacia asistencial', guia: 'claude-farmacia-asistencial', puntos: ['Del apunte a la nota SOAP', 'Conciliación, interacciones y función renal', 'Causalidad con el algoritmo de Naranjo'], fondo: '#D9F0EE' },
    { necesidad: 'Gestión e indicadores', kit: 'indicadores-dashboards', puntos: ['Tablero general y por área en Excel', 'Matriz de KPI y ficha técnica de indicador', 'Informe mensual y reporte ejecutivo'], fondo: '#D9F0EE' },
  ],
  items: [
    { guia: 'claude-aseguramiento-de-calidad-farmaceutica', titulo: 'POE y CAPA con IA: 20 prompts listos', nombre: 'Guía de POE y CAPA con IA', desc: '20 prompts para documentos, auditorías y desviaciones, cada uno con qué verificar y su respaldo normativo.', para: 'Aseguramiento de calidad, auditoría interna y dirección técnica', formato: 'Guía en PDF', tema: 'ia', claves: 'aseguramiento auditoria desviaciones hallazgos procedimientos prompts claude ishikawa' },
    { kit: 'calidad-farmaceutica', titulo: 'Kit BPM: 18 formatos con POE y CAPA', nombre: 'Kit de formatos BPM y POE', desc: 'POE, instructivo, listado maestro, control de cambios, desviaciones, CAPA y matriz de riesgos.', para: 'Coordinación de calidad, regencia y servicio farmacéutico', formato: 'Word, Excel y PDF', tema: 'kits', claves: 'sistema documental procedimientos bpa almacenamiento plantillas registros temperatura quejas' },
    { guia: 'claude-control-de-calidad-farmaceutica', titulo: 'IA para control de calidad: 20 ejercicios', nombre: 'Guía de control de calidad con IA', desc: '20 ejercicios resueltos: HPLC, disolución, Cp y Cpk e investigaciones fuera de especificación. 14 referencias USP, ICH, FDA e ISO.', para: 'Análisis de control de calidad y docencia', formato: 'Guía en PDF', tema: 'ia', claves: 'laboratorio hplc disolucion karl fischer oos estadistica cpk calculos claude ejercicios' },
    { kit: 'calidad-auditoria', titulo: 'Kit ISO 9001: 17 formatos de auditoría', nombre: 'Kit de auditoría ISO 9001', desc: 'Programa anual, plan, lista de verificación, informe, no conformidad y revisión por la dirección.', para: 'Auditoría interna y responsables de proceso', formato: 'Word, Excel y PDF', tema: 'kits', claves: 'no conformidad hallazgos mejora riesgos plan causa raiz iso9001' },
    { guia: 'claude-farmacia-asistencial', titulo: '20 prompts de IA para químicos farmacéuticos', nombre: 'Guía de IA para farmacia clínica', desc: '20 prompts: nota SOAP, conciliación, Naranjo, farmacovigilancia y educación, con el Método Dáder.', para: 'Servicio hospitalario y atención ambulatoria', formato: 'Guía en PDF', tema: 'ia', claves: 'asistencial hospital soap conciliacion interacciones farmacovigilancia prompts claude dader' },
    { kit: 'indicadores-dashboards', titulo: 'Dashboard de KPI en Excel listo para llenar', nombre: 'Kit de indicadores KPI en Excel', desc: 'Tablero por área, matriz de KPI, ficha de indicador, informe mensual y reporte ejecutivo.', para: 'Coordinación, análisis y liderazgo de área', formato: 'Excel y Word', tema: 'kits', claves: 'dashboard tablero gestion power bi informe metas' },
    { guia: 'claude-automatizacion-de-tareas-farmaceuticas', titulo: 'Automatiza tu farmacia con IA', nombre: 'Guía para automatizar tu farmacia con IA', desc: '10 flujos: alertas sanitarias, vencimientos, actas de comité y seguimiento de CAPA, con aprobación humana.', para: 'Jefatura de servicio farmacéutico y distribución', formato: 'Guía en PDF', tema: 'ia', claves: 'automatizacion alertas vencimientos comite claude drogueria excel' },
    { kit: 'calidad-clinica', titulo: 'Seguridad del paciente: 13 formatos', nombre: 'Kit de seguridad del paciente', desc: 'Análisis de evento adverso, matriz de riesgo clínico, rondas de seguridad y plan de mejora.', para: 'Calidad en salud, enfermería e IPS', formato: 'Word, Excel y PDF', tema: 'kits', claves: 'clinica evento adverso ips riesgo rondas enfermeria' },
    { kit: 'atencion-farmaceutica', titulo: 'Atención Farmacéutica Pro', nombre: 'Kit de Atención Farmacéutica Pro', tema: 'kits', claves: 'seguimiento soap conciliacion entrevista paciente clinica prm rnm' },
    { kit: 'empleabilidad-farmasalud', titulo: 'Empleabilidad FarmaSalud', nombre: 'Kit de Empleabilidad FarmaSalud', tema: 'kits', claves: 'hoja de vida cv linkedin empleo portafolio entrevista carrera' },
  ].map(completar),
  especialidades: [
    'Gestión de calidad, auditoría e integridad de datos',
    'Farmacovigilancia y reporte de reacciones adversas',
    'Conciliación y seguridad de la medicación',
    'Atención farmacéutica y seguimiento farmacoterapéutico',
  ],
  criterio: {
    titulo: 'La IA redacta el borrador. Tú decides.',
    puntos: [
      ['Clasificación', 'La desviación, el hallazgo o la CAPA los clasifica el responsable de calidad, con su procedimiento.'],
      ['Documentos', 'Son borradores hasta que pasan por revisión, aprobación y tu sistema documental.'],
      ['Resultados', 'Ningún resultado oficial se reporta calculado solo por IA: se reproduce en una hoja validada o en el software calificado.'],
      ['Datos', 'Solo información desidentificada y autorizada por tu empresa.'],
    ],
  },
  preguntas: [
    ['¿Cómo lo recibo?', 'Las guías se pagan en Hotmart y llegan a tu correo. Los kits se piden por WhatsApp.'],
    ['¿Con qué puedo pagar?', 'Las guías, con los medios que Hotmart te muestra en tu país antes de pagar. En los kits, el pago se coordina por WhatsApp.'],
    ['¿Y si no es lo que esperaba?', 'Las guías compradas en Hotmart tienen garantía: puedes pedir el reembolso dentro del plazo que indica la página de pago. Para los kits, consulta las condiciones por WhatsApp antes de pagar.'],
    ['¿Las guías son de Anthropic?', 'No. Son guías independientes de Edvanta: no están afiliadas, patrocinadas ni respaldadas por Anthropic. Claude es una marca de Anthropic, PBC.'],
  ],
};

export const PUBLICOS_DE_GUIAS = { pacientes: PACIENTES, profesionales: PROFESIONALES };

/** El precio más bajo de lo que se muestra a cada público. */
export const precioDesde = (publico) => formatoPrecio(Math.min(...publico.items.map((i) => i.valor)));

export const COLECCION_TIROIDES = {
  titulo: '¿Empiezas desde cero? Llévate la colección',
  desc: '11 guías en una sola compra: nutrición, medicación, digestión, síntomas y bienestar emocional, en orden y paso a paso.',
  precio: formatoPrecio(PRECIOS_GUIAS['coleccion-bienestar-tiroideo'].valor),
  portada: portadaDe('coleccion-bienestar-tiroideo'),
  to: '/guia/coleccion-bienestar-tiroideo',
};

export const GUIA_GRATIS = {
  titulo: '¿Todavía lo estás pensando? Empieza gratis',
  desc: 'Te enviamos la guía de levotiroxina: horarios, alimentos e interacciones en lenguaje claro.',
  portada: portadaDe('como-tomar-la-levotiroxina-correctamente'),
};

export const META_GUIAS = {
  title: 'Guías de tiroides y kits de calidad farmacéutica | Edvanta',
  description: 'Guías en PDF para hipotiroidismo, Hashimoto e hipertiroidismo, y guías y kits editables de BPM, ISO 9001, CAPA y KPI para químicos farmacéuticos.',
};

const sinTildes = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const VACIAS = new Set('de del la el los las para con y e en que mi tu un una guia guias ebook ebooks libro kit kits'.split(' '));

/** Las guías que responden a una búsqueda. Sin palabras útiles, todas. */
export function buscarGuias(items, texto) {
  const palabras = sinTildes(texto).split(/[^a-z0-9]+/).filter((p) => p && !VACIAS.has(p)).map((p) => (p.length > 4 ? p.replace(/(es|s)$/, '') : p));
  return items.filter((i) => {
    const donde = sinTildes([i.titulo, i.nombre, i.desc, i.para, i.claves].filter(Boolean).join(' '));
    return palabras.every((p) => donde.includes(p));
  });
}
