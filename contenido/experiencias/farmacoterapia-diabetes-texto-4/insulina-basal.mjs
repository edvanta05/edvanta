/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed Central:
 *   texto completo: Mehta 2021 (dosis inicial, titulación y cambios), consensos
 *     ADA/EASD de tipo 2 de 2022 y 2026, Wood 2024 (edema) y Teo 2022
 *     (reacción a la detemir), estos dos para las imágenes.
 *
 * Los Standards of Care de la ADA y las fichas técnicas no se pudieron abrir.
 * Las guías difieren en dos puntos y así se presentan: Mehta reduce la
 * sulfonilurea poco a poco y el consenso de 2026 la suspende; y Mehta invita a
 * revisar la basal entre 0,5 y 1,0 unidades por kilo, el de 2022 desde 0,5.
 *
 * Cálculos propios: 90 kg × 0,1 a 0,2 = 9 a 18 unidades. De 10 a 30 unidades:
 * 20 días subiendo 1 al día; 10 ajustes de 2 unidades, o sea unos 35 días dos
 * veces por semana y 70 una vez por semana. 72 ÷ 84 kg = 0,86 unidades por
 * kilo. 26 unidades menos 10 % = 23,4.
 */
import { T2D26, MEHTA, T2D22, WOOD, TEO } from './fuentes.mjs';

export default {
  titulo: 'Inicio y titulación de insulina basal en DM2 y combinación con agonistas GLP-1',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Empezar una insulina basal es fácil: una dosis pequeña, una vez al día. Lo difícil viene después, cuando hay que subirla y nadie se anima. Hoy vas a aprender a leer esos números que la gente trae anotados en un cuaderno, y a saber cuándo piden más insulina y cuándo piden otra cosa.' },
  objetivo: 'El objetivo de esta clase es que reconozcas una basal que se quedó corta, una que ya se pasó y el momento en que conviene sumar un medicamento de la familia del GLP-1.',
  gancho: {
    titulo: 'Diez unidades desde abril',
    texto: 'Germán es conductor de bus, tiene cincuenta y nueve años y pesa noventa kilos. En abril le formularon diez unidades de insulina glargina cada noche. Estamos en diciembre y sigue en diez. Trae un cuaderno impecable, con la glucosa de cada mañana: 178, 185, 192, 181. «Yo no fallo un solo día», te dice, y es verdad. Su HbA1c está en 8,9 %. Como la insulina no le sirvió, quiere dejarla. ¿La insulina no le sirvió, o a alguien se le olvidó decirle algo?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Una profesional de bata blanca muestra una lámina a cuatro personas sentadas alrededor de una mesa con folletos.',
      pie: 'La titulación se enseña con papel y lápiz: qué mirar cada mañana y cuánto cambiar.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/edema-por-insulina-glargina.webp', ancho: 700, alto: 319,
      alt: 'Dos fotografías de los pies de la misma persona: A, con los tobillos hinchados; B, sin hinchazón y con sandalias.',
      pie: 'Los pies de un hombre de veinte años con diabetes tipo 1 recién diagnosticada. En A, hinchados diez días después de empezar la insulina glargina. En B, tres días después de cambiarla por degludec. Antes se descartó que fuera del corazón, del riñón o del hígado. Es una reacción rara, y un solo caso no prueba que otra insulina sea mejor para todos.',
      credito: { fuente: 'Wood J, Samji V, Celi FS, et al. JCEM Case Rep. 2023;2(1):luad158, figura 1', url: 'https://doi.org/10.1210/jcemcr/luad158', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/reaccion-a-insulina-detemir-en-abdomen.webp', ancho: 752, alto: 243,
      alt: 'Dos fotografías del abdomen de una persona: A, con manchas rojas extensas; B, con dos zonas marcadas con lápiz y pequeñas lesiones señaladas con flechas.',
      pie: 'El abdomen de una mujer de sesenta y dos años con diabetes tipo 2. En A, ronchas donde se aplicaba insulina detemir. En B, tres días después: las flechas señalan las que se van borrando y los círculos, el sitio de una prueba con otra insulina. Ella suspendió la insulina por la reacción y una semana más tarde llegó con cetoacidosis. La alergia verdadera es poco común.',
      credito: { fuente: 'Teo CB, Tan PY, Lee SX, et al. Front Endocrinol (Lausanne). 2022;13:844040, figura 2', url: 'https://doi.org/10.3389/fendo.2022.844040', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si la dosis con la que se empieza la insulina basal fuera la definitiva, ¿para qué serviría medirse en ayunas?',
      respuesta: 'Para nada. La glucosa en ayunas es la que dice cuánto subir o bajar. La dosis inicial es baja a propósito, por seguridad, y casi siempre hay que aumentarla.',
    },
    {
      pregunta: 'La glucosa amanece bien, pero la HbA1c sigue alta. ¿Subirías la basal?',
      respuesta: 'No. Si el ayuno está en la meta, la basal ya hizo su trabajo. El problema está en las comidas, y para eso hay otras opciones. Lo verás en la sección 4.',
    },
  ],
  objetivos: [
    'Decir cuándo se empieza la insulina basal y cuándo conviene probar antes un agonista GLP-1.',
    'Calcular la dosis inicial según el peso.',
    'Aplicar un esquema de titulación con la glucosa en ayunas y corregir ante una hipoglucemia.',
    'Reconocer las señales de que la basal ya se pasó.',
    'Explicar qué aporta la combinación de basal con un agonista GLP-1 y qué hay que vigilar.',
  ],
  conceptos: [
    { icono: 'Sun', termino: 'Glucosa en ayunas', definicion: 'La de la mañana, antes de comer. Es el espejo de la insulina basal: dice si anoche fue poca, suficiente o demasiada.' },
    { icono: 'LineChart', termino: 'Titulación', definicion: 'Subir o bajar la dosis en pasos pequeños, con una regla acordada, hasta llegar a la meta.' },
    { icono: 'Clock', termino: 'Inercia terapéutica', definicion: 'Ver que la meta no se cumple y no cambiar nada. También es inercia no bajar un tratamiento que ya sobra.' },
    { icono: 'AlertTriangle', termino: 'Exceso de basal', definicion: 'Seguir aumentando la insulina basal cuando el problema ya no es el ayuno. Da más hipoglucemias y no mejora la HbA1c.' },
    { icono: 'Puzzle', termino: 'Combinación de dosis fija', definicion: 'Una pluma que trae insulina basal y un agonista GLP-1 juntos, en una proporción que no se puede cambiar.' },
  ],
  mapa: {
    centro: 'Insulina basal en la diabetes tipo 2',
    ramas: [
      { titulo: 'Empezar', icono: 'Flag', nodos: ['10 unidades al día, o 0,1 a 0,2 por kilo', 'Antes, pensar en un agonista GLP-1', 'Primero la insulina si hay síntomas y pérdida de peso'] },
      { titulo: 'Subir', icono: 'LineChart', nodos: ['Meta usual en ayunas: 80 a 130 mg/dL', 'Pasos pequeños con una regla escrita', 'Una hipoglucemia obliga a bajar'] },
      { titulo: 'Parar de subir', icono: 'Gauge', nodos: ['Dosis por encima de 0,5 unidades por kilo', 'Caída de 50 mg/dL o más durante la noche', 'Hipoglucemias'] },
      { titulo: 'Sumar un GLP-1', icono: 'Puzzle', nodos: ['Más efecto con menos peso', 'Puede obligar a bajar la insulina', 'Existe en una sola pluma'] },
    ],
  },
  secciones: [
    {
      titulo: 'Antes de la primera inyección de insulina',
      parrafos: [
        'Durante años, cuando las tabletas no alcanzaban, el siguiente paso era la insulina. Hoy la conversación empieza en otro lado. A la mayoría de las personas con diabetes tipo 2 se les propone primero un medicamento de la familia del GLP-1, y la insulina basal suele llegar después [1]. La razón es práctica: bajan mucho la glucosa, ayudan con el peso y por sí solos casi no causan hipoglucemia.',
        'Hay personas en las que no se debe esperar. La insulina va de primera cuando hay síntomas claros, como sed y orinadera, o cuando se está perdiendo peso sin querer. También con una HbA1c por encima de diez por ciento, con glucosas de 300 mg/dL o más, o si se sospecha una diabetes tipo 1 [2]. Ahí el cuerpo está pidiendo insulina.',
        'Y hay un tercer motivo del que se habla poco: la plata. La insulina a veces se elige porque es lo que se puede conseguir [2]. Es una razón legítima. Tu papel es que, sea cual sea la ruta, la persona sepa por qué está en ella.',
        'Cuando se empieza la basal, lo que ya funciona se queda: la metformina, el inhibidor de SGLT2, el agonista GLP-1. Con la sulfonilurea hay dos maneras de proceder. El consenso de 2026 la suspende de una vez [1]. Otra guía práctica prefiere bajarla poco a poco, y advierte que al quitarla puede hacer falta más insulina [2]. Las dos quieren lo mismo: que no se junten dos fármacos que causan hipoglucemia.',
      ],
    },
    {
      titulo: 'Una dosis de entrada pequeña a propósito',
      parrafos: [
        'La dosis inicial cabe en una frase: **diez unidades al día, o entre 0,1 y 0,2 unidades por cada kilo de peso** [2,3]. Germán pesa noventa kilos, así que le correspondía empezar entre nueve y dieciocho. Diez estaba bien.',
        'Lo que nadie le explicó es que esa dosis no pretende controlar la glucosa. Sirve para que la persona aprenda a inyectarse y para ver cómo responde, sin arriesgarla a una hipoglucemia. Se parece a abrir la ducha en una casa ajena: giras un poco, tocas el agua y luego ajustas. A nadie se le ocurre bañarse con el primer chorro.',
        'La mayoría termina necesitando alrededor de media unidad por kilo, que para muchos adultos son entre treinta y cinco y cuarenta y cinco unidades al día [2]. Conviene anunciarlo desde la primera entrega. Quien no lo sabe piensa que subir la dosis es empeorar. Quien lo sabe lo vive como parte del plan.',
        'Aprovecha también para hablar de lo raro. Unas pocas personas se hinchan de los pies en los primeros días [4]. Otras hacen ronchas donde se inyectan. A una mujer le pasó, dejó la insulina por su cuenta y a la semana llegó al hospital con cetoacidosis [5]. Así que pídelo con todas las letras: si algo sale en la piel o se hinchan los pies, primero una llamada y después la decisión.',
      ],
    },
    {
      titulo: 'Subir con una regla y no con el ánimo del día',
      parrafos: [
        'La basal se ajusta mirando un solo número: la glucosa al despertar. La meta más usada va de 80 a 130 mg/dL, y puede ser más amable en alguien mayor o frágil [1,2].',
        'Mientras el ayuno siga por encima, la dosis sube en pasos cortos. Con la glargina de cien, la guía práctica propone dos caminos: una unidad cada día, o de dos a cuatro unidades una o dos veces por semana. Con la degludec y con la glargina de trescientas hay que esperar al menos tres o cuatro días entre un cambio y otro, porque tardan más en mostrar su efecto completo [2]. Si subes antes, estás corrigiendo a ciegas.',
        '**La regla de bajar es tan importante como la de subir.** Una glucosa menor de 70 mg/dL obliga a quitar de dos a cuatro unidades, o un diez por ciento de la dosis [2]. Y a buscar la causa: una comida saltada, más ejercicio, una dosis repetida.',
        'Esa regla la escribe quien formula. Tú te aseguras de que exista, de que esté en un papel y de que la persona la entienda. Pregúntale: «Si mañana amanece en 170, ¿qué hace?». Germán habría contestado: «Pues me pongo mis diez». En esa respuesta están guardados ocho meses.',
        'No fue pereza de nadie en particular. Se llama inercia terapéutica: el dato está a la vista y ninguno mueve la dosis. Las guías piden evitarla, y mencionan que dar más responsabilidades a otros profesionales, incluidos los farmacéuticos, puede ayudar a reducirla [1].',
      ],
    },
    {
      titulo: 'Cuando la basal ya no da más',
      parrafos: [
        'Ahora la historia contraria. Nidia pesa ochenta y cuatro kilos y se aplica setenta y dos unidades. Se acuesta con 210 mg/dL y amanece con 92. La HbA1c no baja de 8,4 %, y ha despertado dos veces empapada en sudor. Cada vez que consulta por la HbA1c, le suben la basal.',
        'Mira la noche. La glucosa cae más de cien puntos mientras duerme, sin que haya comido. Una basal bien puesta la mantiene más o menos estable. En Nidia está haciendo un trabajo que no le toca: tapar la cena.',
        'A eso se le llama exceso de basal, y tiene señales que puedes buscar. Una dosis que pasa de media unidad por kilo. Una diferencia de 50 mg/dL o más entre la hora de acostarse y la de levantarse. Hipoglucemias, sentidas o no. Números muy distintos de un día al otro [2]. Nidia va por 0,86 unidades por kilo y cumple casi todas.',
        'Las fuentes no trazan la línea en el mismo punto. El consenso de 2022 habla de revisar cuando la dosis pasa de 0,5 unidades por kilo [3]. La guía práctica pone el aviso entre 0,5 y 1,0 [2]. Tómalo como un semáforo en amarillo: no prohíbe seguir, pero obliga a mirar.',
        'Si el ayuno ya está en la meta y la HbA1c no, **el problema está en las comidas**. Más basal no lo arregla. Hay que sumar algo que trabaje de día.',
      ],
    },
    {
      titulo: 'La pareja con el agonista GLP-1',
      parrafos: [
        'La basal cuida la noche. El agonista GLP-1 ayuda después de comer, quita hambre y no empuja la glucosa cuando está baja. Juntos se reparten el día. Comparada con agregar insulina a cada comida, esta pareja sube menos el peso y causa menos hipoglucemias [1,3]. Frente a cada uno por separado, baja más la glucosa.',
        'Existen plumas que traen los dos en proporción fija: degludec con liraglutida y glargina con lixisenatida. Se tolera mejor el estómago que con el agonista solo, y es una inyección en lugar de dos [1,3]. A cambio, no puedes mover un componente sin mover el otro. No supongas que están en todas partes: confírmalo antes de mencionarlas.',
        'Cuando el agonista llega a una persona que ya usa insulina, aparece un riesgo que no es del agonista. Es de la insulina que ahora sobra. Si la glucosa estaba cerca de la meta, por ejemplo con una HbA1c menor de ocho, hay que bajar la dosis de insulina y medirse más seguido [1]. El cambio lo define quien formula. La pregunta la haces tú: «¿Le dijeron qué hacer con la insulina?».',
        'Si aun así las comidas quedan altas, se agrega insulina rápida. Se empieza por una sola: la de la comida que más sube la glucosa [3].',
      ],
    },
    {
      titulo: 'Lo que Germán se lleva escrito',
      parrafos: [
        'Vuelve al cuaderno. Cuatro ayunos entre 178 y 192, sin hipoglucemias, con diez unidades en un cuerpo de noventa kilos. Es apenas 0,11 unidades por kilo. A Germán no le falló la insulina: se quedó en la dosis de entrada.',
        'Llamas a su médica con tres datos: peso, dosis y ayunos. Ella decide subir dos unidades dos veces por semana hasta que amanezca por debajo de 130 mg/dL, y bajar tres si alguna mañana está por debajo de 70. Es uno de los esquemas publicados [2]. También quiere discutir con él un agonista GLP-1 en la próxima consulta.',
        'Tú haces lo demás. Lo escribes en la primera hoja del cuaderno con letra grande. Le pides que te lo repita. Como maneja, repasan qué hacer si se siente tembloroso al volante: parar, medirse y tratarse antes de seguir. Y le anotas la fecha de la HbA1c, a los tres meses.',
        'Se va con la misma pluma con la que llegó. Pero ahora el cuaderno sirve para algo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Cómo se ajusta cada basal con la glucosa en ayunas',
      alt: 'Tabla con la dosis inicial y el paso de titulación de glargina U-100, detemir, glargina U-300 y degludec.',
      columnas: ['Insulina', 'Dosis inicial', 'Cómo se sube', 'Si amanece por debajo de 70 mg/dL'],
      filas: [
        ['Glargina U-100', 'Hasta 10 unidades, o 0,2 por kilo', '1 unidad al día, o 2 a 4 una o dos veces por semana', 'Bajar 2 a 4 unidades o el 10 %'],
        ['Detemir', '10 unidades, o 0,1 a 0,2 por kilo', '2 unidades cada 3 a 7 días', 'Bajar 2 a 4 unidades o el 10 %'],
        ['Glargina U-300', 'Hasta 10 unidades, o 0,2 por kilo', 'No más seguido que cada 3 a 4 días', 'Bajar 2 a 4 unidades o el 10 %'],
        ['Degludec', '10 unidades', 'No más seguido que cada 3 a 4 días', 'Bajar 2 a 4 unidades o el 10 %'],
      ],
      nota: 'Son las recomendaciones de los autores de la revisión para personas con diabetes tipo 2; no todo está en la ficha de cada producto. La meta y el paso los fija quien formula.',
      fuente: 'Mehta et al., 2021.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Cuántos días toma pasar de 10 a 30 unidades',
      alt: 'Gráfico de barras: subiendo 1 unidad al día, 20 días; 2 unidades dos veces por semana, 35 días; 2 unidades una vez por semana, 70 días.',
      eje: 'Días hasta llegar a 30 unidades',
      barras: [
        { etiqueta: '1 unidad cada día', valor: 20, rotulo: '20 días', tono: 'bien' },
        { etiqueta: '2 unidades, dos veces por semana', valor: 35, rotulo: '35 días', tono: 'bien' },
        { etiqueta: '2 unidades, una vez por semana', valor: 70, rotulo: '70 días', tono: 'normal' },
      ],
      nota: 'Germán llevaba más de 240 días en 10 unidades. El cálculo supone que no hubo hipoglucemias ni pausas.',
      fuente: 'Cálculo propio con los pasos de titulación de Mehta et al., 2021.',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: '¿Subir la basal o buscar otra salida?',
      alt: 'Flujo de tres preguntas: hipoglucemia, ayuno en la meta y señales de exceso de basal.',
      preguntas: [
        { pregunta: '¿Hubo alguna glucosa por debajo de 70 mg/dL?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisar a quien formula: hay que bajar la dosis y buscar la causa.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mirar los ayunos de la última semana.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿El ayuno está entre 80 y 130 mg/dL?', respuestas: [
          { cuando: 'Sí, pero la HbA1c sigue alta', hacer: 'No es la basal. Medir después de comer y proponer otra opción, como un agonista GLP-1.', tono: 'alerta' },
          { cuando: 'No, está por encima', hacer: 'Revisar primero la técnica, las dosis olvidadas y la dosis por kilo.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Pasa de 0,5 unidades por kilo, o cae 50 mg/dL o más en la noche?', respuestas: [
          { cuando: 'Sí', hacer: 'Posible exceso de basal: reevaluar antes de subir.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Falta titular: aplicar la regla acordada.', tono: 'bien' },
        ] },
      ],
      fuente: 'Elaborado con Mehta et al., 2021, y el consenso ADA/EASD de 2022.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea', titulo: 'La dosis de entrada no es la dosis',
      texto: 'Dilo el primer día: «Empezamos con poquito para que sea seguro, y vamos a subir hasta que amanezca bien». Quien lo oye antes no se asusta después.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una persona de 70 kilos va a empezar insulina glargina. ¿Qué dosis cabe en la recomendación?',
      opciones: [
        { texto: 'Entre 35 y 45 unidades al día', correcta: false, retro: 'Ahí terminan muchas personas después de titular. Empezar así arriesga una hipoglucemia.' },
        { texto: 'Entre 1 y 2 unidades al día', correcta: false, retro: 'Se corrió la coma: 0,1 por 70 son 7, no 0,7.' },
        { texto: 'Entre 7 y 14 unidades al día', correcta: true, retro: 'Correcto: 0,1 × 70 = 7 y 0,2 × 70 = 14. Diez, la dosis fija, queda en medio.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Se acuesta con 205 y amanece con 95 mg/dL. La HbA1c está en 8,3 %. ¿Qué indica?',
      opciones: [
        { texto: 'Que la basal está tapando la cena', correcta: true, retro: 'Eso es. Cae 110 mg/dL en la noche y el ayuno ya está en la meta. Subir la basal traería hipoglucemias.' },
        { texto: 'Que la basal se quedó corta', correcta: false, retro: 'Si fuera corta, amanecería alta. El ayuno está bien; lo alto es la noche, después de comer.' },
        { texto: 'Que el glucómetro está dañado', correcta: false, retro: 'Los dos números cuentan la misma historia. Antes de culpar al aparato, mira la cena.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Ten a la mano la ficha de la liraglutida',
      texto: 'Dosis, efectos en el estómago, interacciones y lo que hay que explicar cuando se combina con insulina.',
      boton: 'Consultar la ficha', ruta: '/vademecum/liraglutida',
    },
    {
      titulo: 'Toma decisiones con un paciente completo',
      texto: 'Un caso de diabetes tipo 2 en el que tienes que leer los números, elegir el problema principal y escribir la propuesta.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/diabetes-tipo-2',
    },
  ],
  ejemploResuelto: {
    titulo: 'Seguir una regla de titulación durante tres semanas',
    enunciado: 'Marina pesa 76 kg y empezó con 10 unidades de glargina U-100. Su médico escribió: «Subir 2 unidades cada lunes y cada jueves si el ayuno pasa de 130. Si hay menos de 70, bajar 10 % y avisar». Trae los ayunos y quiere saber si lo hizo bien.',
    pasos: [
      { titulo: 'Primera semana', accion: 'Ayunos de 182 y 176. Subió a 12 el lunes y a 14 el jueves.', porque: 'Los dos están por encima de 130 y no hubo valores bajos. La regla se cumplió.' },
      { titulo: 'Segunda y tercera semana', accion: 'Ayunos de 168, 159, 150 y 141. Pasó a 16, 18, 20 y 22.', porque: 'Son cuatro ajustes de 2 unidades: 14 + 8 = 22. La glucosa va bajando con la dosis.' },
      { titulo: 'Compara con el peso', accion: '22 ÷ 76 = 0,29 unidades por kilo.', porque: 'Está lejos de 0,5. Todavía hay espacio para subir sin pensar en exceso de basal.' },
      { titulo: 'Mira el último dato', accion: 'Hoy amaneció en 124. No se sube.', porque: 'Ya está entre 80 y 130. Seguir subiendo «para asegurar» lleva a una hipoglucemia.' },
      { titulo: 'Prevé lo que puede pasar', accion: 'Ensayas con ella: «Si amanece en 66, ¿qué hace?». El 10 % de 22 son 2,2; bajaría 2 unidades, a 20, y llamaría.', porque: 'La regla de bajar se olvida porque se usa menos. Conviene practicarla antes de necesitarla.' },
    ],
    conclusion: 'En tres semanas pasó de 10 a 22 unidades y de 182 a 124 mg/dL, sin una sola hipoglucemia. Lo logró una regla escrita, no la suerte.',
  },
  practica: {
    titulo: 'La consulta de don Abelardo', objetivo: [1, 3, 5],
    enunciado: 'Don Abelardo tiene 67 años y pesa 80 kg. Usa metformina, glimepirida y 44 unidades de glargina U-100 cada noche. Amanece entre 98 y 115 mg/dL, con una lectura de 63 la semana pasada. Su HbA1c es de 7,8 %. Hoy trae una fórmula nueva: semaglutida semanal. No dice nada sobre la insulina ni sobre la glimepirida.',
    preguntas: [
      '¿Cuántas unidades por kilo se está aplicando y qué te sugiere?',
      '¿Qué riesgo trae sumar la semaglutida sin tocar lo demás?',
      'Escribe la llamada que harías, en tres líneas.',
    ],
    pistas: [
      'Divide la dosis entre el peso y compárala con 0,5.',
      'La semaglutida sola casi no causa hipoglucemia. Mira con quién va a convivir.',
      'Un buen mensaje trae el dato, el riesgo y una pregunta concreta.',
    ],
    solucion: [
      '44 ÷ 80 = 0,55 unidades por kilo. Con el ayuno en la meta y una lectura de 63, no hay razón para subir la basal; más bien hay que revisarla.',
      'Su HbA1c está por debajo de 8 %, así que al sumar un medicamento potente la insulina y la glimepirida pueden sobrar. El riesgo es una hipoglucemia, y él ya tuvo una.',
      '«Don Abelardo, HbA1c 7,8 %, ayunos de 98 a 115 y uno de 63, con 44 unidades de glargina y glimepirida. Hoy inicia semaglutida. ¿Suspendemos la glimepirida y cuánto bajamos la glargina?».',
      'Mientras responden, le explicas que se mida cada mañana y cuando se sienta raro, y repasan cómo tratar una glucosa baja.',
    ],
  },
  caso: {
    titulo: 'La HbA1c que no cede', objetivo: [4, 5],
    contexto: 'Omaira pesa 78 kg y tiene obesidad. Usa metformina y 60 unidades de degludec. Se acuesta con cerca de 220 mg/dL y amanece cerca de 105. Su HbA1c es de 8,6 %. No tiene hipoglucemias. Te muestra la nueva fórmula: 70 unidades de degludec.',
    pregunta: '¿Qué le propones a quien formula?',
    opciones: [
      { texto: 'Entregar las 70 unidades, porque la HbA1c sigue alta', correcta: false, retro: 'El ayuno ya está en la meta. Diez unidades más empujan la noche hacia abajo y dejan igual las comidas.' },
      { texto: 'Mantener la basal y considerar un agonista GLP-1', correcta: true, retro: 'Correcto. Usa 0,77 unidades por kilo y cae 115 mg/dL en la noche: es exceso de basal. Un agonista GLP-1 ayuda con las comidas y con el peso.' },
      { texto: 'Pasar toda la dosis a la mañana para cuidar la noche', correcta: false, retro: 'La degludec dura unas 42 horas. Cambiar la hora casi no cambia el efecto.' },
      { texto: 'Suspender la metformina, que ya no hace falta', correcta: false, retro: 'La metformina reduce la insulina que se necesita. Se conserva.' },
    ],
  },
  errores: [
    { error: 'Dejar la dosis inicial durante meses porque «así la formularon».', correccion: 'La dosis inicial es un punto de partida. Si el ayuno sigue alto y no hay hipoglucemias, falta titular.' },
    { error: 'Subir la basal cada vez que la HbA1c sale alta.', correccion: 'Primero se mira el ayuno. Si está en la meta, el problema son las comidas y la basal no lo resuelve.' },
    { error: 'Aumentar la degludec o la glargina U-300 todos los días.', correccion: 'Tardan más en mostrar su efecto completo. Los cambios se separan al menos tres o cuatro días.' },
    { error: 'Agregar un agonista GLP-1 y no revisar la insulina.', correccion: 'Con una HbA1c cercana a la meta puede sobrar insulina. Hay que preguntar cuánto bajar y medirse más seguido.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En quién se empieza por la insulina y no por un agonista GLP-1?', respuesta: 'En quien tiene síntomas de glucosa alta o pierde peso, en quien tiene HbA1c mayor de 10 % o glucosa de 300 mg/dL o más, y cuando se sospecha diabetes tipo 1.' },
    { objetivo: 2, pregunta: '¿Entre qué dosis puede empezar alguien de 60 kilos?', respuesta: 'Entre 6 y 12 unidades al día. También es válida la dosis fija de 10.' },
    { objetivo: 3, pregunta: 'Con 30 unidades de glargina, una mañana amanece en 64. ¿Qué dice la regla?', respuesta: 'Bajar de 2 a 4 unidades, o el 10 %, que son 3, y buscar la causa.' },
    { objetivo: 4, pregunta: 'Nombra tres señales de exceso de basal.', respuesta: 'Dosis mayor de 0,5 unidades por kilo, caída de 50 mg/dL o más entre acostarse y levantarse, e hipoglucemias. También los ayunos muy variables.' },
    { objetivo: 5, pregunta: '¿Qué ventaja tiene sumar un agonista GLP-1 frente a agregar insulina en cada comida?', respuesta: 'Menos aumento de peso y menos hipoglucemias, con menos inyecciones.' },
  ],
  resumen: [
    'Se empieza con 10 unidades al día, o entre 0,1 y 0,2 por kilo, y se sube según la glucosa en ayunas.',
    'La meta usual en ayunas es de 80 a 130 mg/dL; un valor menor de 70 obliga a bajar la dosis.',
    'Si la dosis pasa de 0,5 unidades por kilo o la glucosa cae 50 mg/dL o más en la noche, hay que reevaluar.',
    'Con el ayuno en la meta y la HbA1c alta, el problema está en las comidas.',
    'Un agonista GLP-1 complementa la basal, pero puede obligar a reducir la insulina.',
  ],
  referencias: [T2D26, MEHTA, T2D22, WOOD, TEO],
  keywords: ['insulina basal', 'titulación de insulina', 'dosis inicial de insulina', 'insulina glargina', 'exceso de basal', 'insulina y GLP-1', 'inercia terapéutica', 'diabetes tipo 2'],
};
