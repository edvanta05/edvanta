/**
 * Unidad 3, clase 2. Muestras médicas, obsequios, eventos y patrocinio.
 *
 * Fuentes leídas en esta tarea: Decreto 677 de 1995, artículos 76 y 77;
 * Ley 1438 de 2011, artículo 106; criterios éticos de la OMS de 1988,
 * párrafos 20 a 24; Resolución 2881 de 2018, artículos 7, 8 y 15; Ali y otros,
 * 2022, encuesta a 801 médicos de Jordania e Irak, con su figura 1; Inoue y
 * otros, 2021, comidas pagadas y prescripción de insulina, con su figura 1;
 * Grundy y otros, 2024, eventos patrocinados en Open Payments; Resolución
 * 1896 de 2023, definición de incentivo y artículo 15.
 *
 * Cifuentes y su laboratorio son ficticios.
 */
import { ALI, DEC677_MUESTRAS, LEY1438_DADIVAS, OMS1988, RES2881, RES1896, GRUNDY, INOUE } from './fuentes.mjs';

export default {
  titulo: 'Muestras médicas, obsequios, eventos y patrocinio',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de la unidad 3 del Curso de Publicidad y Promoción Ética de Medicamentos. Una muestra, una cena o una inscripción a un congreso parecen gestos pequeños. En esta clase vas a ver qué permite la norma, qué muestra la investigación y cómo se deja constancia de cada entrega.',
  },
  objetivo: 'Al terminar vas a poder decidir qué obsequios, muestras y patrocinios son aceptables y cómo se documentan.',
  gancho: {
    titulo: 'El plan del trimestre',
    texto: 'Cifuentes es gerente de distrito de un laboratorio en Santa Marta. Su plan del trimestre incluye muestras para dermatólogos, termos con el logo del producto, una cena con charla para treinta médicos y cinco inscripciones a un congreso nacional. Antes de aprobarlo, quiere saber qué se puede hacer y qué debe reportar.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/influencia-de-herramientas-promocionales-en-la-prescripcion.webp', ancho: 780, alto: 500,
      credito: { fuente: 'Ali KE, Naser AY, Al-Rousan R, et al. BMC Health Serv Res. 2022;22:105, figura 1', url: 'https://doi.org/10.1186/s12913-022-07525-1', licencia: 'CC BY 4.0' },
      alt: 'Barras horizontales en inglés con la opinión de médicos de Jordania e Irak sobre cuánto influye cada herramienta promocional en su prescripción, de siempre a nunca.',
      pie: 'Cada barra es una herramienta: visitas del representante, muestras, drug samples; folletos, obsequios de equipos médicos, bolígrafos con marca, patrocinio de viajes, educación continua y otras. Los colores van de siempre, always, a nunca, never. Visitas y muestras son las que más médicos señalan [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/comidas-pagadas-y-prescripcion-de-insulina.webp', ancho: 695, alto: 921,
      credito: { fuente: 'Inoue K, Tsugawa Y, Mangione CM, et al. PLoS Med. 2021;18(6):e1003645, figura 1', url: 'https://doi.org/10.1371/journal.pmed.1003645', licencia: 'CC BY 4.0' },
      alt: 'Tres paneles de barras en inglés con las prescripciones y los costos de insulina de acción prolongada en 2017, según el número de comidas pagadas por la industria que recibió cada médico en 2016.',
      pie: 'En el eje horizontal, el número de comidas recibidas en 2016, number of meals; ninguna es no receipt. Arriba, las prescripciones de insulina de 2017, claims; en medio, el costo total; abajo, el costo por prescripción. Las tres suben a medida que aumentan las comidas [8].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que una cena pagada por un laboratorio puede cambiar lo que receta un médico?', respuesta: 'Los estudios encuentran una asociación: los médicos que recibieron más comidas prescribieron más del producto, aunque eso no prueba por sí solo que la comida sea la causa.' },
  ],
  objetivos: [
    'Aplicar las reglas colombianas sobre muestras médicas.',
    'Distinguir un obsequio aceptable de una dádiva prohibida.',
    'Reconocer las condiciones de un patrocinio de eventos aceptable.',
    'Documentar muestras, comidas, viajes e inscripciones como transferencias de valor.',
  ],
  conceptos: [
    { icono: 'Package', termino: 'Muestra médica', definicion: 'Unidad gratuita de un medicamento, marcada como prohibida su venta, que solo puede usarse para su promoción dentro del cuerpo médico [2].' },
    { icono: 'AlertTriangle', termino: 'Dádiva', definicion: 'Prebenda en dinero o en especie a un trabajador de la salud que no está ligada a una relación laboral o contractual formal [3].' },
    { icono: 'Users', termino: 'Patrocinio', definicion: 'Apoyo de una empresa a una reunión científica, que debe declararse antes, durante y en las memorias [4].' },
    { icono: 'ClipboardCheck', termino: 'Soporte documental', definicion: 'Información que la empresa conserva para probar cada transferencia de valor reportada [5].' },
  ],
  mapa: {
    centro: 'Muestras, obsequios y eventos',
    ramas: [
      { titulo: 'Muestras', icono: 'Package', nodos: ['Leyenda visible', 'Prohibida su venta', 'Cantidades modestas'] },
      { titulo: 'Obsequios', icono: 'AlertTriangle', nodos: ['Dádivas prohibidas', 'Multas', 'Investigación al receptor'] },
      { titulo: 'Eventos', icono: 'Users', nodos: ['Contenido científico', 'Patrocinio declarado', 'Hospitalidad modesta'] },
      { titulo: 'Documentación', icono: 'ClipboardCheck', nodos: ['Modalidad', 'Soporte', 'Reporte semestral'] },
    ],
  },
  secciones: [
    {
      titulo: 'La muestra médica tiene reglas propias',
      parrafos: [
        'En Colombia, el empaque de una muestra médica debe indicar esa condición de manera clara y visible [2]. Lleva la leyenda «muestra médica, prohibida su venta», del mismo tamaño que el nombre del medicamento [2].',
        'El uso también está limitado. Las muestras solo pueden usarse para promover el medicamento dentro del cuerpo médico, y su comercialización está prohibida [2]. Las droguerías y farmacias no pueden tener ni vender muestras médicas [2].',
        'La OMS agrega un criterio de cantidad. Las muestras de medicamentos con fórmula pueden darse a los prescriptores en cantidades modestas y, en general, cuando las piden [4]. Con los de venta libre es más exigente: regalar muestras al público con fines promocionales es difícil de justificar desde la salud [4]. Si un país lo permite, debe hacerse con gran moderación [4].',
        'En Colombia, cada muestra entregada es una transferencia de valor. Se reporta la cantidad entregada por identificador único del medicamento, o por su código único si no tiene ese identificador [5]. Es la única modalidad que se reporta en unidades y no en pesos [5].',
      ],
    },
    {
      titulo: 'Lo que dicen los médicos',
      parrafos: [
        'Un estudio encuestó a 801 médicos de Jordania e Irak en 2020 [1]. Las visitas cara a cara, con el 76,5 %, y las muestras médicas, con el 52,6 %, fueron las herramientas que más usaban los representantes [1]. Las visitas eran frecuentes: el 31 % de los médicos las recibía cada semana y el 26,1 % dos o tres veces por semana [1].',
        'El 48 % de los médicos dijo que aceptaría las herramientas promocionales que le ofrecieran [1]. Y el 69,9 % dijo que cambiaría su práctica después de participar en conferencias o reuniones [1]. El 81,9 % estaba de acuerdo con que las empresas inviten a médicos a congresos internacionales [1]. Además, el 39,6 % notaba que los representantes hablaban mal de los productos de la competencia [1].',
        'La figura de portada muestra cómo perciben los médicos la influencia de cada herramienta. Las visitas de los representantes y las muestras son las que más médicos señalan como influyentes siempre o casi siempre [1]. Los autores concluyen que la promoción debe guiarse por normas éticas claras y propias de cada país [1].',
      ],
    },
    {
      titulo: 'Obsequio o dádiva',
      parrafos: [
        'La ley colombiana es tajante con los regalos. Prohíbe prometer u otorgar cualquier prebenda o dádiva, en dinero o en especie, a los trabajadores del sistema de salud y a los independientes [3]. La prohibición alcanza a las empresas farmacéuticas productoras, distribuidoras y comercializadoras [3].',
        'La excepción es lo que esté ligado a una relación laboral o contractual formalmente establecida [3]. Un contrato de asesoría con honorarios por un trabajo real no es una dádiva. Un termo, un viaje o un electrodoméstico entregados para ganar prescripciones sí lo pueden ser.',
        'Las sanciones son altas. Las empresas que incumplan pagan multas de 100 a 500 salarios mínimos mensuales, y la multa se duplica si reinciden [3]. Esas sanciones se tienen en cuenta al contratar con el Estado [3]. Y el trabajador que recibe la dádiva es investigado por las autoridades competentes [3]. La responsabilidad es de las dos partes: quien ofrece y quien acepta. La Resolución 1896 de 2023 ayuda a reconocer un incentivo. Lo define como un estímulo de la promoción que busca mover a una persona u organización a actuar, con bonificaciones, dinero, bienes o servicios [6]. Y no permite promociones que busquen incentivar la compra de medicamentos con fórmula [6].',
      ],
    },
    {
      titulo: 'Eventos con contenido científico',
      parrafos: [
        'La OMS reconoce que los simposios sirven para difundir información [4]. Pide que el contenido científico objetivo sea lo principal, y considera útiles las presentaciones de científicos y profesionales independientes [4]. Su valor educativo aumenta si los organizan sociedades científicas o profesionales [4].',
        'El patrocinio de la empresa debe declararse antes de la reunión, durante ella y en las memorias [4]. La hospitalidad debe ser secundaria y modesta. Y el apoyo a un profesional para asistir no puede quedar condicionado a que promueva un producto [4].',
        'En la práctica, casi todo evento incluye comida. Un estudio de Estados Unidos identificó 1.154.806 eventos patrocinados por la industria en 2022 a partir de los pagos en comidas y bebidas [7]. Esos eventos sumaron 137,5 millones de dólares, el 52,1 % del gasto en comidas para médicos y enfermeras de práctica avanzada [7].',
        'Siete empresas patrocinaron 16.031 cenas para promover los diez productos con más cenas [7]. No es un fenómeno solo de Estados Unidos. En Australia, la industria patrocinó en promedio 608 eventos por semana para profesionales de la salud, y más del 40 % reunía a varias profesiones; casi todos incluían comida y bebida [7]. En 2021, las comidas y bebidas fueron el 91 % de los pagos de la industria a médicos en Estados Unidos [7]. Los autores advierten que las reglas de transparencia vigentes no muestran bien el alcance de esos eventos [7].',
      ],
    },
    {
      titulo: 'Una comida no es neutral',
      parrafos: [
        'La investigación sugiere que hasta lo pequeño pesa. Un estudio cruzó los pagos de la industria con las prescripciones de insulina de acción prolongada en Medicare [8]. De 145.587 médicos, 51.851 recibieron pagos asociados a esas insulinas por 22,3 millones de dólares en 2016 [8].',
        'Tras emparejar médicos con características similares, los que recibieron pagos tuvieron en promedio 57,8 prescripciones más en 2017 [8]. También fue mayor el costo total y el costo por prescripción [8]. Los autores recuerdan que las comidas son el tipo de pago más frecuente y barato, y que estudios previos ya las habían asociado con más prescripciones del producto del patrocinador [8].',
        'La figura muestra un patrón de dosis y respuesta. Los médicos sin comidas tuvieron unas 66,6 prescripciones ajustadas; los que recibieron 16 comidas o más, unas 192,3 [8]. El costo por prescripción pasó de unos 214 a unos 330 dólares [8]. Los autores reconocen límites: el estudio no descarta factores de confusión ni la causalidad inversa [8].',
      ],
    },
    {
      titulo: 'Documentar cada entrega',
      parrafos: [
        'En Colombia, casi todo lo que se entrega a un profesional cabe en una modalidad del Registro de Transferencias de Valor [5]. Están las comidas y bebidas, los viajes con transporte, alojamiento y viáticos, y las inscripciones a congresos y cursos [5].',
        'También la organización de eventos académicos, la entrega de material promocional impreso y las muestras médicas [5]. Para cada una, la empresa debe conservar el soporte documental que pruebe la entrega y el consentimiento del receptor [5]. El reporte es semestral y se entrega dentro de los tres meses siguientes al cierre de cada semestre [5]. No reportar es una violación de la Ley 1438 de 2011 y da lugar a sus sanciones [5].',
        'Hay operaciones que no son transferencias de valor. No lo son las que se hacen a los propios empleados ni las destinadas a estudios de mercado [5]. Esa excepción no puede usarse para disfrazar un pago: el estudio de mercado debe ser real.',
        'Para Cifuentes, la regla práctica es simple. Lo que no tiene un propósito científico o de uso del medicamento, no se entrega. Lo que sí se entrega, se clasifica, se soporta y se reporta.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'El plan de Cifuentes, entrega por entrega',
      alt: 'Tabla con cuatro entregas del plan trimestral, si son aceptables y cómo se documentan.',
      columnas: ['Entrega', '¿Aceptable?', 'Cómo se documenta'],
      filas: [
        ['Muestras para dermatólogos', 'Sí, en cantidades modestas y a solicitud', 'Cantidades por código del medicamento'],
        ['Termos con el logo', 'No, si buscan ganar prescripciones', 'No se entregan'],
        ['Cena con charla científica', 'Sí, si la charla es lo principal y la comida modesta', 'Modalidad de alimentación y bebidas'],
        ['Inscripciones al congreso', 'Sí, sin condicionar a promover un producto', 'Modalidad de inscripción a eventos académicos'],
      ],
      fuente: 'Elaborada con base en los criterios de la OMS [4], la Ley 1438 de 2011 [3] y la Resolución 2881 de 2018 [5].',
    },
    {
      tipo: 'grafico', despuesDe: 1, titulo: 'Herramientas más usadas por los representantes',
      alt: 'Barras con el porcentaje de médicos de Jordania e Irak que reportaron cada herramienta: visitas cara a cara 76,5 % y muestras médicas 52,6 %; además, el 48 % aceptaría herramientas promocionales.',
      eje: 'Médicos encuestados, en %',
      barras: [
        { etiqueta: 'Visitas cara a cara', valor: 76.5, rotulo: '76,5 %', tono: 'normal' },
        { etiqueta: 'Muestras médicas', valor: 52.6, rotulo: '52,6 %', tono: 'normal' },
        { etiqueta: 'Aceptaría las herramientas', valor: 48, rotulo: '48 %', tono: 'alerta' },
      ],
      nota: '801 médicos encuestados entre junio y octubre de 2020.',
      fuente: 'Ali y otros, 2022 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: '¿Puedo entregar esto a un profesional?',
      alt: 'Flujo de dos preguntas para decidir si una entrega a un profesional de la salud es aceptable y cómo se documenta.',
      preguntas: [
        {
          pregunta: '¿Tiene un propósito científico, educativo o de uso del medicamento, o responde a un contrato real?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'No se entrega: puede ser una dádiva prohibida [3].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Está libre de condiciones sobre lo que el profesional debe prescribir o promover?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Se entrega, se clasifica en su modalidad y se guarda el soporte [5].', tono: 'bien' },
            { cuando: 'No', hacer: 'No se entrega [4].', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'La muestra no se vende',
      texto: 'Una muestra médica lleva la leyenda «muestra médica, prohibida su venta» y solo sirve para promover el medicamento entre los médicos. Ninguna droguería puede tenerla ni venderla.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué debe decir el empaque de una muestra médica en Colombia?',
      opciones: [
        { texto: '«Muestra médica, prohibida su venta», del tamaño del nombre del medicamento.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'Solo el nombre del laboratorio y el número de lote del producto.', correcta: false, retro: 'Falta la leyenda obligatoria.' },
        { texto: 'Nada distinto al empaque comercial del medicamento.', correcta: false, retro: 'La condición de muestra debe ser clara y visible.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué hace que una entrega a un trabajador de la salud no sea una dádiva prohibida?',
      opciones: [
        { texto: 'Que su valor sea menor que un salario mínimo mensual.', correcta: false, retro: 'La ley no fija ese umbral para las dádivas.' },
        { texto: 'Que esté ligada a una relación laboral o contractual formal.', correcta: true, retro: 'Exacto [3].' },
        { texto: 'Que se entregue fuera del horario de trabajo del profesional.', correcta: false, retro: 'El horario no cambia su naturaleza.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Según la OMS, ¿qué debe pasar con la hospitalidad en un evento patrocinado?',
      opciones: [
        { texto: 'Debe ser el atractivo principal para asegurar la asistencia.', correcta: false, retro: 'Lo principal debe ser el contenido científico.' },
        { texto: 'Debe ser secundaria y modesta frente al propósito científico.', correcta: true, retro: 'Correcto [4].' },
        { texto: 'No tiene límites si el patrocinio se declara en las memorias.', correcta: false, retro: 'Declarar no autoriza cualquier hospitalidad.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Piensa en una muestra', texto: 'Mira la ficha de la loratadina y piensa en qué cantidad tendría sentido como muestra para un médico que la pide.', boton: 'Ver la loratadina', ruta: '/vademecum/loratadina' },
    { titulo: 'Repasa la regulación', texto: 'El examen de asuntos regulatorios incluye preguntas sobre el régimen sanitario de los medicamentos.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Cifuentes ajusta su plan',
    enunciado: 'El plan incluye muestras, termos con logo, una cena con charla para treinta médicos y cinco inscripciones a un congreso.',
    pasos: [
      { titulo: 'Muestras', accion: 'Deja solo las que los dermatólogos piden, en cantidades modestas y con la leyenda.', porque: 'Así lo indican la OMS y el Decreto 677 de 1995 [2,4].' },
      { titulo: 'Termos', accion: 'Los elimina del plan.', porque: 'Un obsequio sin propósito científico, entregado para ganar prescripciones, puede ser una dádiva [3].' },
      { titulo: 'Cena', accion: 'Pide un conferencista independiente, un menú modesto y la declaración del patrocinio.', porque: 'El contenido científico debe ser lo principal [4].' },
      { titulo: 'Reporte', accion: 'Clasifica muestras, comidas e inscripciones y guarda los soportes y consentimientos.', porque: 'Son modalidades del Registro de Transferencias de Valor [5].' },
    ],
    conclusion: 'El plan queda más pequeño, pero cada entrega tiene propósito, está documentada y se puede explicar en público.',
  },
  practica: {
    titulo: 'Tres solicitudes de un hospital',
    objetivo: [1, 3, 4],
    enunciado: 'Un hospital pide al laboratorio cajas de muestras para su farmacia, el patrocinio de un curso para sus médicos y el pago del almuerzo de ese curso.',
    preguntas: [
      '¿Puede la farmacia del hospital recibir muestras para dispensarlas?',
      '¿Qué condiciones debe cumplir el patrocinio del curso?',
      '¿Cómo se documentan el curso y el almuerzo?',
    ],
    pistas: [
      'Revisa para qué sirven las muestras médicas.',
      'Piensa en cómo se declara un patrocinio.',
      'Busca las modalidades del registro.',
    ],
    solucion: [
      'No como inventario comercial: las muestras solo sirven para la promoción dentro del cuerpo médico y no pueden comercializarse [2].',
      'Contenido científico como eje, patrocinio declarado antes, durante y en las memorias, y apoyo sin condiciones [4].',
      'Como financiamiento de la organización de un evento académico y como alimentación y bebidas, con su soporte [5].',
    ],
  },
  caso: {
    titulo: 'El médico que más formula',
    objetivo: [2],
    contexto: 'Un representante propone regalarle un celular nuevo al médico que más formula el producto en la zona.',
    pregunta: '¿Qué decide Cifuentes?',
    opciones: [
      { texto: 'Aprobarlo si el valor queda por debajo del umbral de reporte.', correcta: false, retro: 'Un regalo para premiar prescripciones es una dádiva, se reporte o no.' },
      { texto: 'Rechazarlo, porque premia la prescripción sin una relación contractual.', correcta: true, retro: 'Correcto. La ley prohíbe esas dádivas y sanciona a la empresa [3].' },
      { texto: 'Aprobarlo si el médico firma un consentimiento informado.', correcta: false, retro: 'El consentimiento sirve para publicar datos, no para autorizar dádivas.' },
    ],
  },
  errores: [
    { error: 'Dejar muestras médicas en una droguería.', correccion: 'Las droguerías no pueden tener ni vender muestras médicas [2].' },
    { error: 'Creer que un regalo pequeño no tiene efecto.', correccion: 'Las prescripciones subieron con el número de comidas recibidas [8].' },
    { error: 'Hacer de la cena el centro del evento.', correccion: 'La hospitalidad debe ser secundaria y modesta [4].' },
    { error: 'Pensar que reportar un regalo lo vuelve legal.', correccion: 'Las dádivas están prohibidas aunque se reporten [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué unidad se reportan las muestras médicas en el registro de transferencias?', respuesta: 'En cantidades, por identificador único o código único del medicamento, no en pesos.' },
    { objetivo: 2, pregunta: '¿Qué multa prevé la Ley 1438 de 2011 para la empresa que entrega dádivas?', respuesta: 'De 100 a 500 salarios mínimos mensuales, el doble si reincide.' },
    { objetivo: 3, pregunta: '¿Cuándo debe declararse el patrocinio de un evento según la OMS?', respuesta: 'Antes de la reunión, durante ella y en las memorias.' },
    { objetivo: 4, pregunta: '¿Qué debe conservar la empresa por cada transferencia de valor?', respuesta: 'El soporte documental de la entrega y la prueba del consentimiento del receptor.' },
  ],
  resumen: [
    'La muestra médica lleva una leyenda visible, solo sirve para la promoción entre médicos y no se vende [2].',
    'Las dádivas a trabajadores de la salud están prohibidas y se sancionan con multas altas [3].',
    'Un evento patrocinado se justifica por su contenido científico, con hospitalidad modesta y patrocinio declarado [4].',
    'Muestras, comidas, viajes e inscripciones se clasifican, se soportan y se reportan como transferencias de valor [5].',
  ],
  referencias: [ALI, DEC677_MUESTRAS, LEY1438_DADIVAS, OMS1988, RES2881, RES1896, GRUNDY, INOUE],
  keywords: ['muestras médicas', 'obsequios a médicos', 'patrocinio de eventos', 'dádivas', 'transferencias de valor', 'promoción ética'],
};
