/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): ficha del parche de fentanilo y de la
 *     morfina (DailyMed, Estados Unidos), Treillet 2018, Resolución 1478 de 2006
 *     y Resolución 116 de 2026.
 *   Solo resumen: Paice 2023 (ASCO), Snijders 2023, Dean 2004, Reddy
 *     2014, Vahos 2023; Messiou y Fadare (figuras).
 *
 * Puntos discutibles:
 *   - La tabla de la ficha es prudente a propósito: puede quedarse corta los
 *     primeros días. Por eso el caso insiste en el rescate y el seguimiento.
 *   - Fentanilo y riñón: la ficha pide la mitad si el daño es leve o moderado y
 *     evitar el parche si es grave; Dean 2004 lo considera más seguro que la
 *     morfina. El caso es un daño moderado, donde las dos lecturas caben.
 *   - El tope de quince días para dispensar aparece en la Resolución 1478 solo
 *     como infracción (artículo 97).
 *   - No se abrieron las guías de la OMS (2018) ni de la ESMO: no se citan.
 *   - No se comprobó qué concentraciones del parche hay hoy en Colombia.
 * Todas las personas son ficticias. Cuentas propias: 20 mg cada 8 horas = 60 mg;
 * más 3 rescates de 10 mg = 90 mg de morfina oral al día. Tabla de la ficha:
 * 60-134 mg = 25 mcg/h; la mitad por el riñón, cerca de 12 mcg/h. Un parche cada
 * 72 horas durante 30 días = 10 parches.
 */
import {
  DEAN, FADARE, FFENTANILO, FMORFINA, MESSIOU, PAICE, REDDY, RES116, RES1478, SNIJDERS, TREILLET,
  VAHOS,
} from './fuentes.mjs';

export default {
  titulo: 'Caso clínico: dolor oncológico, rotación de opioides y dispensación de control especial',
  estiloCitas: 'vancouver',
  duracion: 26,

  bienvenida: {
    texto: 'Hoy no hay tema nuevo. Hoy hay una persona. Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central, y al caso que cierra esta unidad. Vas a necesitar todo lo que ya sabes: el camino del dolor, el riñón, la tabla, la norma. Y una cosa que no sale en ninguna ficha: cómo se le habla a una familia que está asustada.',
  },
  objetivo: 'Vas a poder acompañar una rotación de opioides de principio a fin: ver que algo va mal, revisar la cuenta, leer la fórmula y dejar a la familia sabiendo qué hacer.',
  gancho: {
    titulo: 'Tres días que cambiaron todo',
    texto: 'Don Gilberto tiene 67 años, fue profesor de primaria en Caucasia y tiene un cáncer de próstata que ya llegó a los huesos. Tomaba 20 miligramos de morfina cada ocho horas, y le iba bien. Hasta el lunes. Vomitó dos días y casi no tomó agua. El miércoles, su hija Marlén llega a la farmacia con otra fórmula y con la voz quebrada: «Dice que ve hormigas en la pared. Da brincos dormido. Y le sigue doliendo». Es un caso ficticio. ¿Por dónde empiezas?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/gammagrafia-osea-metastasis-pelvis.webp', ancho: 491, alto: 323,
      credito: { fuente: 'Messiou C, Cook G, deSouza NM. Br J Cancer. 2009;101(8):1225–32, figura 2', url: 'https://doi.org/10.1038/sj.bjc.6605334', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Tres gammagrafías de la pelvis de una misma persona. La mancha oscura del hueso crece en la segunda y se aclara en la tercera.',
      pie: 'La pelvis de un hombre con cáncer de próstata. La mancha es una metástasis en el hueso. A es el comienzo. En B, a los tres meses de quimioterapia, se ve más oscura, y no porque empeorara: el hueso se estaba reparando. En C, a los seis meses, bajó [1]. La imagen dice dónde está la lesión. No dice cuánto duele.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/cajon-con-tabletas-sueltas.webp', ancho: 767, alto: 305,
      credito: { fuente: 'Fadare O, Witry M. Pharmacy (Basel). 2023;11(2):42, figura 4', url: 'https://doi.org/10.3390/pharmacy11020042', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Un cajón abierto con un pastillero, tabletas sueltas y un frasco reutilizado.',
      pie: 'El cajón de medicamentos de una persona mayor en Estados Unidos. Hay tabletas sueltas y un frasco usado para otra cosa [11]. El estudio visitó a 12 personas, así que no habla de todas las casas. Pero pregúntate cuántas de las que atiendes tienen un cajón parecido, y si ahí hay morfina.',
    },
  ],

  activacion: [
    { pregunta: 'De las clases pasadas: ¿qué te hacen pensar los brincos y las alucinaciones en alguien que toma morfina y se deshidrató?', respuesta: 'En metabolitos que el riñón no está sacando. La dosis no cambió. Cambió la persona.' },
    { pregunta: '¿Puede alguien tener demasiada morfina y, al mismo tiempo, dolor?', respuesta: 'Sí. Se acumula lo que intoxica y no por eso alcanza el alivio. En ese caso subir la dosis empeora las cosas.' },
  ],

  objetivos: [
    'Reconocer una intoxicación por opioides en alguien que no cambió la dosis.',
    'Rehacer la cuenta de una rotación de morfina a fentanilo en parche.',
    'Encontrar errores en una fórmula de control especial antes de dispensar.',
    'Enseñar a la familia a usar el parche, el rescate y las señales de alarma.',
    'Planear el seguimiento y la devolución de lo que sobra.',
  ],

  conceptos: [
    { icono: 'Clock', termino: 'Dosis de base', definicion: 'La que se toma a horas fijas para que el dolor no aparezca.' },
    { icono: 'Zap', termino: 'Rescate', definicion: 'Una dosis de acción rápida para el dolor que se escapa entre una hora y otra.' },
    { icono: 'Calculator', termino: 'Dosis total del día', definicion: 'La base más los rescates que de verdad se tomó en 24 horas. Con ese número se rota.' },
    { icono: 'AlertTriangle', termino: 'Neurotoxicidad por opioides', definicion: 'Brincos, confusión, alucinaciones o dolor al roce en alguien que recibe un opioide.' },
    { icono: 'FileCheck', termino: 'Recetario Oficial', definicion: 'El formulario en el que se prescriben los medicamentos de control especial en Colombia [2].' },
  ],

  mapa: {
    centro: 'Don Gilberto',
    ramas: [
      { titulo: 'Qué le pasa', icono: 'Search', nodos: ['Vómito', 'Poca agua', 'Riñón cansado', 'Metabolitos'] },
      { titulo: 'Qué se decide', icono: 'GitBranch', nodos: ['Hospital hoy', 'Rotar', 'Reducir por el riñón'] },
      { titulo: 'Qué se revisa', icono: 'FileCheck', nodos: ['Dosis', 'Frecuencia', 'Cantidad', 'Fecha y firma'] },
      { titulo: 'Qué se enseña', icono: 'Users', nodos: ['El parche', 'El rescate', 'Las alarmas', 'Lo que sobra'] },
    ],
  },

  secciones: [
    {
      titulo: 'Primero la persona, después el papel',
      parrafos: [
        'Marlén te estira la fórmula. Dice morfina, el doble de la dosis. Alguien en una consulta por teléfono oyó «le duele más» y subió. Tiene lógica, si solo oyes esa parte.',
        'Pero tú oíste lo demás. Vómito, poca agua, brincos, hormigas en la pared. Hace unos días esa dosis estaba bien. La morfina no cambió. Cambió el riñón, que sin agua trabaja a medias y deja por dentro los metabolitos [3].',
        'Haces tres preguntas cortas. ¿Se despierta si le hablas? Sí, y se vuelve a dormir. ¿Cómo respira? Despacio. ¿Orina? «Hoy, casi nada». Con eso ya sabes que no hay nada que despachar. Hay que moverse.',
        'Dejas la fórmula sobre la mesa. «Marlén, esto no es que el cáncer se lo esté llevando hoy. Puede ser que la morfina se le acumuló, y eso se puede tratar. Vamos ya para urgencias». Llamas al hospital y al médico tratante, y le escribes en un papel la hora de la última toma.',
      ],
    },
    {
      titulo: 'Por qué no se le quita el opioide y ya',
      parrafos: [
        'En urgencias le pusieron líquidos y suspendieron la morfina. Volvió a orinar, las hormigas se fueron. El riñón mejoró, pero no del todo: quedó con un daño moderado. En la falla renal, la morfina es de las primeras que conviene evitar [4]. Y al día siguiente volvió el dolor, con toda su fuerza.',
        'A esta altura alguien suele decir: «Con lo que le pasó, mejor nada de opioides». Es el miedo hablando. En el dolor moderado o fuerte del cáncer, los opioides son lo que se recomienda [5]. Y falta mucho por aliviar: cerca de tres de cada diez personas con cáncer viven con un dolor de moderado a fuerte [6].',
        'Acuérdate de la clase primera. Aquellos ensayos en los que un opioide no ganó eran de espalda y artrosis. Esto es un hueso con metástasis. No es el mismo dolor, ni la misma cuenta.',
        'Entonces la pregunta no es si darle un opioide. Es cuál, y cómo pasar de uno al otro sin que se caiga en la mitad.',
      ],
    },
    {
      titulo: 'La cuenta, en voz alta',
      parrafos: [
        'El equipo de cuidado paliativo te llama. Quieren pasarlo a un parche de fentanilo. No deja metabolitos activos que se acumulen como los de la morfina, y él todavía tiene el estómago delicado. ¿Revisas la cuenta con ellos?',
        'Empiezas por lo que de verdad tomaba. La base eran tres tomas de 20. Los rescates, según el cuaderno de Marlén, tres de 10 al día. Total, 90 miligramos de morfina por boca. Si solo miras la fórmula, dirías 60. Los rescates también cuentan.',
        'Ahora la tabla de la ficha. De 60 a 134 miligramos diarios de morfina por boca, el parche es de 25 microgramos por hora [7]. A esa tabla no se le resta otro 25 o 50 %, como en otras rotaciones, porque ya viene prudente [8]. Y solo sirve de ida. Para volver del parche a la morfina, no se usa.',
        'Falta el riñón. Con un daño leve o moderado, la ficha pide empezar con la mitad. Si fuera grave, pide no usarlo [7]. La mitad de 25 es un parche de 12. Es poco, y todos lo saben. Por eso va con un rescate, escogido pensando en el riñón, y con alguien que llame mañana.',
        '¿Y por qué no hacer la cuenta con los miligramos equivalentes que trae el computador? Porque esos miden riesgo. Lo viste en la clase de rotación. En el papel se parecen. En la cama de don Gilberto, no.',
      ],
    },
    {
      titulo: 'La fórmula tiene un error',
      parrafos: [
        'Marlén vuelve el viernes. Trae el Recetario Oficial, con sello y firma. Fentanilo en parche, 12 microgramos por hora. Un parche cada 24 horas. Cantidad: treinta. Todo está completo. Y está mal.',
        'Un parche de fentanilo dura 72 horas [7]. Uno diario sería llenarle la piel antes de que se vacíe la primera. En treinta días se necesitan diez parches, no treinta. Quien lo escribió pensó en una tableta.',
        'No lo corriges con lapicero. Llamas a quien formuló, le lees lo que dice, le dices lo que esperabas. «Tiene razón, qué pena». Viene una fórmula nueva, con la cantidad en números y en letras, como pide la norma [2]. Marlén espera sentada, con un tinto, y sabe por qué espera.',
        'Aprovechas para mirar lo demás. El fentanilo está en la lista de control especial, pero no es de los que solo vende el Estado, como la morfina [9]. El tratamiento no pasa de treinta días. La fecha es de hoy. Ese papel es solo para el opioide, así que el laxante viene en otra fórmula. Preguntas por él, porque nadie lo había escrito.',
      ],
    },
    {
      titulo: 'Diez minutos que valen más que el parche',
      parrafos: [
        'Le muestras a Marlén cómo se pone. En el pecho o en la espalda, piel sana, sin vello, lavada solo con agua. Se presiona con la mano treinta segundos. Se anota el día y la hora. A los tres días se quita y el nuevo va en otro sitio [7].',
        'Le adviertes que al comienzo parecerá que no sirve. El parche tarda horas en arrancar. Para ese hueco está el rescate, y no otro parche. Tampoco una bolsa caliente encima. Y si le da fiebre alta, que llame, porque con el cuerpo caliente entra más fármaco [7].',
        'Después le pides que sea ella la que te explique. Ahí sale lo que uno no preguntó: «¿Y la morfina que quedó? La tengo por si acaso». Le dices que no se mezclan. La morfina es de monopolio del Estado, y la familia devuelve lo que sobra donde lo recibió [2].',
        'No la hagas sentir culpable. En una encuesta, casi la mitad de las personas con cáncer tenía en la casa opioides que ya no usaba, y tres de cada cuatro no sabían cómo desecharlos [10]. Nadie se lo había contado. Ahora ya lo sabe.',
      ],
    },
    {
      titulo: 'El lunes siguiente',
      parrafos: [
        'Llamas el sábado. Durmió cuatro horas seguidas y usó tres rescates. Llamas el lunes. Camina hasta la puerta, usa cinco rescates al día. Le pasas el dato al equipo. Como ya van tres días, la ficha permite ajustar, y lo suben a un parche de 25 [7]. Tú no subiste nada. Tú contaste rescates.',
        'En una encuesta en 17 países de América Latina, el personal de salud puso entre las barreras más fuertes el miedo a que el paciente se vuelva adicto [12]. Marlén también lo tenía. Te lo dijo al final, bajito: «¿No me lo voy a volver vicioso?».',
        'Ya sabes qué contestar, porque de eso trató esta unidad. Que el cuerpo se acostumbra y eso no es un vicio. Que si un día hay que parar, se baja despacio. Que lo que hay que vigilar es el sueño y la respiración.',
        'El domingo, don Gilberto volvió a sentarse en el andén y corrigió las tareas de un nieto. Con rojo, como antes. El cáncer sigue ahí. El dolor, por ahora, ya no decide por él.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'La semana de don Gilberto',
      alt: 'Seis momentos: lunes de vómito, miércoles con brincos, jueves en el hospital, viernes con parche, sábado de llamada y lunes de ajuste.',
      hitos: [
        { cuando: 'Lunes', titulo: 'Vomita y no toma agua', texto: 'Sigue con la misma morfina de siempre.', tono: 'alerta' },
        { cuando: 'Miércoles', titulo: 'Brincos y hormigas en la pared', texto: 'La farmacia no entrega la dosis doble. Va a urgencias.', tono: 'alto' },
        { cuando: 'Jueves', titulo: 'Líquidos, sin morfina', texto: 'Se aclara, y vuelve el dolor.', tono: 'alerta' },
        { cuando: 'Viernes', titulo: 'Primer parche', texto: 'La fórmula traía un error. Se corrigió antes de entregar.', tono: 'normal' },
        { cuando: 'Sábado', titulo: 'Primera llamada', texto: 'Tres rescates. Despierta fácil.', tono: 'normal' },
        { cuando: 'Lunes', titulo: 'Se ajusta', texto: 'Cinco rescates al día. El equipo sube la dosis.', tono: 'bien' },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La rotación, renglón por renglón',
      alt: 'Tabla con cinco pasos de la cuenta: base, rescates, total, dosis de la ficha y ajuste por el riñón.',
      columnas: ['Paso', 'La cuenta', 'El resultado'],
      filas: [
        ['La base', '20 mg cada 8 horas', '60 mg al día'],
        ['Los rescates', '3 de 10 mg', '30 mg al día'],
        ['Total de morfina por boca', '60 más 30', '90 mg al día'],
        ['La tabla de la ficha [7]', 'De 60 a 134 mg al día', 'Parche de 25 mcg por hora'],
        ['El riñón, con daño moderado [7]', 'La mitad para empezar', 'Parche de 12 mcg por hora'],
      ],
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Lo que se lleva escrito Marlén',
      alt: 'Tres preguntas que la familia se hace cada día: si despierta fácil, si le duele y cuántos rescates usó.',
      preguntas: [
        { pregunta: '¿Se despierta fácil y contesta?', respuestas: [
          { cuando: 'No, o ronca raro y respira lento', hacer: 'Quite el parche, llame al 123 y no lo deje solo.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Pregunte por el dolor.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Le duele ahora?', respuestas: [
          { cuando: 'Sí', hacer: 'Dé el rescate como está escrito y anote la hora. No ponga otro parche.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Siga igual. Mire si ya entró al baño.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Cuántos rescates lleva hoy?', respuestas: [
          { cuando: 'Más de los que dice la hoja', hacer: 'Llame al equipo hoy mismo. Quizá hay que ajustar.', tono: 'alerta' },
          { cuando: 'Los de la hoja o menos', hacer: 'Anótelos. Ese número ayuda mucho en la próxima llamada.', tono: 'bien' },
        ] },
      ],
      nota: 'Una hoja así, pegada en la nevera, contesta a las tres de la mañana lo que tú no puedes contestar.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'dato',
      titulo: 'Diez, no treinta',
      texto: 'Un parche cada tres días son diez parches al mes. Si la fórmula dice treinta, algo se confundió. Esa división, que toma cinco segundos, puede evitar una muerte.',
    },
  ],

  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Si solo hubieras oído «le duele más», ¿qué dato te habría cambiado la decisión?',
      opciones: [
        { texto: 'Que el cáncer ya estaba en los huesos, porque eso explica cualquier aumento de dolor.', correcta: false, retro: 'Eso ya lo sabías. Explica por qué duele, no por qué hoy ve hormigas.' },
        { texto: 'Que vomitó dos días, casi no orina y da brincos dormido.', correcta: true, retro: 'Ahí está la acumulación. Esos tres datos cambian «subir la dosis» por «urgencias hoy».' },
        { texto: 'Que la fórmula nueva venía de otro médico y no del que siempre lo atiende.', correcta: false, retro: 'Sirve saberlo para llamar a los dos. Pero no te dice lo que le pasa a él.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una mujer con riñones sanos toma 30 miligramos de morfina cada seis horas, y ayer usó dos rescates de 10. Según la ficha, ¿con qué parche empezaría?',
      opciones: [
        { texto: 'Con uno de 25, porque la base es de 120 miligramos y cae en el primer grupo.', correcta: false, retro: 'Se te quedaron los rescates por fuera. Sumados dan 140, y eso cambia de grupo.' },
        { texto: 'Con uno de 50, porque sumó 140 miligramos y cae en el segundo grupo.', correcta: true, retro: 'La base son 120 y los rescates 20. De 135 a 224, la tabla da 50. La decisión final es del médico.' },
        { texto: 'Con uno de 100, porque son 140 miligramos y se le suma un margen por si duele.', correcta: false, retro: 'El margen nunca va hacia arriba. Para el dolor que se escapa está el rescate.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 2, titulo: 'El vómito que empezó todo', texto: 'Practica qué preguntar y qué hacer cuando alguien enfermo no retiene ni el agua.', boton: 'Resolver el caso', ruta: '/casos-clinicos/nauseas-y-vomito' },
    { titulo: 'Cierra la unidad con un reto', texto: 'Preguntas de soporte en oncología: dolor, náusea, estreñimiento y cuidado paliativo.', boton: 'Presentar el examen', ruta: '/examenes/examen-avanzado-de-oncologia-de-soporte' },
  ],

  ejemploResuelto: {
    titulo: 'La llamada al médico, palabra por palabra',
    enunciado: 'Miércoles, diez de la mañana. Marlén está frente a ti y el médico contesta con prisa. Tienes menos de un minuto. Este es un guion inventado, para que lo hagas tuyo.',
    pasos: [
      { titulo: 'Quién y por qué', accion: '«Doctora, le habla el químico farmacéutico. Es por don Gilberto, 67 años, cáncer de próstata. Es urgente».', porque: 'La palabra urgente, dicha una vez y con razón, cambia cómo te oyen.' },
      { titulo: 'Lo que cambió', accion: '«Morfina, 90 miligramos al día con rescates. Desde el lunes vomita. Hoy tiene brincos, alucina y casi no orina».', porque: 'La dosis, el tiempo y lo que se ve. Sin adornos.' },
      { titulo: 'Lo que piensas', accion: '«Me preocupa que se esté acumulando por el riñón».', porque: 'Es una sospecha, y la dices como sospecha. En falla renal, se recomienda evitar la morfina [4].' },
      { titulo: 'Lo que propones', accion: '«No entregué la dosis doble. Va para urgencias ya. ¿Los llama usted o los llamo yo?».', porque: 'Una pregunta cerrada consigue respuesta. «¿Qué hacemos?» consigue silencio.' },
      { titulo: 'Lo que dejas escrito', accion: 'Anotas la hora, el nombre y lo acordado.', porque: 'Mañana alguien va a preguntar, y la memoria no es una historia clínica.' },
    ],
    conclusion: 'Cuatro frases y una anotación. Ninguna acusa a nadie, y con ellas don Gilberto llegó a tiempo.',
  },

  practica: {
    titulo: 'Ahora te toca con doña Rosalba', objetivo: [2, 3],
    enunciado: 'Doña Rosalba tiene 59 años, cáncer de seno y un daño renal moderado. Toma 40 miligramos de morfina cada ocho horas y dos rescates de 15 al día. Quieren pasarla a parche de fentanilo. La fórmula dice: «fentanilo 50, un parche cada 72 horas, cantidad 15, para 30 días». Es un personaje ficticio.',
    preguntas: ['¿Cuál es la dosis total de morfina al día?', '¿Qué parche sale de la tabla y qué le hace el riñón a esa cifra?', '¿Qué está mal en la fórmula?', '¿Qué dices en la llamada?'],
    pistas: ['En la tabla, de 135 a 224 miligramos corresponden a 50 microgramos por hora.', 'Divide treinta días entre los días que dura un parche.'],
    solucion: [
      '**La dosis total:** 120 de base más 30 de rescates, 150 miligramos al día.',
      '**La tabla:** 50 microgramos por hora. Con daño renal moderado, la ficha pide empezar con la mitad: 25.',
      '**Los errores:** el 50 no tuvo en cuenta el riñón. Y para 30 días son 10 parches, no 15.',
      '**La llamada:** «Doctor, por el riñón la ficha sugiere empezar con 25 y no con 50. Y serían diez parches. ¿Lo confirmamos y me hace una fórmula nueva? También nos falta el rescate y el laxante».',
      '**Lo que sigue:** contar rescates y ajustar después del tercer día.',
    ],
  },

  caso: {
    titulo: 'La llamada del domingo', objetivo: 4,
    contexto: 'Es domingo por la noche, tercera semana. Marlén te llama. A don Gilberto le dio fiebre de 39 con una gripa, y ella lo abrigó con dos cobijas. Tiene puesto el parche de 25. «Está muy dormidito. Lo llamo, abre los ojos y se vuelve a ir».',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que es la gripa, que lo deje dormir y que le dé acetaminofén cuando despierte.', correcta: false, retro: 'Con un parche puesto, un sueño así es una alarma. La fiebre calienta la piel y puede entrar más fármaco.' },
      { texto: 'Que le quite el parche y las cobijas, llame al 123 y se quede a su lado contando respiraciones.', correcta: true, retro: 'La piel sigue soltando fentanilo aunque quites el parche. Por eso necesita vigilancia médica, no solo quitarlo.' },
      { texto: 'Que le cambie el parche de 25 por uno de 12 y espere a ver cómo amanece mañana.', correcta: false, retro: 'Le sumarías fármaco a alguien que ya tiene de más. Y mañana está muy lejos.' },
      { texto: 'Que le ponga paños de alcohol, le dé café y vuelva a llamar si no mejora en dos horas.', correcta: false, retro: 'Ni el café ni los paños sacan el opioide. Dos horas pueden ser demasiado tiempo.' },
    ],
  },

  errores: [
    { error: 'Oír «le duele más» y pensar solo en subir.', correccion: 'Pregunta qué más cambió: agua, orina, vómito, sueño, brincos. A veces sobra opioide, no falta.' },
    { error: 'Rotar con la dosis formulada y olvidar los rescates.', correccion: 'Se rota con lo que de verdad tomó en 24 horas. Pide el cuaderno o arma la cuenta con la familia.' },
    { error: 'Usar la tabla del parche para volver a la morfina.', correccion: 'La ficha dice que sirve solo de ida. Al revés puede dar una dosis demasiado alta [7].' },
    { error: 'Corregir tú mismo un error de la fórmula porque «es obvio».', correccion: 'Llamas y pides una nueva. Lo obvio para ti puede no ser lo que el médico quería.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Qué señales te hicieron pensar en acumulación de morfina?', respuesta: 'Los brincos, las alucinaciones, el sueño y la poca orina, después de dos días de vómito y sin cambiar la dosis.' },
    { objetivo: 2, pregunta: '¿Con qué número se entra a la tabla del parche?', respuesta: 'Con el total de morfina por boca de las últimas 24 horas, base más rescates.' },
    { objetivo: 3, pregunta: '¿Cuántos parches de 72 horas se necesitan para 30 días?', respuesta: 'Diez.' },
    { objetivo: 4, pregunta: '¿Qué hace la familia si don Gilberto no despierta fácil?', respuesta: 'Quitar el parche, llamar al 123, quedarse con él y mirar cómo respira.' },
    { objetivo: 5, pregunta: '¿Qué se hace con la morfina que sobró?', respuesta: 'La familia la devuelve donde la recibió. No se guarda «por si acaso».' },
  ],

  resumen: [
    'Un opioide puede intoxicar sin que nadie cambie la dosis. **Mira qué cambió en la persona.**',
    'En el dolor moderado o fuerte del cáncer, los opioides son necesarios [5].',
    'Se rota con el total de 24 horas. La tabla del parche sirve solo de ida, y con daño renal se empieza por la mitad [7].',
    'Un parche cada 72 horas son diez al mes.',
    'Enseñar, llamar y contar rescates también es tratar el dolor.',
  ],

  referencias: [
    MESSIOU, RES1478, FMORFINA, DEAN, PAICE, SNIJDERS, FFENTANILO, TREILLET, RES116, REDDY, FADARE,
    VAHOS,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'dolor oncológico', 'rotación de morfina a fentanilo',
    'parche de fentanilo dosis', 'neurotoxicidad por opioides', 'Recetario Oficial', 'medicamentos de control especial Colombia', 'cuidados paliativos', 'caso clínico de dolor',
  ],
};
