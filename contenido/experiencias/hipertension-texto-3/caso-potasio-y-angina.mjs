/**
 * El caso de Eufrosina es ficticio, construido para estudiar. También los del ejemplo, la práctica y el caso corto.
 *
 * Fuentes abiertas el 22 y 23-dic-2026 desde PubMed y PubMed Central.
 * Texto completo: Kardalas 2018 (potasio bajo), Schell 2019 (caso de la foto), Alshammeri 2026 (enfermedad coronaria), Duarte 2024 (CPIC),
 *   Brie 2026, Cameron 2025 (qué dice AHA/ACC 2025), Minutolo 2026 y Khadka 2024.
 * Solo resumen: Salpeter 2005, BLOCK COPD, Egstrup 1988, Miller 1975, Maideen 2022 y Musini 2014.
 *
 * Los exámenes, las fechas y la evolución de Eufrosina son inventados y coherentes entre sí. El déficit de potasio es una cuenta
 *   aproximada: por cada punto que baja faltan entre 200 y 400 mEq. La fuente advierte que puede fallar en los dos sentidos.
 */
import { kardalas, minutolo, tiazidas, saudi, salpeter, cpic, khadka, maideen, block, miller, egstrup, cameron, brie } from './fuentes.mjs';

export default {
  titulo: 'Caso: hipopotasemia por tiazida y elección de betabloqueador en una paciente con angina',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Con esta clase cerramos la unidad tres, y la cerramos cargando flores. Subiremos una loma de Santa Elena con una silleta llena de flores en la espalda. A mitad de camino, algo va a apretar.' },
  objetivo: 'El objetivo de esta clase es que puedas armar un caso completo: encontrar las causas de un potasio bajo, decidir qué tan urgente es, y defender qué betabloqueador le conviene a una persona que tiene angina, EPOC y una bolsa llena de pistas.',
  gancho: {
    titulo: 'La loma de siempre',
    texto: 'Eufrosina cultiva flores en Santa Elena, en las montañas de Medellín. Tiene sesenta y cuatro años y desfila con silleta desde los quince. «Este año no llego», te dice. «Me dan calambres en las piernas y, cuando subo la loma, se me aprieta aquí». Pone el puño cerrado en el centro del pecho. «Paro, respiro, y a los tres minutos se quita». Sobre el mostrador deja una bolsa de tela con todo lo que toma y un examen de ayer que nadie le ha leído. En la mitad de la hoja hay un número con asterisco. Potasio: 2,9.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/casos-clinicos.webp', ancho: 1920, alto: 815,
      alt: 'Dos personas con bata blanca revisan juntas una hoja sobre una tabla.',
      pie: 'Un caso así no se resuelve en soledad. Tu parte es que quien decide reciba todo lo que había en la bolsa.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/electro-con-potasio-muy-bajo-por-tiazida.webp', ancho: 534, alto: 269, credito: { fuente: 'Schell E, Pathman J, Pescatore R, et al. Clin Pract Cases Emerg Med. 2019;3(3):211–4, figura 1', url: 'https://doi.org/10.5811/cpcem.2019.3.42062', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Electrocardiograma sobre papel cuadriculado. Una flecha roja señala un segmento hundido y una azul el sitio donde casi no hay onda T.',
      pie: 'Mujer de 53 años que se subió por su cuenta la hidroclorotiazida y además tomaba bastante alcohol. Llegó sin poder mover bien las piernas y con el potasio en 1,8. Las flechas muestran lo que ese potasio le hace al trazo. Se recuperó al reponer potasio y magnesio.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/coronaria-casi-cerrada.webp', ancho: 547, alto: 526, credito: { fuente: 'Pallangyo P, Bhalia S, Longopa G, et al. J Investig Med High Impact Case Rep. 2020;8:2324709620918552, figura 3', url: 'https://doi.org/10.1177/2324709620918552', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitó el borde con texto del equipo. Se convirtió a formato web.' },
      alt: 'Radiografía de las arterias del corazón con contraste oscuro. Una flecha roja gruesa apunta a un tramo donde la arteria casi desaparece.',
      pie: 'La flecha señala una arteria del corazón cerrada en más del 95 %. Es de una mujer de 30 años, mucho más joven que Eufrosina. A la derecha y a la izquierda la sangre pasa; ahí, apenas un hilo. En el esfuerzo, un hilo no alcanza.',
    },
  ],
  activacion: [
    {
      pregunta: 'Un dolor que aparece al subir y se quita al parar, ¿en qué te hace pensar?',
      respuesta: 'En angina de esfuerzo. El corazón pide más oxígeno del que le llega, y al descansar la cuenta vuelve a cuadrar. Hay que estudiarlo pronto.',
    },
    {
      pregunta: 'De la unidad que termina: ¿qué dos familias de medicamentos crees que van a cruzarse en este caso?',
      respuesta: 'Una tiazida, que puede explicar el potasio y los calambres, y un betabloqueador, que serviría para la angina y la presión.',
    },
  ],
  objetivos: [
    'Encontrar las causas que se suman detrás de un potasio bajo.',
    'Decidir la urgencia de un potasio bajo según el número y la persona.',
    'Argumentar qué betabloqueador conviene en alguien con angina y EPOC.',
    'Proponer un seguimiento con fechas y señales de alarma.',
  ],
  conceptos: [
    { icono: 'Gauge', termino: 'Hipopotasemia', definicion: 'Potasio por debajo de 3,5. Entre 2,5 y 2,9 es moderada, y por debajo de 2,5, grave [1].' },
    { icono: 'Activity', termino: 'Angina de esfuerzo', definicion: 'Opresión en el pecho que sale con el esfuerzo y se quita con el reposo en pocos minutos.' },
    { icono: 'Scale', termino: 'Oferta y demanda', definicion: 'El oxígeno que le llega al corazón y el que gasta. La angina aparece cuando la segunda gana.' },
    { icono: 'Network', termino: 'Causas sumadas', definicion: 'Varias cosas pequeñas que empujan hacia el mismo lado. Ninguna sola explicaría el resultado.' },
  ],
  mapa: {
    centro: 'Eufrosina',
    ramas: [
      { titulo: 'Potasio 2,9', icono: 'Gauge', nodos: ['Tiazida al doble', 'Té laxante', 'Salbutamol de más'] },
      { titulo: 'Por qué hoy', icono: 'AlertTriangle', nodos: ['Menos de 3', 'Con síntomas', 'Corazón con angina'] },
      { titulo: 'Betabloqueador', icono: 'Activity', nodos: ['Selectivo, por la EPOC', 'Que no dependa del riñón'] },
      { titulo: 'Después', icono: 'CalendarClock', nodos: ['Potasio con fecha', 'Buscar aldosteronismo', 'No cortar de golpe'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que había en la bolsa',
      parrafos: [
        'Una silleta se arma por capas. Primero la estructura, luego la base, luego las flores. Si algo se tuerce, no miras las flores: buscas en la base. Con Eufrosina haces lo mismo.',
        'Sacas las cajas una por una. **Hidroclorotiazida de 50 miligramos**. Hasta hace siete semanas era de 25; se la doblaron porque la presión seguía alta. **Amlodipino de 10**. Un inhalador de **salbutamol** casi vacío. Tiene EPOC, y nunca fumó: cocinó cuarenta años con leña. «¿Cada cuánto lo usa?». «Seis, ocho veces al día. Más desde que me canso».',
        'En el fondo aparece una bolsita sin marca. «Es un té para el estreñimiento. Me lo tomo todas las noches. ¿Eso cuenta?». Cuenta, y mucho. Los laxantes están en la lista de causas de un potasio bajo [1], y casi nadie los menciona porque no vienen en una fórmula.',
        'Le tomas la presión: 152 sobre 86. El pulso, 92. En el examen, además del potasio de 2,9, la creatinina marca una filtración de 41. En marzo era de 58.',
      ],
    },
    {
      titulo: 'Tres manos halando',
      parrafos: [
        '¿Quién bajó el potasio? La tentación es señalar la tiazida y cerrar el caso. Es la sospechosa principal: a más dosis, más potasio se pierde [2]. Doblarla ayuda poco a la presión. En los ensayos, la hidroclorotiazida sí baja un poco más con cada aumento [3], pero el potasio paga la cuenta.',
        'Falta mirar las otras manos. El **té laxante** saca potasio por el intestino. Y el **salbutamol**, usado así de seguido, no lo saca del cuerpo: lo esconde dentro de las células [1]. Tres empujones suaves en la misma dirección terminan en 2,9.',
        'Hay un cuarto dato que casi siempre se queda fuera: el **magnesio**. En más de la mitad de los casos importantes también está bajo, y mientras no se corrija, el potasio no sube por más que se reponga [1]. Es como llenar un balde con un hueco.',
        '¿Cuánto le falta? Por cada punto que baja el potasio, el cuerpo ha perdido entre 200 y 400 miliequivalentes, más o menos [1]. El de ella era de 4,1 en marzo, así que le faltarían entre 240 y 480. Es una cuenta gruesa, porque una parte solo está escondida. Aun así, ya entiendes por qué el banano no es el tratamiento.',
      ],
    },
    {
      titulo: 'Por qué no puede esperar al lunes',
      parrafos: [
        'Un potasio de 2,9 es moderado según la tabla. En una persona sana y sin síntomas, a veces se maneja con tabletas y control cercano [1]. Pero la tabla no conoce a Eufrosina.',
        'Ella tiene calambres. Tiene un dolor que huele a angina. Usa un broncodilatador que acelera el corazón. Con poco potasio, el corazón se vuelve irritable y puede entrar en una **arritmia** [1]. Un corazón al que le falta oxígeno la aguanta peor. Son dos riesgos en la misma persona.',
        'Le haces tres preguntas. ¿El dolor ha salido en reposo o de noche? No. ¿Le dura más que antes? No. ¿Se ha desmayado? No. Si alguna fuera sí, llamas a la ambulancia. Con los tres no, igual **va hoy a urgencias**. Necesita un electrocardiograma, magnesio, y que alguien le mire el corazón.',
        'No le vendes potasio ni le dices «suspenda la pastilla y ya». Escribes la hoja de siempre: los cuatro productos, la dosis que se dobló y cuándo, los exámenes de marzo y los de ayer. Al final agregas una línea: «Dolor en el pecho al esfuerzo desde hace dos meses. Sin estudiar».',
      ],
    },
    {
      titulo: 'Qué betabloqueador para esta loma',
      parrafos: [
        'La dejaron tres días. El electrocardiograma mostró las ondas aplanadas por el potasio. No era un infarto. El magnesio también estaba bajo, y repusieron los dos. Le quitaron la hidroclorotiazida. Con el potasio ya corregido, una prueba de esfuerzo confirmó la angina. Ahora sí, la segunda pregunta del caso.',
        'Con angina, un betabloqueador es de primera línea y se puede combinar con el amlodipino que ya toma [4]. El corazón late más despacio, gasta menos y cada latido alcanza a alimentarse mejor. Le baja además la presión. Una sola tableta para dos problemas.',
        '¿Cuál? Ella tiene EPOC, así que se busca uno **selectivo**. Con esos, los estudios no vieron que los bronquios se cerraran ni que el salbutamol dejara de servir [5]. El propranolol y el carvedilol bloquean también los bronquios [6] y salen de la lista.',
        'Quedan tres. El **atenolol** se va por el riñón [7], y el de ella acaba de pasar un mal rato. El **metoprolol** sirve, si es succinato y si nadie le agrega un medicamento que lo frene. El **bisoprolol** es selectivo, se toma una vez al día y tiene pocos choques [8]. El equipo escogió ese, en dosis baja.',
        'Un detalle honesto. En personas con EPOC que no tenían una razón del corazón para usarlo, el metoprolol aumentó las hospitalizaciones [9]. Eufrosina sí tiene la razón. Esa diferencia es la que sostiene la decisión, y por eso se le advierte: si se ahoga más, avisa.',
      ],
    },
    {
      titulo: 'Lo que se escribe con fecha',
      parrafos: [
        'Al salir le cambiaron el esquema: bisoprolol, amlodipino y losartán. El losartán ayuda a conservar potasio. El inhalador también cambió. Usarlo ocho veces al día significaba que la EPOC estaba mal controlada, y le dejaron uno de mantenimiento.',
        'A ti te toca que el plan no se pierda. **Potasio, magnesio y creatinina a la semana** y otra vez al mes. Pulso en cada visita, contado un minuto. Y dos frases que ella repite de memoria. La primera: «Este no lo dejo de un día para otro». Cortarlo de golpe puede desatar la angina [10,11]. La segunda: «Si el dolor sale quieta o no se quita, urgencias».',
        'Queda una pregunta sin cerrar. ¿Y si su cuerpo fabrica aldosterona de más? La guía estadounidense de 2025 pide buscarlo cuando el potasio baja, aunque sea con un diurético [12]. El examen se hace con el potasio ya corregido. Y quien lo lea debe saber que toma un betabloqueador, porque puede hacer que parezca positivo sin serlo [13].',
      ],
    },
    {
      titulo: 'Arriba de la loma',
      parrafos: [
        'A la semana, el potasio estaba en 3,8. Al mes, en 4,2, con la filtración de vuelta en 57. La aldosterona salió normal. El té se fue de la cocina; el estreñimiento se arregló con agua, fibra y una consulta que nunca había pedido.',
        'Dos meses después te contó cómo iba. Presión de 128 sobre 76. Pulso de 61. Los calambres desaparecieron en la primera semana. El dolor en la loma salía apenas de vez en cuando, y ya tenía cita con cardiología. Si el betabloqueador y el amlodipino no alcanzan, hay una segunda línea: nitratos de acción larga, ranolazina y otros [4]. Eso lo decide quien la lleva, con la prueba de esfuerzo en la mano.',
        'En agosto no cargó la silleta grande. La cardióloga le dijo que todavía no, y ella hizo una pequeña para su nieta. Un sábado bajó al pueblo y te dejó en el mostrador un atado de siemprevivas. «Las que más aguantan», dijo. «No necesitan casi nada. Solo que uno esté pendiente».',
        'De eso se trató la unidad entera. Diuréticos, betabloqueadores y todos los demás hacen su trabajo. **Alguien tiene que estar pendiente.**',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1, titulo: 'Siete semanas en orden',
      alt: 'Línea de tiempo del caso: en marzo potasio de 4,1; hace dos meses aparece el dolor al subir; hace siete semanas se dobla la hidroclorotiazida; luego más salbutamol y calambres; ayer potasio de 2,9.',
      hitos: [
        { cuando: 'Marzo', titulo: 'Todo en orden', texto: 'Potasio de 4,1 y filtración de 58. Hidroclorotiazida de 25 mg.', tono: 'bien' },
        { cuando: 'Hace dos meses', titulo: 'Primer dolor', texto: 'Al subir la loma. No se lo cuenta a nadie.', tono: 'alerta' },
        { cuando: 'Hace siete semanas', titulo: 'Se dobla la dosis', texto: 'Pasa a 50 mg. Nadie pide un examen de control.', tono: 'alerta' },
        { cuando: 'Hace tres semanas', titulo: 'Más inhalador', texto: 'Seis a ocho veces al día. Empiezan los calambres.', tono: 'alerta' },
        { cuando: 'Ayer', titulo: 'Potasio de 2,9', texto: 'Filtración de 41.', tono: 'alto' },
      ],
      nota: 'Caso ficticio. El examen que faltó fue el de las tres o cuatro semanas después de doblar la dosis.',
    },
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Quién se llevó el potasio',
      alt: 'Esquema con las causas que se sumaron: la hidroclorotiazida lo saca por la orina, el té laxante por el intestino, el salbutamol lo esconde en las células y el magnesio bajo impide recuperarlo.',
      origen: 'Potasio de 4,1 en marzo',
      nodos: [
        { icono: 'Droplets', titulo: 'Por la orina', efecto: 'Tiazida de 50 mg', texto: 'Doble dosis, más pérdida.', tono: 'alto' },
        { icono: 'Route', titulo: 'Por el intestino', efecto: 'Té laxante', texto: 'Todas las noches y sin contarlo.', tono: 'alerta' },
        { icono: 'Wind', titulo: 'Se esconde', efecto: 'Salbutamol', texto: 'Pasa de la sangre a las células.', tono: 'alerta' },
        { icono: 'FlaskConical', titulo: 'No se recupera', efecto: 'Magnesio bajo', texto: 'Sin él, reponer potasio no rinde.', tono: 'alerta' },
      ],
      resultado: 'Potasio de 2,9. Quitar una sola causa habría dejado las otras trabajando.',
      fuente: 'Elaborado con las referencias [1,2].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: 'Potasio bajo: ¿hoy o mañana?',
      alt: 'Flujo para decidir la urgencia de un potasio bajo: síntomas graves, valor, enfermedad del corazón o digoxina, y magnesio.',
      preguntas: [
        { pregunta: '¿Debilidad fuerte, desmayo, palpitaciones o dolor en el pecho ahora?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ya, cualquiera que sea el número.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mira el valor.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Menos de 2,5?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias. Se repone por vena y con monitor.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mira a la persona.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Tiene angina, corazón enfermo o toma digoxina?', respuestas: [
          { cuando: 'Sí, y está por debajo de 3', hacer: 'Urgencias hoy. Es el caso de Eufrosina.', tono: 'alto' },
          { cuando: 'Sí, entre 3 y 3,4', hacer: 'Llama hoy a quien formula.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Informa hoy, pregunta por el magnesio y acuerda el control.', tono: 'alerta' },
        ] },
      ],
      nota: 'La rapidez propuesta para quien tiene angina es una decisión prudente de esta clase. Los rangos salen de la fuente.',
      fuente: 'Rangos de la referencia [1].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Cinco candidatos para ella',
      alt: 'Tabla que evalúa atenolol, metoprolol, bisoprolol, carvedilol y propranolol en una mujer con angina, EPOC y función renal que bajó hace poco.',
      columnas: ['Fármaco', 'A favor', 'En contra, en ella', '¿Va?'],
      filas: [
        ['Bisoprolol', 'Selectivo, una vez al día', 'Vigilar pulso y ahogo', 'Sí'],
        ['Metoprolol succinato', 'Selectivo', 'Choca con fluoxetina y paroxetina', 'Alternativa'],
        ['Atenolol', 'Selectivo', 'Sale por el riñón', 'Mejor no'],
        ['Carvedilol', 'También abre los vasos', 'Bloquea los bronquios', 'No'],
        ['Propranolol', 'Muy conocido', 'Bloquea los bronquios', 'No'],
      ],
      nota: 'Es el razonamiento para este caso. En otra persona, la lista puede quedar en otro orden.',
      fuente: 'Elaborada con las referencias [5,6,7,8].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'recuerda', titulo: 'Tres fechas',
      texto: 'Examen a la semana, examen al mes, y uno más cada vez que cambie la dosis de un diurético. Ese último es el que faltó en este caso.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En urgencias le reponen potasio dos días seguidos y apenas sube de 2,9 a 3,0. ¿Qué dato pedirías primero?',
      opciones: [
        { texto: 'El colesterol, porque pudo cambiar con la tiazida', correcta: false, retro: 'Puede cambiar un poco, pero no explica un potasio que no sube.' },
        { texto: 'El magnesio, porque sin él el potasio no sube bien', correcta: true, retro: 'Eso es. En más de la mitad de los casos importantes también falta. Se corrigen juntos.' },
        { texto: 'La glucosa, porque el azúcar arrastra el potasio', correcta: false, retro: 'Un azúcar muy alto puede hacerlo, pero aquí hay una explicación mucho más probable.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Dos personas tienen potasio de 3,1. Una está sana y sin síntomas. La otra tiene angina y toma digoxina. ¿Cómo respondes?',
      opciones: [
        { texto: 'Igual en las dos, porque el número es exactamente el mismo', correcta: false, retro: 'El número es igual y el riesgo no. La digoxina y un corazón enfermo bajan mucho el umbral de peligro.' },
        { texto: 'Más rápido con la sana, porque no sabe qué lo causó', correcta: false, retro: 'Hay que buscar la causa, sí. Pero la que puede tener una arritmia hoy es la otra.' },
        { texto: 'Más rápido con la segunda, porque su corazón lo tolera peor', correcta: true, retro: 'Correcto. Llamas hoy por las dos, y por la segunda insistes hasta que alguien conteste.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una colega propone propranolol: «Es barato y sirve para la angina». ¿Cuál es tu mejor argumento?',
      opciones: [
        { texto: 'Que también bloquea los bronquios, y Eufrosina tiene EPOC', correcta: true, retro: 'Ese es. Para la angina serviría, pero hay selectivos que hacen lo mismo con menos riesgo para su respiración.' },
        { texto: 'Que el propranolol no tiene efecto alguno sobre la angina', correcta: false, retro: 'Sí lo tiene. Con un argumento falso pierdes una discusión que podías ganar.' },
        { texto: 'Que con EPOC está prohibido cualquier betabloqueador', correcta: false, retro: 'No es así. Con esa regla ella se quedaría sin un tratamiento de primera línea.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Otra angina, otra persona',
      texto: 'Resuelve el caso de angina estable y pregúntate si allí también escogerías bisoprolol, o si cambia algo.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/angina-estable',
    },
    {
      titulo: 'Mide lo que te quedó de la unidad',
      texto: 'Haz el examen de farmacología cardiovascular. Vuelve a las clases por los temas en los que falles.',
      boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-cardiovascular',
    },
  ],
  ejemploResuelto: {
    titulo: 'El dolor que no era del pecho',
    enunciado: 'Un hombre de 70 años toma clortalidona de 25 mg, digoxina y warfarina. Llega con náuseas, sin apetito y viendo los bombillos con un halo amarillo. Trae un potasio de 3,2 de hace tres días. Hace una semana le agregaron furosemida por hinchazón. Su pulso es de 50, irregular.',
    pasos: [
      { titulo: 'Junta los síntomas', accion: 'Náuseas, halos amarillos y pulso lento e irregular, en alguien con digoxina.', porque: 'Es el retrato de una intoxicación por digoxina.' },
      { titulo: 'Busca el empujón', accion: 'Dos diuréticos a la vez y un potasio de 3,2.', porque: 'Con poco potasio, la misma dosis de digoxina se vuelve más peligrosa.' },
      { titulo: 'Decide la urgencia', accion: 'Urgencias ahora, aunque el potasio no parezca tan bajo.', porque: 'El número se lee junto a la digoxina y al pulso.' },
      { titulo: 'Envía lo que cambia el manejo', accion: 'Hora de la última digoxina, fecha de la furosemida, el potasio y que toma warfarina.', porque: 'El nivel de digoxina se interpreta con la hora. La warfarina importa si le hacen algún procedimiento.' },
    ],
    conclusion: 'Un potasio de 3,2 puede ser un control para la otra semana o una ambulancia. Lo decide lo que hay alrededor.',
  },
  practica: {
    titulo: 'El entrenador de Tadó', objetivo: [1, 3, 4],
    enunciado: 'Eleuterio, de 57 años, entrena boxeadores en Tadó, en el Chocó. Tiene angina de esfuerzo confirmada, hipertensión y asma desde niño, con una crisis en enero. Toma indapamida y ácido acetilsalicílico. Hace diez días tiene diarrea. Su potasio es de 3,0, no hay magnesio y la presión marca 148 sobre 90. Le acaban de formular metoprolol tartrato de 50 mg cada doce horas.',
    preguntas: [
      '¿Qué causas se suman detrás de su potasio?',
      '¿Entregas el metoprolol? ¿Qué opción de primera línea para la angina podrías mencionar?',
      'Escribe tres renglones para su médica, con lo más urgente al comienzo.',
    ],
    pistas: [
      'Una causa está en la caja y otra lleva diez días.',
      'La EPOC de Eufrosina y el asma de Eleuterio no pesan igual.',
      'La otra familia de primera línea para la angina no toca los bronquios.',
    ],
    solucion: [
      'La indapamida, por la orina, y la diarrea, por el intestino. Falta el magnesio. Tiene angina y está en 3,0: se llama hoy, y si aparece debilidad fuerte, palpitaciones o dolor en reposo, urgencias.',
      'No lo entregas sin hablar. Tuvo una crisis de asma este año, y aunque el metoprolol es selectivo, el riesgo no es el mismo que en la EPOC. Un calcioantagonista también es de primera línea para la angina. Aprovecha y pregúntale si el ácido acetilsalicílico le ha dado ahogo alguna vez, porque en algunas personas con asma pasa.',
      'Podría ser así. Uno: potasio de 3,0 con angina y diez días de diarrea; toma indapamida, sin magnesio. Dos: asma con crisis en enero, y le formularon metoprolol; no lo he entregado. Tres: ¿considera un calcioantagonista y suspender la indapamida mientras se corrige?',
      'La fecha no se deja en el aire: control de potasio, magnesio y creatinina en pocos días, según lo que ella indique.',
    ],
  },
  caso: {
    titulo: 'La llamada de noviembre', objetivo: [4, 2],
    contexto: 'Cinco meses después, Eufrosina llama. Está con gripa, tose y se ahoga más que de costumbre. Una vecina le dijo que el culpable es el bisoprolol y que lo deje ya. No tiene dolor en el pecho. Puede hablar frases completas y el pulso está en 74.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que lo suspenda hoy y lo retome cuando se le pase la gripa', correcta: false, retro: 'Quitarlo de golpe puede despertar la angina justo cuando el cuerpo está más exigido por la infección.' },
      { texto: 'Que no lo corte y que la valoren hoy por el ahogo y la tos', correcta: true, retro: 'Así es. Lo más probable es una crisis de la EPOC por la infección, y eso se trata hoy. Allá miran también si el betabloqueador se queda.' },
      { texto: 'Que use el salbutamol cada hora y llame en una semana', correcta: false, retro: 'Volverías a la historia del comienzo: mucho salbutamol, potasio que baja y nadie mirando.' },
    ],
  },
  errores: [
    { error: 'Culpar solo a la tiazida y cerrar el caso.', correccion: 'Pregunta por laxantes, tés, diarrea, alcohol y salbutamol. Las causas se suman [1].' },
    { error: 'Mandar banano y suero para un potasio de 2,9.', correccion: 'El déficit es de cientos de miliequivalentes [1]. Necesita tratamiento, magnesio y electrocardiograma.' },
    { error: 'Doblar una tiazida y no pedir examen.', correccion: 'Cada aumento de dosis merece potasio, sodio y creatinina a las pocas semanas.' },
    { error: 'Negar el betabloqueador por la EPOC, o darlo sin advertir nada.', correccion: 'Con angina se usa uno selectivo [4,5]. Y se explica qué hacer si se ahoga más.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra las tres causas que se sumaron en Eufrosina y el dato que faltaba.', respuesta: 'La hidroclorotiazida al doble, el té laxante y el salbutamol en exceso. Faltaba el magnesio.' },
    { objetivo: 2, pregunta: '¿Por qué un potasio de 2,9 fue motivo de urgencias en ella?', respuesta: 'Porque tenía síntomas y una angina sin estudiar. Un corazón con poco oxígeno y poco potasio puede entrar en arritmia.' },
    { objetivo: 3, pregunta: 'Defiende el bisoprolol en una frase.', respuesta: 'Es selectivo, no depende solo del riñón, se toma una vez al día y trata a la vez la angina y la presión.' },
    { objetivo: 3, pregunta: '¿Qué cambiaría tu respuesta si tuviera asma en lugar de EPOC?', respuesta: 'El riesgo de espasmo pesaría mucho más. Se hablaría con el especialista y se pensaría primero en un calcioantagonista.' },
    { objetivo: 4, pregunta: '¿Qué tres cosas dejas por escrito cuando alguien sale con un betabloqueador nuevo?', respuesta: 'Cómo contarse el pulso, que no se suspende de golpe y las señales para ir a urgencias.' },
  ],
  resumen: [
    'Un potasio bajo suele tener varias causas. Se buscan todas, también en los tés y los inhaladores.',
    'El número se lee junto a la persona. Con angina, digoxina o síntomas, la prisa cambia.',
    'Sin magnesio, el potasio no sube bien.',
    'Con angina y EPOC, un betabloqueador selectivo. En asma, primero otra opción.',
    'Todo cambio de dosis lleva su examen con fecha. Y el betabloqueador no se corta de golpe.',
  ],
  referencias: [kardalas, minutolo, tiazidas, saudi, salpeter, cpic, khadka, maideen, block, miller, egstrup, cameron, brie],
  keywords: ['hipopotasemia', 'hidroclorotiazida', 'calambres', 'angina de esfuerzo', 'bisoprolol', 'EPOC y betabloqueador', 'magnesio bajo', 'salbutamol y potasio', 'caso clínico de hipertensión'],
};
