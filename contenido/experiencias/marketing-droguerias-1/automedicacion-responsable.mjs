/**
 * Unidad 1, clase 3. Automedicación responsable: el papel del consejo
 * farmacéutico.
 *
 * OMS 1998, WHO/DAP/98.13, páginas 3, 6 y 7 del documento escaneado en IRIS.
 * OMS 2000, WHO/EDM/QSM/00.1, secciones 1 y 2. Resolución 886 de 2004,
 * artículo 1; Decreto 2200 de 2005, artículos 19 y 20; Resolución 1896 de
 * 2023, artículo 15; en la compilación jurídica del INVIMA. Leídos en el texto
 * completo de PMC: Langer y otros, 2025, con su figura 1; Kuang y otros, 2020,
 * con su figura 1.
 *
 * Ruiz y su droguería son ficticias.
 */
import { OMSAUTO, OMSOTC, RES886, DEC2200SF, RES1896, LANGER, KUANG } from './fuentes.mjs';

export default {
  titulo: 'Automedicación responsable: el papel del consejo farmacéutico',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la tercera clase del Curso de Marketing en Droguerías y Farmacias. Hoy vas a estudiar la consulta más frecuente del mostrador: la persona que quiere tratarse sola un síntoma. Vas a ver qué es la automedicación responsable, qué hace que un medicamento sea de venta libre, qué preguntas casi nadie hace y cuándo hay que remitir al médico.',
  },
  objetivo: 'Al terminar vas a poder atender una consulta de automedicación con preguntas, criterios de remisión y consejo.',
  gancho: {
    titulo: 'Las gotas de siempre',
    texto: 'Ruiz es regente de farmacia en una droguería de Pereira. Una clienta le pide «las gotas para la nariz de siempre». Mientras busca el producto, la clienta comenta que lleva tres semanas usándolas porque sin ellas no puede respirar. El producto es de venta libre. La venta tarda diez segundos. ¿Debería Ruiz entregarlo sin más?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica con bata le explica a un hombre mayor cómo usar un pastillero mientras él escucha con atención.',
      pie: 'El consejo farmacéutico empieza con preguntas y termina con información sobre el uso adecuado. Entre ambos está la decisión de remitir.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/preguntas-y-consejos-al-pedir-un-descongestionante-nasal.webp', ancho: 781, alto: 388,
      credito: { fuente: 'Langer B, Kunow C, Dethloff T, et al. Adv Respir Med. 2025;93(3):18, figura 1', url: 'https://doi.org/10.3390/arm93030018', licencia: 'CC BY 4.0' },
      alt: 'Barras con el porcentaje de visitas en que se hizo cada pregunta o se dio cada información. Para quién es el medicamento 57 %; síntomas 15,1 %; duración de los síntomas 2,3 %; otras enfermedades 2,3 %; medicamentos habituales 0 %; dosis 37,2 %; duración del uso 68,6 %; efectos adversos 11,6 %.',
      pie: 'Preguntas e información en 86 visitas de compradores simulados que pidieron un descongestionante nasal en farmacias alemanas. Nadie preguntó qué otros medicamentos tomaban [6].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/consejos-del-personal-de-farmacia-al-vender-sin-formula.webp', ancho: 800, alto: 747,
      credito: { fuente: 'Kuang L, Liu Y, Wei W, et al. PLoS One. 2020;15(12):e0243555, figura 1', url: 'https://doi.org/10.1371/journal.pone.0243555', licencia: 'CC BY 4.0' },
      alt: 'Barras agrupadas para los distritos centrales y periféricos de Guangzhou con el porcentaje de consejos sobre dosis, estilo de vida y efectos adversos. Los efectos adversos son el consejo menos frecuente en ambos.',
      pie: 'Consejos que dio el personal de farmacias de Guangzhou al vender antibióticos sin fórmula. Los efectos adversos fueron lo que menos se mencionó [7].',
    },
  ],
  activacion: [
    { pregunta: '¿Qué te preguntaron la última vez que compraste un medicamento de venta libre?', respuesta: 'Con frecuencia, nada o casi nada. Los estudios con compradores simulados lo confirman.' },
    { pregunta: '¿Crees que un medicamento de venta libre puede hacer daño?', respuesta: 'Sí, si se usa mal o demasiado tiempo. Por eso la venta libre viene con información sobre duración y señales para consultar.' },
  ],
  objetivos: [
    'Explicar qué es la automedicación responsable y qué hace que un medicamento sea de venta libre.',
    'Reconocer las preguntas y la información que debe incluir una consulta de automedicación.',
    'Identificar cuándo remitir a la persona al médico.',
    'Atender una consulta de automedicación dentro de lo que permite la norma colombiana.',
  ],
  conceptos: [
    { icono: 'Pill', termino: 'Automedicación', definicion: 'Selección y uso de medicamentos por una persona para tratar enfermedades o síntomas que ella misma reconoce [1].' },
    { icono: 'ShieldCheck', termino: 'Automedicación responsable', definicion: 'Tratamiento de dolencias con medicamentos aprobados para venta sin fórmula, seguros y eficaces si se usan como se indica [1].' },
    { icono: 'Package', termino: 'Medicamento de venta libre', definicion: 'El que no requiere fórmula y se fabrica, distribuye y vende para que el consumidor lo use por iniciativa propia [2].' },
    { icono: 'Route', termino: 'Remisión', definicion: 'Orientar a la persona hacia una consulta médica cuando su caso supera lo que puede resolverse con automedicación [1].' },
  ],
  mapa: {
    centro: 'La consulta de automedicación',
    ramas: [
      { titulo: 'Qué es', icono: 'Pill', nodos: ['Automedicación', 'Responsable', 'Venta libre'] },
      { titulo: 'Criterios de venta libre', icono: 'ClipboardCheck', nodos: ['Síntomas leves', 'Margen de seguridad', 'Sin dependencia'] },
      { titulo: 'Preguntar', icono: 'Search', nodos: ['Para quién', 'Síntomas y duración', 'Otros medicamentos'] },
      { titulo: 'Informar', icono: 'FileText', nodos: ['Dosis', 'Duración del uso', 'Efectos adversos'] },
      { titulo: 'Remitir', icono: 'Route', nodos: ['Síntomas que persisten', 'Uso prolongado', 'Casos no leves'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué es automedicarse de forma responsable',
      parrafos: [
        'Para la Organización Mundial de la Salud, automedicarse es elegir y usar medicamentos para tratar enfermedades o síntomas que uno mismo reconoce [1]. Incluye los productos herbales y tradicionales, y es una parte del autocuidado [1]. Hay razones para que crezca. Más educación y acceso a la información aumentan el deseo de participar en las decisiones de salud [1]. Y muchos consumidores prefieren un medicamento disponible a las largas esperas en los servicios de salud [1]. Para el farmacéutico, más autocuidado significa más responsabilidad con sus clientes [1].',
        'La automedicación responsable va más allá. Es tratar dolencias con medicamentos aprobados para venta sin fórmula, que son seguros y eficaces cuando se usan como se indica [1]. Exige medicamentos de seguridad, calidad y eficacia probadas, indicados para condiciones que la persona puede reconocer [1]. En algunas enfermedades crónicas o recurrentes, solo después de un diagnóstico médico inicial [1].',
        'Estos productos deben ir acompañados de información. Cómo tomarlos, qué efectos y efectos adversos esperar, cómo vigilar su efecto, qué interacciones tienen, qué precauciones exigen, cuánto tiempo usarlos y cuándo buscar consejo profesional [1]. Esa lista es, en la práctica, el guion de un buen consejo.',
      ],
    },
    {
      titulo: 'Qué hace que un medicamento sea de venta libre',
      parrafos: [
        'La OMS define los medicamentos para automedicación como los que no requieren fórmula y se venden para que el consumidor los use por iniciativa propia, cuando lo considere apropiado [2]. Su empaque, tamaño, etiqueta e inserto se diseñan para asegurar una automedicación adecuada [2].',
        'Según la misma guía, deben cumplir tres criterios básicos [2]. El principio activo debe tener baja toxicidad a la dosis prevista. El uso no debe retrasar el diagnóstico y el tratamiento de una condición que requiera atención médica. Y el producto no debe exigir supervisión médica ni tener un riesgo importante de dependencia o abuso [2].',
        'La frontera no es fija. El ibuprofeno, por ejemplo, se vende con fórmula a dosis altas para la artritis y sin fórmula a dosis bajas para el dolor de cabeza [2]. Además, algunos productos han vuelto de la venta libre a la fórmula cuando aparecieron nuevos problemas de seguridad [2]. Por eso la guía insiste en vigilar su uso y sus efectos adversos después de la comercialización [2].',
        'En Colombia, los criterios están en la Resolución 886 de 2004. El medicamento debe tener efectividad probada, un margen de seguridad amplio y al menos cinco años en el mercado [3]. Debe servir para síntomas o enfermedades leves que los usuarios reconocen bien [3]. No debe producir dependencia, no debe enmascarar síntomas de enfermedades serias y no debe acumularse en el organismo [3]. Debe tener un índice terapéutico amplio, una dosis adaptable a la edad y el peso, y presentaciones pediátricas diferentes [3]. Y quien lo solicita debe presentar estudios de seguridad y eficacia para que los evalúe la Comisión Revisora del INVIMA [3].',
      ],
    },
    {
      titulo: 'Lo que pide la norma colombiana en el mostrador',
      parrafos: [
        'El dispensador tiene la obligación de dar pautas sobre el uso adecuado de los medicamentos de venta libre [4]. También debe informar lo indispensable para que el medicamento funcione: cómo medir la dosis, las interacciones, los efectos adversos y las contraindicaciones, entre otros [4].',
        'Al mismo tiempo, la norma le prohíbe recomendar a los usuarios la utilización de medicamentos [4]. En la práctica, el consejo en el mostrador no consiste en escoger el medicamento por la persona. Consiste en preguntar, orientar el uso adecuado y remitir cuando el caso lo pide.',
        'La publicidad de la venta libre refuerza ese mensaje. Debe incluir leyendas como «No exceder su consumo», «Leer indicaciones y contraindicaciones en la etiqueta» y «Si los síntomas persisten, consultar al médico» [5]. El mostrador puede decir en voz alta lo que el anuncio dice en letra pequeña.',
      ],
    },
    {
      titulo: 'Las preguntas que casi nadie hace',
      parrafos: [
        'Un estudio en Alemania envió compradores simulados a todas las farmacias de dos ciudades medianas. En 86 visitas pidieron un descongestionante nasal y, si les preguntaban, decían tener congestión desde hacía tres días [6].',
        'La pregunta más frecuente fue para quién era el medicamento, en el 57 % de las visitas [6]. Solo en el 15,1 % preguntaron por los síntomas y en el 2,3 %, por su duración [6]. En el 2,3 % preguntaron por otras enfermedades. Nadie preguntó qué medicamentos tomaba la persona con regularidad [6].',
        'En el 16,3 % de las visitas no hubo ninguna pregunta ni ninguna información [6]. La mediana del puntaje de consejo fue de 2 sobre 8 puntos [6]. Solo en dos visitas se llegó a 6 puntos [6]. Y la compradora simulada obtuvo un puntaje más alto que el comprador [6]. El consejo no debería depender de quién lo pide.',
      ],
    },
    {
      titulo: 'El consejo que se queda corto',
      parrafos: [
        'La información tampoco fue suficiente. Se habló de la duración del uso en el 68,6 % de las visitas, de la dosis en el 37,2 % y de los efectos adversos solo en el 11,6 % [6]. Ninguna farmacia mencionó el máximo de cinco días que recomendaba la guía alemana para estos productos [6].',
        'El detalle importa. El uso prolongado de descongestionantes nasales tópicos puede causar rinitis medicamentosa [6]. La clienta de Ruiz, con tres semanas de uso, es exactamente el caso que esa información busca evitar. Hubo otros detalles. Solo el 54,7 % de los aerosoles recomendados no tenía conservantes, aunque las guías prefieren los que no los tienen [6]. Y el precio del mismo tipo de producto varió entre 1,95 y 6,22 euros [6].',
        'En China, un estudio con compradores simulados visitó 595 farmacias de Guangzhou. El 63,1 % vendió antibióticos sin fórmula, y en los distritos periféricos la cifra subió al 69,3 % [7]. Cuando hubo venta, el personal dio algún consejo en menos de la mitad de las interacciones [7]. Preguntó si la persona tomaba otros medicamentos en el 4,1 % de las visitas a farmacias independientes y en el 7,1 % de las visitas a cadenas [7]. Y sugirió ir al médico en apenas el 3 % [7].',
        'Las farmacias de cadena preguntaron más por alergias: el 50,8 %, frente al 36,4 % de las independientes [7]. Los autores concluyen que las cadenas ofrecieron mejor calidad de servicio [7]. Aun así, en ambos tipos de farmacia el consejo fue escaso.',
      ],
    },
    {
      titulo: 'Un método para atender la consulta',
      parrafos: [
        'Las piezas que faltaban en esos estudios forman un método sencillo. Primero, preguntar: para quién es, qué síntomas tiene, desde cuándo, si tiene otras enfermedades y qué medicamentos toma [6]. La OMS pide al farmacéutico iniciar el diálogo y hacer las preguntas clave para conocer la historia de medicamentos [1].',
        'Segundo, decidir si el caso es para automedicación. Los medicamentos de venta libre son para síntomas leves que la persona reconoce, y su uso no debe retrasar un diagnóstico necesario [2,3]. Si los síntomas persisten, la leyenda obligatoria ya da la respuesta: consultar al médico [5].',
        'Tercero, informar. Cómo tomar el producto, cuánto tiempo, qué efectos adversos vigilar y cuándo buscar consejo profesional [1]. Y cuarto, remitir cuando haga falta, sin vender por vender. Para la OMS, ayudar a la persona a automedicarse de forma responsable o remitirla al médico son dos caras del mismo trabajo [1].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Algunos criterios para que un medicamento sea de venta libre en Colombia',
      alt: 'Tabla con seis criterios de la Resolución 886 de 2004 y lo que significan para el consejo en el mostrador.',
      columnas: ['Criterio', 'Qué significa en el mostrador'],
      filas: [
        ['Síntomas o enfermedades leves que el usuario reconoce', 'Si el cuadro no es leve o no es claro, no es un caso para automedicación [3]'],
        ['Margen de seguridad amplio', 'Una dosis alta voluntaria no debe ser un peligro grave [3]'],
        ['Efectos adversos poco frecuentes y leves', 'Aun así, hay que mencionarlos [3]'],
        ['No produce dependencia ni taquifilaxia', 'El uso prolongado es una señal de alerta [3]'],
        ['No enmascara enfermedades serias', 'Si el síntoma persiste, hay que remitir [3]'],
        ['Rango limitado de indicaciones', 'No se usa para cualquier síntoma [3]'],
      ],
      fuente: 'Resolución 886 de 2004, artículo 1.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'El consejo no es escoger por el cliente',
      texto: 'En Colombia, el dispensador no puede recomendar el uso de medicamentos, pero sí debe dar pautas de uso adecuado de la venta libre. Su valor está en preguntar, informar y remitir a tiempo.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Farmacias independientes y de cadena en Guangzhou',
      alt: 'Seis barras. Preguntaron por alergias: independientes 36,4 %, cadena 50,8 %. Preguntaron por otros medicamentos: independientes 4,1 %, cadena 7,1 %. Sugirieron ir al médico: independientes 3 %, cadena 3,3 %.',
      eje: 'Porcentaje de interacciones',
      barras: [
        { etiqueta: 'Alergias, independientes', valor: 36.4, rotulo: '36,4 %', tono: 'alerta' },
        { etiqueta: 'Alergias, cadena', valor: 50.8, rotulo: '50,8 %', tono: 'normal' },
        { etiqueta: 'Otros medicamentos, independientes', valor: 4.1, rotulo: '4,1 %', tono: 'alerta' },
        { etiqueta: 'Otros medicamentos, cadena', valor: 7.1, rotulo: '7,1 %', tono: 'alerta' },
        { etiqueta: 'Ir al médico, independientes', valor: 3, rotulo: '3 %', tono: 'alto' },
        { etiqueta: 'Ir al médico, cadena', valor: 3.3, rotulo: '3,3 %', tono: 'alto' },
      ],
      nota: 'Las alergias se midieron en las ventas de antibióticos sin fórmula. Las otras dos preguntas, en todas las interacciones.',
      fuente: 'Kuang y otros, 2020 [7].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'Atender una consulta de automedicación',
      alt: 'Flujo de tres preguntas: si el síntoma es leve y reconocible, si persiste o lleva mucho tiempo, y si la persona toma otros medicamentos o tiene otras enfermedades.',
      preguntas: [
        {
          pregunta: '¿El síntoma es leve y la persona lo reconoce bien?',
          respuestas: [
            { cuando: 'No, o no está claro', hacer: 'Remitir al médico [3].', tono: 'alto' },
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿El síntoma persiste o ya lleva mucho tiempo de tratamiento?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Remitir: si los síntomas persisten, hay que consultar [5].', tono: 'alto' },
            { cuando: 'No', hacer: 'Sigue a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Toma otros medicamentos o tiene otras enfermedades?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Revisar interacciones y precauciones antes de entregar; remitir si hay dudas [1].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Entregar lo que la persona elige con pautas de dosis, duración y efectos adversos [4].', tono: 'bien' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Según la Resolución 886, ¿cuál de estos es un criterio para que un medicamento sea de venta libre?',
      opciones: [
        { texto: 'Que no enmascare síntomas de enfermedades serias.', correcta: true, retro: 'Correcto. Es uno de los trece criterios.' },
        { texto: 'Que tenga menos de cinco años en el mercado colombiano.', correcta: false, retro: 'Al contrario: debe tener una trayectoria de al menos cinco años.' },
        { texto: 'Que sirva para cualquier enfermedad crónica sin diagnóstico.', correcta: false, retro: 'Debe servir para síntomas o enfermedades leves que el usuario reconoce.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: '¿Qué pregunta no se hizo en ninguna de las 86 visitas del estudio alemán?',
      opciones: [
        { texto: 'Para quién era el medicamento que se pedía.', correcta: false, retro: 'Fue la más frecuente, en el 57 % de las visitas.' },
        { texto: 'Qué medicamentos tomaba la persona con regularidad.', correcta: true, retro: 'Exacto. Nadie la hizo, y es clave para detectar interacciones.' },
        { texto: 'Qué síntomas tenía la persona en ese momento.', correcta: false, retro: 'Se hizo en el 15,1 % de las visitas.' },
      ],
    },
    {
      despuesDe: 6, objetivo: 3,
      pregunta: '¿En qué caso conviene remitir al médico en lugar de entregar un producto de venta libre?',
      opciones: [
        { texto: 'Cuando la persona pide una marca distinta de la que hay en la vitrina.', correcta: false, retro: 'La marca no es un criterio de remisión.' },
        { texto: 'Cuando los síntomas persisten pese al tratamiento.', correcta: true, retro: 'Correcto. La leyenda obligatoria lo dice: si los síntomas persisten, consultar al médico.' },
        { texto: 'Cuando la persona es joven y sabe lo que quiere comprar.', correcta: false, retro: 'Saber lo que quiere no reemplaza las preguntas ni los criterios de remisión.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa la rinitis', texto: 'La congestión nasal tiene causas distintas que cambian el manejo. Revisa el caso clínico de rinitis alérgica y anota qué preguntas harías en el mostrador.', boton: 'Ver el caso', ruta: '/casos-clinicos/rinitis-alergica' },
    { titulo: 'Revisa un producto de frontera', texto: 'El ibuprofeno se vende con y sin fórmula según la dosis. Lee su ficha y anota la información que darías a quien lo compra para un dolor de cabeza.', boton: 'Ver ibuprofeno', ruta: '/vademecum/ibuprofeno' },
  ],
  ejemploResuelto: {
    titulo: 'Ruiz atiende a la clienta de las gotas',
    enunciado: 'Ruiz decide no entregar el producto sin antes conversar con la clienta que lleva tres semanas usando gotas nasales.',
    pasos: [
      { titulo: 'Preguntar', accion: 'Pregunta desde cuándo tiene la congestión, si tiene otras enfermedades y qué medicamentos toma.', porque: 'Son las preguntas que casi nunca se hacen y que permiten valorar el caso [6].' },
      { titulo: 'Valorar la duración', accion: 'Nota que el uso ya pasó de tres semanas.', porque: 'El uso prolongado de descongestionantes nasales tópicos puede causar rinitis medicamentosa [6].' },
      { titulo: 'Remitir', accion: 'Le explica que no conviene seguir usándolas y le sugiere una consulta médica.', porque: 'La venta libre es para síntomas leves y su uso no debe retrasar un diagnóstico necesario [2,3].' },
      { titulo: 'Informar', accion: 'Le explica por qué el uso prolongado es un problema y qué decirle al médico.', porque: 'El dispensador debe dar pautas de uso adecuado de la venta libre [4].' },
    ],
    conclusion: 'Ruiz pierde una venta de diez segundos y gana una clienta que volverá porque la atendieron de verdad.',
  },
  practica: {
    titulo: 'El jarabe para la tos',
    objetivo: [2, 4],
    enunciado: 'Un hombre pide un jarabe para la tos de venta libre. No dice nada más. Quien atiende tiene un minuto antes del siguiente cliente.',
    preguntas: [
      '¿Qué tres preguntas harías primero?',
      '¿Qué información darías al entregar el jarabe?',
      '¿Qué no puedes hacer según la norma colombiana?',
    ],
    pistas: [
      'Piensa en las preguntas que faltaron en el estudio alemán.',
      'Repasa la lista de información de la OMS.',
      'Revisa las prohibiciones del dispensador.',
    ],
    solucion: [
      'Para quién es, desde cuándo tiene la tos y qué otros medicamentos toma [6].',
      'Cómo tomarlo, cuánto tiempo, qué efectos adversos vigilar y cuándo consultar [1].',
      'Recomendarle el uso de un medicamento distinto por iniciativa propia [4].',
    ],
  },
  caso: {
    titulo: 'La madre que pide algo para la fiebre',
    objetivo: [3, 4],
    contexto: 'Una madre pide algo para la fiebre de su hijo. Cuenta que la fiebre empezó hace cuatro días, que ya le dio un antipirético y que el niño casi no come.',
    pregunta: '¿Qué debería hacer quien atiende?',
    opciones: [
      { texto: 'Venderle otro antipirético de una marca diferente.', correcta: false, retro: 'Cambiar de marca no resuelve un síntoma que persiste.' },
      { texto: 'Remitirla a consulta médica y explicarle por qué.', correcta: true, retro: 'Correcto. Los síntomas persisten y el caso deja de ser leve.' },
      { texto: 'Venderle un antibiótico para cortar la infección.', correcta: false, retro: 'Es un medicamento de venta bajo fórmula y no hay diagnóstico.' },
    ],
  },
  errores: [
    { error: 'Pensar que la venta libre no necesita consejo.', correccion: 'La OMS exige que estos productos vayan con información de uso, duración y cuándo consultar [1].' },
    { error: 'Preguntar solo para quién es el medicamento.', correccion: 'También hay que preguntar síntomas, duración, otras enfermedades y otros medicamentos [6].' },
    { error: 'Omitir los efectos adversos al entregar el producto.', correccion: 'Fue lo menos mencionado en los estudios, y es parte de la información obligatoria [4,6].' },
    { error: 'Entregar una y otra vez el mismo producto sin preguntar.', correccion: 'El uso prolongado puede causar daño y es señal de remitir [5,6].' },
    { error: 'Escoger el medicamento por el cliente.', correccion: 'En Colombia, el dispensador no puede recomendar el uso de medicamentos [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué es la automedicación responsable según la OMS?', respuesta: 'Tratar dolencias con medicamentos aprobados para venta sin fórmula, seguros y eficaces si se usan como se indica.' },
    { objetivo: 1, pregunta: 'Nombra dos criterios colombianos para que un medicamento sea de venta libre.', respuesta: 'Servir para síntomas leves que el usuario reconoce y no enmascarar enfermedades serias. También margen de seguridad amplio y no producir dependencia.' },
    { objetivo: 2, pregunta: '¿Cuál fue la mediana del puntaje de consejo en el estudio alemán?', respuesta: 'Dos sobre ocho puntos.' },
    { objetivo: 2, pregunta: '¿Qué información se dio con menos frecuencia en ese estudio?', respuesta: 'Los efectos adversos, en el 11,6 % de las visitas.' },
    { objetivo: 3, pregunta: '¿Qué dice la leyenda obligatoria sobre los síntomas que no mejoran?', respuesta: 'Si los síntomas persisten, consultar al médico.' },
    { objetivo: 3, pregunta: '¿Qué riesgo tiene el uso prolongado de descongestionantes nasales tópicos?', respuesta: 'La rinitis medicamentosa.' },
  ],
  resumen: [
    'La automedicación responsable usa medicamentos aprobados para venta sin fórmula, con información sobre uso, duración y cuándo consultar [1].',
    'En Colombia, la venta libre es para síntomas leves que la persona reconoce, sin dependencia y sin enmascarar enfermedades serias [3].',
    'Los estudios con compradores simulados muestran pocas preguntas y poca información, sobre todo de efectos adversos y otros medicamentos [6,7].',
    'El consejo en el mostrador es preguntar, informar y remitir; no escoger el medicamento por la persona [1,4].',
  ],
  referencias: [OMSAUTO, OMSOTC, RES886, DEC2200SF, RES1896, LANGER, KUANG],
  keywords: ['automedicación responsable', 'consejo farmacéutico', 'medicamentos de venta libre', 'Resolución 886 de 2004', 'criterios de remisión', 'paciente simulado en farmacia'],
};
