/**
 * El caso de Iraida es ficticio, construido para estudiar. También los de la práctica, el ejemplo y el caso corto.
 *
 * Fuentes abiertas el 22-dic-2026, todas leídas completas: guía conjunta ESE/ES de 2024 (tablas 4, 5, 8 y 9), guía de
 *   emergencias de la Society for Endocrinology del Reino Unido (Arlt 2016), Arlt 2020 y Lightman 2020. Liu 2013, en
 *   la parte de supresión del eje.
 *
 * Diferencias entre fuentes que la clase muestra:
 *   Desde cuándo hay riesgo: Arlt 2016 habla de 5 mg o más de prednisolona por más de 4 semanas; la guía de 2024, de más
 *     de 3 a 4 semanas con dosis mayores que la fisiológica (4 a 6 mg de prednisona).
 *   Fiebre con reposo: Arlt 2016 manda duplicar la dosis; la guía de 2024, llegar a 10 mg de prednisona o 40 mg de
 *     hidrocortisona al día. Con 5 mg de prednisona, las dos dan 10.
 *   La retirada de la ficha técnica que cita el vademécum del sitio es más lenta al final (0,5 mg cada 4 a 8 semanas).
 *     No se contradicen: ninguna pauta se ha probado contra otra, y lo dice la propia guía.
 *
 * Qué no se afirma: que el estuche de hidrocortisona para inyectar en casa se consiga en Colombia (no se comprobó).
 *
 * Cálculos propios (comprobados con un script). Con la tabla 4 de la guía:
 *   30 → 20 en pasos de 5 mg por semana: 2 pasos, 2 semanas.
 *   20 → 10 en pasos de 2,5 mg cada 1 a 4 semanas: 4 pasos, 4 a 16 semanas.
 *   10 → 5 en pasos de 1 mg cada 1 a 4 semanas: 5 pasos, 5 a 20 semanas. Total: 11 a 38 semanas.
 *   Equivalencias, con la tabla de la clase 22: 10 mg de prednisona = 40 mg de hidrocortisona = 1 mg de dexametasona;
 *   50 mg de prednisona = 200 mg de hidrocortisona. 50 mg cada 6 horas = 200 mg en 24 horas.
 */
import { guia24, arlt16, lightman, arlt20, liu13 } from './fuentes.mjs';

export default {
  titulo: 'Supresión del eje HHS, retiro gradual y dosis de estrés',
  estiloCitas: 'vancouver',
  duracion: 29,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Esta clase empieza con el teléfono sonando, a punto de cerrar. Lo que contestes en los próximos dos minutos importa más que cualquier cosa que hayas dicho en el día.' },
  objetivo: 'El objetivo de esta clase es que puedas reconocer una crisis suprarrenal y saber a quién llamar, explicar por qué un corticoide largo se retira por pasos, y contar qué se hace con la dosis en los días de fiebre, vómito o cirugía.',
  gancho: {
    titulo: 'La pastilla que no se queda',
    texto: 'La Plata, Huila, diez para las nueve de la noche. Llama Aristides. Su esposa, Iraida, tiene cuarenta y siete años y maneja el campero que lleva a los niños de la vereda a la escuela. Hace cinco meses toma prednisona por una inflamación de los ojos. Empezó con 40 miligramos y ya va en 5. «Amaneció con vómito y diarrea», cuenta. «Le di la pastilla y la devolvió. Le di otra y también. Ahorita se paró al baño y se me fue al piso. Me contesta como ida». Toma aire. «¿Le doy la tercera?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/equipo-carrera-farmaceutica.webp', ancho: 1920, alto: 768,
      alt: 'Tres profesionales de pie, con uniforme de trabajo. Dos sostienen una tableta.',
      pie: 'En una llamada así no hay examen ni historia clínica. Hay una voz, tres datos y lo que tú sepas reconocer.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/estrias-tras-seis-meses-de-clobetasol.webp', ancho: 1400, alto: 1081, credito: { fuente: 'Wong P, Bidder C, Whitaker S, et al. Cureus. 2026;18(9):e117155, figura 4', url: 'https://doi.org/10.7759/cureus.117155', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Cara interna de un muslo con varias estrías anchas, de color violeta.',
      pie: 'Estrías anchas y violáceas en el muslo de una persona de 15 años que usó un ungüento de clobetasol durante seis meses. Su cortisol de la mañana estaba casi en cero. No había tomado una sola tableta: el eje se apagó por la piel. Se recuperó a los siete meses.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/cortisol-segun-via-de-hidrocortisona.webp', ancho: 793, alto: 670, credito: { fuente: 'Arlt W, Baldeweg SE, Pearce SHS, et al. Eur J Endocrinol. 2020;183(1):G25–32, figura 3', url: 'https://doi.org/10.1530/EJE-20-0361', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A a D.' },
      alt: 'Cuatro gráficos del cortisol en sangre durante 24 horas con hidrocortisona por boca, en el músculo, en la vena cada seis horas y en infusión continua. Los tres primeros suben y bajan; el cuarto se mantiene parejo.',
      pie: 'El cortisol de diez personas con insuficiencia suprarrenal que recibieron 200 mg de hidrocortisona en un día, por cuatro vías. Con tomas o inyecciones cada seis horas hay picos y valles. Con la infusión continua, el nivel se sostiene. Estaban en reposo, no en una crisis.',
    },
  ],
  activacion: [
    {
      pregunta: 'De la clase anterior: ¿por qué no le quitaron de un día para otro el corticoide a Teotiste, si le estaba haciendo daño?',
      respuesta: 'Porque llevaba ocho meses. Su cerebro había dejado de pedir cortisol, y la glándula no podía responder de inmediato.',
    },
    {
      pregunta: 'A alguien le quitan un yeso después de tres meses. Camina despacio por la sala y va bien. ¿Lo pondrías a correr detrás de un bus?',
      respuesta: 'No. Sirve para la sala, no para la carrera. Guarda esa imagen para entender qué le pasa a Iraida.',
    },
  ],
  objetivos: [
    'Explicar cómo se apaga el eje, en quién sospecharlo y cuánto puede tardar en volver.',
    'Describir cómo se retira un corticoide después de un uso largo.',
    'Reconocer una crisis suprarrenal y actuar en los primeros minutos.',
    'Explicar qué se hace con la dosis en los días de enfermedad y en una cirugía.',
  ],
  conceptos: [
    { icono: 'XCircle', termino: 'Supresión del eje', definicion: 'El cerebro deja de pedir cortisol y la suprarrenal se encoge por falta de trabajo [1].' },
    { icono: 'LineChart', termino: 'Retiro gradual', definicion: 'Bajar la dosis por pasos, para cuidar la enfermedad de base y darle tiempo al eje [1].' },
    { icono: 'AlertTriangle', termino: 'Crisis suprarrenal', definicion: 'Falta aguda de cortisol: la presión se cae y la persona puede morir si no recibe hidrocortisona inyectada [1].' },
    { icono: 'Gauge', termino: 'Dosis de estrés', definicion: 'Más corticoide, por pocos días, mientras el cuerpo enfrenta una fiebre, un golpe o una cirugía [1].' },
    { icono: 'Repeat', termino: 'Síndrome de retirada', definicion: 'Dolores, cansancio y desánimo al bajar la dosis, sin que falte del todo el cortisol [1].' },
  ],
  mapa: {
    centro: 'Eje apagado',
    ramas: [
      { titulo: 'En quién', icono: 'Users', nodos: ['Más de 3 o 4 semanas', 'Dosis mayor que la del cuerpo', 'También inyecciones, cremas, inhalados'] },
      { titulo: 'Crisis', icono: 'AlertTriangle', nodos: ['Vómito, desmayo, confusión', 'Línea de emergencias', 'Hidrocortisona 100 mg inyectada'] },
      { titulo: 'Retiro', icono: 'LineChart', nodos: ['Rápido arriba, lento abajo', 'Lo dirige el médico'] },
      { titulo: 'Días de enfermedad', icono: 'Thermometer', nodos: ['Fiebre: sube la dosis', 'Vómito: inyección y urgencias'] },
    ],
  },
  secciones: [
    {
      titulo: 'No, la tercera no',
      parrafos: [
        '«No le dé otra. Cuelgue y llame ya a la **línea de emergencias**», le dices a Aristides. «Dígales esto, tal cual: toma prednisona hace cinco meses, la está vomitando y se desmayó. Puede ser una **crisis suprarrenal**. Necesita hidrocortisona inyectada». Le pides que lo repita. Lo repite.',
        'Mientras llegan, que no la ponga de pie. Que no la deje sola. Y que tenga la caja en la mano, para entregársela a quien llegue.',
        '¿Por qué tanta prisa con un vómito? Por la suma. Iraida usa un corticoide desde hace meses. No le está entrando. Se cayó al pararse. Y contesta como ida. La guía conjunta de Europa y Estados Unidos es clara. Si alguien usa corticoides, o los usó hace poco, el vómito, la diarrea o la presión caída obligan a **pensar en una crisis**. No importa cuál tomaba ni en qué dosis [1].',
        'Las señales caben en una mano. Vómito. Un cansancio que no deja sostenerse. Fiebre. Confusión o mucho sueño. Y la presión por el piso, que se nota porque la persona se marea o se cae al levantarse [1]. Puede doler la barriga y parecer otra cosa [2].',
      ],
    },
    {
      titulo: 'La pierna después del yeso',
      parrafos: [
        'A Aristides le habían quitado un yeso el año pasado. Se acordaba bien. La pierna salió delgadita. Para ir a la cocina le servía. Para cargar un bulto, no.',
        'Con la suprarrenal pasa eso. Durante cinco meses la prednisona hizo su trabajo, y el cerebro dejó de pedir. La parte que fabrica cortisol **adelgazó** [1]. Con la tableta de 5 miligramos, un día tranquilo alcanza. Pero un cuerpo sano enfermo del estómago no fabrica lo de siempre: fabrica mucho más [3]. Eso es cargar el bulto. Y ella, además, perdió la muleta, porque vomitó las dos tabletas.',
        '¿A quién le puede pasar? La guía de 2024 señala a quien ha usado corticoides por **más de tres o cuatro semanas**, en una dosis mayor que la que fabrica el cuerpo. Eso es más de cuatro a seis miligramos de prednisona [1]. Una guía británica pone la raya en cinco miligramos o más, durante más de cuatro semanas [2]. Se parecen mucho.',
        'Y no es solo cosa de tabletas. También ocurre con inyecciones en las articulaciones, con cremas potentes y con inhaladores en dosis altas [1]. Peor aún si se juntan con ritonavir, itraconazol o claritromicina, que no dejan eliminar el corticoide [1].',
        'Hay una buena noticia dentro de esto. La aldosterona, que cuida la sal, obedece a otro jefe y suele conservarse. Por eso estas crisis parecen menos frecuentes que en otras enfermedades de la glándula [1]. Menos frecuentes no es lo mismo que imposibles.',
      ],
    },
    {
      titulo: 'Cien miligramos, sin esperar el examen',
      parrafos: [
        'La ambulancia tardó catorce minutos. Tenía la presión en 74 sobre 40. Aristides repitió la frase. En el hospital le pusieron **hidrocortisona, 100 miligramos inyectados**, y suero salino a chorro. Le sacaron sangre para los exámenes. Nadie esperó a que salieran.',
        'Es lo que mandan las dos guías. La inyección va en la vena o en el músculo, de inmediato. La sangre se toma si se puede, pero **ningún examen retrasa el tratamiento** [1,2]. Si al final no era una crisis, haber empezado la hidrocortisona no trae consecuencias graves [2]. Si lo era y se esperó, puede ser tarde.',
        'Después vienen 200 miligramos repartidos en veinticuatro horas. Se prefiere una infusión continua, porque el nivel no sube y baja [4]. Si no hay cómo, cincuenta cada seis horas [1].',
        '¿Por qué hidrocortisona y no más prednisona? Porque se puede inyectar, actúa pronto y es la misma hormona del cuerpo. ¿Y por qué no por la boca? Por lo mismo que falló en la casa. Un estómago que devuelve todo no es una vía.',
      ],
    },
    {
      titulo: 'Bajar la escalera',
      parrafos: [
        'A las dos de la mañana Iraida ya preguntaba quién iba a recoger a los niños. Su susto venía de un virus del estómago, no de una mala retirada. Pero la retirada es el otro momento de peligro, y vas a verla más seguido.',
        'Empecemos por quien no la necesita. Si alguien tomó corticoides **menos de tres o cuatro semanas**, la guía sugiere que puede suspenderlos sin bajar poco a poco, sea cual sea la dosis [1]. Es el caso de los cinco días que se usan en una crisis de asma. No es una garantía absoluta: se ha visto el eje apagado con apenas cinco días de dosis altas [5]. Por eso, si alguien se siente muy mal al terminar un ciclo, no se le dice que es imposible. Se le manda a consultar.',
        'Después de ese tiempo se baja por pasos, y solo si la enfermedad que lo motivó está tranquila. La regla general es sencilla: **pasos grandes al comienzo, pasos pequeños al final**. Con más de cuarenta miligramos de prednisona se puede bajar de cinco en cinco, o de diez en diez, cada semana. Entre diez y cinco, de a un miligramo, cada una a cuatro semanas [1]. Al final es cuando el eje tiene que volver a trabajar.',
        'Algunas personas se sienten molidas al bajar. Les duelen los músculos, duermen mal, están tristes. Puede ser el **síndrome de retirada**, que suele asomarse por debajo de quince miligramos. Ahí el médico puede volver a la última dosis que toleró y bajar más despacio [1]. Pero si hay mareo al pararse, pérdida de peso o presión baja, lo que falta es cortisol [1]. Eso se consulta el mismo día. Con vómito o confusión, urgencias.',
        '¿Cómo se sabe si la glándula despertó? Cuando la dosis ya es parecida a la del cuerpo, se puede medir el cortisol temprano en la mañana, un día después de la última toma. Por encima de diez microgramos por decilitro, el eje se recuperó. Por debajo de cinco, sigue dormido. En la mitad, se espera y se repite [1]. Unas personas tardan meses. Otras, dos o más años [1].',
      ],
    },
    {
      titulo: 'Los días que no son como los demás',
      parrafos: [
        'Iraida salió del hospital con una pregunta. «¿Y si me vuelve a pasar?». Para eso existen las **reglas de los días de enfermedad**. Las pone el médico, por escrito, antes de que hagan falta. Tú ayudas a que se entiendan.',
        'Primera regla. Con fiebre que la mande a la cama, o si necesita antibiótico, la dosis **sube por unos días**. La guía de 2024 propone llegar a diez miligramos de prednisona al día, o a cuarenta de hidrocortisona, durante dos a cinco días o lo que dure el antibiótico [1]. La británica dice duplicar [2]. Para Iraida, que toma cinco, las dos cuentas dan lo mismo: diez.',
        'Quien ya toma diez o más no suele necesitar subir por una gripa [1]. Ya va cubierto.',
        'Segunda regla. Si hay **vómito o diarrea que no paran**, la tableta ya no cuenta. Hace falta inyección [1,2]. En algunos países la familia aprende a ponerla y tiene un estuche en la casa. Si no lo hay, el camino es urgencias, sin probar una tercera pastilla.',
        'Tercera. Antes de una cirugía, un parto o una colonoscopia, el equipo tiene que saberlo. Con anestesia general se dan cien miligramos de hidrocortisona al comienzo y doscientos en el día siguiente [1]. La persona no tiene que recordar los números. Tiene que decir la frase: «Uso corticoides».',
        'La escribieron juntos en una tarjeta. «Tomo prednisona. Riesgo de crisis suprarrenal. Si vomito, me desmayo o estoy confundida: hidrocortisona 100 mg inyectada, ya». Una copia fue a la billetera. Otra, a la nevera. La tercera la pidió ella, para la guantera del campero.',
        'Cuando volvió a manejar, uno de los niños leyó la tarjeta en voz alta y preguntó qué era una suprarrenal. «Una pierna que tuve enyesada», le dijo Iraida. «Ya está caminando».',
        'Con ella cerramos la tiroides y los corticoides. El hueso, que quedó pendiente con Teotiste, abre la puerta de la unidad que sigue.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 1, titulo: 'Usa corticoides y está enfermo: qué hacer ahora',
      alt: 'Flujo de decisión para una persona que usa o usó hace poco corticoides: desmayo o confusión, línea de emergencias; vómito o diarrea que no paran, urgencias; fiebre, seguir el plan de días de enfermedad y llamar al médico.',
      preguntas: [
        {
          pregunta: '¿Se desmayó, está confuso, muy dormido o no se puede parar del mareo?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Línea de emergencias ya. Di: «Usa corticoides, puede ser una crisis suprarrenal».', tono: 'alto' },
            { cuando: 'No', hacer: 'Pregunta si retiene la tableta.', sigue: true, tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Vomita la tableta o tiene vómito o diarrea que no paran?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Urgencias ahora. Necesita el corticoide inyectado.', tono: 'alto' },
            { cuando: 'No', hacer: 'Pregunta por la fiebre.', sigue: true, tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Tiene fiebre con reposo o le formularon un antibiótico?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue su plan escrito y llama hoy al médico. Si no hay plan, también hoy.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Sigue con su dosis de siempre. No la suspende.', tono: 'bien' },
          ],
        },
      ],
      nota: 'Vale también para quien dejó el corticoide hace poco y no tiene una prueba de que su eje se recuperó.',
      fuente: 'Guía conjunta ESE/ES, 2024 [1]; Arlt, 2016 [2].',
    },
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Cómo un virus del estómago llevó a Iraida a urgencias',
      alt: 'Esquema en cadena: cinco meses de prednisona, el cerebro deja de pedir, la suprarrenal adelgaza, llega un virus con vómito, la tableta no entra y falta cortisol.',
      origen: 'Cinco meses de prednisona',
      nodos: [
        { dibujo: 'cerebro', titulo: 'Cerebro', efecto: 'Deja de pedir', texto: 'Bajan la CRH y la ACTH.', tono: 'alerta' },
        { icono: 'Layers', titulo: 'Suprarrenal', efecto: 'Se encoge', texto: 'No puede responder a un esfuerzo.', tono: 'alerta' },
        { icono: 'Flame', titulo: 'Virus', efecto: 'El cuerpo necesita más', texto: 'Una glándula sana subiría la producción.', tono: 'alto' },
        { icono: 'XCircle', titulo: 'Vómito', efecto: 'La tableta no entra', texto: 'Se pierde lo único que había.', tono: 'alto' },
      ],
      resultado: 'Sin cortisol la presión se cae. Lo que la salva es hidrocortisona inyectada y suero.',
      fuente: 'Guía conjunta ESE/ES, 2024 [1]; Lightman et al., 2020 [3].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Los pasos de la escalera',
      alt: 'Tabla de retirada de la prednisona según la dosis actual, con el tamaño de cada bajada y el tiempo entre una y otra.',
      columnas: ['Dosis de prednisona hoy', 'Cuánto se baja', 'Cada cuánto'],
      filas: [
        ['Más de 40 mg', '5 a 10 mg', 'Una semana'],
        ['20 a 40 mg', '5 mg', 'Una semana'],
        ['10 a 20 mg', '2,5 mg', '1 a 4 semanas'],
        ['5 a 10 mg', '1 mg', '1 a 4 semanas'],
        ['5 mg', '1 mg, si no hay síntomas o la prueba sale bien', '4 semanas'],
      ],
      nota: 'Es una sugerencia para usos de más de 3 o 4 semanas con la enfermedad controlada. La guía advierte que no hay estudios que comparen un esquema con otro, y hay pautas más lentas. La decide y la ajusta el médico.',
      fuente: 'Guía conjunta ESE/ES, 2024, tabla 4 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Qué pide cada tipo de estrés',
      alt: 'Tabla de dosis de estrés: fiebre o antibiótico en casa, vómito o diarrea que no paran, cirugía con anestesia general y crisis suprarrenal.',
      columnas: ['Situación', 'Vía', 'Dosis de la guía'],
      filas: [
        ['Fiebre con reposo o antibiótico en casa', 'Boca', 'Llegar a 10 mg de prednisona o 40 mg de hidrocortisona al día, 2 a 5 días'],
        ['Vómito o diarrea que no paran', 'Inyección', 'Hidrocortisona 100 mg'],
        ['Cirugía con anestesia general', 'Vena', 'Hidrocortisona 100 mg al inicio; luego 200 mg en 24 horas'],
        ['Crisis suprarrenal', 'Vena o músculo', 'Hidrocortisona 100 mg ya, más suero; luego 200 mg en 24 horas'],
      ],
      nota: 'Diez de prednisona equivalen a 40 de hidrocortisona, según la tabla de la clase anterior. Quien ya toma 10 mg o más de prednisona no suele necesitar subir por una fiebre. Son dosis para que el equipo de salud las indique, no para decidirlas en el mostrador.',
      fuente: 'Guía conjunta ESE/ES, 2024, tablas 8 y 9 [1].',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta', titulo: 'Corticoide, vómito y desmayo o confusión',
      texto: 'Línea de emergencias. Di que usa corticoides y que puede necesitar hidrocortisona 100 mg inyectada. No se insiste con la tableta.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'dato', dato: '3 a 4 semanas', titulo: 'La raya entre soltar y bajar',
      texto: 'Con menos tiempo, por lo general, se puede suspender sin escalones. Con más tiempo y dosis altas, se baja por pasos con el médico.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 3,
      pregunta: 'Un hombre dejó la prednisona hace tres semanas, después de un año. Hoy tiene fiebre, vómito y tanto sueño que cuesta despertarlo. Su hija dice: «Pero ya no toma nada». ¿Qué haces?',
      opciones: [
        { texto: 'Le sugieres suero oral y llamar al médico mañana', correcta: false, retro: 'Con vómito, no va a retener el suero. Y con ese sueño, mañana puede ser tarde.' },
        { texto: 'Le pides llamar a emergencias y contar lo del corticoide', correcta: true, retro: 'Correcto. «Ya no toma» no quiere decir que su glándula despertó. Un año de uso cuenta, aunque lo haya dejado.' },
        { texto: 'Le vendes prednisona para que la retome esta noche', correcta: false, retro: 'La vomitaría. Lo que necesita va inyectado, y no lo decide la farmacia.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'En urgencias sospechan una crisis suprarrenal. El cortisol demora dos horas. ¿Qué es lo correcto?',
      opciones: [
        { texto: 'Esperar el resultado, para no dar un corticoide de más', correcta: false, retro: 'Una crisis sin tratar puede matar en ese tiempo de espera. Empezar la hidrocortisona, en cambio, no tiene consecuencias graves si después resulta otra cosa.' },
        { texto: 'Dar suero solo y guardar la hidrocortisona para después', correcta: false, retro: 'Las guías piden las dos cosas a la vez. Lo que falta es cortisol, y el suero no lo trae.' },
        { texto: 'Dar hidrocortisona y suero ya, sin esperar el cortisol', correcta: true, retro: 'Eso es. La sangre se toma si se puede, y el tratamiento empieza al mismo tiempo.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una mujer toma prednisona de 15 mg al día hace cuatro meses. Tiene gripa con fiebre, come bien y no vomita. ¿Qué dice la guía de 2024 sobre su dosis?',
      opciones: [
        { texto: 'Que ya está cubierta: sigue igual y vigila el vómito', correcta: true, retro: 'Sí. Con 10 mg o más no suele hacer falta subir por una enfermedad leve. Que avise a su médico, y a urgencias si vomita o se marea.' },
        { texto: 'Que la suspenda hasta que le pase la fiebre', correcta: false, retro: 'Es lo más peligroso: quedaría sin cortisol justo cuando más lo necesita.' },
        { texto: 'Que se aplique 100 mg de hidrocortisona en la casa', correcta: false, retro: 'Esa es la dosis para vómito que no para, cirugía o crisis. Aquí no hay nada de eso.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Practica la decisión',
      texto: 'Otra persona dejó la prednisona de golpe y llega con la presión en el piso. Contesta el caso antes de seguir.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/insuficiencia-suprarrenal',
    },
    {
      titulo: 'El medicamento de la emergencia',
      texto: 'Mira cómo se presenta y se administra la hidrocortisona inyectable, y pregunta dónde está guardada en tu institución.',
      boton: 'Abrir hidrocortisona', ruta: '/vademecum/hidrocortisona',
    },
  ],
  ejemploResuelto: {
    titulo: '¿Cuánto dura bajar una escalera?',
    enunciado: 'Un hombre lleva diez semanas con prednisona de 30 mg y su enfermedad ya está controlada. Pregunta cuánto falta «para salir de esto». El médico le dijo que seguiría el esquema de la guía. Haz la cuenta para explicarle cuánto tardaría en llegar a 5 mg.',
    pasos: [
      { titulo: 'De 30 a 20', accion: 'Pasos de 5 mg cada semana: 2 pasos, 2 semanas.', porque: 'Con dosis altas se puede bajar más rápido.' },
      { titulo: 'De 20 a 10', accion: 'Pasos de 2,5 mg: 4 pasos, cada 1 a 4 semanas. Entre 4 y 16 semanas.', porque: 'Aquí ya importa cómo se va sintiendo.' },
      { titulo: 'De 10 a 5', accion: 'Pasos de 1 mg: 5 pasos, cada 1 a 4 semanas. Entre 5 y 20 semanas.', porque: 'Es el tramo en que el eje tiene que volver a trabajar.' },
      { titulo: 'Suma', accion: '2 + 4 + 5 = 11 semanas, si va rápido. 2 + 16 + 20 = 38, si va lento.', porque: 'Es un rango, no una promesa.' },
      { titulo: 'Tradúcelo', accion: '«Entre dos meses y medio y casi nueve meses para llegar a 5. Desde ahí, su médico decide si sigue bajando o le mide el cortisol».', porque: 'Quien sabe que es largo no se desespera en la tercera semana.' },
      { titulo: 'Deja la regla', accion: '«Si le da fiebre, llame. Si vomita la tableta, urgencias».', porque: 'Durante toda la bajada el eje sigue débil.' },
    ],
    conclusion: 'La mitad de la cuenta es aritmética. La otra mitad es que no la suspenda cuando se sienta bien.',
  },
  practica: {
    titulo: 'Cuatro llamadas', objetivo: [2, 3, 4],
    enunciado: 'A: hombre de 35 años, terminó cinco días de prednisona de 40 mg por una crisis de asma y pregunta cómo la baja. B: mujer de 60, toma prednisona de 5 mg hace seis meses; tiene fiebre de 38,7, está en cama y no vomita. C: hombre de 70, toma 7,5 mg hace un año; ha vomitado cuatro veces y se marea al pararse. D: mujer de 52, toma 5 mg hace ocho meses; la operan de la vesícula en dos semanas.',
    preguntas: [
      '¿A quién atiendes primero?',
      '¿Qué le dices a cada persona?',
      'Si el médico de B le indica la dosis de la guía de 2024, ¿cuántas tabletas de 5 mg toma al día? ¿Coincide con la guía británica?',
    ],
    pistas: [
      'Vómito y mareo al pararse, juntos, ganan cualquier fila.',
      'Cinco días es menos de tres semanas.',
    ],
    solucion: [
      'Primero C: línea de emergencias. Lleva un año con corticoide, no lo retiene y se marea. Se avisa que puede ser una crisis suprarrenal y necesitar hidrocortisona inyectada.',
      'B, enseguida: que llame hoy a su médico para subir la dosis mientras dure la fiebre. Si vomita, se confunde o se desmaya, urgencias. No la suspende.',
      'Para B son dos tabletas, 10 mg al día. Coincide: duplicar cinco también da diez.',
      'D: que se lo cuente ya al cirujano y a anestesia, con la dosis y el tiempo. Ellos programan la hidrocortisona. No deja la prednisona antes de la cirugía.',
      'A: con cinco días, por lo general no hace falta bajarla. Si ha tenido varios ciclos seguidos este año, se lo comenta a su médico, porque eso cambia la cuenta.',
    ],
  },
  caso: {
    titulo: 'Molida, pero de pie', objetivo: [2, 1],
    contexto: 'Una mujer de 44 años bajó la prednisona de 15 a 12,5 mg hace una semana, después de siete meses. Le duelen los músculos, duerme mal y está triste. Come bien. No vomita ni se marea al pararse. La presión, medida en la farmacia, es de 118 sobre 74. Quiere dejarla «de una vez, para sufrir una sola vez».',
    pregunta: '¿Qué le recomiendas?',
    opciones: [
      { texto: 'Dejarla hoy: el malestar demuestra que ya no la necesita', correcta: false, retro: 'Demuestra lo contrario. Tras siete meses, dejarla de golpe puede llevar a una crisis.' },
      { texto: 'Llamar hoy al médico: puede volver a 15 y bajar más lento', correcta: true, retro: 'Correcto. Parece un síndrome de retirada: sin mareo, sin vómito y con buena presión. El médico decide el ritmo, y ella sale sabiendo qué señales son de urgencias.' },
      { texto: 'Aguantar sin decir nada: es normal y se pasa en unos días', correcta: false, retro: 'Es esperable, pero no hay que sufrirlo a solas. Además, puede ser una recaída de su enfermedad.' },
    ],
  },
  errores: [
    { error: 'Insistir con otra tableta cuando la persona la está vomitando.', correccion: 'Si no la retiene, necesita el corticoide inyectado [1,2]. Se va a urgencias.' },
    { error: 'Descartar la crisis porque «ya no toma corticoides».', correccion: 'El eje puede tardar meses o años en volver [1]. Pregunta por el último año.' },
    { error: 'Esperar el cortisol para poner la hidrocortisona.', correccion: 'Ningún examen retrasa el tratamiento de una crisis [2].' },
    { error: 'Bajar poco a poco un tratamiento de cinco días «por si acaso».', correccion: 'Con menos de tres o cuatro semanas, la guía sugiere suspender sin escalones [1].' },
    { error: 'Suspender el corticoide antes de una cirugía.', correccion: 'Es al revés: ese día el cuerpo necesita más. Se avisa al equipo y se cubre con hidrocortisona [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En quién sospechas un eje apagado?', respuesta: 'En quien usa, o usó hace poco, un corticoide por más de tres o cuatro semanas en dosis altas. También con inyecciones, cremas potentes e inhalados.' },
    { objetivo: 2, pregunta: '¿Por qué los pasos se hacen más pequeños al final del retiro?', respuesta: 'Porque ahí la tableta ya no cubre todo y el eje tiene que volver a trabajar.' },
    { objetivo: 3, pregunta: '¿Qué frase exacta le darías a un familiar para la línea de emergencias?', respuesta: '«Usa corticoides hace meses, no los retiene y se desmayó. Puede ser una crisis suprarrenal y necesitar hidrocortisona inyectada».' },
    { objetivo: 3, pregunta: '¿Cuál es la primera dosis de hidrocortisona en una crisis y cuándo se pone?', respuesta: 'Cien miligramos, en la vena o en el músculo, de inmediato, junto con suero salino.' },
    { objetivo: 4, pregunta: '¿En qué cambia la conducta entre fiebre sin vómito y vómito que no para?', respuesta: 'Con fiebre sin vómito, la dosis por boca sube unos días según el plan. Con vómito que no para, el corticoide va inyectado, en urgencias.' },
  ],
  resumen: [
    'Más de tres o cuatro semanas de corticoide en dosis altas pueden dejar dormida la suprarrenal por meses o años.',
    'Corticoide con vómito, desmayo o confusión: línea de emergencias. Hidrocortisona 100 mg inyectada, sin esperar exámenes.',
    'El retiro va con pasos grandes arriba y pequeños al final, y lo dirige el médico.',
    'Con fiebre, la dosis sube unos días. Con vómito, la tableta no sirve.',
    'Una tarjeta en la billetera puede hablar cuando la persona no puede.',
  ],
  referencias: [guia24, arlt16, lightman, arlt20, liu13],
  keywords: ['crisis suprarrenal', 'supresión del eje hipotálamo-hipófisis-suprarrenal', 'retiro gradual de corticoides', 'dosis de estrés', 'hidrocortisona 100 mg', 'insuficiencia suprarrenal por corticoides', 'reglas de días de enfermedad', 'síndrome de retirada'],
};
