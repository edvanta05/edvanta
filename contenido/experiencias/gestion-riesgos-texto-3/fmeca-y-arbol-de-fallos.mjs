/**
 * Clase 18. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1) y Abecassis 2015.
 * Leído en lo que se cita: Resolución 1160 de 2016, Anexo 1, numerales 16.26 y 16.30.
 * Solo resumen: Tamaki 2018 y Ong 2010. IEC 60812 y 61025: solo la página pública.
 *
 * CÁLCULOS (comprobados con script). Probabilidades por lote, inventadas:
 *   A1 = 0,002; A2 = 0,001; puerta O: A = 1 − 0,998 × 0,999 = 0,002998
 *   B1 = 0,02;  B2 = 0,01;  puerta O: B = 1 − 0,98 × 0,99 = 0,0298
 *   puerta Y: T = A × B = 0,0000893, unos 9 de cada 100.000 lotes
 *   si quien despeja apaga el lector (B dado A1 = 0,5): T = 0,00103, unos 103 de cada 100.000
 *   con el lector que no deja arrancar (B1 = 0,001): B = 0,01099; T = 0,0000329, unos 3 de 100.000
 *   Ong: cuatro pasos con 0,07, 0,37, 0,26 y 0,31 dan en conjunto 0,70, como publica el artículo.
 *
 * El nombre del método varía: ICH Q9 describe FMECA como un FMEA que además estudia gravedad,
 * probabilidad y detección; otras fuentes ponen el NPR en el FMEA. Se dice en la clase.
 * La línea de Lebrija, sus personas y las cifras del árbol son inventadas.
 */
import { Q9, TAMAKI, IEC60812, IEC61025, ABECASSIS, ONG, R1160 } from './fuentes.mjs';

export default {
  titulo: 'FMECA y análisis por árbol de fallos (FTA)',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. En esta clase vas a trabajar como un detective con regla y calculadora. Vas a tomar una caja que nunca debió salir, y a preguntar qué tuvo que juntarse para que saliera. La respuesta casi nunca es una sola persona.' },
  objetivo: 'El objetivo de esta clase es que uses el FMECA para escoger las fallas más críticas y el árbol de fallos para entender cómo se combinan sus causas.',
  gancho: {
    titulo: 'La caja con dos medicamentos',
    texto: 'Viernes, tres y veinte de la tarde, en una planta de Lebrija. Una farmacia envía una foto. Es una caja de tabletas para la presión. Adentro hay un blíster correcto y otro de un medicamento para la diabetes. Los dos son plateados, con letras azules y tabletas blancas. Ovidio, jefe de empaque, mira la foto y suspira. «Fue el muchacho del turno. No limpió bien la línea». Milena, de calidad, no levanta la vista. «Puede ser», dice. «Pero había un lector de códigos. ¿Quién me explica por qué el lector no dijo nada?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Un equipo de trabajo recibe cajas de medicamentos y lee sus códigos con un lector.',
      pie: 'El lector compara el código con lo que debería ser. Sirve mucho, siempre que esté encendido y alguien lo compruebe.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/tres-tabletas-blancas-dificiles-de-reconocer.webp', ancho: 662, alto: 204,
      alt: 'Tres fotos en gris. A los lados, dos tabletas redondas con letras y números grabados. En el centro, una cápsula con letras impresas.',
      pie: 'Tres de los productos que peor reconoció un programa entrenado con miles de fotos. Sin un color que los separe, solo quedan la forma y unas letras muy pequeñas. Si a un computador le cuesta, a una persona cansada también.',
      credito: { fuente: 'Larios Delgado N, Usuyama N, Hall AK, et al. NPJ Digit Med. 2019;2:10, figura 4', url: 'https://doi.org/10.1038/s41746-019-0086-0', licencia: 'CC BY 4.0', cambios: 'Recorte: se dejó la primera fila de la figura.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/tabletas-blancas-reconocidas-por-una-camara.webp', ancho: 749, alto: 334,
      alt: 'Dos filas de fotos de tabletas blancas pequeñas. En la fila de abajo, un programa las encerró en recuadros verdes con su nombre.',
      pie: 'Primero, tabletas blancas casi iguales. Después, las mismas con el nombre que les puso un programa con cámara. Es una defensa más, y también puede fallar. En el árbol, cada defensa es una rama con su propia probabilidad.',
      credito: { fuente: 'Tan L, Huangfu T, Wu L, et al. BMC Med Inform Decis Mak. 2021;21:324, figura 9', url: 'https://doi.org/10.1186/s12911-021-01691-8', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitaron las letras de la figura.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Ovidio ya tiene un culpable. ¿Qué pasa si la investigación termina ahí?',
      respuesta: 'Se regaña a una persona y la línea sigue igual. Si el lector tampoco funcionó, el próximo turno puede repetir la misma caja.',
    },
    {
      pregunta: 'Si pones dos controles en una línea, ¿siempre es el doble de segura?',
      respuesta: 'No. Depende de que fallen por razones distintas. Si una misma persona o un mismo corte de luz apaga los dos, tienes uno solo.',
    },
  ],
  objetivos: [
    'Explicar qué agrega el FMECA y por qué su nombre cambia entre fuentes.',
    'Construir un árbol de fallos con puertas Y y puertas O.',
    'Calcular la probabilidad de la falla principal.',
    'Reconocer cuándo una causa común derrumba dos defensas.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'FMECA', definicion: 'Un AMEF al que se le agrega el estudio de la criticidad: qué tan graves, probables y detectables son las fallas [1]. Sirve para señalar dónde hace falta otra medida.' },
    { icono: 'GitBranch', termino: 'Árbol de fallos', definicion: 'Un dibujo que parte de una falla y baja hasta sus causas. También se dice árbol de fallas, o FTA por su nombre en inglés [1].' },
    { icono: 'Split', termino: 'Puerta O', definicion: 'Basta con que ocurra una de las causas de abajo para que pase lo de arriba. Es un punto débil.' },
    { icono: 'Lock', termino: 'Puerta Y', definicion: 'Tienen que ocurrir todas las causas a la vez. Es una defensa, si las causas no dependen una de otra.' },
    { icono: 'Zap', termino: 'Causa común', definicion: 'Un solo hecho que daña dos defensas al mismo tiempo.' },
  ],
  mapa: {
    centro: 'De la falla a sus causas',
    ramas: [
      { titulo: 'FMECA', icono: 'Target', nodos: ['Muchas fallas', 'Criticidad', 'Escoger la más seria'] },
      { titulo: 'Árbol', icono: 'GitBranch', nodos: ['Una sola falla', 'Ramas', 'Causas básicas'] },
      { titulo: 'Puertas', icono: 'Split', nodos: ['O: basta una', 'Y: deben ser todas'] },
      { titulo: 'Cuentas', icono: 'Calculator', nodos: ['Sumar con cuidado', 'Multiplicar'] },
      { titulo: 'La trampa', icono: 'Zap', nodos: ['Causa común', 'Defensas que no son dos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos blísteres que parecen hermanos',
      parrafos: [
        'La confusión de blísteres no es cosa de una planta descuidada. En Japón les preguntaron a farmacéuticos por los blísteres que más se confunden. Reunieron trescientas ochenta y dos parejas parecidas. En nueve de cada diez, el parecido estaba en **el color de la lámina**. En más de la mitad, también en el color de la tableta [2].',
        'Eso le sirvió a Milena para no culpar a nadie tan rápido. Si dos blísteres son casi iguales, el ojo falla. Por eso había un lector. La pregunta buena no era quién se equivocó. Era por qué **las dos defensas fallaron el mismo día**.',
        'La norma colombiana ya pensaba en esto. Antes de empezar a empacar, la línea tiene que quedar libre del producto anterior, con lista de verificación y registro. Y si se usan lectores de código, hay que comprobar que estén funcionando [3]. Son obligaciones de la Resolución 1160. El análisis de riesgo viene a entender por qué no alcanzaron.',
      ],
    },
    {
      titulo: 'FMECA: escoger a cuál falla dedicarle el día',
      parrafos: [
        'Ya conoces el AMEF: recorre pasos y busca fallas. El **FMECA** le agrega una letra, la C de criticidad. La guía ICH Q9 lo explica como una extensión. Estudia qué tan graves son las consecuencias, qué tan probables y qué tan fáciles de detectar [1].',
        'Tal vez pienses: eso ya lo hacía el AMEF con su NPR. Tienes razón, y aquí hay un enredo de nombres. Unas fuentes ponen los puntajes dentro del AMEF y otras los dejan para el FMECA. En la práctica, muchas empresas los llaman igual. Pregunta siempre **qué hicieron**, no cómo lo llamaron.',
        'La norma internacional IEC 60812 reúne los dos métodos en un mismo documento. Según su presentación pública, la edición de dos mil dieciocho incluye un método con una matriz de criticidad [4]. No la citamos por dentro, porque es de pago.',
        'Milena usó esa idea. Puso cinco fallas de la línea de empaque, con severidad y ocurrencia del uno al cinco. El blíster equivocado: severidad cinco, ocurrencia dos. El lote mal impreso: tres y tres. La caja sin prospecto: dos y cuatro. El blíster que falta: tres y dos. La caja golpeada: uno y cinco.',
        'Las multiplicaciones dan diez, nueve, ocho, seis y cinco. Los números quedan apretados y no convencen a nadie. Pero la severidad sí separa. **Solo una falla llega a cinco**. A esa le dedicaron el árbol. El FMECA sirve para escoger. No explica cómo pasó.',
      ],
    },
    {
      titulo: 'El árbol se dibuja de arriba hacia abajo',
      parrafos: [
        'El AMEF pregunta hacia adelante: si esto falla, ¿qué pasa? El árbol de fallos va al revés. Supone que ya pasó y pregunta: **¿qué tuvo que ocurrir?** La guía dice que ayuda a encontrar el camino hasta la causa raíz de una queja o una desviación [1]. La norma internacional de este método es la IEC 61025, que va por su segunda edición, con otra en camino [5].',
        'En la copa va la falla, escrita con cuidado: «una caja sale con un blíster de otro producto». Debajo, Milena preguntó: ¿qué se necesita para eso? Dos cosas. Que un blíster ajeno entre a la línea. Y que el lector no lo detenga. Las dos a la vez. Eso es una **puerta Y**.',
        'Luego bajó por cada rama. ¿Cómo entra un blíster ajeno? Se quedó uno del lote anterior, o alguien trajo una bandeja equivocada. Basta con una de las dos. Es una **puerta O**. ¿Cómo falla el lector? Está apagado, o está encendido pero no distingue los dos códigos. Otra puerta O.',
        'Ahí paró, porque esas cuatro causas ya se podían ir a comprobar. Un árbol no se baja hasta el origen del mundo. Se baja hasta donde alguien pueda actuar.',
        'Las puertas muestran dónde está la debilidad. Un equipo de Chicago dibujó el árbol de las cirugías hechas en el lado equivocado. Encontró **once puertas O y solo cuatro puertas Y** [6]. En los días antes de la cirugía, muchos datos se copiaban a mano y un solo error podía seguir de largo. La mayoría de las verificaciones estaba al final.',
      ],
    },
    {
      titulo: 'Las cuentas de las puertas',
      parrafos: [
        'Un árbol sirve aunque no tenga números. Pero si hay datos confiables, se puede calcular. Las reglas son dos. En la puerta Y se **multiplica**. En la puerta O casi siempre se **suma**, cuando las probabilidades son pequeñas, y se quita un poquito para no contar dos veces.',
        'Milena buscó en los registros de los últimos años. El blíster olvidado aparecía en dos de cada mil lotes. La bandeja equivocada, en uno de cada mil. La puerta O da casi tres de cada mil.',
        'Para el lector: apagado en dos de cada cien lotes. Sin distinguir los códigos, en uno de cada cien. La puerta O da casi tres de cada cien.',
        'Ahora la puerta de la copa. Tres de cada mil, multiplicado por tres de cada cien. El resultado es de unos **nueve lotes en cien mil**. Ovidio se recostó en la silla. «Entonces fue mala suerte. No vuelve a pasar en la vida».',
        'Milena no estaba convencida. Esa multiplicación tiene una condición escondida. Solo vale si las dos ramas **no tienen nada que ver una con la otra**. Y ella había visto algo en el registro del turno.',
        'Hay un estudio que enseña a sospechar de las defensas. En un hospital de Australia había cuatro pasos para avisar que un paciente podía contagiar a otros. Por separado, cada uno funcionaba muy poco, entre el siete y el treinta y siete por ciento de las veces. Los cuatro juntos llegaban a un setenta [7]. Cuatro defensas, y tres de cada diez avisos se perdían. No fallaba el diseño. Los pasos no se hacían.',
      ],
    },
    {
      titulo: 'La mano que apagó las dos defensas',
      parrafos: [
        'El registro decía que el lector estuvo apagado once minutos, justo durante la limpieza de la línea. Milena bajó a preguntar. El operario no se escondió. «Para sacar los blísteres que se quedan, hay que meter la mano. El lector se dispara y pita. Uno lo apaga. A veces se olvida prenderlo».',
        'Ahí estaba. El que limpia la línea es el mismo que apaga el lector. Cuando la limpieza sale mal, el lector tiene muchas más posibilidades de estar apagado. No eran dos defensas. Era **una sola, con dos nombres**. A eso se le llama causa común.',
        'Con esa información, la cuenta cambió. Si en la mitad de los casos con un blíster olvidado el lector sigue apagado, el riesgo ya no es de nueve en cien mil. Es de unos ciento tres. **Más de once veces lo que se creía**. La suerte no tenía nada que ver.',
        'La solución salió del dibujo. Ahora la línea no arranca si el lector está apagado. Nadie tiene que acordarse. Además, cada turno pasa un blíster de prueba con un código equivocado, y el lector debe rechazarlo. Así también cumplen con comprobar que funciona [3]. Con ese cambio, la cuenta baja a unos tres en cien mil.',
        'El número no es una promesa. Depende de datos que hay que seguir mirando. La guía propone usar el árbol también para eso: para diseñar qué se va a vigilar [1].',
        'Ovidio llamó al operario a la oficina. No fue para regañarlo. Le pidió que contara, delante de todos, por qué se apagaba el lector. En la hoja del árbol, al lado de la causa común, quedó escrito su aporte. Es la única línea del dibujo que nadie en la oficina habría podido inventar.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Cinco fallas de la línea y su criticidad',
      alt: 'Tabla de ejemplo con cinco fallas de empaque: blíster equivocado 10, lote mal impreso 9, caja sin prospecto 8, blíster que falta 6 y caja golpeada 5.',
      columnas: ['Falla', 'Severidad', 'Ocurrencia', 'Criticidad'],
      filas: [
        ['Blíster de otro producto', '**5**', '2', '10'],
        ['Lote mal impreso', '3', '3', '9'],
        ['Caja sin prospecto', '2', '4', '8'],
        ['Falta un blíster', '3', '2', '6'],
        ['Caja golpeada', '1', '5', '5'],
      ],
      nota: 'Aquí la criticidad es severidad por ocurrencia, del 1 al 5. Es la forma que escogió esta empresa. Hay otras.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'El árbol de la caja equivocada',
      alt: 'Árbol de fallos de ejemplo. Arriba, la caja con un blíster ajeno. Una puerta Y une dos ramas: entra un blíster ajeno y el lector no lo detiene. Cada rama tiene una puerta O con dos causas.',
      origen: 'Sale una caja con un blíster ajeno. Puerta Y: deben fallar las dos ramas',
      nodos: [
        { icono: 'Package', titulo: 'Rama A: entra un blíster ajeno', efecto: 'Puerta O', texto: 'Basta una de sus dos causas.', tono: 'alerta' },
        { icono: 'Search', titulo: 'Rama B: el lector no lo detiene', efecto: 'Puerta O', texto: 'Basta una de sus dos causas.', tono: 'alerta' },
        { icono: 'RefreshCw', titulo: 'A1. Quedó uno del lote anterior', efecto: '0,002', texto: 'La limpieza de la línea no lo sacó.', tono: 'normal' },
        { icono: 'Truck', titulo: 'A2. Llegó otra bandeja', efecto: '0,001', texto: 'Se trajo de la bodega sin comparar.', tono: 'normal' },
        { icono: 'Zap', titulo: 'B1. El lector está apagado', efecto: '0,02', texto: 'Se apagó para limpiar y nadie lo prendió.', tono: 'alto' },
        { icono: 'Eye', titulo: 'B2. No distingue los códigos', efecto: '0,01', texto: 'Los dos códigos se parecen o están borrosos.', tono: 'normal' },
      ],
      resultado: 'A1 y B1 comparten a la misma persona y el mismo momento. Ahí está la causa común.',
      nota: 'Los números son probabilidades por lote, inventadas.',
      fuente: 'elaboración propia a partir de la descripción de ICH Q9, Anexo I [1].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Las cuentas, puerta por puerta',
      alt: 'Tabla de ejemplo con los cálculos: la rama A da 0,002998, la rama B da 0,0298 y la falla principal da 0,0000893.',
      columnas: ['Puerta', 'Cuenta', 'Resultado', 'En palabras'],
      filas: [
        ['Rama A, puerta O', '0,002 + 0,001 − (0,002 × 0,001)', '**0,002998**', 'Casi 3 de cada 1.000 lotes'],
        ['Rama B, puerta O', '0,02 + 0,01 − (0,02 × 0,01)', '**0,0298**', 'Casi 3 de cada 100 lotes'],
        ['La copa, puerta Y', '0,002998 × 0,0298', '**0,0000893**', 'Unos 9 de cada 100.000 lotes'],
      ],
      nota: 'La última cuenta solo vale si las ramas A y B son independientes. En esta historia no lo eran.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'La misma línea, con tres preguntas distintas',
      alt: 'Tres barras de ejemplo en lotes por cada 100.000: 9 si las ramas fueran independientes, 103 con la causa común y 3 con el lector que no deja arrancar la línea.',
      eje: 'Lotes con una caja equivocada, por cada 100.000',
      barras: [
        { etiqueta: 'Si las dos defensas fueran independientes', valor: 9, rotulo: '9', tono: 'alerta' },
        { etiqueta: 'Con la causa común', valor: 103, rotulo: '103', tono: 'alto' },
        { etiqueta: 'La línea no arranca sin lector', valor: 3, rotulo: '3', tono: 'bien' },
      ],
      nota: 'Valores redondeados. La segunda barra supone que, si quedó un blíster, el lector sigue sin funcionar la mitad de las veces.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Dos defensas de la misma mano son una',
      texto: 'Antes de multiplicar, pregunta qué comparten: la persona, la luz, el programa, el momento. Si comparten algo, el resultado bonito de la puerta Y no vale.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un proveedor te dice: «Nosotros hacemos FMECA, no AMEF». ¿Qué es lo más útil que puedes preguntar?',
      opciones: [
        { texto: 'Por qué no usan el AMEF, que es el correcto.', correcta: false, retro: 'Los dos son válidos. El nombre cambia según la fuente y la costumbre.' },
        { texto: 'Cuántas columnas tiene su formato.', correcta: false, retro: 'El número de columnas no dice cómo decidieron cuáles fallas eran más serias.' },
        { texto: 'Cómo midieron la criticidad y qué decidieron con ella.', correcta: true, retro: 'Eso muestra el método de verdad. Con el nombre solo no sabes si hubo análisis.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un frasco queda sin tapa «si la máquina se queda sin tapas o si el brazo no aprieta». ¿Qué puerta va ahí?',
      opciones: [
        { texto: 'Una puerta O, porque basta una de las dos.', correcta: true, retro: 'Cualquiera de las dos causas, por sí sola, deja el frasco sin tapa.' },
        { texto: 'Una puerta Y, porque las dos son causas.', correcta: false, retro: 'La puerta Y exige que ocurran a la vez. Aquí una sola ya produce la falla.' },
        { texto: 'Ninguna, porque son fallas de la máquina.', correcta: false, retro: 'Las puertas unen causas de cualquier tipo: máquinas, personas o materiales.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una alarma falla 1 de cada 10 veces y la revisión de una persona falla 2 de cada 10. Son independientes. ¿Cada cuánto fallan las dos?',
      opciones: [
        { texto: '3 de cada 10, porque se suman.', correcta: false, retro: 'Sumar sirve para la puerta O. Aquí tienen que fallar las dos a la vez.' },
        { texto: '2 de cada 100, porque se multiplican.', correcta: true, retro: 'Uno de diez por dos de diez son dos de cien. Y recuerda la condición: que no compartan una causa.' },
        { texto: '1 de cada 10, porque manda la mejor.', correcta: false, retro: 'La segunda defensa sí ayuda. Atrapa buena parte de lo que se le escapa a la primera.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'La causa la conoce quien hace el trabajo', texto: 'Para que te la cuente, tiene que sentirse seguro. En este curso practicas cómo preguntar sin acusar.', boton: 'Ver el curso de comunicación asertiva', ruta: '/curso-de-comunicacion-asertiva' },
    { titulo: 'Al otro lado de la caja', texto: 'Una farmacia fue la que encontró el error. En este curso ves cómo se recibe, se revisa y se reporta.', boton: 'Ver el curso del servicio farmacéutico', ruta: '/curso-de-operacion-segura-del-servicio-farmaceutico' },
  ],
  ejemploResuelto: {
    titulo: 'El árbol de Milena, con sus números',
    enunciado: 'La falla es «sale una caja con un blíster ajeno». Causas por lote: A1, blíster olvidado, 0,002. A2, bandeja equivocada, 0,001. B1, lector apagado, 0,02. B2, lector que no distingue, 0,01. Todo es inventado.',
    pasos: [
      { titulo: 'Escribir la copa', accion: 'Una sola falla, con palabras exactas: «sale una caja con un blíster de otro producto».', porque: 'Con «error de empaque» el árbol tendría cien ramas y ninguna serviría.' },
      { titulo: 'Rama A, puerta O', accion: '0,002 + 0,001 = 0,003. Se resta 0,002 × 0,001 = 0,000002. Queda 0,002998.', porque: 'La resta evita contar dos veces el lote donde pasan las dos cosas.' },
      { titulo: 'Rama B, puerta O', accion: '0,02 + 0,01 = 0,03. Se resta 0,02 × 0,01 = 0,0002. Queda 0,0298.', porque: 'Entre más grandes las probabilidades, más se nota la resta.' },
      { titulo: 'La copa, puerta Y', accion: '0,002998 × 0,0298 = 0,0000893. Son unos 9 de cada 100.000 lotes.', porque: 'Tienen que fallar las dos ramas. Pero falta revisar si son independientes.' },
      { titulo: 'Buscar la causa común', accion: 'Si quedó un blíster, el lector falla la mitad de las veces: 0,002 × 0,5 = 0,001. Se suma lo que viene de la bandeja: unos 0,00003. Total: 0,00103.', porque: 'Son unos 103 de cada 100.000 lotes, más de once veces el resultado de la primera cuenta.' },
      { titulo: 'Probar la solución', accion: 'Si la línea no arranca sin lector, B1 baja a 0,001. La rama B queda en 0,01099. La copa: 0,002998 × 0,01099 = 0,0000329.', porque: 'Son unos 3 de cada 100.000. El cambio rompe la causa común, y por eso se puede volver a multiplicar.' },
    ],
    conclusion: 'La primera cuenta era correcta y la conclusión era falsa. Lo que faltaba no era aritmética. Era bajar a preguntarle a quien limpia la línea.',
  },
  practica: {
    titulo: 'La nevera que se calentó', objetivo: 3,
    enunciado: 'Un fin de semana, una nevera de insulinas se calentó y nadie se enteró hasta el lunes. Para eso tuvieron que pasar dos cosas. Que la nevera dejara de enfriar: por un corte de luz, 0,03, o por un daño del motor, 0,01. Y que el aviso no llegara: por la alarma sin batería, 0,05, o por un número de teléfono viejo, 0,10. Son probabilidades por fin de semana, inventadas.',
    preguntas: [
      'Dibuja el árbol. ¿Qué puerta va en la copa y cuáles en las ramas?',
      'Calcula cada rama y la copa.',
      '¿Qué causa atenderías primero, y por qué?',
      'La alarma depende de la misma luz de la nevera. ¿Qué le pasa a tu cuenta?',
    ],
    pistas: [
      'En la puerta O, suma y resta el producto.',
      'Mira cuál rama tiene el número más grande y cuál causa la domina.',
      'Un corte de luz daña la nevera y, si la batería no sirve, también calla la alarma.',
    ],
    solucion: [
      'En la copa va una **puerta Y**: la nevera deja de enfriar y el aviso no llega. En cada rama va una **puerta O**.',
      'Rama de la nevera: 0,03 + 0,01 − 0,0003 = 0,0397. Rama del aviso: 0,05 + 0,10 − 0,005 = 0,145.',
      'La copa: 0,0397 × 0,145 = 0,00576. Son casi 6 de cada 1.000 fines de semana.',
      'El número de teléfono viejo. Es la causa más probable de la rama más débil, y corregirlo toma diez minutos.',
      'Las ramas dejan de ser independientes. El corte de luz deja la alarma dependiendo solo de su batería. La cuenta de 0,00576 se queda corta y hay que probar la alarma sin corriente.',
    ],
  },
  caso: {
    titulo: 'Tres firmas para lo mismo', objetivo: 4,
    contexto: 'Una etiqueta equivocada pasó por tres firmas: quien la imprimió, quien la pegó y el supervisor. El plan de acción propone una cuarta firma. Al revisar, encuentras que los tres comparan la etiqueta con la misma hoja. Y la hoja tenía el error desde el comienzo.',
    pregunta: '¿Qué recomiendas?',
    opciones: [
      { texto: 'Aceptar la cuarta firma, porque cada revisión adicional reduce la probabilidad.', correcta: false, retro: 'La cuarta persona miraría la misma hoja equivocada. Vería que todo coincide y firmaría.' },
      { texto: 'Comparar la etiqueta contra otra fuente, que no dependa de esa hoja.', correcta: true, retro: 'La hoja es la causa común. Una revisión contra el documento aprobado, o con un lector, sí es una defensa distinta.' },
      { texto: 'Capacitar otra vez a las tres personas y repetir la prueba en un mes.', correcta: false, retro: 'Las tres hicieron lo que se les pidió. El problema está en contra de qué compararon.' },
      { texto: 'Dejar una sola firma, porque las otras dos demostraron que no sirven.', correcta: false, retro: 'Pueden servir si revisan contra algo diferente. Quitarlas sin cambiar la hoja deja el mismo problema.' },
    ],
  },
  errores: [
    { error: 'Escribir «error humano» en la última caja del árbol.', correccion: 'Baja un paso más. ¿Qué hizo fácil ese error? Aquí fue un lector que estorbaba para limpiar.' },
    { error: 'Usar una puerta Y cuando basta una causa.', correccion: 'Pregunta: si solo pasa esta, ¿ocurre lo de arriba? Si la respuesta es sí, es una puerta O.' },
    { error: 'Multiplicar sin revisar si las ramas son independientes.', correccion: 'Busca qué comparten antes de hacer la cuenta. La causa común puede cambiar el resultado muchas veces.' },
    { error: 'Inventar probabilidades para que el árbol se vea completo.', correccion: 'Un árbol sin números también sirve. El de las cirugías se publicó sin probabilidades y mostró dónde faltaban defensas [6].' },
    { error: 'Hacer un solo árbol para toda la planta.', correccion: 'Cada árbol tiene una falla en la copa. Si te interesan dos fallas, haz dos árboles.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué le agrega la C al FMECA?', respuesta: 'La criticidad: el estudio de qué tan graves, probables y detectables son las fallas, para escoger dónde actuar.' },
    { objetivo: 2, pregunta: '¿Cómo sabes si va una puerta Y o una puerta O?', respuesta: 'Pregunta si una sola causa basta. Si basta, es O. Si hacen falta todas, es Y.' },
    { objetivo: 3, pregunta: 'Dos causas independientes de 0,1 y 0,2 están en una puerta O. ¿Cuánto da?', respuesta: 'Da 0,28. Se suman, 0,3, y se resta el producto, 0,02.' },
    { objetivo: 4, pregunta: 'Dos alarmas distintas están conectadas al mismo enchufe. ¿Cuántas defensas son?', respuesta: 'Ante un corte de luz, ninguna. El enchufe es una causa común.' },
    { objetivo: 2, pregunta: '¿Hacia dónde camina un árbol de fallos?', respuesta: 'De arriba hacia abajo. Parte de la falla y busca sus causas. El AMEF va de la causa al efecto.' },
  ],
  resumen: [
    'El **FMECA** agrega criticidad y ayuda a escoger. Los nombres cambian entre fuentes: pregunta qué se hizo.',
    'El **árbol de fallos** parte de una sola falla y baja hasta causas sobre las que alguien puede actuar.',
    'En la **puerta O** basta una causa. En la **puerta Y** tienen que ocurrir todas.',
    'En la Y se multiplica. En la O se suma y se quita el producto.',
    'La **causa común** convierte dos defensas en una. Búscala antes de hacer la cuenta.',
  ],
  referencias: [
    Q9('Anexo I, I.3 e I.4'),
    TAMAKI,
    R1160('Anexo 1, numerales 16.26 y 16.30'),
    IEC60812('Página pública de la norma, que es de pago'),
    IEC61025('Página pública de la norma, que es de pago'),
    ABECASSIS,
    ONG,
  ],
  keywords: [
    'FMECA farmacéutico', 'árbol de fallos FTA', 'árbol de fallas ejemplo resuelto', 'puertas lógicas Y y O', 'causa común',
    'confusión de blísteres', 'despeje de línea', 'IEC 61025', 'análisis de criticidad',
  ],
};
