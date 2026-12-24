/**
 * Unidad 3, clase 2. Influenciadores de salud y medicamentos: límites y
 * transparencia.
 *
 * Fuentes leídas en esta tarea: Willis y Delbaere, 2022, influenciadores
 * pacientes en el mercadeo farmacéutico; Willis y otros, 2023, entrevistas a
 * 26 pacientes influenciadores; Dupuis y otros, 2025, declaración de alianzas
 * en TikTok; Winzer y otros, 2022, influenciadores populares entre
 * adolescentes, con su figura 2; van Reijmersdal y van Dam, 2020,
 * experimento con 406 adolescentes; Nunez y otros, 2026, campaña contra el
 * estigma del VIH en Perú, con su figura 1; Orom y otros, 2026, factibilidad
 * y costo de una campaña con influenciadores; Resolución 1896 de 2023,
 * artículos 3, 16, 17 y 41; Decreto 334 de 2022, artículo 11.
 *
 * Cortés, su laboratorio y la propuesta del influenciador son ficticios.
 */
import { WINZER, WILLIS2022, WILLIS2023, TIKTOK, RES1896, REIJMERSDAL, NUNEZ, OROM, DEC334 } from './fuentes.mjs';

export default {
  titulo: 'Influenciadores de salud y medicamentos: límites y transparencia',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de la unidad 3 del Curso de Marketing Digital Farmacéutico. Un influenciador puede llevar un mensaje de salud a cientos de miles de personas. También puede convertir una historia personal en publicidad oculta. En esta clase vas a aprender a evaluar un acuerdo con un influenciador antes de firmarlo.',
  },
  objetivo: 'Al terminar vas a poder evaluar un acuerdo con un influenciador con criterios de transparencia y norma sanitaria.',
  gancho: {
    titulo: 'Una propuesta tentadora',
    texto: 'Cortés es gerente de marca de un antiácido de venta libre en un laboratorio de Cúcuta. Una creadora de contenido con 350.000 seguidores le propone tres videos contando cómo el producto le quitó la acidez. Pide no marcarlos como publicidad, porque así se ven más auténticos. Y ofrece sumar a un amigo gastroenterólogo que lo recomiende.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/anuncios-declarados-por-influenciadores-por-plataforma.webp', ancho: 686, alto: 855,
      credito: { fuente: 'Winzer E, Naderer B, Klein S, et al. Int J Environ Res Public Health. 2022;19(17):10911, figura 2', url: 'https://doi.org/10.3390/ijerph191710911', licencia: 'CC BY 4.0' },
      alt: 'Barras en inglés con el porcentaje de presentaciones de alimentos con marca, sin marca y declaradas como anuncio en YouTube, TikTok e Instagram.',
      pie: 'Rojo es YouTube, negro TikTok y rosado Instagram. A la derecha, disclosure of advert es el porcentaje que se declaró como anuncio: 5,2 %, 6,5 % y 23,5 %. Branded significa con marca y unbranded, sin marca. Mencionar la marca fue común; decir que era publicidad, raro [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/alcance-de-influenciadores-en-una-campana-contra-el-estigma.webp', ancho: 1178, alto: 816,
      credito: { fuente: 'Nunez A, Wong M, Curtis M, et al. J Med Internet Res. 2026;28:e93260, figura 1', url: 'https://doi.org/10.2196/93260', licencia: 'CC BY 4.0' },
      alt: 'Barras en inglés que comparan las cinco mejores publicaciones de la agencia y el equipo con las cinco mejores de los influenciadores en una campaña contra el estigma del VIH en Perú.',
      pie: 'Verde claro es la agencia y el equipo; verde oscuro, los influenciadores. Arriba: vistas, views; interacciones, interactions; y «me gusta», likes. Abajo: guardados, saves; veces compartido, shares; y comentarios, comments. Los influenciadores triplicaron las vistas [7].',
    },
  ],
  activacion: [
    { pregunta: 'Si un influenciador menciona una marca en su video, ¿crees que casi siempre aclara que se trata de publicidad?', respuesta: 'No. En los videos de los cien influenciadores más grandes de TikTok en Estados Unidos, el 69,3 % de los que mostraban un alimento o una bebida de marca no declaraba ninguna relación con la empresa.' },
  ],
  objetivos: [
    'Distinguir los tipos de influenciadores de salud y cómo comunican sobre medicamentos.',
    'Verificar si un contenido patrocinado declara con claridad que es publicidad.',
    'Reconocer las condiciones que hacen útil una alianza con influenciadores para un mensaje de salud.',
    'Aplicar la norma colombiana a un acuerdo con un influenciador.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Influenciador', definicion: 'Usuario de redes que ha alcanzado fama con muchos seguidores y tiene influencia sobre su audiencia [2].' },
    { icono: 'UserCheck', termino: 'Paciente influenciador', definicion: 'Persona que vive con una enfermedad, comparte su experiencia en redes y a veces colabora con marcas o laboratorios [3].' },
    { icono: 'Eye', termino: 'Declaración de publicidad', definicion: 'Aviso visible de que existe una relación comercial con la marca, como una etiqueta de alianza pagada o la palabra publicidad [4].' },
    { icono: 'Scale', termino: 'Responsabilidad del influenciador', definicion: 'Deber de quien hace publicidad de medicamentos de cumplir la norma y responder por lo que difunde [5].' },
  ],
  mapa: {
    centro: 'Influenciadores de salud',
    ramas: [
      { titulo: 'Tipos', icono: 'Users', nodos: ['Celebridades', 'Micro y nano', 'Pacientes influenciadores'] },
      { titulo: 'Transparencia', icono: 'Eye', nodos: ['Declarar la alianza', 'Etiqueta oficial', 'Aviso de intención'] },
      { titulo: 'Usos en salud', icono: 'Activity', nodos: ['Alcance', 'Revisión previa', 'Costo por vista'] },
      { titulo: 'Norma colombiana', icono: 'Scale', nodos: ['Sin fórmula en redes', 'Sin testimonios de profesionales', 'Mismo deber que el titular'] },
    ],
  },
  secciones: [
    {
      titulo: 'De las celebridades a los pacientes',
      parrafos: [
        'Un influenciador es un usuario de redes que ha alcanzado fama con muchos seguidores y tiene influencia sobre su audiencia [2]. Las marcas usan esa relación para llegar directo al consumidor [2].',
        'En el mercadeo de medicamentos, las celebridades han traído problemas. En 2015, la FDA, la agencia sanitaria de Estados Unidos, encontró que una publicación de Kim Kardashian sobre un medicamento para las náuseas del embarazo violó sus reglas [2]. La publicación no informaba de forma adecuada los riesgos y efectos secundarios [2].',
        'Desde entonces, los laboratorios se han acercado a líderes de opinión y a pacientes que defienden una causa [2]. Suelen ser micro o nanoinfluenciadores: tienen menos seguidores, pero comunidades más definidas y más interacción que las celebridades [2].',
        'Los autores advierten que esta tendencia usa formas de persuasión encubierta [2]. Cuando lo pagado y lo espontáneo se confunden, surgen preguntas de transparencia, ética y confianza [2].',
        'Las reglas tampoco son del todo claras en otros países. En 2019, la comisión de comercio de Estados Unidos actualizó su guía sobre lo que marcas e influenciadores deben declarar [2]. Aun así, los autores la consideran vaga cuando la publicación no nombra la marca del medicamento [2].',
      ],
    },
    {
      titulo: 'Cómo hablan los pacientes influenciadores',
      parrafos: [
        'Un estudio entrevistó a 26 pacientes influenciadores de Estados Unidos [3]. Todos colaboraban con marcas, y 18 de ellos, el 69 %, colaboraban de alguna forma con un laboratorio [3]. Lo hacían en consejos asesores, hablando con médicos e investigadores o comunicando a ciertos públicos [3].',
        'Coincidían en una regla: solo hablar de un medicamento si lo habían usado [3]. Lo que compartían era sobre todo cómo les funcionó y qué efectos secundarios tuvieron [3].',
        'Los 26 reconocieron que dar orientación médica estaba fuera de su experticia [3]. Por eso solían terminar con una invitación: habla con tu médico [3]. Todos llevaban varios años con su enfermedad y se veían a sí mismos como pacientes expertos [3].',
        'Hay un punto ciego. Seis de los 26 dijeron que las conversaciones más profundas sobre medicamentos ocurrían por mensaje directo, lejos de la comunidad [3]. Los autores piden que los reguladores vigilen esos mensajes privados y el contenido que desaparece [3].',
      ],
    },
    {
      titulo: 'La transparencia que casi no se cumple',
      parrafos: [
        'Un estudio revisó 8871 videos de 97 de los influenciadores más grandes de TikTok en Estados Unidos [4]. Encontró 1360 videos con alimentos o bebidas, y 648 de ellos mostraban un producto de marca [4].',
        'El 69,3 % de esos videos de marca no declaraba ninguna relación con la empresa [4]. Entre los que sí declaraban, lo más común fue etiquetar la marca en el texto del video [4]. Ese método no deja claro si hubo pago. El estudio encontró diez formas distintas de declarar, y el hashtag de anuncio apareció apenas en el 4,6 % [4].',
        'Solo un video usó la etiqueta oficial de TikTok para contenido pagado [4]. Y solo uno mencionó en voz alta un contrato con la marca [4].',
        'Otro estudio analizó 360 videos y publicaciones de influenciadores populares entre adolescentes de habla alemana [1]. En el 62 % de las presentaciones de alimentos se mencionaba la marca, pero solo el 6 % del contenido se marcaba como publicidad [1]. Instagram declaró más que YouTube y TikTok, aunque aun allí menos de una de cada cuatro presentaciones [1].',
        'Los productos menos saludables tenían cuatro veces más probabilidad de mostrar la marca y cinco veces más de ser descritos de forma positiva [1]. También recibieron más «me gusta» [1]. La publicidad sin declarar se concentró donde más podía influir.',
      ],
    },
    {
      titulo: 'Qué cambia una declaración clara',
      parrafos: [
        'Un experimento con 406 adolescentes de 12 a 16 años probó distintas declaraciones en videos patrocinados [6]. Comparó no declarar nada, declarar que era publicidad y declarar que era publicidad con su intención de vender [6].',
        'Los adolescentes de 15 y 16 años reconocieron la publicidad con solo decir que lo era [6]. Los de 12 a 14 necesitaron la versión completa, con la intención de vender explícita [6].',
        'Solo los mayores mostraron una actitud más negativa hacia la marca y el influenciador después de la declaración [6]. La intención de compra no cambió con ninguna declaración [6]. Declarar no elimina la persuasión, pero le da al público la información para reconocerla.',
        'Para un medicamento, eso significa declarar siempre y con palabras claras. Una etiqueta escondida o un hashtag ambiguo no cumplen esa función.',
      ],
    },
    {
      titulo: 'Influenciadores al servicio de la salud',
      parrafos: [
        'Los influenciadores también pueden llevar mensajes de salud sin vender productos. En Perú, una campaña de cinco meses en 2024 buscó reducir el estigma del VIH en adolescentes y jóvenes [7]. Contrató a siete influenciadores, entre ellos un médico, e invitó a 78 microinfluenciadores sin pago [7].',
        'Un comité asesor de la comunidad revisó y aprobó todo el contenido antes de publicarlo [7]. Las cinco mejores publicaciones de los influenciadores sumaron 2.484.934 vistas, frente a 742.314 de las cinco mejores de la agencia y el equipo [7]. La campaña recibió 512 mensajes directos que preguntaban por servicios de VIH [7]. El 65 % de los comentarios al contenido de los influenciadores fue positivo, frente al 47 % del contenido de la agencia [7].',
        'La revisión previa tuvo un costo. Validar cada contenido tomaba tiempo, y a veces la tendencia que se quería aprovechar ya había pasado cuando llegaba la aprobación [7]. Controlar es necesario, pero hay que planearlo.',
        'En Estados Unidos, otro equipo pagó a nano y microinfluenciadores para promover la tamización del cáncer colorrectal [8]. Envió 1907 correos; 22 influenciadores firmaron y 16 publicaron un video [8]. Cada uno cobró entre 200 y 500 dólares [8]. Los correos que decían desde el inicio el pago y el proyecto lograron más publicaciones: 2 % frente a 0,7 % de los que no lo decían [8].',
        'Los videos sumaron 89.764 vistas, a 0,13 dólares por vista, y el 96 % de los comentarios fue positivo [8]. Antes de publicar, el equipo revisó cada video y pidió dos correcciones [8]. También recordó a cada influenciador declarar la alianza pagada [8]. Una de las correcciones fue quitar la palabra temprana de una frase sobre la tamización y la colonoscopia [8].',
      ],
    },
    {
      titulo: 'Lo que exige la norma colombiana',
      parrafos: [
        'En Colombia, los medicamentos de venta con fórmula no pueden promoverse en redes sociales ni en mensajería [9]. Por eso un acuerdo con un influenciador solo puede tratar productos de venta libre o mensajes de salud sin producto.',
        'Para los de venta libre, la publicidad no puede apoyarse en recomendaciones ni testimonios de profesionales de la salud [5]. Tampoco puede salirse de lo aprobado en el registro sanitario ni crear falsas expectativas [5].',
        'El influenciador responde por lo que difunde. Si tiene contrato con el titular, asume su misma responsabilidad; si no está autorizado, responde a título propio [5]. La norma extiende esa responsabilidad a todos los que hacen publicidad en medios digitales [5].',
        'Hay un paso más. El titular del registro, o cualquier tercero que haga la publicidad de un producto de venta libre, debe informarla antes al Invima [5]. Si en el control posterior incumple la norma, el Invima ordena retirarla [5].',
        'Con esto, Cortés tiene respuesta. Puede trabajar con la creadora, pero con el video marcado como publicidad, sin el gastroenterólogo y con un guion fiel al registro. Además, debe revisar el video antes de publicarlo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Cómo declararon los videos de marca en TikTok',
      alt: 'Barras con la forma de declarar la relación con la marca en 648 videos de TikTok: sin declaración 69,3 %, etiquetar la marca en el texto 28,1 %, hashtag con el nombre de la marca 9,7 % y hashtag de anuncio 4,6 %.',
      eje: 'Videos con producto de marca, en %',
      barras: [
        { etiqueta: 'Sin declaración', valor: 69.3, rotulo: '69,3 %', tono: 'alerta' },
        { etiqueta: 'Etiqueta la marca en el texto', valor: 28.1, rotulo: '28,1 %', tono: 'normal' },
        { etiqueta: 'Hashtag con la marca', valor: 9.7, rotulo: '9,7 %', tono: 'normal' },
        { etiqueta: 'Hashtag de anuncio', valor: 4.6, rotulo: '4,6 %', tono: 'normal' },
      ],
      nota: 'Un video podía usar más de una forma de declarar. Solo un video usó la etiqueta oficial de TikTok.',
      fuente: 'Dupuis y otros, 2025 [4].',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'Criterios para evaluar un acuerdo con un influenciador',
      alt: 'Tabla con cinco criterios para evaluar un acuerdo con un influenciador, la pregunta que hay que responder y la razón.',
      columnas: ['Criterio', 'Pregunta', 'Por qué'],
      filas: [
        ['Producto', '¿Es de venta libre o un mensaje sin producto?', 'Los de fórmula no se promueven en redes [9]'],
        ['Contenido', '¿Se ajusta a lo aprobado en el registro?', 'Nada puede salirse del registro [5]'],
        ['Voceros', '¿Evita testimonios de profesionales de la salud?', 'La norma los prohíbe en venta libre [5]'],
        ['Transparencia', '¿Declara la alianza con palabras claras?', 'La mayoría no declara [4]'],
        ['Control', '¿Se revisa el contenido antes de publicarlo?', 'Así lo hicieron las campañas evaluadas [7,8]'],
      ],
    },
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Tres tipos de influenciadores de salud',
      alt: 'Esquema con tres tipos de influenciadores de salud, su rasgo principal y su riesgo.',
      nodos: [
        { icono: 'Sparkles', titulo: 'Celebridades', efecto: 'Gran alcance', texto: 'La publicación de una celebridad no informó de forma adecuada los riesgos de un medicamento [2].', tono: 'alerta' },
        { icono: 'Users', titulo: 'Micro y nanoinfluenciadores', efecto: 'Más interacción', texto: 'Tienen menos seguidores, pero comunidades más definidas [2].', tono: 'normal' },
        { icono: 'UserCheck', titulo: 'Pacientes influenciadores', efecto: 'Hablan desde la experiencia', texto: 'Remiten al médico, pero conversan en mensajes privados [3].', tono: 'normal' },
      ],
      resultado: 'Cuanto más cercana parece la voz, más importa declarar la relación con la marca.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Declarar no es opcional',
      texto: 'Una alianza pagada que no se declara es publicidad oculta. Con medicamentos, además de declarar, el contenido debe ajustarse al registro sanitario y no puede apoyarse en testimonios de profesionales de la salud.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Según las entrevistas, ¿cuándo hablaban los pacientes influenciadores de un medicamento?',
      opciones: [
        { texto: 'Cuando un laboratorio les pagaba por mencionarlo.', correcta: false, retro: 'La regla que compartían no dependía del pago.' },
        { texto: 'Solo cuando ellos mismos lo habían usado.', correcta: true, retro: 'Correcto: hablaban desde su experiencia [3].' },
        { texto: 'Siempre que un seguidor les pedía una opinión.', correcta: false, retro: 'Reconocían que la orientación médica estaba fuera de su experticia.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'En TikTok, ¿qué porcentaje de videos con un alimento o bebida de marca no declaraba la relación con la empresa?',
      opciones: [
        { texto: 'Cerca de la mitad de los videos de marca.', correcta: false, retro: 'Fue más alto.' },
        { texto: 'Casi el 70 %.', correcta: true, retro: 'Exacto: el 69,3 % [4].' },
        { texto: 'Menos del 10 % de los videos de marca.', correcta: false, retro: 'Menos del 5 % usó el hashtag de anuncio; la falta de declaración fue mayoría.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Qué hicieron las dos campañas de salud antes de publicar el contenido de los influenciadores?',
      opciones: [
        { texto: 'Lo publicaron sin revisión para que se viera espontáneo.', correcta: false, retro: 'Ambas lo revisaron antes.' },
        { texto: 'Revisaron y aprobaron cada contenido antes de su publicación.', correcta: true, retro: 'Correcto [7,8].' },
        { texto: 'Pidieron ocultar que los influenciadores recibían pago.', correcta: false, retro: 'Al contrario: se recordó declarar la alianza pagada.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 6, titulo: 'Repasa la norma de publicidad', texto: 'El examen de asuntos regulatorios te ayuda a repasar qué se puede y qué no se puede anunciar.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
    { titulo: 'Piensa en las advertencias', texto: 'Abre la ficha del acetaminofén y anota qué advertencias debería conocer cualquier influenciador antes de hablar de un analgésico.', boton: 'Ver el acetaminofén', ruta: '/vademecum/acetaminofen' },
  ],
  ejemploResuelto: {
    titulo: 'Cortés evalúa la propuesta',
    enunciado: 'La creadora propone tres videos sobre el antiácido de venta libre, sin marcarlos como publicidad y con un gastroenterólogo que lo recomiende.',
    pasos: [
      { titulo: 'Producto', accion: 'Confirma que el antiácido es de venta libre.', porque: 'Uno de fórmula no puede promoverse en redes [9].' },
      { titulo: 'Voceros', accion: 'Rechaza la participación del gastroenterólogo.', porque: 'La publicidad de venta libre no puede apoyarse en testimonios de profesionales [5].' },
      { titulo: 'Transparencia', accion: 'Exige que cada video use la etiqueta oficial de alianza pagada y lo diga en voz alta.', porque: 'Etiquetar la marca en el texto no deja claro si hubo pago [4].' },
      { titulo: 'Contenido y control', accion: 'Entrega un guion fiel al registro y revisa cada video antes de publicarlo.', porque: 'Con contrato, la creadora asume la misma responsabilidad del titular [5].' },
    ],
    conclusion: 'El acuerdo es posible, pero solo con declaración clara, sin profesionales que recomienden y con revisión previa.',
  },
  practica: {
    titulo: 'Una campaña de tamización',
    objetivo: [1, 3],
    enunciado: 'Una liga contra el cáncer quiere usar influenciadores para invitar a adultos a tamizarse para cáncer de colon. Tiene poco presupuesto.',
    preguntas: [
      '¿Qué tipo de influenciadores buscarías?',
      '¿Cómo los contactarías?',
      '¿Qué control harías antes de publicar?',
    ],
    pistas: [
      'Piensa en la relación entre seguidores e interacción.',
      'Recuerda qué correos funcionaron mejor.',
      'Revisa lo que hizo el equipo de Estados Unidos.',
    ],
    solucion: [
      'Nano y microinfluenciadores, que tienen comunidades definidas y más interacción [2].',
      'Con correos que digan desde el inicio el pago y el proyecto; fueron los que más publicaciones lograron [8].',
      'Revisar cada video para corregir errores y recordar declarar la alianza pagada [8].',
    ],
  },
  caso: {
    titulo: 'El video sin etiqueta',
    objetivo: [2, 4],
    contexto: 'La creadora ya publicó el primer video. Menciona el antiácido y lo etiqueta en el texto, pero no dice que es una alianza pagada.',
    pregunta: '¿Qué hace Cortés?',
    opciones: [
      { texto: 'Dejarlo así, porque etiquetar la marca ya basta.', correcta: false, retro: 'Etiquetar la marca no aclara que hubo pago [4].' },
      { texto: 'Pedir que lo corrija con la etiqueta de alianza pagada.', correcta: true, retro: 'Correcto: con contrato, la creadora y el titular responden por lo publicado [5].' },
      { texto: 'Borrar su contrato para que ella responda sola.', correcta: false, retro: 'El contenido ya se hizo bajo contrato.' },
    ],
  },
  errores: [
    { error: 'Pensar que mencionar la marca equivale a declarar la publicidad.', correccion: 'En TikTok, etiquetar la marca fue lo más común y no aclara el pago [4].' },
    { error: 'Usar un médico influenciador para recomendar un producto de venta libre.', correccion: 'La norma prohíbe apoyarse en testimonios de profesionales de la salud [5].' },
    { error: 'Promover un medicamento con fórmula a través de un paciente influenciador.', correccion: 'Está prohibido en redes sociales [9].' },
    { error: 'Publicar sin revisar el contenido del influenciador.', correccion: 'Las campañas evaluadas revisaron todo antes de publicar [7,8].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué los laboratorios pasaron de celebridades a micro y nanoinfluenciadores?', respuesta: 'Porque las celebridades trajeron riesgos, y los micro y nanoinfluenciadores tienen comunidades más definidas y más interacción.' },
    { objetivo: 2, pregunta: '¿Qué porcentaje del contenido de influenciadores populares entre adolescentes se marcaba como publicidad?', respuesta: 'Solo el 6 %, aunque la marca se mencionaba en el 62 % de las presentaciones.' },
    { objetivo: 2, pregunta: '¿Qué necesitaron los adolescentes de 12 a 14 años para reconocer la publicidad?', respuesta: 'Una declaración completa: que era publicidad y que buscaba vender.' },
    { objetivo: 3, pregunta: '¿Cuánto costó cada vista en la campaña de tamización del cáncer colorrectal?', respuesta: '0,13 dólares por vista.' },
    { objetivo: 4, pregunta: '¿Qué responsabilidad tiene un influenciador sin autorización del titular?', respuesta: 'Responde a título propio por el incumplimiento de la norma.' },
  ],
  resumen: [
    'Los laboratorios se movieron de las celebridades a micro, nano y pacientes influenciadores [2].',
    'La mayoría de los videos con marca no declara la alianza, y etiquetar la marca no aclara el pago [4].',
    'Declarar no elimina la persuasión, pero ayuda a reconocerla; los menores necesitan declaraciones más completas [6].',
    'En Colombia, los de fórmula no se promueven en redes y los de venta libre no usan testimonios de profesionales [5,9].',
  ],
  referencias: [WINZER, WILLIS2022, WILLIS2023, TIKTOK, RES1896, REIJMERSDAL, NUNEZ, OROM, DEC334],
  keywords: ['influenciadores de salud', 'pacientes influenciadores', 'publicidad oculta', 'declaración de publicidad', 'marketing digital farmacéutico', 'Resolución 1896 de 2023'],
};
