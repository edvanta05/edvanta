/**
 * El caso de Cifuentes es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: Rigby 2024, Leving 2022 (estudio PIFotal) y resumen
 *     oficial de GINA 2026 (Reddel 2026).
 * Solo resumen: Barbara 2017, González-Montaos 2024, Cates 2013 y van Geffen
 *   2016 (las dos últimas, revisiones Cochrane).
 * De Sanders 2017 y Cooper 2020 se usan las figuras y sus leyendas.
 *
 * Diferencias entre fuentes: la falta de fuerza para inhalar un polvo se mide
 * con cortes distintos. PIFotal encontró 29 % en personas estables;
 * González-Montaos, 30,8 % al ingresar por una crisis y 17 % al alta. La clase
 * no los mezcla. Sobre el nebulizador en EPOC, la revisión no encontró una
 * diferencia clara en su desenlace principal, y sí 83 ml a favor en uno
 * secundario; se cuentan los dos.
 *
 * No se nombra qué presentaciones hay en Colombia: no se pudo abrir el registro
 * del INVIMA.
 *
 * Cálculos propios: 987, 219 y 183 de 1.389 = 71 %, 16 % y 13 %; 71 + 16 = 87.
 */
import { RIGBY, LEVING, GONZALEZ, BARBARA, CATES, NEBU_EPOC, GINA } from './fuentes.mjs';

export default {
  titulo: 'Tipos de dispositivos de inhalación y criterios de selección',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Abre el cajón de los inhaladores de cualquier farmacia y mira la variedad: tubos, discos, cápsulas, cilindros que giran. Te doy la bienvenida a una clase para no perderse en ese cajón, dentro del Curso de Farmacoterapia del Asma y la EPOC. No hay que memorizar marcas. Vas a aprender a mirar unas manos, una respiración y una vida, y a buscar el aparato que les sirva.' },
  objetivo: 'El objetivo de esta clase es que distingas las familias de inhaladores por lo que le exigen a la persona, que sepas qué comprobar antes de entregar uno y que puedas proponer un cambio con razones cuando el aparato no le sirve a quien lo recibió.',
  gancho: {
    titulo: 'Una cápsula en el piso',
    texto: 'La cápsula cae, rebota y se va debajo de la vitrina. Cifuentes se queda mirándola. Fue cerrajero en Armenia durante cincuenta años y ahora, a los setenta y uno, los dedos no le cierran. Tiene artritis y EPOC. Salió ayer del hospital con un inhalador nuevo: hay que abrirlo, meter una cápsula, cerrarlo, perforarla con dos botones y aspirar con fuerza. Es la tercera que se le cae. «Mijo», dice, «este aparato lo inventó alguien de veinte años».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'El equipo de una farmacia recibe una capacitación alrededor de una mesa.',
      pie: 'Nadie nace sabiendo usar cada inhalador. El equipo de la farmacia practica con aparatos vacíos antes de enseñarle a otra persona.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/inhalador-de-polvo-seco-abierto.webp', ancho: 500, alto: 815,
      alt: 'Inhalador gris de polvo seco abierto. Se ven la boquilla redonda, una ventana con el número 60 y una palanca amarilla.',
      pie: 'Un inhalador de polvo seco con la tapa abierta. Adentro hay una tira con sesenta dosis selladas, una por burbuja. La ventana dice cuántas quedan. La palanca amarilla abre la burbuja siguiente. No tiene botón de disparo ni gas: el polvo sale solo si la persona aspira.',
      credito: { fuente: 'Cooper A, Parker J, Berry M, et al. J Aerosol Med Pulm Drug Deliv. 2020;33(6):323–41, figura 1', url: 'https://doi.org/10.1089/jamp.2019.1584', licencia: 'CC BY 4.0', cambios: 'Recorte: panel B.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/medidor-de-flujo-inspiratorio.webp', ancho: 644, alto: 286,
      alt: 'Tubo azul con una escala de colores rojo, amarillo y verde, un disco giratorio blanco y una boquilla.',
      pie: 'Un medidor de flujo inspiratorio. La persona aspira por la boquilla y un marcador se corre sobre la escala. El disco del centro se gira para imitar la resistencia de cada inhalador. Mide si la fuerza alcanza para ese aparato. No dice cuánto medicamento llegó.',
      credito: { fuente: 'Sanders MJ. Pulm Med. 2017;2017:1495867, figura 1', url: 'https://doi.org/10.1155/2017/1495867', licencia: 'CC BY 4.0', cambios: 'Recorte: solo el aparato.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si dos inhaladores traen el mismo medicamento, ¿da igual cuál se entregue?',
      respuesta: 'El medicamento puede ser igual y la tarea, distinta. Uno pide coordinar un disparo. Otro pide aspirar con fuerza. Un tercero pide dedos firmes. Eso decide si llega.',
    },
    {
      pregunta: '¿Has intentado abrir un frasco de tapa de seguridad con las manos mojadas?',
      respuesta: 'Recuerda esa sensación. Así se siente un aparato pequeño para quien tiene artritis o temblor. No es falta de ganas.',
    },
  ],
  objetivos: [
    'Distinguir las familias de inhaladores por lo que exigen a la persona.',
    'Comprobar fuerza de aspiración, manos y coordinación antes de escoger.',
    'Comparar el nebulizador con el aerosol y su cámara usando la evidencia.',
    'Proponer un cambio de dispositivo con razones y sin cambiarlo por cuenta propia.',
  ],
  conceptos: [
    { icono: 'Container', termino: 'Aerosol presurizado', definicion: 'Un frasco con gas que dispara la dosis al oprimirlo. En inglés lo abrevian pMDI. Pide coordinar el disparo con la aspiración, salvo que se use con cámara [1].' },
    { icono: 'Droplets', termino: 'Niebla suave', definicion: 'Un resorte empuja el líquido y sale una nube lenta, sin gas. Da más tiempo para aspirarla [1].' },
    { icono: 'Wind', termino: 'Polvo seco', definicion: 'El medicamento viene en polvo y lo levanta la fuerza de quien aspira. Puede venir en cápsulas sueltas, en una tira de burbujas o en un depósito [1].' },
    { icono: 'Gauge', termino: 'Flujo inspiratorio', definicion: 'La velocidad con que una persona mete el aire. Cada inhalador de polvo necesita un mínimo.' },
    { icono: 'Filter', termino: 'Resistencia interna', definicion: 'Qué tan difícil es aspirar a través de un aparato. Se parece a tomar jugo por un pitillo ancho o por uno angosto.' },
  ],
  mapa: {
    centro: 'Qué llave abre este pulmón',
    ramas: [
      { titulo: 'La llave', icono: 'Container', nodos: ['Aerosol, con cámara', 'Niebla suave', 'Polvo seco', 'Nebulizador'] },
      { titulo: 'La fuerza', icono: 'Gauge', nodos: ['¿Alcanza el flujo?', '¿Y durante una crisis?'] },
      { titulo: 'Las manos', icono: 'Hand', nodos: ['Artritis, temblor', 'Coordinar', 'Recordar pasos'] },
      { titulo: 'La casa', icono: 'DoorOpen', nodos: ['Humedad', 'Costo y entrega', 'Quién ayuda'] },
      { titulo: 'El llavero', icono: 'Package', nodos: ['Pocos aparatos distintos', 'Misma forma de aspirar', 'Devolver los vacíos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Todas abren, si es la suya',
      parrafos: [
        'Le ofreces una silla. Mientras recoges la cápsula, le preguntas por su oficio. «¿Cuál es la mejor llave del mundo?». Se le iluminan los ojos. «Esa es una pregunta de cliente. La mejor llave es la que abre esa puerta».',
        'Con los inhaladores pasa lo mismo. **Si se usan bien, los resultados no cambian de una familia a otra** [1]. Lo que cambia es lo que cada una pide a cambio.',
        'El aerosol pide sincronía. Dispara en una décima de segundo, y en ese instante la persona debe estar empezando a aspirar, despacio. La niebla suave pide menos afán: su nube dura más de un segundo. El polvo seco no pide sincronía, porque nada sale hasta que alguien aspira. En cambio pide **fuerza**. El polvo viene apelmazado y es esa aspiración la que lo separa y lo levanta [1].',
        'Hay detalles de cada llave. El de cápsulas obliga a cargar una por una, y a veces la gente se las traga. El de depósito sufre con la humedad. El de tira de burbujas se mantiene horizontal después de cargarlo. La niebla suave se prepara de nuevo si pasó más de tres semanas sin uso [1]. No son caprichos del folleto. Son las muescas de la llave.',
      ],
    },
    {
      titulo: 'La fuerza que nadie midió',
      parrafos: [
        '¿Cómo saber si a alguien le alcanza la fuerza? Mirarlo ayuda, pero engaña. En un estudio con más de mil trescientas personas con EPOC de seis países, todas usaban polvo seco y todas aspiraron por un medidor. **Siete de cada diez lograban el flujo que su aparato necesitaba** [2].',
        'Quedan tres, y no son iguales. Más o menos la mitad de ellas tenía la fuerza y no la usaba. Con enseñanza se arregla. La otra mitad no la tenía. Ahí no hay clase que valga: **es la llave equivocada** [2].',
        'Ahora el dato incómodo. Algunos evaluadores vieron videos de personas que, a simple vista, aspiraban bien. A una de cada cuatro el medidor le encontró un flujo insuficiente [2]. El ojo entrenado también se equivoca.',
        'Y la fuerza cambia. En un hospital midieron a personas que ingresaban por una crisis de EPOC. Entre las que usaban polvo seco, tres de cada diez no alcanzaban el flujo al llegar. Al irse eran menos de dos [3]. Piensa en Cifuentes. Le entregaron un aparato de fuerza justo el día en que menos fuerza tenía.',
        'Hay una pista que no necesita medidor. Quien deja el inhalador a propósito tiene casi el doble de probabilidad de no lograr el flujo [2]. A lo mejor lo abandonó porque nunca le hizo nada. Cuando alguien diga «eso no me sirve», créele lo suficiente para revisar.',
      ],
    },
    {
      titulo: 'Manos, memoria y agua',
      parrafos: [
        'Él te pone las manos sobre la vitrina. Los nudillos parecen nueces. «Con estas abrí media Armenia», dice.',
        'La fuerza del pulmón es solo una muesca. Cuentan también las manos, la vista, la coordinación y la memoria [1]. Al revisar catorce estudios, la técnica empeoraba con los años, con aerosoles y con polvos [4]. Eso no significa que la edad prohíba un aparato. Significa que a los setenta y uno se mira con más calma.',
        'Tres preguntas alcanzan. ¿Puede cargarlo? Que lo cargue frente a ti, él y no la hija. ¿Puede disparar y aspirar a la vez? Si no, el aerosol lleva cámara. ¿Puede recordar los pasos mañana? Pídele que te los explique, y sabrás.',
        'Después viene la casa. ¿Dónde lo va a guardar? Un depósito de polvo en un baño con vapor es mala idea. ¿Hay quién ayude? ¿Hay para pagarlo si la entrega se demora? La mejor llave guardada en un cajón de la EPS no abre nada.',
        'Los niños pequeños tampoco pueden con el polvo seco. Usan aerosol con cámara, y con mascarilla cuando todavía no sellan los labios [1].',
      ],
    },
    {
      titulo: '«¿Y no sería mejor la maquinita?»',
      parrafos: [
        'La hija, que estaba callada, pregunta por el nebulizador. En el hospital le pusieron uno y salió aliviado. Es una pregunta justa y casi todas las familias la hacen.',
        'En el asma, treinta y nueve ensayos compararon el nebulizador con el aerosol y su cámara durante una crisis. **La maquinita no evitó más hospitalizaciones.** Los niños que usaron cámara, de hecho, pasaron media hora menos en urgencias y temblaron menos [5].',
        'En la EPOC sabemos menos. Los ensayos juntos suman apenas doscientas cincuenta personas. En lo principal no hubo una diferencia clara. En otra medida, el nebulizador abrió un poco más el pulmón, unos ochenta mililitros [6]. Los autores no se atreven a recomendar uno sobre otro. Tú tampoco tienes que hacerlo.',
        'Lo que sí le puedes decir a la hija es esto. El alivio que vio venía del medicamento, no del ruido. La máquina tiene sentido cuando alguien no logra usar nada más, y esa decisión se toma con quien lo trata. Hay que limpiarla, necesita corriente y toma más tiempo.',
      ],
    },
    {
      titulo: 'El llavero más corto posible',
      parrafos: [
        'Cifuentes saca del bolsillo otros dos inhaladores. Un aerosol de salbutamol y un disco de polvo que le dieron en marzo. Con el de las cápsulas son tres, y cada uno se aspira de una forma. «Un llavero así confunde a cualquiera», admite.',
        'Por eso se busca juntar medicamentos en un solo aparato cuando se puede. Y si hacen falta dos, **que se aspiren igual**. A las personas con aparatos parecidos les va mejor que a las que mezclan técnicas opuestas [1]. Un cambio silencioso, por precio o por falta de existencias, también enreda. Quien recibe un aparato distinto recibe una clase nueva.',
        'Queda el planeta. El gas de los aerosoles calienta la atmósfera, y los otros dos tipos no lo llevan. La diferencia es enorme, de cien a doscientas veces [1]. ¿Entonces se cambian todos los aerosoles? No. GINA pone esa razón al final de la fila: entra cuando ya hay más de un inhalador que le sirve a la persona [7]. Un asma mal controlada, con ambulancias y hospital, contamina ocho veces más que una bien controlada [1].',
        'Lo que puedes hacer desde hoy es recibir los vacíos y no dejar que terminen en la basura de la cocina.',
      ],
    },
    {
      titulo: 'La puerta de Cifuentes',
      parrafos: [
        'Tienes un medidor en el cajón. Lo ajustas a la resistencia del aparato de cápsulas y le pides que bote el aire y aspire con todo. No llega al mínimo. Repite. Tampoco.',
        'Ya son tres razones: no puede cargarlo, no puede levantar el polvo y tiene el llavero lleno. Con eso llamas al neumólogo. No dices «este no me gusta». Dices: «Se le cae la cápsula, su flujo no alcanza para este dispositivo y ya usa otros dos con técnicas distintas. ¿Habrá la misma combinación en aerosol con cámara o en niebla suave?». Él agradece el dato. En la sala nadie lo vio cargar una cápsula.',
        'La fórmula cambia esa tarde. Mismos medicamentos, aerosol con cámara, y el salbutamol sigue en aerosol: **dos frascos, una sola manera de aspirar**. Con la hija ensayan un truco para la artritis. La cámara se apoya en la mesa y el frasco se oprime con las dos manos.',
        'Le pides que lo haga completo. Lo logra a la segunda. Y le das cita en dos semanas, para medirlo otra vez, porque la fuerza que se fue con la crisis suele volver, y los hábitos del aparato viejo también [1,3].',
        'En la puerta se detiene y levanta la cámara, transparente y gorda, como quien examina una pieza rara. «Fea la llave», dictamina. «Pero abre».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Lo que pide cada familia',
      alt: 'Tabla con tres familias de inhaladores: cómo se aspira cada una, qué le exige a la persona y con qué cuidarse.',
      columnas: ['Familia', 'Cómo se aspira', 'Qué exige', 'Con qué cuidarse'],
      filas: [
        ['Aerosol presurizado', 'Lento, de 3 a 5 segundos', 'Agitar y coordinar, o usar cámara', 'Algunos no traen contador'],
        ['Niebla suave', 'Lento, de 3 a 5 segundos', 'Fuerza para girar y cargar', 'Prepararlo si pasó más de 21 días sin uso'],
        ['Polvo en cápsulas', 'Fuerte y hondo, de 2 a 3 segundos', 'Dedos firmes y buen flujo', 'Que no se trague la cápsula'],
        ['Polvo en tira o depósito', 'Fuerte y hondo, de 2 a 3 segundos', 'Buen flujo', 'No soplar adentro; humedad'],
      ],
      nota: 'Antes de aspirar, siempre se bota el aire lejos del aparato. La fuerza para girar el de niebla suave es una observación práctica.',
      fuente: 'Elaborada con Rigby, 2024 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'EPOC con polvo seco: ¿alcanza la fuerza?',
      alt: 'Gráfico de barras de 1.389 personas con EPOC: 71 % logra el flujo y lo usa, 16 % puede y no lo hace, 13 % no puede.',
      eje: 'Porcentaje de 1.389 personas estables',
      barras: [
        { etiqueta: 'Puede y lo hace', valor: 71, rotulo: '71 %', tono: 'bien' },
        { etiqueta: 'Puede y no lo hace: enseñar', valor: 16, rotulo: '16 %', tono: 'alerta' },
        { etiqueta: 'No puede: cambiar de aparato', valor: 13, rotulo: '13 %', tono: 'alto' },
      ],
      nota: 'Seis países, edad promedio 69 años, sin crisis en las seis semanas anteriores. Al simular una crisis, los que no podrían pasaron de 13 % a 34 %.',
      fuente: 'Leving et al., 2022, estudio PIFotal [2].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Cuatro preguntas antes de escoger',
      alt: 'Flujo de cuatro preguntas para escoger un inhalador: si puede cargarlo, si aspira con fuerza, si coordina y si ya usa otro aparato.',
      preguntas: [
        { pregunta: '¿Puede cargarlo con sus propias manos?', respuestas: [
          { cuando: 'No', hacer: 'Busca uno sin cápsulas ni giros, o alguien que lo cargue a diario.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Mira la fuerza con que aspira.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Aspira con fuerza suficiente para un polvo?', respuestas: [
          { cuando: 'No, o está saliendo de una crisis', hacer: 'Piensa en aerosol con cámara o en niebla suave.', tono: 'alerta' },
          { cuando: 'Sí, y se midió o se probó', hacer: 'El polvo seco es una opción.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Coordina el disparo con la aspiración?', respuestas: [
          { cuando: 'No', hacer: 'El aerosol va siempre con cámara.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'El aerosol es una opción. La cámara sigue ayudando.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Ya usa otro inhalador?', respuestas: [
          { cuando: 'Sí', hacer: 'Busca uno que se aspire igual, o uno que los junte.', tono: 'normal' },
          { cuando: 'No', hacer: 'Entre los que le sirven, decide con ella: costo, entrega, gusto y ambiente.', tono: 'bien' },
        ] },
      ],
      nota: 'La farmacia lleva las respuestas a quien formula. El cambio se acuerda, no se hace en silencio.',
      fuente: 'Elaborado con las referencias [1] y [2].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato', dato: '1 de cada 4', titulo: 'Parecía bien, y no alcanzaba',
      texto: 'Entre quienes aspiraban bien a la vista de los evaluadores, una de cada cuatro personas no lograba el flujo que su aparato necesitaba [2]. Si hay medidor, se usa. Si no lo hay, un «no me hace nada» merece una revisión.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una mujer aspira lento y suave su inhalador de polvo seco. ¿Qué va a pasar?',
      opciones: [
        { texto: 'El polvo llegará más hondo, porque la aspiración lenta siempre es la mejor', correcta: false, retro: 'Lento es para el aerosol y la niebla suave. El polvo necesita fuerza.' },
        { texto: 'El polvo quedará mal separado y llegará menos al pulmón', correcta: true, retro: 'Correcto. En estos aparatos la fuerza la pone la persona. Sin ella, el polvo queda en grumos.' },
        { texto: 'El aparato no dejará salir nada hasta que ella aspire fuerte', correcta: false, retro: 'Puede salir algo, y esa es la trampa: ella siente el sabor y cree que le llegó.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre tiene la fuerza, y aun así aspira flojo. ¿Qué se hace primero?',
      opciones: [
        { texto: 'Enseñarle y volver a medir', correcta: true, retro: 'Eso es. Puede y no lo hace: es un asunto de enseñanza. Si no mejora, se piensa en otro aparato.' },
        { texto: 'Pedir un nebulizador', correcta: false, retro: 'Es un salto muy grande para algo que quizá se resuelve en cinco minutos.' },
        { texto: 'Duplicar las inhalaciones', correcta: false, retro: 'Dos veces mal aspirado no es bien aspirado. Además, eso cambia la dosis formulada.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una mamá pide nebulizador para las crisis de asma de su hijo de cinco años. ¿Qué dice la evidencia?',
      opciones: [
        { texto: 'Que el nebulizador evita más hospitalizaciones en los niños', correcta: false, retro: 'No se vio esa diferencia en los ensayos.' },
        { texto: 'Que con la cámara tiembla más y demora más en urgencias', correcta: false, retro: 'Fue al revés: menos temblor y media hora menos.' },
        { texto: 'Que el aerosol con cámara funciona al menos igual de bien', correcta: true, retro: 'Correcto. Y se lleva en un bolso. Una crisis que no cede necesita urgencias, con cualquiera de los dos.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Repasa lo que va dentro del aparato',
      texto: 'Abre la ficha del salbutamol y compara sus presentaciones para inhalar: el aerosol y la solución para nebulizar.',
      boton: 'Ver salbutamol', ruta: '/vademecum/salbutamol',
    },
    {
      titulo: 'Escoge un aparato para alguien más',
      texto: 'Entra al caso de EPOC. Haz las cuatro preguntas de esta clase antes de aceptar el dispositivo que propone la fórmula.',
      boton: 'Ir al caso de EPOC', ruta: '/casos-clinicos/epoc',
    },
  ],
  ejemploResuelto: {
    titulo: 'Un buzo y su maleta mojada',
    enunciado: 'Un instructor de buceo de 33 años en Taganga tiene asma leve. Le formularon budesonida con formoterol en polvo seco de depósito, a demanda. Aspira fuerte y bien. Lo lleva en la maleta mojada del equipo. El contador va en la mitad y dice que «ya no le sabe a nada».',
    pasos: [
      { titulo: 'Manos', accion: 'Lo carga sin problema frente a ti.', porque: 'La primera barrera está superada. Se sigue.' },
      { titulo: 'Fuerza', accion: 'Mides su flujo con la resistencia de ese aparato: de sobra.', porque: 'La familia le sirve. El problema no es de llave.' },
      { titulo: 'Casa', accion: 'Preguntas dónde lo guarda. Maleta húmeda, tapa a medio cerrar.', porque: 'Los de depósito son más sensibles a la humedad que otros polvos [1]. El polvo pudo apelmazarse.' },
      { titulo: 'Decide lo sencillo', accion: 'Aparato nuevo, en una bolsa seca con cierre, y la tapa cerrada hasta que suene.', porque: 'Antes de cambiar de familia se corrige lo que se puede. El sabor no sirve para saber si hay dosis; el contador sí.' },
      { titulo: 'Deja una salida', accion: 'Si vuelve a mojarse, propones a quien formula una presentación que tolere mejor su vida.', porque: 'La mejor llave es la que aguanta el bolsillo de su dueño.' },
    ],
    conclusion: 'Cifuentes tenía la llave equivocada. El buzo tenía la correcta, oxidada.',
  },
  practica: {
    titulo: 'Tres personas, un estante', objetivo: [1, 2, 4],
    enunciado: 'Te piden opinión sobre tres fórmulas. Nieves, 82 años, EPOC, fuerza en las manos, flujo muy bajo, vive sola: polvo seco en depósito. Darío, 27 años, asma, sin problemas para aspirar, mecánico de aviones y despistado: aerosol sin cámara y, además, un disco de polvo. Samuel, 3 años, asma: polvo seco en cápsulas.',
    preguntas: [
      '¿Qué falla en cada fórmula?',
      '¿Qué propondrías a quien formula en cada caso?',
      '¿Cuál de las tres no puede salir hoy de la farmacia sin una llamada?',
    ],
    pistas: [
      'Con Nieves, mira la fuerza. Con Darío, el llavero. Con Samuel, la edad.',
      'Un niño de tres años no aspira fuerte y hondo cuando se le pide.',
      'Pregúntate quién se iría sin recibir nada de medicamento.',
    ],
    solucion: [
      'A Nieves no le alcanza el flujo para un polvo. A Darío le dieron dos aparatos que se aspiran al revés uno del otro. A Samuel le dieron uno que no puede usar.',
      'Nieves: la misma combinación en aerosol con cámara o en niebla suave, según lo que pueda cargar. Darío: juntar el tratamiento en un aparato, o dos que se aspiren igual. Samuel: aerosol con cámara, y con mascarilla si no sella los labios.',
      'La de Samuel. Con cápsulas no recibiría nada y puede estar con síntomas. La de Nieves también se resuelve hoy, porque su flujo no alcanza. Darío puede empezar, bien enseñado, mientras se simplifica.',
      'En los tres casos llevas un dato y una propuesta. La fórmula la cambia quien la firmó.',
    ],
  },
  caso: {
    titulo: 'Se agotó el de siempre', objetivo: 4,
    contexto: 'Una costurera de 58 años lleva cuatro años con un aerosol y cámara, bien controlada. No hay existencias. El sistema propone entregar los mismos medicamentos en un disco de polvo seco, autorizado por su médico esta mañana. Ella tiene prisa.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Se lo entregas con el folleto, porque los medicamentos son los mismos y ya está autorizado', correcta: false, retro: 'Lleva cuatro años aspirando lento. Si aspira así el polvo, le llegará poco, y nadie se lo advirtió.' },
      { texto: 'Le pides que espere una semana a que llegue el aerosol que ya sabe usar', correcta: false, retro: 'Una semana sin tratamiento es peor que un aparato nuevo bien enseñado.' },
      { texto: 'Le muestras la nueva forma de aspirar, ella la repite, y la citas en dos semanas', correcta: true, retro: 'Correcto. Cinco minutos ahora evitan una crisis después. Si no logra la fuerza, se vuelve a llamar.' },
    ],
  },
  errores: [
    { error: 'Escoger el aparato por el medicamento que trae.', correccion: 'Primero se mira qué puede cargar, aspirar y recordar la persona. Muchas veces el mismo medicamento existe en otra familia.' },
    { error: 'Creer que quien aspira con ganas aspira suficiente.', correccion: 'Una de cada cuatro personas parecía hacerlo bien y no alcanzaba el flujo [2].' },
    { error: 'Decir que el nebulizador es más fuerte.', correccion: 'En las crisis de asma no evitó más hospitalizaciones que el aerosol con cámara [5]. En la EPOC los datos son pocos [6].' },
    { error: 'Cambiar a polvo seco solo por el ambiente.', correccion: 'Esa razón pesa cuando hay más de un aparato que le sirve a la persona [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué exige un aerosol y qué exige un polvo seco?', respuesta: 'El aerosol exige coordinar y aspirar lento. El polvo exige aspirar fuerte y hondo.' },
    { objetivo: 2, pregunta: 'Sin medidor de flujo, ¿qué pista hace sospechar que la fuerza no alcanza?', respuesta: 'Que la persona lo haya dejado a propósito porque «no le hacía nada».' },
    { objetivo: 2, pregunta: '¿Por qué hay que revisar el aparato al salir de una crisis de EPOC?', respuesta: 'Porque la fuerza para aspirar baja durante la crisis y el polvo puede no llegar. Después suele recuperarse.' },
    { objetivo: 3, pregunta: '¿Qué ventaja mostró la cámara frente al nebulizador en niños con crisis de asma?', respuesta: 'Media hora menos en urgencias y menos temblor, sin más hospitalizaciones.' },
    { objetivo: 4, pregunta: 'Alguien necesita dos inhaladores. ¿Qué conviene buscar?', respuesta: 'Que se aspiren de la misma manera, o que un solo aparato junte los medicamentos.' },
  ],
  resumen: [
    'Bien usadas, las familias de inhaladores dan resultados parecidos. La diferencia es lo que cada una le pide a la persona.',
    'El polvo seco necesita fuerza. En la EPOC, a una parte de las personas no le alcanza, y menos durante una crisis.',
    'Manos, coordinación, memoria, humedad y costo pesan tanto como el medicamento.',
    'El nebulizador no supera al aerosol con cámara en las crisis de asma; en la EPOC los datos son escasos.',
    'Pocos aparatos y que se aspiren igual. Cada cambio de aparato es una enseñanza nueva.',
  ],
  referencias: [RIGBY, LEVING, GONZALEZ, BARBARA, CATES, NEBU_EPOC, GINA],
  keywords: ['tipos de inhaladores', 'pMDI', 'inhalador de polvo seco', 'inhalador de niebla suave', 'flujo inspiratorio', 'nebulizador o cámara espaciadora', 'selección del dispositivo de inhalación', 'inhaladores en adultos mayores'],
};
