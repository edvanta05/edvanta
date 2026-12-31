/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): fichas de propofol, ketamina, etomidato,
 *     sevoflurano y desflurano en DailyMed (Estados Unidos); Shanker 2021 y
 *     El Farh 2024 (imágenes).
 *   Solo resumen: Kim 2020, Mapleson 1996, Krajčová 2015, Casey 2026, Kampman
 *     2024, Apfel 1999, Pandit 2014, Asserhøj 2016, Bagley 2021, Wischmeyer
 *     2007 y Varughese 2021.
 *
 * Puntos discutibles:
 *   - Huevo y soya: la ficha de propofol de Estados Unidos los contraindica si
 *     hubo anafilaxia; dos estudios no encuentran relación. Se cuentan las dos
 *     cosas y decide el anestesiólogo.
 *   - Etomidato o ketamina en el paciente grave: el ensayo de 2026 no encontró
 *     diferencia en muertes.
 *   - El excipiente del propofol y su límite de 12 horas dependen de la marca.
 * No se afirma cómo está clasificada la ketamina en Colombia: se pide revisar
 * la lista vigente. Los pacientes son ficticios. Cuenta propia: 30 mL/h por
 * 10 mg/mL entre 70 kg son 4,3 mg/kg por hora.
 */
import {
  APFEL, BURSTS, FDESF, FETO, FKETA, FPROPO, FSEVO, HUEVO, HUEVONI, KAMPMAN, KIM, MAPLESON,
  NAP5, NEJMKE, ORINA, PRISREV, VARU, WISCH,
} from './fuentes.mjs';

export default {
  titulo: 'Anestésicos generales inhalados e intravenosos',
  estiloCitas: 'vancouver',
  duracion: 24,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy vamos a entrar al quirófano, pero por la puerta de la farmacia. Tú no vas a dormir a nadie. Vas a cuidar lo que duerme a la gente: que llegue bien, que no se contamine, que la dosis tenga sentido y que nadie se asuste por lo que no es.',
  },
  objetivo: 'Al final de esta clase vas a entender qué hace cada anestésico, por qué se usan combinados y en qué momentos una pregunta tuya puede evitar un daño.',
  gancho: {
    titulo: 'La hoja de Mireya',
    texto: 'Mireya tiene 38 años y vive en Pasto. Mañana le sacan la vesícula. En la hoja de preanestesia escribió dos cosas con letra grande. La primera: «La vez pasada vomité todo un día. No quiero volver a pasar por eso». La segunda: «Soy alérgica al huevo». La enfermera trae la hoja a la farmacia y pregunta si con eso se puede usar propofol. ¿Qué le contestas?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/electroencefalograma-despierto-y-anestesiado.webp', ancho: 590, alto: 272,
      alt: 'Tres trazos negros. El primero es casi plano, con temblor fino. El segundo tiene ondas grandes y lentas. El tercero alterna sacudidas con tramos casi planos.',
      pie: 'La corriente eléctrica del cerebro de un voluntario sano mientras le suben el propofol. Primer trazo («conscious»): despierto. Segundo («slow-wave-sleep-like unconscious»): inconsciente, con ondas grandes y lentas. Tercero («burst-suppression pattern»): demasiado profundo, con ráfagas y silencios [1]. Una anestesia no es un botón de apagado: tiene niveles.',
      credito: { fuente: 'Shanker A, Abel JH, Schamberg G, et al. Front Psychol. 2021;12:673529, figura 1', url: 'https://doi.org/10.3389/fpsyg.2021.673529', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestran solo los trazos del panel inferior.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/orina-verde-por-propofol.webp', ancho: 750, alto: 512,
      alt: 'Dos fotos de bolsas de orina de una sonda. La orina de la primera es verde intenso; la de la segunda, verde oliva.',
      pie: 'Orina verde en una persona sedada con propofol en cuidados intensivos. El cultivo salió normal y el color se fue solo, unas doce horas después de notarlo [16]. Asusta mucho y casi siempre es inofensivo. Pero antes hay que descartar otras causas, como una infección o un colorante.',
      credito: { fuente: 'El Farh R, Moueqqit O, Bouayed Z, et al. Cureus. 2024;16(3):e56588, figura 3', url: 'https://doi.org/10.7759/cureus.56588', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],

  activacion: [
    { pregunta: 'Si el propofol duerme a la persona, ¿también le quita el dolor?', respuesta: 'No es su trabajo. Por eso casi siempre va con un analgésico. La ketamina es la excepción del grupo: duerme y calma el dolor.' },
    { pregunta: '¿Quién crees que necesita más gas anestésico: alguien de 25 años o alguien de 80?', respuesta: 'La persona de 25. La necesidad baja con cada década, y a los 80 el sevoflurano se usa cerca de la mitad de concentrado.' },
  ],

  objetivos: [
    'Explicar cómo actúan el propofol, el etomidato, la ketamina y los gases.',
    'Interpretar qué significa la concentración alveolar mínima y cómo cambia con la edad.',
    'Reconocer el riesgo de vómito después de una cirugía y lo que lo baja.',
    'Aplicar las reglas de manejo del propofol: un vial, una persona, un límite de horas.',
    'Calcular una velocidad de infusión y detectar cuándo hay que avisar.',
  ],

  conceptos: [
    { icono: 'Syringe', termino: 'Inducción', definicion: 'El momento de pasar de despierto a dormido. En adultos suele hacerse con un fármaco por la vena.' },
    { icono: 'Wind', termino: 'Mantenimiento', definicion: 'El rato que la persona sigue dormida. Se logra con un gas que respira o con una infusión continua.' },
    { icono: 'Gauge', termino: 'Concentración alveolar mínima', definicion: 'La cantidad de gas en el pulmón con la que la mitad de las personas no se mueve ante el corte del cirujano [2]. Sirve para comparar gases.' },
    { icono: 'Shuffle', termino: 'Redistribución', definicion: 'El paso del fármaco desde el cerebro hacia el músculo y la grasa. Por eso una dosis única dura poco aunque siga en el cuerpo.' },
    { icono: 'AlertTriangle', termino: 'Síndrome por infusión de propofol', definicion: 'Una falla grave de varios órganos que puede aparecer con infusiones altas o largas: sangre ácida, daño del músculo y del corazón [3].' },
  ],

  mapa: {
    centro: 'Anestesia general',
    ramas: [
      { titulo: 'Por la vena', icono: 'Syringe', nodos: ['Propofol', 'Etomidato', 'Ketamina'] },
      { titulo: 'Por el pulmón', icono: 'Wind', nodos: ['Sevoflurano', 'Desflurano', 'Menos con la edad'] },
      { titulo: 'Al despertar', icono: 'Eye', nodos: ['Vómito', 'Alucinaciones', 'Dolor'] },
      { titulo: 'La farmacia cuida', icono: 'ShieldCheck', nodos: ['Vial abierto', 'Velocidad', 'Inventario'] },
    ],
  },

  secciones: [
    {
      titulo: 'Dormir no es una sola cosa',
      parrafos: [
        'Decimos «lo durmieron», y suena sencillo. En realidad el anestesiólogo consigue cuatro cosas a la vez: que la persona no se dé cuenta, que no recuerde, que no sienta dolor y que no se mueva. Ningún fármaco hace bien las cuatro. Por eso usa varios, cada uno en dosis más bajas.',
        'Piensa en una orquesta. Para que haya silencio puedes pedir a todos que toquen bajito, o puedes sacar a los músicos que más suenan. Los anestésicos hacen una de esas dos cosas.',
        'La mayoría refuerza el freno. El propofol y el etomidato se sientan en el receptor de GABA, el gran freno del cerebro, y lo dejan más tiempo abierto. Se han visto pegados allí, átomo por átomo, y uno de sus puntos lo comparten con el diazepam [4].',
        'La ketamina hace lo otro. Bloquea el receptor NMDA, un acelerador que responde al glutamato [5]. Por eso no se parece a los demás. La persona queda desconectada, a veces con los ojos abiertos, y sin dolor.',
      ],
    },
    {
      titulo: 'Los que entran por la vena',
      parrafos: [
        'El propofol es el líquido blanco, como leche. Actúa en segundos y se va rápido. Después de una hora de uso, la persona despierta pronto, porque el fármaco se reparte hacia el músculo y la grasa. Pero si la infusión dura días, esos depósitos se llenan y el despertar se alarga [3].',
        'Su precio es la presión. La baja, y también puede apagar la respiración por un rato. En una persona mayor o débil, su ficha pide cerca de la mitad de la dosis y nada de inyectarlo de golpe [3].',
        'El etomidato mueve menos la presión, y por eso tienta cuando alguien llega muy grave. Tiene otro costo: una sola dosis frena la producción de cortisol entre 6 y 8 horas [6]. El cortisol es la hormona que nos sostiene en una emergencia.',
        'Durante años se discutió si eso mataba. Un ensayo publicado en 2026 comparó etomidato con ketamina en 2.365 adultos graves que necesitaban un tubo para respirar. Murieron casi igual: 29 % y 28 %. Y con la ketamina hubo más caídas fuertes de la presión en ese momento [7]. No hay uno bueno y otro malo. Hay un paciente delante.',
        'La ketamina además tiene un despertar raro. Cerca del 12 % de las personas sale confundida o con visiones, y suele durar unas horas [5]. Avisarle antes a la familia cambia mucho el susto.',
      ],
    },
    {
      titulo: 'Los que se respiran',
      parrafos: [
        'El sevoflurano y el desflurano son líquidos que se evaporan en un aparato especial. Entran y salen por el pulmón. Lo que decide su velocidad es algo curioso: cuanto menos se disuelven en la sangre, más rápido actúan.',
        'Parece al revés, así que míralo como una esponja. Si la sangre absorbe mucho gas, hay que llenar la esponja antes de que el cerebro reciba. Si absorbe poco, la presión sube enseguida. El desflurano se disuelve menos que el sevoflurano [8,9], y por eso despierta un poco antes.',
        'Pero irrita la garganta. Cuando se probó para dormir a la persona desde cero, produjo tos en el 34 % [8]. El sevoflurano no pica, y por eso sirve con mascarilla.',
        'La dosis se mide con la concentración alveolar mínima. Y tiene un detalle que siempre deberías recordar: baja cerca de 6 % con cada década de vida [2]. A los 40 años, la del sevoflurano es de 2,1 %. A los 80, de 1,4 % [9]. Lo justo para un hombre joven es demasiado para su abuelo.',
        'Los gases tienen además dos cuentas pendientes. Pueden desatar la hipertermia maligna, que verás en la clase del caso. Y al salir del quirófano calientan el planeta: el desflurano dura en la atmósfera entre 9 y 21 años, y el sevoflurano entre 1 y 5 [10].',
      ],
    },
    {
      titulo: 'El vómito también es un efecto adverso',
      parrafos: [
        'Mireya no pidió lujos. Pidió no vomitar. Y eso se puede calcular.',
        'Hay cuatro preguntas que dicen mucho. ¿Es mujer? ¿No fuma? ¿Ha vomitado después de una cirugía o se marea en los viajes? ¿Va a necesitar opioides para el dolor? Cada sí suma un punto. Sin ninguno, vomitó o tuvo náuseas el 10 %. Con los cuatro, el 79 % [12].',
        'Mireya los tiene todos. Para ella, vomitar no es mala suerte. Es lo esperable si nadie hace nada.',
        '¿Y qué se puede hacer? Una opción es mantenerla dormida con propofol en vez de gas. Una revisión de 317 ensayos encontró que así el vómito baja casi 40 %. En muertes no hubo diferencia [13]. La otra es dar antieméticos antes, y no esperar a que empiece.',
      ],
    },
    {
      titulo: 'Lo que cuida la farmacia',
      parrafos: [
        'El propofol viene disuelto en grasa, y a las bacterias les encanta. Algunas marcas traen una sustancia que las frena, pero no las mata. Por eso la ficha es tajante. Un vial es para una sola persona. Se abre con técnica estéril, se marca con la hora, y a las 12 horas se bota lo que quede, con la manguera incluida [3].',
        'Botar medio frasco duele, sobre todo cuando hay escasez. Usarlo en otro paciente puede costar una infección en la sangre. No es ahorro.',
        'En cuidados intensivos, el enemigo es el tiempo. La ficha recomienda no pasar de 4 mg por kilo por hora, salvo que el beneficio lo justifique [3]. Más allá crece el riesgo del síndrome por infusión, que puede matar. Y ojo: una revisión de 153 casos mostró que también puede aparecer con menos [14].',
        'Hay un último cuidado del que se habla poco: contar los viales. En una encuesta a 126 programas de anestesia de Estados Unidos, 25 personas del equipo habían abusado del propofol y 7 murieron. La mayoría de los programas no llevaba control [15]. Un inventario que no cuadra puede ser un compañero pidiendo ayuda.',
        'Con la ketamina pasa algo parecido, y además se usa fuera del hospital para alucinar. Las reglas de control cambian según el país y el año. Antes de armar tu procedimiento, busca la lista vigente de la autoridad sanitaria. No te fíes de lo que recuerdas de la universidad.',
      ],
    },
    {
      titulo: 'La respuesta para Mireya',
      parrafos: [
        'Queda la segunda línea de la hoja: el huevo. El propofol va disuelto en aceite de soya y lleva una grasa purificada del huevo. La ficha de Estados Unidos lo contraindica si hubo anafilaxia al huevo o a la soya [3].',
        'Los estudios cuentan otra cosa. En Dinamarca revisaron a 99 adultos con pruebas positivas a huevo, soya o maní. Todos habían recibido propofol, y ninguno reaccionó [17]. En un hospital de niños, con más de once mil anestesias en alérgicos, tampoco apareció una relación clara [18]. Reaccionar al propofol es posible, pero la comida no sirve para adivinarlo.',
        'Entonces no contestas «sí» ni «no». Preguntas qué le pasó. Mireya cuenta que de niña le salían ronchas con el huevo, y que hoy come ponqué sin problema. Escribes eso en la hoja, con los dos lados de la evidencia, y subes a hablar con la anestesióloga. Ella decide.',
        'La operaron con propofol de principio a fin y con dos antieméticos. Al otro día la enfermera pasó por la farmacia a dejar un mensaje. Mireya había desayunado.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Dos maneras de lograr el silencio',
      alt: 'El propofol, el etomidato y los gases refuerzan el freno del cerebro. La ketamina bloquea un acelerador.',
      origen: 'Un cerebro despierto',
      nodos: [
        { icono: 'Hand', titulo: 'Reforzar el freno', efecto: 'Más GABA', texto: 'Propofol y etomidato. La persona se duerme, pero no pierde el dolor.', tono: 'normal' },
        { icono: 'Wind', titulo: 'Reforzarlo por el pulmón', efecto: 'Más GABA y otras dianas', texto: 'Sevoflurano y desflurano. Su mecanismo completo todavía se discute.', tono: 'normal' },
        { icono: 'Zap', titulo: 'Soltar el acelerador', efecto: 'Menos glutamato', texto: 'Ketamina: bloquea el receptor NMDA, desconecta y calma el dolor [5].', tono: 'alerta' },
      ],
      resultado: 'Por eso se combinan: uno duerme, otro calma y otro evita que se mueva.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Tres anestésicos intravenosos en una mirada',
      alt: 'Tabla que compara propofol, etomidato y ketamina según la presión, el dolor y lo que vigila la farmacia.',
      columnas: ['Fármaco', 'La presión', 'El dolor', 'Lo que vigilas'],
      filas: [
        ['Propofol [3]', 'La baja', 'No lo calma', 'Vial abierto, velocidad, triglicéridos'],
        ['Etomidato [6]', 'La cambia poco', 'No lo calma', 'Que no se deje en infusión: frena el cortisol'],
        ['Ketamina [5]', 'Suele subirla por un rato', 'Lo calma', 'Confusión al despertar y control del inventario'],
      ],
      nota: 'Describe lo que suele pasar. En una persona muy grave, la ketamina también puede bajar la presión.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Náuseas o vómito en las 24 horas después de una cirugía',
      alt: 'Con cero factores de riesgo, 10 de cada 100 personas tuvieron náuseas o vómito; con uno, 21; con dos, 39; con tres, 61; con cuatro, 79.',
      eje: 'Porcentaje de personas, según cuántos factores tenían',
      barras: [
        { etiqueta: 'Ninguno', valor: 10, rotulo: '10 %', tono: 'bien' },
        { etiqueta: 'Uno', valor: 21, rotulo: '21 %', tono: 'normal' },
        { etiqueta: 'Dos', valor: 39, rotulo: '39 %', tono: 'alerta' },
        { etiqueta: 'Tres', valor: 61, rotulo: '61 %', tono: 'alto' },
        { etiqueta: 'Los cuatro', valor: 79, rotulo: '79 %', tono: 'alto' },
      ],
      nota: 'Factores: ser mujer, no fumar, haber vomitado antes o marearse en viajes, y recibir opioides después. Todos recibieron gas y ninguno un antiemético preventivo.',
      fuente: 'Apfel 1999 [12], con 2.722 adultos de Finlandia y Alemania.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Hay un vial de propofol abierto. ¿Qué haces?',
      alt: 'Preguntas para decidir si un vial abierto de propofol se puede seguir usando.',
      preguntas: [
        { pregunta: '¿Tiene escrita la hora en que se abrió?', respuestas: [
          { cuando: 'No', hacer: 'Se descarta. Sin hora no hay manera de saber.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Mira cuánto ha pasado.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Pasaron más de 12 horas, o ya terminó el procedimiento?', respuestas: [
          { cuando: 'Sí, cualquiera de las dos', hacer: 'Se descarta con la manguera [3].', tono: 'alto' },
          { cuando: 'No', hacer: 'Revisa para quién es.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Es para la misma persona?', respuestas: [
          { cuando: 'No', hacer: 'Se descarta. Un vial es de una sola persona.', tono: 'alto' },
          { cuando: 'Sí, y la infusión sigue conectada', hacer: 'Puede seguir hasta cumplir su límite.', tono: 'bien' },
        ] },
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato', dato: '1 de cada 19.600',
      titulo: '¿Y si me despierto en la mitad?',
      texto: 'Es el miedo más común. En una auditoría del Reino Unido e Irlanda, una de cada 19.600 anestesias generales tuvo un reporte de despertar no buscado [11]. Fue más frecuente cuando se usaban relajantes musculares. Dilo así: es muy raro, y contarle al anestesiólogo si ya le pasó ayuda a evitarlo.',
    },
  ],

  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Van a operar a un hombre de 80 años y a su nieto de 25, con el mismo gas. ¿Qué esperas?',
      opciones: [
        { texto: 'Que los dos necesiten lo mismo, porque la dosis del gas depende solo del peso.', correcta: false, retro: 'La concentración del gas no se ajusta por peso. Cambia sobre todo con la edad.' },
        { texto: 'Que el abuelo necesite bastante menos, porque la exigencia baja con cada década.', correcta: true, retro: 'Con el sevoflurano, la ficha pasa de 2,6 % a los 25 años a 1,4 % a los 80. Darle al abuelo lo del nieto le bajaría mucho la presión.' },
        { texto: 'Que el abuelo necesite más, porque su pulmón absorbe peor lo que respira.', correcta: false, retro: 'Es lo contrario. Su cerebro es más sensible y le basta menos gas.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'A las seis de la mañana encuentras un vial de propofol a medias en el carro de paro. Dice «usar primero». No tiene hora. ¿Qué haces?',
      opciones: [
        { texto: 'Lo descarto, dejo registro y hablo con el equipo sobre cómo marcar los viales.', correcta: true, retro: 'Sin hora no se puede saber si es seguro. Además era de otra persona. La charla evita que se repita.' },
        { texto: 'Lo guardo en la nevera, donde el frío detiene las bacterias hasta la próxima cirugía.', correcta: false, retro: 'El frío no lo vuelve estéril. Y el límite de horas corre igual.' },
        { texto: 'Miro si sigue blanco y parejo; si no cambió de aspecto, lo dejo para hoy.', correcta: false, retro: 'Un propofol contaminado puede verse perfecto. El color no te avisa.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 4, titulo: 'Los antieméticos, uno por uno', texto: 'El ondansetrón es de los más usados después de una cirugía. Mira sus dosis y su efecto en el corazón.', boton: 'Ver ondansetrón', ruta: '/vademecum/ondansetron' },
    { titulo: 'Practica con náuseas y vómito', texto: 'Un caso para escoger el antiemético según la causa y no por costumbre.', boton: 'Resolver el caso', ruta: '/casos-clinicos/nauseas-y-vomito' },
  ],

  ejemploResuelto: {
    titulo: 'La bolsa de orina se puso verde',
    enunciado: 'Son las tres de la mañana en un hospital de Popayán. La enfermera de cuidados intensivos llama a la farmacia, muy alterada. Un hombre de 45 años lleva dos días sedado con propofol y su orina amaneció verde, como jugo de espinaca. Pregunta si hay que parar todo.',
    pasos: [
      { titulo: 'Pregunta primero por el paciente', accion: 'Pides presión, ritmo del corazón, fiebre y los últimos exámenes. Todo está estable.', porque: 'El color impresiona, pero el peligro se ve en los signos y en la sangre.' },
      { titulo: 'Busca otras causas del verde', accion: 'Revisas si le dieron azul de metileno, metoclopramida o amitriptilina, y si hay señales de infección [16].', porque: 'Varios fármacos, colorantes y una bacteria pintan la orina de ese color.' },
      { titulo: 'Separa lo inofensivo de lo grave', accion: 'Preguntas por acidez de la sangre, potasio, triglicéridos y la enzima del músculo. Están normales.', porque: 'El síndrome por infusión de propofol sí es una emergencia, y se busca con esos exámenes [3].' },
      { titulo: 'Revisa la velocidad', accion: 'Calculas la infusión: va en 2 mg por kilo por hora.', porque: 'Está por debajo del límite de 4, y eso baja la probabilidad de algo serio, aunque no la vuelve cero.' },
      { titulo: 'Contesta y deja un plan', accion: 'Explicas que el color viene de lo que queda del propofol al pasar por el riñón. Sugieres avisar al médico de turno y repetir los exámenes en la mañana.', porque: 'La enfermera necesita saber qué vigilar, y no solo que se calme.' },
    ],
    conclusion: 'La orina verde se mira con calma. La sangre ácida, con urgencia.',
  },

  practica: {
    titulo: 'La bomba de la cama 7', objetivo: 5,
    enunciado: 'Una mujer de 70 kilos lleva tres días sedada en cuidados intensivos en Bucaramanga. El propofol viene de 10 mg por mililitro y la bomba está en 30 mililitros por hora. Esta mañana la sangre salió más ácida y la enzima del músculo, alta. Quieres saber si la dosis tiene algo que ver.',
    preguntas: ['¿Cuántos miligramos recibe por hora?', '¿Cuántos miligramos por kilo por hora son?', '¿Qué haces con ese resultado?'],
    pistas: ['Multiplica los mililitros por hora por los miligramos que trae cada mililitro.', 'Divide entre el peso y compara con el límite de 4 mg por kilo por hora.'],
    solucion: [
      '**Por hora:** 30 mililitros por 10 mg son 300 mg.',
      '**Por kilo:** 300 entre 70 da 4,3 mg por kilo por hora. Pasa del límite que recomienda la ficha [3].',
      '**Qué haces:** llamas ya. Tres días, una dosis alta, sangre ácida y músculo dañado obligan a pensar en el síndrome por infusión. El médico decide si suspende y con qué la mantiene sedada.',
      'Si el cálculo hubiera dado 3,5, igual llamarías. Hay casos con menos de 4 [14]. El límite orienta, no protege.',
    ],
  },

  caso: {
    titulo: 'La noche sin propofol', objetivo: [1, 3, 4],
    contexto: 'Hay escasez y en la farmacia quedan pocos viales de propofol. Mañana hay seis cirugías cortas. El coordinador propone repartir un frasco de 50 mililitros entre varios pacientes, «con jeringas nuevas, para que rinda». Una de las pacientes es mujer, no fuma, se marea en los viajes y va a recibir morfina.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Acepto si cada jeringa es nueva y todas se preparan juntas a primera hora del día.', correcta: false, retro: 'La jeringa nueva no arregla un vial de una sola persona pinchado seis veces. Ese es el camino clásico hacia un brote.' },
      { texto: 'Propongo reservar los viales para quien más los necesita y revisar con anestesia otras opciones.', correcta: true, retro: 'Se cuida la regla y se busca salida. Esa paciente tiene los cuatro factores de vómito: es buena candidata al propofol y a un antiemético.' },
      { texto: 'Sugiero cambiar a todos a ketamina, que no necesita tantos cuidados y además quita el dolor.', correcta: false, retro: 'La ketamina tiene su lugar, pero cambia el despertar y sube la presión. No se escoge para seis personas sin verlas.' },
      { texto: 'Pido cancelar las seis cirugías hasta que el proveedor confirme la fecha de la entrega.', correcta: false, retro: 'Es demasiado. Hay gases y otros fármacos. La decisión se toma con anestesia, paciente por paciente.' },
    ],
  },

  errores: [
    { error: 'Pensar que quien está dormido con propofol no siente dolor.', correccion: 'Duerme, pero no calma el dolor. Necesita un analgésico, y eso se planea antes.' },
    { error: 'Guardar el propofol que sobró para la siguiente persona.', correccion: 'Un vial es de un solo paciente y lo abierto se bota a las 12 horas [3].' },
    { error: 'Prohibir el propofol a todo el que escribe «alérgico al huevo».', correccion: 'La ficha lo advierte, pero los estudios no encontraron relación [17]. Pregunta qué pasó y llévalo al anestesiólogo.' },
    { error: 'Creer que por debajo de 4 mg por kilo por hora no hay riesgo.', correccion: 'También hay casos con dosis menores [14]. Si la sangre se pone ácida, se avisa.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿En qué se diferencia la ketamina de los demás anestésicos?', respuesta: 'Los otros refuerzan el freno del GABA. Ella bloquea el receptor NMDA, desconecta a la persona y también calma el dolor.' },
    { objetivo: 1, pregunta: '¿Qué hormona frena el etomidato y por cuánto tiempo?', respuesta: 'El cortisol, entre 6 y 8 horas después de una sola dosis. Por eso no se deja en infusión.' },
    { objetivo: 2, pregunta: '¿Qué mide la concentración alveolar mínima?', respuesta: 'La cantidad de gas con la que la mitad de las personas no se mueve ante el corte. Baja con la edad.' },
    { objetivo: 3, pregunta: '¿Cuáles son las cuatro preguntas para calcular el riesgo de vómito?', respuesta: 'Si es mujer, si no fuma, si ha vomitado tras una cirugía o se marea en viajes, y si va a recibir opioides.' },
    { objetivo: 4, pregunta: '¿Qué debe tener escrito un vial de propofol recién abierto?', respuesta: 'La fecha y la hora en que se abrió. Se bota al terminar o a las 12 horas, lo que ocurra primero.' },
  ],

  resumen: [
    'Propofol, etomidato y gases refuerzan el freno. La ketamina bloquea un acelerador y calma el dolor.',
    'El etomidato y la ketamina dieron casi la misma mortalidad en pacientes graves [7]. Se escoge según la persona.',
    'La necesidad de gas baja cerca de 6 % por década. La edad cambia la dosis.',
    '**Un vial de propofol, una persona, 12 horas.** Y más de 4 mg por kilo por hora es motivo para llamar.',
    'Cuatro preguntas dicen quién va a vomitar. Mantener con propofol y dar antieméticos ayuda.',
  ],

  referencias: [
    BURSTS, MAPLESON, FPROPO, KIM, FKETA, FETO, NEJMKE, FDESF, FSEVO, VARU, NAP5, APFEL,
    KAMPMAN, PRISREV, WISCH, ORINA, HUEVO, HUEVONI,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'capacitación en farmacia hospitalaria', 'anestésicos generales',
    'propofol cuidados', 'síndrome por infusión de propofol', 'propofol y alergia al huevo', 'etomidato y cortisol', 'ketamina', 'sevoflurano y edad', 'vómito después de cirugía',
  ],
};
