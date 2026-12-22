/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: consenso internacional de tiempo en rango (Battelino 2019),
 *     recomendaciones latinoamericanas para leer el perfil (Calliari 2025, con
 *     apoyo logístico de un fabricante de sensores), guía ISPAD 2024 de
 *     monitoreo de glucosa, consenso ADA/EASD de tipo 1 (2021) y Passanisi 2022;
 *   resumen: guía de hipoglucemia de la Endocrine Society (McCall 2023).
 *
 * Los estudios no coinciden en la equivalencia entre tiempo en rango y HbA1c:
 * el consenso recoge 0,5 y 0,8 puntos por cada 10 % y se dice así en la clase.
 * Las interferencias dependen de la marca y el modelo de sensor. No se da
 * precio ni cobertura en Colombia porque no se verificaron.
 *
 * Cálculos propios, sobre 24 horas: 58 % = 13 h 55 min; 8 % = 1 h 55 min;
 * 34 % = 8 h 10 min; 58 + 8 + 34 = 100. 14 días × 70 % = 9,8 días.
 * Los reportes de los casos son inventados para practicar.
 */
import { T1D, LATAM, TIR, ISPADMON, MCCALL, PASSANISI } from './fuentes.mjs';

export default {
  titulo: 'Monitoreo continuo de glucosa y glucometría: interpretación del reporte AGP',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Hay reportes de glucosa que asustan: curvas, sombras, siglas y porcentajes en una sola hoja. En esta clase leemos uno completo, con calma y en orden. Te adelanto algo: lo primero que se mira no es lo que está alto.' },
  objetivo: 'El objetivo de esta clase es que puedas leer un reporte de glucosa en orden, encontrar el patrón que manda y convertirlo en una pregunta útil para la persona y para su médico.',
  gancho: {
    titulo: 'La HbA1c perfecta de Julián',
    texto: 'Julián maneja un taxi en el turno de la mañana. Usa insulina hace veinte años y su última HbA1c salió en siete, justo en la meta. Lo felicitaron. Pero Martha, su esposa, no está tranquila. Dice que él amanece con la almohada empapada, de mal genio y con dolor de cabeza. Hace dos semanas le pusieron un sensor en el brazo. Hoy traen la hoja impresa y Julián la deja sobre el mostrador. «Mire, estoy perfecto», dice. Martha te mira a ti.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/grupo-de-apoyo-en-el-celular.webp', ancho: 998, alto: 998,
      alt: 'Un hombre mayor en un balcón mira su celular; a su lado hay un pastillero y un tensiómetro.',
      pie: 'Muchos sensores mandan la glucosa al celular. El dato llega solo; entenderlo es otra cosa.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/dermatitis-por-adhesivo-de-sensor.webp', ancho: 767, alto: 332,
      alt: 'Tres fotografías de piel: una roncha roja redonda, un antebrazo con una placa roja extensa y otra zona redonda con costras.',
      pie: 'Tres casos de dermatitis de contacto por el adhesivo de un sensor de glucosa. La lesión dibuja la forma del parche. Pertenecen a un estudio italiano con niños y adolescentes. La foto no permite saber si es irritación o alergia: para eso hace falta que los vea alguien de dermatología.',
      credito: { fuente: 'Passanisi S, Salzano G, Galletta F, et al. Front Endocrinol (Lausanne). 2022;13:846137, figura 1', url: 'https://doi.org/10.3389/fendo.2022.846137', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/retinopatia-inicial-en-fondo-de-ojo.webp', ancho: 798, alto: 795,
      alt: 'Fondo de ojo con vasos sanguíneos. Seis cuadros rojos y uno amarillo cerca del centro, un contorno verde y otro azul señalan lesiones pequeñas.',
      pie: 'El fondo de un ojo con daño por diabetes. Los cuadros rojos encierran microaneurismas, que son vasos diminutos dilatados. El amarillo, un depósito de grasa. El verde, una hemorragia pequeña, y el azul, una zona con poco riego. Una persona así puede ver bien y no sospechar nada. La foto no dice cómo estaba su glucosa.',
      credito: { fuente: 'Alghamdi W, Alsolami F, Saleh M. Diagnostics (Basel). 2026;16(21):3662, figura 1', url: 'https://doi.org/10.3390/diagnostics16213662', licencia: 'CC BY 4.0', cambios: 'Recorte: se retiraron los rótulos y las ampliaciones laterales.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Dos personas tienen la misma HbA1c de 7 %. ¿Pueden tener días muy distintos?',
      respuesta: 'Sí. La HbA1c se parece a un promedio. Una puede estar estable y la otra pasar de 45 a 300 varias veces por semana.',
    },
  ],
  objetivos: [
    'Decidir cuándo confiar en el sensor y cuándo confirmar con el glucómetro.',
    'Leer las cifras del reporte y compararlas con las metas de cada persona.',
    'Reconocer los patrones más comunes en la curva y proponer una causa.',
    'Convertir el reporte en una comunicación breve para quien formula.',
  ],
  conceptos: [
    { icono: 'Scan', termino: 'Monitoreo continuo', definicion: 'Un sensor debajo de la piel que mide la glucosa del líquido que rodea las células, día y noche, y la envía a un lector o al celular.' },
    { icono: 'LineChart', termino: 'Reporte AGP', definicion: 'El perfil ambulatorio de glucosa: una hoja que junta varios días en una sola curva de 24 horas, con las cifras más importantes.' },
    { icono: 'Target', termino: 'Tiempo en rango', definicion: 'El porcentaje del día con la glucosa entre 70 y 180 mg/dL. Se acompaña del tiempo por debajo y del tiempo por encima.' },
    { icono: 'Waves', termino: 'Coeficiente de variación', definicion: 'Dice cuánto sube y baja la glucosa alrededor de su promedio. Con 36 % o menos se considera estable.' },
    { icono: 'Gauge', termino: 'Indicador de manejo de glucosa', definicion: 'Una estimación de la HbA1c hecha con el promedio del sensor. Orienta, pero no reemplaza el examen de laboratorio.' },
  ],
  mapa: {
    centro: 'Leer un reporte',
    ramas: [
      { titulo: 'Confiar', icono: 'ShieldCheck', nodos: ['Catorce días y al menos 70 % de datos', 'Síntomas que no cuadran: medir en el dedo'] },
      { titulo: 'Las bajas primero', icono: 'AlertTriangle', nodos: ['Menos de 4 % del día por debajo de 70', 'Menos de 1 % por debajo de 54'] },
      { titulo: 'La curva', icono: 'LineChart', nodos: ['¿A qué hora se repite?', 'Mirar de 4 a 6 horas antes'] },
      { titulo: 'La acción', icono: 'Route', nodos: ['Preguntar qué pasa a esa hora', 'Un cambio a la vez, con quien formula'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una gota o una película',
      parrafos: [
        'El glucómetro toma una foto. Pinchas, pones la gota y sabes cómo estás en ese segundo. El sensor, en cambio, graba la película completa, con las tres de la mañana incluidas.',
        'Que exista la película no jubila la foto. Toda persona con diabetes tipo 1 debe tener un glucómetro a la mano, aunque use sensor [1]. Hay una razón de fondo. El sensor no mide la sangre: mide el líquido que rodea las células, y ese líquido se entera un poco tarde. El retraso es de cinco a quince minutos [1].',
        'Si la glucosa está quieta, no importa. Pero si va bajando rápido, el sensor puede mostrar 82 cuando la sangre ya va en 60. **Cuando lo que se siente no coincide con la pantalla, se le cree al cuerpo y se mide en el dedo.**',
        'El glucómetro también tiene sus trampas, y la más común es la más boba: las manos. Un resto de fruta en el dedo da una glucosa altísima que no existe. Manos lavadas y secas, tiras vigentes y bien guardadas [2]. Antes de asustarte con un 310 aislado, pide que se lave y repita.',
      ],
    },
    {
      titulo: 'Lo que engaña a un sensor',
      parrafos: [
        'Hay un detalle que toca de lleno a la farmacia. Algunos medicamentos hacen que ciertos sensores marquen más de lo que hay. Con el acetaminofén pasa en unas marcas a dosis normales, y en otras solo si se pasa de un gramo cada seis horas [2]. También puede ocurrir con dosis altas de vitamina C y con la hidroxiurea.',
        'Piensa en lo que eso significa. La persona está en 65, la pantalla dice 110, y nadie corrige nada. Por eso, cuando entregues uno de estos productos a alguien con sensor, pregunta la marca y revisa el inserto. No todas se comportan igual.',
        'También engaña el peso del cuerpo. Dormir encima del brazo del sensor puede dibujar una bajada falsa. Si la «hipoglucemia» de la noche aparece siempre del mismo lado y se borra al darse vuelta, vale la pena un pinchazo a esa hora para salir de dudas.',
        'Y está la piel. Casi la mitad de quienes usan estos aparatos tienen alguna reacción, según varios estudios [3]. Rotar el sitio y dejar descansar ayuda. Si hay ampollas o la lesión se extiende, no se pega otro encima: se remite.',
      ],
    },
    {
      titulo: 'Las cifras que van en la primera línea',
      parrafos: [
        'Antes de leer cualquier número, mira el encabezado. ¿Cuántos días hay? ¿Cuánto tiempo estuvo activo el sensor? Se necesitan unos catorce días, con al menos el setenta por ciento de los datos [4]. Con menos, la curva puede contar una semana rara y no una vida.',
        'Ahora sí, el tiempo en rango. Para la mayoría de los adultos con diabetes tipo 1 o tipo 2, la meta es pasar más del setenta por ciento del día entre 70 y 180 mg/dL. Son casi diecisiete horas. Por debajo de 70, menos del cuatro por ciento, que es una hora. Por debajo de 54, menos del uno por ciento: un cuarto de hora [4].',
        'Dale a cada persona su propia vara. En un adulto mayor frágil se acepta la mitad del día en rango, pero casi nada de tiempo bajo, menos del uno por ciento. En el embarazo con diabetes tipo 1, el rango es más estrecho: de 63 a 140 [4].',
        '¿Por qué importa ese porcentaje? Porque se relaciona con lo que pasa en los ojos y en el riñón. En un análisis, por cada diez puntos menos de tiempo en rango, el riesgo de que avanzara la retinopatía subió un 64 % [4]. Eso muestra una relación, no un destino. Pero ayuda a explicar por qué diez puntos valen la pena.',
        'En cuanto a la HbA1c, un setenta por ciento en rango equivale más o menos a siete. Diez puntos de cambio corresponden a medio punto de HbA1c en un estudio y a 0,8 en otro [4]. Tómalo como una guía, no como una conversión exacta.',
      ],
    },
    {
      titulo: 'Primero las bajas, después las altas',
      parrafos: [
        'El ojo se va solo hacia los picos. Resístete. El panel latinoamericano que escribió cómo leer estos reportes, con expertos de Colombia, pide buscar **primero la hipoglucemia** [5]. Si tratas los picos sin ver los huecos, subes la insulina de alguien que ya se está cayendo.',
        'La hoja trae una curva con la línea del medio y dos sombras alrededor. La línea es el día típico. La sombra oscura reúne la mitad de los días; la clara, casi todos. Una sombra delgada habla de días parecidos. Una sombra gorda a las cuatro de la tarde dice que las cuatro de la tarde son una lotería.',
        'Cuando encuentres un tramo que se repite, no preguntes por esa hora. Pregunta por las cuatro a seis horas anteriores [5]. La bajada de las tres de la mañana casi siempre empezó en la cena, en el ejercicio de la tarde o en la dosis de la noche.',
        'Hay dibujos que se aprenden rápido. Una caída nocturna con rebote al amanecer sugiere insulina basal de más. Un pico después de cada comida apunta al conteo, a la hora del bolo o a un bolo olvidado. Una línea alta y pareja todo el día, en alguien con diabetes tipo 2, habla de un tratamiento que se quedó corto [5]. Y si el desorden empezó con una prednisona, ya tienes la causa.',
      ],
    },
    {
      titulo: 'La hoja de Julián, leída en orden',
      parrafos: [
        'Vuelve al mostrador. Catorce días, noventa y dos por ciento de datos: se puede leer. Tiempo en rango, 58 %. Por encima, 34 %. Por debajo, 8 %, casi dos horas al día. Coeficiente de variación, 44 %.',
        'Nada de eso se parece a «perfecto». Dos horas diarias por debajo de 70 es el doble de lo aceptado [4]. Y como están equilibradas por ocho horas de glucosa alta, el promedio queda en el centro. **La HbA1c de siete era el resultado de dos problemas que se tapaban uno al otro.**',
        'Entonces miras la curva. Entre las dos y las cuatro de la mañana la línea cae a 52. A las siete está en 230 y así sigue hasta el mediodía. Le preguntas qué hace cuando se despierta sudando. «Me tomo una gaseosa y un pan, y me vuelvo a acostar». Ahí está el rebote que describe el panel [5].',
        '¿Y las seis horas anteriores? Hace un mes le subieron la insulina de la noche porque «amanecía alto». Amanecía alto por la gaseosa. Con cada aumento, la noche se volvió más peligrosa y la mañana, peor.',
        'Julián no se cambia la dosis en el mostrador. Tú llamas a su médica y le dices tres cosas: 8 % por debajo de 70, siempre entre las dos y las cuatro, después de subir la basal. Ella la reduce ese mismo día. Hablan también del taxi, porque nadie debería arrancar un turno sin medirse. A las tres semanas el tiempo bajo está en 2 %. Martha volvió a dormir.',
      ],
    },
    {
      titulo: 'Con glucómetro también se ven patrones',
      parrafos: [
        'No todo el mundo tiene sensor. Muchas personas se miden una vez al día, siempre en ayunas, durante años. Es como mirar la misma ventana y creer que conoces toda la casa.',
        'Con pocas tiras se puede hacer algo mejor: escoger la hora según la pregunta. Si la duda es la insulina de la noche, sirve la de ayunas y, unos días, una de madrugada. Si la duda es el almuerzo, una antes y otra a las dos horas. En dos semanas hay un dibujo, sencillo pero útil.',
        '¿A quién conviene insistirle con un sensor? A quien vive con diabetes tipo 1 y se aplica varias inyecciones diarias, la guía se lo recomienda con fuerza. En diabetes tipo 2, lo sugiere cuando hay riesgo alto de hipoglucemia [6]. En nuestros países el costo y el acceso siguen siendo barreras [5]. Si no se puede tener siempre, dos semanas bien leídas también ayudan.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Las metas, según la persona',
      alt: 'Tabla con el tiempo en rango, por debajo y por encima para tres grupos de personas.',
      columnas: ['Cuánto del día', 'La mayoría de los adultos', 'Mayores o con riesgo alto', 'Embarazo con diabetes tipo 1'],
      filas: [
        ['En rango', 'Más de 70 %, entre 70 y 180', 'Más de 50 %, entre 70 y 180', 'Más de 70 %, entre 63 y 140'],
        ['Bajo', 'Menos de 4 % por debajo de 70', 'Menos de 1 % por debajo de 70', 'Menos de 4 % por debajo de 63'],
        ['Muy bajo', 'Menos de 1 % por debajo de 54', 'No se fija aparte', 'Menos de 1 % por debajo de 54'],
        ['Alto', 'Menos de 25 % por encima de 180', 'No se fija aparte', 'Menos de 25 % por encima de 140'],
        ['Muy alto', 'Menos de 5 % por encima de 250', 'Menos de 10 % por encima de 250', 'No se fija aparte'],
      ],
      nota: 'Las glucosas están en mg/dL. El tiempo alto incluye el muy alto, y el bajo incluye el muy bajo.',
      fuente: 'Consenso internacional sobre tiempo en rango, 2019.',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'Qué mirar, y en qué orden',
      alt: 'Flujo de tres preguntas para leer un reporte de glucosa: si hay datos suficientes, si hay hipoglucemia y a qué hora está alta.',
      preguntas: [
        { pregunta: '¿Hay unos 14 días y al menos 70 % de datos?', respuestas: [
          { cuando: 'No', hacer: 'Completar los días. Si hay hipoglucemias, se actúa con lo que haya.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Seguir leyendo.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿El tiempo por debajo de 70 pasa del 4 %, o del 1 % en una persona mayor?', respuestas: [
          { cuando: 'Sí', hacer: 'Ese es el problema principal. Ubicar la hora y avisar.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasar a las altas.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿A qué hora está alta?', respuestas: [
          { cuando: 'Después de comer', hacer: 'Revisar conteo, momento del bolo y olvidos.', tono: 'alerta' },
          { cuando: 'Todo el día', hacer: 'Revisar si el tratamiento alcanza y si se está usando.', tono: 'alerta' },
          { cuando: 'Sin horario fijo', hacer: 'Mirar día por día: variación, sitios de inyección, ejercicio, alcohol.', tono: 'normal' },
        ] },
      ],
      fuente: 'Elaborado con Calliari et al., 2025, y Battelino et al., 2019.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'El día de Julián, repartido',
      alt: 'Gráfico de barras del reporte de Julián: 8 % del día bajo, 58 % en rango y 34 % alto.',
      eje: 'Porcentaje del día en cada zona',
      barras: [
        { etiqueta: 'Por debajo de 70', valor: 8, rotulo: '8 %: casi 2 horas', tono: 'alto' },
        { etiqueta: 'Entre 70 y 180', valor: 58, rotulo: '58 %: casi 14 horas', tono: 'bien' },
        { etiqueta: 'Por encima de 180', valor: 34, rotulo: '34 %: unas 8 horas', tono: 'alerta' },
      ],
      nota: 'La meta para él sería más de 70 % en rango, menos de 4 % bajo y menos de 25 % alto. Las glucosas están en mg/dL.',
      fuente: 'Caso inventado para esta clase.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea', titulo: 'Un promedio puede esconder dos problemas',
      texto: 'La HbA1c no muestra las bajadas ni los saltos. Si alguien está en la meta y tiene sudor nocturno, dolor de cabeza al despertar o cambios de genio, pide ver la glucosa por horas.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Alguien siente temblor y sudor frío. Su sensor marca 95 y una flecha hacia el piso. ¿Qué le dices?',
      opciones: [
        { texto: 'Que espere quince minutos a que el sensor se ponga al día', correcta: false, retro: 'Quince minutos con síntomas es demasiado. El sensor va detrás de la sangre.' },
        { texto: 'Que se mida en el dedo ya, y si no puede, que tome azúcar', correcta: true, retro: 'Eso es. Los síntomas mandan. Si no hay glucómetro, se trata como hipoglucemia.' },
        { texto: 'Que 95 es normal y que probablemente sean los nervios', correcta: false, retro: 'La flecha dice que está cayendo, y el sensor tiene entre 5 y 15 minutos de retraso.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Ernestina tiene 83 años y es frágil. En rango, 62 %. Por debajo de 70, 5 %. ¿Qué te preocupa más?',
      opciones: [
        { texto: 'Que pase el 5 % del día por debajo de 70', correcta: true, retro: 'Correcto. Para ella el límite es 1 %. Está bajando demasiado, aunque el resto se vea bien.' },
        { texto: 'Que no llegue al 70 % de tiempo en rango', correcta: false, retro: 'Para una persona frágil la meta es más de 50 %. En eso ya cumple.' },
        { texto: 'Que el reporte no sirva a esa edad', correcta: false, retro: 'Sirve, y mucho. Solo cambian las metas con las que se lee.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Practica con comorbilidades',
      texto: 'Preguntas de nivel avanzado: metas distintas para personas distintas, con riñón, corazón y edad en la ecuación.',
      boton: 'Empezar el examen', ruta: '/examenes/examen-avanzado-de-diabetes-y-comorbilidades',
    },
    {
      titulo: 'Metas más estrechas: el embarazo',
      texto: 'Un caso de diabetes gestacional para ver cómo cambian los números y por qué.',
      boton: 'Ver el caso', ruta: '/casos-clinicos/diabetes-gestacional',
    },
  ],
  ejemploResuelto: {
    titulo: 'El reporte de Consuelo',
    enunciado: 'Consuelo tiene 59 años, diabetes tipo 2 y usa metformina y 24 unidades de glargina por la noche. Reporte: 14 días, 88 % de datos, 49 % en rango, 1 % por debajo de 70, 50 % por encima de 180, coeficiente de variación de 27 %. Amanece cerca de 115. Después del almuerzo y de la cena llega a 260.',
    pasos: [
      { titulo: 'Comprueba que se puede leer', accion: '14 días y 88 % de datos: sí.', porque: 'Con menos de 70 % habría que completar días antes de concluir.' },
      { titulo: 'Busca las bajas', accion: '1 % por debajo de 70. Está dentro de la meta.', porque: 'Es lo primero que podría frenar cualquier cambio.' },
      { titulo: 'Ubica las altas', accion: 'No está alta todo el día: sube después de almorzar y de cenar.', porque: 'La hora señala la causa. En ayunas está bien.' },
      { titulo: 'Mira qué tan parejo es', accion: '27 % de variación: por debajo de 36 %. Sus días se parecen.', porque: 'Es un patrón estable y se puede trabajar sobre él.' },
      { titulo: 'Escribe lo que vas a comunicar', accion: '«En ayunas 115, sin hipoglucemias. Sube a 260 después de almuerzo y cena, todos los días. Subir la glargina no corregiría esa parte».', porque: 'La basal controla las horas sin comida. El problema está en los platos o en lo que cubre las comidas.' },
    ],
    conclusion: 'El 49 % asusta, pero la curva es clara. Quien formula puede hablar de alimentación o de agregar algo para después de comer, en vez de seguir subiendo la insulina de la noche.',
  },
  practica: {
    titulo: 'Tres hojas sobre la mesa', objetivo: [2, 3, 4],
    enunciado: 'Tienes tres reportes. A: hombre de 25 años con diabetes tipo 1, 5 días de datos, tres madrugadas en 48 mg/dL. B: mujer de 44 años con diabetes tipo 2, sin insulina, 14 días, línea pareja en 210 desde el amanecer hasta la noche. C: hombre de 67 años que empezó prednisona hace una semana; antes estaba en 130 y ahora sube a 280 en las tardes.',
    preguntas: [
      '¿El reporte A tiene suficientes días para actuar?',
      '¿Qué patrón ves en B y qué preguntarías antes de llamar?',
      '¿Qué causa propones para C y a quién le avisas?',
    ],
    pistas: [
      'La regla de los catorce días tiene una excepción.',
      'Una línea alta y pareja puede ser un tratamiento corto o uno que no se está tomando.',
      '¿Qué cambió hace una semana?',
    ],
    solucion: [
      'Sí. Con hipoglucemias repetidas no se esperan catorce días: el panel latinoamericano acepta unos cinco para ajustar de inmediato. Tres noches en 48 mg/dL se avisan hoy.',
      'Hiperglucemia persistente todo el día. Preguntarías qué medicamentos toma de verdad, desde cuándo, si los consigue y si ha perdido peso o tiene mucha sed. Después comunicas que el tratamiento parece insuficiente.',
      'La prednisona, que sube la glucosa. Avisas a quien la formuló y a quien trata la diabetes. No se suspende por cuenta propia: un corticoide no se corta sin orientación.',
    ],
  },
  caso: {
    titulo: 'La paradoja del sábado', objetivo: [3],
    contexto: 'Natalia tiene 29 años y diabetes tipo 1. Su reporte es bueno de lunes a viernes. Los domingos, entre las cinco y las nueve de la mañana, cae a 50 mg/dL. No ha cambiado sus dosis. Cuenta que los sábados sale a bailar, toma unos tragos y se acuesta tarde.',
    pregunta: '¿Cuál es la explicación más probable?',
    opciones: [
      { texto: 'Su insulina basal está alta toda la semana', correcta: false, retro: 'Si fuera la basal, las demás noches también caerían. Solo pasa los domingos.' },
      { texto: 'El sensor se despega con el sudor del baile', correcta: false, retro: 'Un sensor despegado da datos perdidos o erráticos, no la misma caída cada domingo.' },
      { texto: 'El baile y el alcohol bajan la glucosa horas después', correcta: true, retro: 'Correcto. El ejercicio aumenta la sensibilidad a la insulina y el alcohol puede causar hipoglucemia hasta 24 horas más tarde. Se planea antes de salir.' },
      { texto: 'El desayuno del domingo tiene demasiada harina', correcta: false, retro: 'La harina subiría la glucosa. Además, la caída empieza antes del desayuno.' },
    ],
  },
  errores: [
    { error: 'Empezar por los picos.', correccion: 'Primero se busca la hipoglucemia. Corregir las altas sin ver las bajas puede hacer daño.' },
    { error: 'Decir «está perfecto» por una HbA1c en la meta.', correccion: 'El promedio puede venir de muchas bajas y muchas altas. Hay que ver la glucosa por horas.' },
    { error: 'Creerle al sensor cuando la persona tiene síntomas.', correccion: 'El sensor se atrasa de cinco a quince minutos. Con síntomas, se mide en el dedo.' },
    { error: 'Usar las mismas metas para todo el mundo.', correccion: 'Una persona frágil necesita sobre todo evitar las bajas. En el embarazo, el rango es más estrecho.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué el sensor y el glucómetro pueden dar números distintos al mismo tiempo?', respuesta: 'Porque el sensor mide el líquido que rodea las células, que se atrasa entre cinco y quince minutos frente a la sangre.' },
    { objetivo: 1, pregunta: '¿Qué producto de venta frecuente puede hacer que algunos sensores marquen de más?', respuesta: 'El acetaminofén. Depende de la marca del sensor y de la dosis, así que se revisa el inserto.' },
    { objetivo: 2, pregunta: '¿Cuánto tiempo por debajo de 70 mg/dL se acepta en la mayoría de los adultos?', respuesta: 'Menos del 4 % del día, cerca de una hora. En personas mayores o con riesgo alto, menos del 1 %.' },
    { objetivo: 3, pregunta: '¿Qué sugiere una caída de madrugada con glucosa alta al amanecer?', respuesta: 'Exceso de insulina basal, con rebote después. Subir la dosis de la noche lo empeora.' },
    { objetivo: 4, pregunta: '¿Qué tres datos caben en una llamada útil sobre un reporte?', respuesta: 'Cuánto tiempo pasa bajo, a qué hora se repite y qué cambió antes.' },
  ],
  resumen: [
    'El sensor cuenta la película y el glucómetro confirma la escena cuando algo no cuadra.',
    'Con catorce días y 70 % de datos se puede leer; si hay hipoglucemias, no se espera.',
    'La lectura empieza por las bajas y después pasa a las altas.',
    'La causa de un tramo suele estar entre cuatro y seis horas antes.',
    'Una HbA1c en la meta puede esconder noches peligrosas.',
  ],
  referencias: [T1D, ISPADMON, PASSANISI, TIR, LATAM, MCCALL],
  keywords: ['monitoreo continuo de glucosa', 'reporte AGP', 'tiempo en rango', 'glucometría', 'interpretación de glucometrías', 'coeficiente de variación', 'sensor de glucosa', 'hipoglucemia nocturna'],
};
