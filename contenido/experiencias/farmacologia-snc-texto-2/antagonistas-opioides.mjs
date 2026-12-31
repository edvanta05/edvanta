/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): fichas de naloxona inyectable, naltrexona,
 *     metilnaltrexona, naloxegol y naldemedina (DailyMed, Estados Unidos);
 *     estudio del Fondo Nacional de Estupefacientes sobre opioides en Colombia.
 *   Solo resumen: McDonald 2016 y 2018, Payne 2024, McPheeters 2023, Nishie
 *     2019, Santo 2021, Bruun 2024, Naumann 2023, Alhosan 2025. Jiwa 2018, Bansari y
 *     Alharthi (casos clínicos y figuras).
 *
 * Puntos discutibles:
 *   - Los estudios sobre entregar naloxona para la casa son observacionales.
 *   - El edema pulmonar después de naloxona se conoce por casos; no se sabe qué
 *     parte es del antídoto y qué parte de la sobredosis.
 *   - La naltrexona en dosis baja para fibromialgia no superó al placebo en
 *     Bruun 2024. Es un uso fuera de la ficha.
 *   - No se comprobó si la metilnaltrexona, el naloxegol o la naldemedina tienen
 *     registro sanitario hoy en Colombia. La clase lo dice.
 * Las personas son ficticias. Las dosis son las de la ficha de Estados Unidos.
 */
import {
  ALHARTHI, ALHOSAN, BANSARI, BRUUN, FMETILNAL, FNALDEM, FNALOX, FNALOXEGOL, FNALTREX, FNEOPIO,
  JIWA, MCDONALD16, MCDONALD18, MCPHEETERS, NAUMANN, NISHIE, PAYNE, SANTO,
} from './fuentes.mjs';

export default {
  titulo: 'Antagonistas opioides: naloxona, naltrexona y antagonistas periféricos',
  estiloCitas: 'vancouver',
  duracion: 25,

  bienvenida: {
    texto: 'Hay medicamentos que parecen un milagro. Una persona morada, que no respira, recibe una ampolla y en dos minutos te está preguntando dónde está. Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy vamos a hablar de ese milagro y de su letra pequeña: dura poco. También vas a conocer a sus primos. Uno se toma todos los días. Los otros trabajan solo en el intestino.',
  },
  objetivo: 'Vas a poder explicar cómo se usa la naloxona y por qué hay que quedarse mirando después, a quién no se le puede dar naltrexona, y cómo se destraba un intestino sin quitar el alivio.',
  gancho: {
    titulo: 'Don Libardo ya quiere irse',
    texto: 'Don Libardo, de 64 años, llegó a un hospital pequeño de La Dorada sin despertar y casi sin respirar. Toma metadona por un dolor viejo de la espalda, y esa tarde se confundió de cuchara. Le pusieron naloxona y abrió los ojos. Han pasado cuarenta minutos. Conversa, tiene hambre y ya se puso los zapatos. La camilla hace falta, y la hija tiene el carro afuera. Es una historia inventada. ¿Lo dejas ir?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/radiografia-lesion-pulmonar-fentanilo.webp', ancho: 750, alto: 565,
      credito: { fuente: 'Bansari A, Li H, Chunduru S, et al. Cureus. 2024;16(1):e52745, figura 1', url: 'https://doi.org/10.7759/cureus.52745', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Radiografía de tórax con manchas blancas en la mitad inferior de los dos pulmones, señaladas con flechas.',
      pie: 'Pulmones de un hombre joven que inhaló fentanilo. Las flechas señalan zonas blancas, donde debería haber aire. Respondió a la naloxona, pero el pulmón ya estaba lesionado. Se recuperó en dos días [1]. Los autores culparon al fentanilo y no al antídoto. Despertar no es lo mismo que estar bien.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/radiografia-fecaloma-colon-dilatado.webp', ancho: 750, alto: 711,
      credito: { fuente: 'Alharthi AA, Ahmed AE, Alsayed AA, et al. Cureus. 2026;18(1):e102389, figura 1', url: 'https://doi.org/10.7759/cureus.102389', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Radiografía del abdomen con una masa grande encerrada en un círculo y una flecha en el intestino dilatado.',
      pie: 'Un abdomen con una masa de materia fecal dura, encerrada en el círculo. La flecha señala el intestino estirado por encima [14]. Los opioides están en la lista de causas que predisponen. El artículo no dice que esta persona los tomara. Con el intestino tapado, un antagonista periférico está contraindicado.',
    },
  ],

  activacion: [
    { pregunta: 'La naloxona que tomas por boca casi no hace efecto en el cerebro. ¿Para qué la mezclan entonces con otros opioides en una tableta?', respuesta: 'Para que actúe en el intestino o para que la tableta no sirva si alguien la inyecta. Por boca, el hígado destruye casi toda.' },
    { pregunta: 'Alguien toma naltrexona a diario y se fractura una pierna. ¿Qué problema ves?', respuesta: 'Los opioides no le van a servir como a los demás. Hace falta otro plan para el dolor, con anestesia y con vigilancia.' },
  ],

  objetivos: [
    'Explicar cómo la naloxona saca a un opioide del receptor y qué límites tiene.',
    'Decidir cuánto tiempo necesita vigilancia una persona después de la naloxona.',
    'Reconocer a quién no se le puede dar naltrexona y qué pasa si se le da.',
    'Diferenciar los antagonistas periféricos y sus contraindicaciones.',
    'Enseñar a una familia qué hacer ante una sobredosis.',
  ],

  conceptos: [
    { icono: 'Lock', termino: 'Antagonista competitivo', definicion: 'Ocupa el receptor sin encenderlo. Si hay suficiente, le quita el puesto al opioide.' },
    { icono: 'Timer', termino: 'Resedación', definicion: 'La persona despierta con la naloxona y vuelve a dormirse cuando el antídoto se acaba y el opioide sigue.' },
    { icono: 'Syringe', termino: 'Titular', definicion: 'Dar dosis pequeñas y mirar qué pasa antes de la siguiente. Se busca que respire, no que salte de la cama.' },
    { icono: 'Split', termino: 'Antagonista periférico', definicion: 'Bloquea los receptores del intestino y casi no entra al cerebro. Destraba sin quitar el alivio.' },
    { icono: 'AlertTriangle', termino: 'Tolerancia perdida', definicion: 'Después de un tiempo sin opioides, la dosis de antes ya no se aguanta. Puede matar.' },
  ],

  mapa: {
    centro: 'Antagonistas opioides',
    ramas: [
      { titulo: 'Naloxona', icono: 'Syringe', nodos: ['Urgencias', 'Actúa en minutos', 'Dura poco', 'Se repite'] },
      { titulo: 'Naltrexona', icono: 'Pill', nodos: ['Se toma a diario', 'Alcohol', 'Dependencia de opioides', 'Antes, sin opioides'] },
      { titulo: 'Periféricos', icono: 'Route', nodos: ['Metilnaltrexona', 'Naloxegol', 'Naldemedina'] },
      { titulo: 'Tu parte', icono: 'Eye', nodos: ['Vigilar', 'Preguntar qué toma', 'Enseñar a la familia'] },
    ],
  },

  secciones: [
    {
      titulo: 'La llave que no gira',
      parrafos: [
        'La naloxona se parece a la morfina lo suficiente para entrar en el receptor. Pero no lo enciende. Llega, empuja, se sienta y no hace nada más. Y eso, justo eso, es lo que salva.',
        'Si la persona no tenía opioides, casi no pasa nada. Por eso también sirve de pista. La ficha de la inyectable, en un adulto, habla de 0,4 a 2 miligramos por vena, y de repetir cada dos o tres minutos. Si con 10 miligramos no hay respuesta, hay que dudar del diagnóstico [2].',
        'Fíjate en lo que hace la gente que sabe. Antes de la ampolla, abre la vía del aire y ventila. La persona no se muere por falta de naloxona. Se muere por falta de oxígeno. El antídoto llega a ayudar a unos pulmones que ya alguien está moviendo.',
        'No siempre gana fácil. Es una pelea por un puesto, y depende de cuánto opioide haya y de qué tanto se agarre. La buprenorfina se agarra tanto que la ficha avisa que puede no revertirse del todo [2]. En el laboratorio, los opioides que se sueltan despacio, como el carfentanilo, también resisten más [3].',
      ],
    },
    {
      titulo: 'Un milagro de una hora',
      parrafos: [
        'Aquí está la letra pequeña. La vida media de la naloxona es de poco más de una hora [2]. La de la metadona, ya lo viste, puede pasar de un día. Haz la resta.',
        'El antídoto se va primero. El opioide se queda esperando. Cuando el receptor queda libre, vuelve a sentarse, y la persona se duerme otra vez. Ahora en el carro, o en la cama, sin nadie que cuente respiraciones.',
        'Hay un detalle más. En los países donde existe el aerosol nasal, la nariz deja pasar más o menos la mitad de lo que pasa por el músculo, y tarda un poco más en llegar al máximo [4]. Funciona, y salva. Pero sigue siendo naloxona, con el mismo reloj corto.',
        'Por eso la ficha pide seguir vigilando a quien ya respondió, y repetir la dosis si hace falta [2]. Con una tableta de liberación prolongada, un parche o la metadona, no se habla de minutos. Se habla de muchas horas. A veces hay que dejarla goteando.',
      ],
    },
    {
      titulo: 'Más no siempre es mejor',
      parrafos: [
        'La tentación es poner bastante y salir rápido. Pero despertar de golpe a alguien que depende de un opioide es tirarlo a un río helado. Abstinencia, vómito, presión alta, agitación. Se arranca el oxígeno y quiere irse. Justo cuando menos debe.',
        'En el estado de Nueva York, la policía comparó dos aerosoles nasales en personas con sobredosis, uno de 4 miligramos y otro de 8. Se salvaron igual. Pero con el de 8 hubo dos veces y media más señales de abstinencia [5].',
        'También se ha descrito agua en los pulmones después de la naloxona [6]. Es raro, y no está claro cuánta culpa tiene el antídoto. Eso no es motivo para no ponerla. Quien no respira se muere en minutos. Es motivo para no soltar a la persona apenas abre los ojos.',
        'Después de una cirugía se hace todavía más fino. Se dan 0,1 o 0,2 miligramos cada vez [2]. La meta es que respire bien y que el alivio no desaparezca del todo.',
      ],
    },
    {
      titulo: 'El primo que se toma a diario',
      parrafos: [
        'La naltrexona hace lo mismo, pero por boca y durante un día completo. Una tableta de 50 miligramos bloquea la heroína por 24 horas [7]. Se usa para no recaer en opioides y, sobre todo, en el trastorno por consumo de alcohol.',
        'Con el alcohol ayuda, sin hacer magia. Hay que tratar a unas 18 personas para que una más no vuelva a beber, y a 11 para que una más no vuelva a beber mucho [8]. Se usa junto con apoyo psicológico, no en su lugar.',
        'La regla de oro es una sola. Nadie empieza naltrexona con opioides en el cuerpo. La ficha pide entre siete y diez días sin ellos, y hasta dos semanas si venía de metadona o buprenorfina. Y pone un ejemplo que a muchos se les escapa: el tramadol también cuenta [7].',
        'Hay otro peligro, más callado. Quien pasa semanas sin opioides pierde la tolerancia. Si un día vuelve a la dosis de antes, su cuerpo ya no la aguanta [7]. Las primeras semanas son las peores. En quienes dejaban un tratamiento con metadona o buprenorfina, la mortalidad fue seis veces mayor durante el primer mes [9].',
        'Quizá te lleguen fórmulas de naltrexona en dosis muy bajas para la fibromialgia. Un ensayo reciente la comparó con placebo y no alivió más [10]. Y a un hombre que tomaba opioides, un solo miligramo lo dejó en una abstinencia grave [11]. Pequeña no quiere decir inofensiva.',
      ],
    },
    {
      titulo: 'Destrabar el intestino sin quitar el alivio',
      parrafos: [
        'El cuerpo se acostumbra a la náusea y al sueño que dan los opioides. Al estreñimiento, casi nunca. Por eso el laxante se empieza el mismo día que el opioide, no cuando la persona ya lleva una semana sin entrar al baño.',
        'Si los laxantes no alcanzan, hay una idea muy bonita. Un antagonista que no pueda entrar al cerebro. Bloquea los receptores del intestino y deja quietos los de la cabeza. Son tres: metilnaltrexona, naloxegol y naldemedina. Juntando 31 ensayos, casi duplicaron el número de personas que respondieron [12].',
        'Tienen reglas. Si hay una obstrucción, no se dan, porque empujar contra una pared puede romperla. Un dolor fuerte de barriga obliga a suspender y consultar. Y el naloxegol no se junta con frenos potentes de la CYP3A4, como la claritromicina [13]. No pudimos confirmar cuáles tienen registro hoy en Colombia. Antes de sugerir uno, búscalo en el INVIMA.',
      ],
    },
    {
      titulo: 'De vuelta a La Dorada',
      parrafos: [
        '«Don Libardo, usted está despierto por la ampolla, no porque la metadona se haya ido. En un rato la ampolla se acaba». Eso le dijo el químico farmacéutico, sentado al lado de la camilla. A la hija le explicó lo mismo, con un reloj en la mano.',
        'Se quedó, de mala gana. A la hora y cuarto dejó de contestar. La enfermera estaba ahí. Otra dosis, y después un goteo durante la noche. Al día siguiente desayunó y contó que ni se dio cuenta.',
        'Antes de la salida arreglaron la causa. En la casa medían la metadona con una cuchara de la cocina. Una cuchara sopera no mide lo mismo que otra, y con metadona esa diferencia pesa. Salió con una jeringa marcada, un dibujo de hasta dónde llenarla y un laxante, porque llevaba seis días sin entrar al baño y no lo había dicho.',
        'La hija preguntó si podía tener naloxona en la casa. Es una buena pregunta. En otros países se entrega a las familias, y los estudios encuentran menos muertes donde se hace [17]. En Colombia, un informe oficial de este año la describe solo inyectable y de uso clínico [18]. Así que le enseñaron lo otro: llamar al 123, moverlo, ponerlo de lado y no dejarlo solo.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'Dos relojes en el cuerpo de don Libardo',
      alt: 'Cinco momentos: llega sin respirar, despierta, a los cuarenta minutos se quiere ir, a la hora y cuarto se duerme, y al otro día sale.',
      hitos: [
        { cuando: 'Minuto 0', titulo: 'No despierta', texto: 'La metadona ocupa los receptores. Respira muy lento.', tono: 'alto' },
        { cuando: 'Minuto 2', titulo: 'Abre los ojos', texto: 'La naloxona le quitó el puesto. La metadona sigue en la sangre.', tono: 'bien' },
        { cuando: 'Minuto 40', titulo: 'Se quiere ir', texto: 'Se ve bien. Es el momento más engañoso.', tono: 'alerta' },
        { cuando: 'Hora y cuarto', titulo: 'Se vuelve a dormir', texto: 'La mitad de la naloxona ya se fue [2]. La metadona vuelve a sentarse.', tono: 'alto' },
        { cuando: 'Al otro día', titulo: 'Sale con un plan', texto: 'Goteo en la noche, jeringa marcada, laxante y una hija que sabe qué mirar.', tono: 'bien' },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Tres trabajos distintos',
      alt: 'Tabla que compara naloxona, naltrexona y antagonistas periféricos según uso, duración y a quién no darlos.',
      columnas: ['Fármaco', 'Para qué', 'Cuánto dura', 'Cuidado'],
      filas: [
        ['Naloxona inyectable [2]', 'Revertir una sobredosis', 'Vida media de poco más de una hora', 'Vigilar y repetir'],
        ['Naltrexona oral [7]', 'Alcohol, y no recaer en opioides', '50 mg bloquean 24 horas', 'Nadie con opioides en el cuerpo'],
        ['Metilnaltrexona, naloxegol, naldemedina [15, 16]', 'Estreñimiento por opioides', 'Uso diario o según ficha', 'Obstrucción del intestino'],
      ],
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: 'Alguien no despierta y pudo tomar un opioide',
      alt: 'Camino de decisión: si no responde, llamar; si respira, ponerlo de lado; si no respira, ventilar y dar naloxona si la hay.',
      preguntas: [
        { pregunta: 'Le hablas duro y lo mueves. ¿Contesta?', respuestas: [
          { cuando: 'Sí, y queda despierto', hacer: 'No lo dejes solo. Averigua qué tomó y cuánto. Consulta hoy mismo.', tono: 'alerta' },
          { cuando: 'No, o se vuelve a dormir', hacer: 'Llama al 123 y mira si respira.', tono: 'alto', sigue: true },
        ] },
        { pregunta: '¿Respira?', respuestas: [
          { cuando: 'Sí', hacer: 'Ponlo de lado, quédate y cuenta respiraciones hasta que llegue la ayuda.', tono: 'alerta' },
          { cuando: 'No, o muy de vez en cuando', hacer: 'Reanimación como te guíen por teléfono. Personal de salud: ventila primero y pon la naloxona.', tono: 'alto' },
        ] },
      ],
      nota: 'Si tiene un parche, quítalo. No le des café, no lo metas a la ducha y no lo hagas vomitar.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'El momento más peligroso es cuando se ve bien',
      texto: 'Después de la naloxona, la persona conversa y se quiere ir. Pregunta siempre qué opioide fue y cuánto dura. Si dura más que el antídoto, se queda.',
    },
  ],

  pausas: [
    {
      despuesDe: 3, objetivo: 1,
      pregunta: 'Una mujer con cáncer está muy dormida y respira ocho veces por minuto. Toma morfina hace meses. ¿Cuál es la meta con la naloxona?',
      opciones: [
        { texto: 'Despertarla del todo con una dosis alta para poder hacerle preguntas completas.', correcta: false, retro: 'La dejarías con todo el dolor y en abstinencia. Se busca respiración, no conversación.' },
        { texto: 'Dosis pequeñas y repetidas hasta que respire bien, aunque siga algo dormida.', correcta: true, retro: 'Así conserva parte del alivio. Y se queda vigilada, porque el antídoto se acaba antes.' },
        { texto: 'No usarla, porque con cáncer la naloxona está contraindicada en cualquier dosis.', correcta: false, retro: 'No está contraindicada. Se usa con cuidado y en dosis pequeñas.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre que quiere dejar el alcohol trae una fórmula de naltrexona. Toma tramadol por la rodilla desde hace un mes. ¿Qué haces?',
      opciones: [
        { texto: 'La entrego, porque el tramadol es débil y no alcanza a contar como un opioide.', correcta: false, retro: 'Cuenta, y la ficha lo nombra. Con un mes de uso puede haber una abstinencia en minutos.' },
        { texto: 'La entrego y le digo que tome la naltrexona de día y el tramadol en la noche.', correcta: false, retro: 'La naltrexona bloquea 24 horas. Separarlas unas horas no sirve de nada.' },
        { texto: 'No la entrego todavía y llamo: primero hay que dejar el tramadol unos días.', correcta: true, retro: 'La ficha pide de siete a diez días sin opioides. Y hace falta otro plan para la rodilla.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 5, titulo: 'Un intestino que no se mueve', texto: 'Practica qué preguntar y qué laxante sugerir antes de pensar en algo más.', boton: 'Resolver el caso', ruta: '/casos-clinicos/estrenimiento' },
    { titulo: 'La naltrexona que viene acompañada', texto: 'Hay una tableta para bajar de peso que la trae junto con bupropión. Mira a quién no se le da.', boton: 'Abrir el vademécum', ruta: '/vademecum/naltrexona-bupropion' },
  ],

  ejemploResuelto: {
    titulo: 'La fórmula para bajar de peso',
    enunciado: 'Marcela, de 38 años, trae en Aguachica una fórmula de naltrexona con bupropión para bajar de peso. Mientras busca la tarjeta cuenta que la semana pasada le sacaron una muela. Todavía toma codeína con acetaminofén. El personaje es ficticio.',
    pasos: [
      { titulo: 'Oye el dato suelto', accion: 'Codeína, ahora mismo.', porque: 'Nadie lo escribió en la fórmula, porque la formuló otro médico para otra cosa.' },
      { titulo: 'Conecta los dos', accion: 'La naltrexona va a bloquear la codeína.', porque: 'Le volverá el dolor. Si la viene tomando seguido, puede además tener una abstinencia.' },
      { titulo: 'Busca lo que falta', accion: 'Preguntas por convulsiones, presión alta y otros medicamentos.', porque: 'El bupropión tiene sus propios motivos para no darse. Aprovecha la misma conversación.' },
      { titulo: 'Arma la salida', accion: 'Llamas al médico y propones empezar cuando lleve al menos de siete a diez días sin codeína.', porque: 'Es el tiempo que pide la ficha de la naltrexona [7].' },
      { titulo: 'Escribe la fecha', accion: 'Le anotas en la caja el día en que puede empezar, si el médico lo confirma.', porque: 'Una fecha se cumple. «Cuando se le pase lo de la muela» no.' },
    ],
    conclusion: 'La fórmula estaba bien hecha. Le faltaba un dato que solo aparece cuando uno pregunta qué más está tomando.',
  },

  practica: {
    titulo: 'La jeringa correcta', objetivo: [2, 4],
    enunciado: 'Tres personas, todas inventadas. Uno: un hombre recibió naloxona por una sobredosis de oxicodona de liberación prolongada, y a los treinta minutos pide la salida. Dos: una mujer toma morfina, lleva ocho días sin deposición, vomita y tiene la barriga dura. Tres: un hombre toma naloxegol y le formulan claritromicina.',
    preguntas: ['¿Qué riesgo ves en cada uno?', '¿Qué haces o a quién llamas?', '¿Qué frase le dices a la persona?'],
    pistas: ['En el primero, compara cuánto dura cada fármaco.', 'En la segunda, piensa en lo que pasaría al empujar contra algo tapado.'],
    solucion: [
      '**Uno:** la oxicodona sigue saliendo de la tableta. Se queda en observación por horas. «Usted está bien gracias a la ampolla, y la ampolla se acaba pronto».',
      '**Dos:** puede tener una obstrucción. Ni antagonista periférico, ni laxante fuerte. Urgencias hoy. «Esto ya no es solo estreñimiento».',
      '**Tres:** la claritromicina sube el naloxegol, y está contraindicado juntarlos. Llamas para cambiar el antibiótico o suspender el naloxegol esos días.',
      '**Lo que se repite:** en los tres casos, el dato clave fue el tiempo o la mezcla. Nunca la dosis escrita.',
    ],
  },

  caso: {
    titulo: 'Tres meses limpio', objetivo: 5,
    contexto: 'Una mamá llega a tu farmacia en Turbaco. Su hijo Steven, de 24 años, salió ayer de tres meses de tratamiento por consumo de heroína y dejó de tomar la naltrexona. Está preocupada por una recaída y pregunta qué debe saber.',
    pregunta: '¿Qué es lo más importante que le dices?',
    opciones: [
      { texto: 'Que si recae no pasa nada grave, porque la naltrexona lo protege por varios meses.', correcta: false, retro: 'La tableta protege cerca de un día. Después, el riesgo es mayor que antes del tratamiento.' },
      { texto: 'Que le revise los bolsillos cada noche y lo amenace con devolverlo al tratamiento.', correcta: false, retro: 'El miedo hace que la gente consuma sola. Y sola nadie pide ayuda.' },
      { texto: 'Que su cuerpo perdió la tolerancia: la dosis de antes hoy lo puede matar.', correcta: true, retro: 'Y le enseñas las señales, el 123, ponerlo de lado, no dejarlo solo, y a buscar el tratamiento de seguimiento.' },
      { texto: 'Que le compre jarabe con codeína para que los síntomas de abstinencia sean suaves.', correcta: false, retro: 'Lleva tres meses sin opioides, así que ya no hay abstinencia que calmar. Eso podría empezar la recaída.' },
    ],
  },

  errores: [
    { error: 'Dar salida a alguien porque «ya despertó».', correccion: 'Despertó por el antídoto. Si el opioide dura más, puede volver a dormirse. Se vigila según el opioide, no según la cara.' },
    { error: 'Poner naloxona de más «para asegurar».', correccion: 'La dosis más alta no salvó más vidas y provocó más abstinencia [5].' },
    { error: 'Olvidar que el tramadol y los jarabes con codeína son opioides.', correccion: 'Pregunta por ellos con nombre propio antes de entregar naltrexona.' },
    { error: 'Usar un antagonista periférico como primer laxante.', correccion: 'Primero van los laxantes de siempre, desde el primer día del opioide. Y antes de todo, descartar una obstrucción.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Qué hace la naloxona en el receptor?', respuesta: 'Ocupa el puesto sin encenderlo. Si hay suficiente, saca al opioide.' },
    { objetivo: 2, pregunta: '¿Por qué alguien puede volver a dormirse después de la naloxona?', respuesta: 'Porque la naloxona se va en poco más de una hora y muchos opioides duran bastante más.' },
    { objetivo: 3, pregunta: '¿Cuántos días sin opioides pide la ficha antes de la naltrexona?', respuesta: 'De siete a diez, y hasta dos semanas si venía de metadona o buprenorfina.' },
    { objetivo: 4, pregunta: '¿Por qué el naloxegol no quita el alivio?', respuesta: 'Porque casi no entra al cerebro. Bloquea los receptores del intestino.' },
    { objetivo: 5, pregunta: '¿Qué le enseñas a una familia para una sobredosis?', respuesta: 'Llamar al 123, moverlo, ponerlo de lado si respira, no dejarlo solo y no darle nada por boca.' },
  ],

  resumen: [
    'La naloxona saca al opioide del receptor, pero dura poco. **Después de despertar viene la vigilancia** [2].',
    'Se da poco a poco. La meta es que respire, no que se levante.',
    'La naltrexona nunca se empieza con opioides en el cuerpo. El tramadol cuenta.',
    'Los periféricos destraban el intestino sin quitar el alivio. Con obstrucción, no.',
    'Después de unas semanas sin opioides, la dosis de antes puede matar.',
  ],

  referencias: [
    BANSARI, FNALOX, ALHOSAN, MCDONALD18, PAYNE, JIWA, FNALTREX, MCPHEETERS, SANTO, BRUUN, NAUMANN,
    NISHIE, FNALOXEGOL, ALHARTHI, FMETILNAL, FNALDEM, MCDONALD16, FNEOPIO,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'naloxona', 'naltrexona', 'antagonistas opioides',
    'sobredosis de opioides', 'estreñimiento por opioides', 'naloxegol', 'metilnaltrexona', 'naldemedina', 'abstinencia precipitada por naltrexona',
  ],
};
