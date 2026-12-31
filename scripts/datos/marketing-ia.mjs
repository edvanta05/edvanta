/**
 * Curso de Marketing Farmacéutico con Inteligencia Artificial, sexto de la
 * Escuela de Marketing. Cuatro unidades de dos clases: cada una deja un
 * entregable que se usa en la siguiente, hasta la campaña del proyecto final.
 *
 * Generar la migración y el temario: node scripts/generar-curso-marketing-ia.mjs
 */
export const AREA = 'Marketing Farmacéutico';
export const CATEGORIA = 'Marketing farmacéutico';
export const MINUTOS_POR_CLASE = 35;
export const PRECIO = 80000;

export const CURSO = {
  title: 'Curso de Marketing Farmacéutico con Inteligencia Artificial',
  short: 'Aprende a usar la inteligencia artificial en marketing farmacéutico con un caso completo: preparas Claude con los textos aprobados de un producto, escuchas a los clientes, lees la evidencia, produces cuatro piezas, las revisas con la norma colombiana y las lanzas en diez días. Con videos paso a paso, prompts listos para copiar y plantillas en Excel.',
  level: 'intermedio',
  tags: ['Marketing farmacéutico', 'Inteligencia artificial', 'Claude', 'Prompts', 'Evidencia científica', 'Publicidad de medicamentos', 'Colombia'],
  objective: 'Que el participante planee, produzca, revise y mida una campaña farmacéutica con ayuda de la inteligencia artificial, usando solo información aprobada, comprobando cada dato y dejando la decisión final en manos de una persona responsable.',
  outcomes: [
    'Decidir qué tareas de marketing farmacéutico puede hacer la inteligencia artificial, cuáles necesitan revisión y cuáles no se le entregan.',
    'Preparar un proyecto en Claude con instrucciones y textos aprobados, sin subir datos personales ni información reservada.',
    'Escribir prompts con contexto, fuente, formato y límites, y guardarlos en una biblioteca del equipo.',
    'Convertir comentarios de clientes en un hallazgo comprobable y separar los posibles eventos adversos.',
    'Pasar de un artículo científico a un mensaje que la evidencia sostiene, con referencias que existen.',
    'Revisar una pieza con la Resolución 1896 de 2023 antes de enviarla a aprobación, y medir su resultado.',
  ],
  audience: 'Gerentes y asistentes de producto, visitadores médicos, químicos farmacéuticos, regentes de farmacia, equipos de comunicación y mercadeo de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres. No hace falta saber programar ni haber usado antes una inteligencia artificial.',
  unidades: [
    {
      titulo: 'Unidad 1. Preparar la inteligencia artificial',
      clases: [
        { titulo: 'Introducción al curso: qué puede hacer la inteligencia artificial en marketing farmacéutico y qué no', objetivo: 'Clasificar las tareas de tu semana según lo que puede hacer la inteligencia artificial y elegir la herramienta para cada una.' },
        { titulo: 'Claude paso a paso: tu primer proyecto de marketing farmacéutico', objetivo: 'Crear un proyecto en Claude con instrucciones y textos aprobados, y decidir qué información no debe entrar.' },
      ],
    },
    {
      titulo: 'Unidad 2. Preguntar bien y escuchar al cliente',
      clases: [
        { titulo: 'El prompt que sirve: contexto, fuente, formato y límites', objetivo: 'Escribir un prompt completo para una tarea de marketing farmacéutico y mejorarlo a partir de la primera respuesta.' },
        { titulo: 'Escuchar al cliente con inteligencia artificial: de cuarenta comentarios a un hallazgo', objetivo: 'Clasificar comentarios de clientes con inteligencia artificial, medir cuánto acierta y redactar un hallazgo comprobable.' },
      ],
    },
    {
      titulo: 'Unidad 3. De la evidencia a la pieza',
      clases: [
        { titulo: 'Del artículo al mensaje: ficha de evidencia y referencias que existen', objetivo: 'Llenar una ficha de evidencia con ayuda de la inteligencia artificial y comprobar que cada cifra y cada referencia existan.' },
        { titulo: 'Una idea, cuatro piezas: visita, correo, redes y mostrador', objetivo: 'Adaptar un mismo mensaje a cuatro canales sin cambiar lo que dice la ficha aprobada.' },
      ],
    },
    {
      titulo: 'Unidad 4. Revisar, lanzar y medir',
      clases: [
        { titulo: 'Revisar antes de publicar: la Resolución 1896 con ayuda de inteligencia artificial', objetivo: 'Pasar una pieza por un filtro de tres miradas y dejar registro de quién la aprobó.' },
        { titulo: 'Proyecto final: una campaña con inteligencia artificial en diez días', objetivo: 'Planear, producir y medir una campaña de diez días con responsables, revisión humana e indicadores.' },
      ],
    },
  ],
};
