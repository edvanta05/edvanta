/**
 * Diapositivas de las clases de la unidad 4 del curso de liraglutida para
 * visitadores médicos. Cada dato sale del texto de su clase o de las fuentes
 * que esa clase cita; las fuentes son los números de las referencias de la
 * misma clase.
 */

const AVISO_DE_FICHA = 'Datos de las fichas técnicas europeas del producto de referencia. En Colombia manda la información aprobada en el registro sanitario de cada producto.';

export const BIOSIMILARES = [
  {
    tipo: 'clase',
    titulo: 'Biosimilares de liraglutida',
    descripcion: 'Qué es un biosimilar, cómo se evalúa en Colombia y por qué importa el lote, en nueve diapositivas.',
    diapositivas: [
      {
        titulo: 'Un biosimilar no es un genérico',
        tono: 'alerta',
        puntos: [
          'Un genérico de síntesis química demuestra molécula igual y bioequivalencia.',
          'Para un biológico eso no basta: son proteínas grandes y complejas, difíciles de caracterizar y de fabricar.',
          'El biosimilar debe demostrar que es altamente similar en calidad, seguridad y eficacia.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'El producto de referencia',
        puntos: [
          'Aprobado con un expediente completo, no por comparación.',
          'El biosimilar usa su misma posología y su misma vía.',
          'La liraglutida de referencia se produce con ADN recombinante en la levadura Saccharomyces cerevisiae.',
        ],
        fuentes: [2, 3, 5],
      },
      {
        titulo: 'Qué datos pide cada uno',
        imagen: '/img/clases/requisitos-de-datos-de-un-biosimilar-y-del-producto-de-referencia.webp',
        puntos: [
          'Un biológico nuevo demuestra su eficacia y seguridad con estudios clínicos propios.',
          'Un biosimilar pone el peso en comparar con el producto de referencia, de la calidad a la clínica.',
        ],
        fuentes: [1],
      },
      {
        titulo: 'La comparabilidad por etapas',
        imagen: '/img/clases/incertidumbre-residual-en-las-etapas-de-comparabilidad.webp',
        puntos: [
          'Proceso escalonado y secuencial: caracterización, etapa preclínica y etapa clínica.',
          'Cada etapa reduce la incertidumbre que queda.',
          'Las diferencias se explican y la Sala Especializada del INVIMA evalúa su relevancia clínica.',
        ],
        fuentes: [1, 3],
      },
      {
        titulo: 'El ensayo clínico comparativo',
        puntos: [
          'La OMS prefiere el diseño de equivalencia; acepta el de no inferioridad si se justifica.',
          'El margen se define antes del estudio y se justifica por su relevancia clínica.',
          'Uso crónico: en general bastan seis meses de datos de inmunogenicidad.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Cómo evalúa el INVIMA',
        puntos: [
          'Decreto 1782 de 2014: rutas de expediente completo, comparabilidad y abreviada de comparabilidad.',
          'El rigor es el mismo en las tres rutas.',
          'Siempre se piden pruebas de inmunogenicidad y un plan de gestión de riesgo.',
          'Registro sanitario con MB para biológicos y MBT para biotecnológicos.',
        ],
        fuentes: [3],
      },
      {
        titulo: 'La guía de inmunogenicidad',
        dato: { valor: '19 ago 2017', texto: 'fecha desde la que rige la guía de la Resolución 4490 de 2016' },
        puntos: [
          'La extensión de los estudios depende de cuán similar es el producto.',
          'El titular vigila después de la venta los eventos ligados a la inmunogenicidad.',
        ],
        fuentes: [4],
      },
      {
        titulo: 'Otras liraglutidas, otras evidencias',
        imagen: '/img/clases/bioequivalencia-de-una-liraglutida-con-la-de-referencia.webp',
        puntos: [
          'Recombinante en bacteria: bioequivalente en 36 voluntarios sanos.',
          'Biosimilares en Irán e India: no inferiores en HbA1c con un margen de 0,4.',
          'Sintética: la FDA exige evaluar las impurezas por su riesgo inmunogénico.',
          'Cada resultado pertenece al producto estudiado.',
        ],
        fuentes: [6, 8, 10, 11],
      },
      {
        titulo: 'Trazabilidad',
        tono: 'alerta',
        puntos: [
          'Registrar el nombre del producto y el lote.',
          'En un reporte de reacción adversa: nombre genérico, nombre comercial, fabricante y lote.',
          'El visitador no promueve cambios entre productos: decide el médico, dentro de las normas.',
        ],
        fuentes: [2, 5],
      },
    ],
  },
  {
    tipo: 'procedimiento',
    despuesDe: 6,
    titulo: 'Si te preguntan por otra liraglutida',
    descripcion: 'Pasos del visitador ante la pregunta de si otro producto es lo mismo. El procedimiento interno de cada empresa los concreta.',
    diapositivas: [
      {
        titulo: 'Paso 1. Corregir el término',
        puntos: [
          'Un biológico no se aprueba como un genérico común.',
          'Ni «es igual» ni «es peor»: las dos frases pueden ser falsas.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Paso 2. Ir al registro sanitario',
        puntos: [
          'Busca el registro del producto en la consulta pública del INVIMA.',
          'Las indicaciones y condiciones aprobadas son las de ese registro.',
        ],
        fuentes: [3],
      },
      {
        titulo: 'Paso 3. Citar solo la evidencia del producto',
        tono: 'alerta',
        puntos: [
          'El ensayo de un biosimilar no respalda a otro producto.',
          'No compares ensayos distintos como si fueran uno solo.',
        ],
        fuentes: [10, 11],
      },
      {
        titulo: 'Paso 4. Recordar la trazabilidad',
        puntos: [
          'Si el paciente cambia de producto, anotar el nombre y el lote de cada uno.',
          'Un evento adverso sin producto ni lote pierde gran parte de su valor.',
        ],
        fuentes: [2, 5],
      },
    ],
  },
];

export const QUE_DECIR = [
  {
    tipo: 'clase',
    titulo: 'Lo que se puede decir de la liraglutida',
    descripcion: 'Indicaciones aprobadas, reglas de la información al médico y límites, en ocho diapositivas.',
    diapositivas: [
      {
        titulo: 'El punto de partida',
        puntos: [
          'La promoción debe ser precisa, equilibrada, honesta, objetiva y completa.',
          'Debe corresponder con lo aprobado en el registro sanitario y su inserto.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Dos indicaciones, venta con fórmula',
        puntos: [
          'Diabetes tipo 2 mal controlada, con dieta y ejercicio; hasta 1,8 mg al día.',
          'En adultos con diabetes tipo 2 y alto riesgo, el INVIMA la aprobó para reducir el riesgo de muerte cardiovascular, junto con otras medidas; no hay eficacia demostrada en infarto ni ataque cerebrovascular no fatales.',
          'Manejo del peso con índice de masa corporal de 30, o desde 27 con comorbilidad; hasta 3,0 mg. En Colombia, solo mayores de 18 años.',
          'En Colombia, las dos se venden con fórmula médica.',
        ],
        nota: 'Cada producto tiene las indicaciones de su propio registro sanitario.',
        fuentes: [4, 5, 6, 7, 8],
      },
      {
        titulo: 'Solo para quien prescribe',
        tono: 'alerta',
        puntos: [
          'Publicidad solo en medios restringidos a profesionales que prescriben.',
          'Con contraindicaciones, efectos, precauciones, advertencias y bibliografía, y con el nombre genérico.',
          'Prohibida en medios masivos, plataformas digitales, mensajería instantánea y redes sociales.',
        ],
        fuentes: [2, 9],
      },
      {
        titulo: 'Lo que el decreto prohíbe',
        puntos: [
          'Divulgar información no aprobada en el registro sanitario.',
          'Usar frases que induzcan a error o creen falsas expectativas.',
          'Comparar de forma peyorativa con otros productos o empresas.',
        ],
        fuentes: [9],
      },
      {
        titulo: 'El uso fuera de indicación',
        imagen: '/img/clases/uso-fuera-de-indicacion-de-agonistas-de-glp-1-por-condado.webp',
        dato: { valor: '37,7 %', texto: 'mediana por condado de recetas para diabetes dadas sin diagnóstico registrado de diabetes en Estados Unidos, 2022' },
        puntos: [
          'Lo decide el médico; la empresa no lo promueve.',
          'Si el médico pregunta, la pregunta va por el canal no publicitario de la empresa.',
        ],
        fuentes: [2, 3, 10],
      },
      {
        titulo: 'Las promesas que no se hacen',
        imagen: '/img/clases/calidad-de-webs-que-ofrecen-agonistas-de-glp-1-para-adelgazar.webp',
        puntos: [
          'En 87 sitios japoneses, el 83 % exageraba y el 69 % insinuaba que no hacía falta dieta ni ejercicio.',
          'La liraglutida para el peso complementa la dieta y la actividad física; no las reemplaza.',
          'No citar solo el mejor resultado ni callar los efectos digestivos.',
        ],
        fuentes: [1, 2, 6],
      },
      {
        titulo: 'Lo que advirtió el INVIMA en 2025',
        puntos: [
          'La publicidad en redes sociales genera un alto riesgo de automedicación.',
          'Los análogos de GLP-1 siguen siendo eficaces y seguros en las indicaciones aprobadas.',
          'Toda sospecha de reacción adversa se reporta.',
        ],
        fuentes: [8],
      },
      {
        titulo: 'Sin dádivas y con transparencia',
        tono: 'alerta',
        puntos: [
          'La ley prohíbe dádivas en dinero o en especie a los trabajadores de la salud.',
          'Comidas, viajes, inscripciones y muestras son transferencias de valor.',
          'Se reportan si superan un salario mínimo mensual por persona en seis meses.',
        ],
        fuentes: [11, 12],
      },
    ],
  },
  {
    tipo: 'ficha',
    despuesDe: 4,
    titulo: 'Preguntas frecuentes del médico',
    descripcion: AVISO_DE_FICHA,
    diapositivas: [
      {
        titulo: 'Dosis olvidada',
        puntos: [
          'Si faltan más de 12 horas para la siguiente dosis, se aplica apenas se recuerde.',
          'Si faltan menos, se omite y se sigue el horario normal.',
          'Nunca se duplica la dosis.',
        ],
        fuentes: [4, 6],
      },
      {
        titulo: 'Horario y vía',
        puntos: [
          'Una vez al día, a cualquier hora y sin relación con las comidas.',
          'Mejor más o menos a la misma hora cada día.',
          'Bajo la piel; nunca en la vena ni en el músculo.',
        ],
        fuentes: [4, 6],
      },
      {
        titulo: 'Combinaciones',
        puntos: [
          'Con sulfonilurea o insulina: considerar bajar su dosis para reducir la hipoglucemia.',
          'El automonitoreo sirve para ajustar esos medicamentos, no la liraglutida.',
          'En manejo del peso, no con otro agonista del receptor de GLP-1.',
        ],
        fuentes: [4, 6],
      },
      {
        titulo: 'Riñón, hígado y edad',
        puntos: [
          'Diabetes: sin ajuste por edad ni por insuficiencia renal hasta grave; no en enfermedad renal terminal ni en insuficiencia hepática grave.',
          'Manejo del peso: solo mayores de 18 años en Colombia; no en insuficiencia renal grave. Desde los 75 años, la ficha europea no la recomienda y el INVIMA pide precaución.',
        ],
        fuentes: [4, 6, 7],
      },
      {
        titulo: 'Conservación',
        puntos: [
          'Antes de abrir: nevera entre 2 y 8 grados, sin congelar.',
          'Después del primer uso: un mes, por debajo de 30 grados o en nevera, con la tapa puesta.',
        ],
        fuentes: [4, 6],
      },
      {
        titulo: 'Si la respuesta no está en la ficha',
        tono: 'alerta',
        puntos: [
          'Dilo así, sin improvisar.',
          'Tramita la pregunta por el canal no publicitario de tu empresa.',
        ],
        fuentes: [2],
      },
    ],
  },
];

export const PROYECTO = [
  {
    tipo: 'clase',
    titulo: 'Plan de visita basado en evidencia',
    descripcion: 'Los cinco pasos del proyecto final, de la preparación al cierre, en ocho diapositivas.',
    diapositivas: [
      {
        titulo: 'Por qué importa cómo se prepara la visita',
        imagen: '/img/clases/riesgo-de-sesgo-en-estudios-de-visita-academica.webp',
        dato: { valor: '50 %', texto: 'de los 36 estudios de visita académica con menor riesgo de sesgo mejoró todos los resultados de prescripción que midió' },
        puntos: [
          'La visita académica es educación basada en evidencia, interactiva y dirigida a quien prescribe.',
          'La visita comercial también cambia la prescripción; por eso su información debe ser igual de rigurosa.',
        ],
        fuentes: [2, 5],
      },
      {
        titulo: 'Paso 1. El médico y el objetivo',
        puntos: [
          'Quién es, qué pacientes atiende y qué pregunta trae.',
          'Un objetivo en una frase, verificable y dentro de una indicación aprobada.',
          'Lo que no se hará: usos fuera del registro y promesas sin fuente.',
        ],
        fuentes: [2, 4, 6],
      },
      {
        titulo: 'Paso 2. Mensaje cardiovascular',
        dato: { valor: 'HR 0,87', texto: 'eventos cardiovasculares mayores con liraglutida frente a placebo en LEADER, intervalo de 0,78 a 0,97' },
        puntos: [
          '9 340 personas con diabetes tipo 2, la mayoría con enfermedad cardiovascular establecida.',
          'Muerte cardiovascular: de 6,0 % a 4,7 %. Es el único desenlace cardiovascular de la indicación colombiana.',
          'Límites: el infarto y el ataque cerebrovascular no fatales, por separado, no fueron significativos. Hasta 1,8 mg; no probó 3,0 mg ni personas sin diabetes.',
        ],
        fuentes: [6, 7, 8],
      },
      {
        titulo: 'Paso 2. Mensaje de peso',
        dato: { valor: '8,0 % y 2,6 %', texto: 'pérdida de peso a las 56 semanas con liraglutida de 3,0 mg y con placebo en el primer ensayo SCALE' },
        puntos: [
          'Con dieta baja en calorías y más actividad física.',
          'Se suspende si a las 12 semanas con 3,0 mg no se perdió al menos el 5 %.',
        ],
        fuentes: [7],
      },
      {
        titulo: 'Paso 3. Leer el estudio antes de usarlo',
        tono: 'alerta',
        imagen: '/img/clases/peso-con-liraglutida-biosimilar-y-de-referencia-post-hoc.webp',
        puntos: [
          'Análisis post hoc de un ensayo diseñado para la HbA1c.',
          'Cada p menor de 0,001 compara un grupo con su inicio; entre grupos, p de 0,71.',
          'Sin margen fijado antes, dosis de 1,2 o 1,8 mg, grupos distintos al inicio y eje que empieza en 66 kilos.',
          'La corrección declaró autores empleados de una farmacéutica.',
        ],
        fuentes: [1, 3, 10, 11],
      },
      {
        titulo: 'Paso 4. La revisión regulatoria',
        puntos: [
          'Corresponde con el registro sanitario y su inserto.',
          'Incluye contraindicaciones, efectos, precauciones y advertencias.',
          'Cita la bibliografía y usa el nombre genérico.',
          'Va solo a quien prescribe, nunca por redes sociales ni mensajería.',
        ],
        fuentes: [4, 12],
      },
      {
        titulo: 'Paso 5. Preguntas y eventos adversos',
        puntos: [
          'Preguntas frecuentes resueltas con la ficha; lo demás, al canal no publicitario.',
          'Un evento adverso se anota con producto y lote y se entrega a farmacovigilancia.',
          'Si es serio, la empresa tiene 15 días calendario para reportarlo al INVIMA.',
        ],
        fuentes: [6, 7, 13],
      },
      {
        titulo: 'El cierre',
        tono: 'bien',
        puntos: [
          'Resumir el mensaje acordado.',
          'Dejar solo material aprobado, por un canal permitido.',
          'Acordar el tema de la próxima visita y registrar lo que pasó.',
        ],
        fuentes: [12],
      },
    ],
  },
  {
    tipo: 'visita',
    despuesDe: 6,
    titulo: 'Guion de visita al internista',
    descripcion: AVISO_DE_FICHA,
    diapositivas: [
      {
        titulo: 'Antes de entrar',
        puntos: [
          'Objetivo: que el internista conozca la evidencia cardiovascular en diabetes tipo 2 y en qué pacientes aplica.',
          'Tres mensajes revisados, cada uno con su fuente y su límite.',
        ],
        fuentes: [4, 6],
      },
      {
        titulo: 'Apertura',
        puntos: [
          'Preguntar qué pacientes con diabetes tipo 2 atiende y qué tratamiento usa.',
          'Escuchar qué quiere saber antes de mostrar datos.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Mensaje',
        puntos: [
          'LEADER: menos muerte cardiovascular y menos eventos mayores frente a placebo, con hasta 1,8 mg. El infarto y el ataque cerebrovascular solos no fueron significativos.',
          'Decir la población: diabetes tipo 2, la mayoría con enfermedad cardiovascular.',
          'Decir la seguridad: titulación desde 0,6 mg y qué hacer si se sospecha pancreatitis.',
        ],
        fuentes: [6, 7, 8],
      },
      {
        titulo: 'Si pregunta por otra liraglutida',
        tono: 'alerta',
        puntos: [
          'Cada producto tiene su propio registro sanitario.',
          'No usar análisis post hoc sin margen como prueba de igualdad.',
        ],
        fuentes: [1, 3],
      },
      {
        titulo: 'Cierre',
        tono: 'bien',
        puntos: [
          'Resumir el mensaje y dejar solo material aprobado.',
          'Acordar el tema de la próxima visita.',
          'Al salir, registrar la visita y entregar cualquier evento adverso a farmacovigilancia.',
        ],
        fuentes: [12, 13],
      },
    ],
  },
];
