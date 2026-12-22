/**
 * Fuentes abiertas en PubMed y PubMed Central el 22-dic-2026.
 *   Texto completo: Primer de Nature Reviews (2023), consenso de Medio Oriente
 *     (2025) y criterios de Beers (2023).
 *   Solo resumen: Huang (2002), Chan (2001 y 2007), CONCERN (2017), HEAT (2022),
 *     proyecto SOS (2012), Anglin (2014), revisión Cochrane de IBP (2025),
 * Vergara (2005) y Kavitt (2019).
 *   De esos artículos solo se cita lo que dice el resumen.
 *
 * Los ensayos de Chan y CONCERN se hicieron en Hong Kong con personas que ya
 * habían sangrado: no se pueden trasladar tal cual a quien nunca sangró.
 *
 * Cálculos propios:
 *   Ejemplo: 18,8 − 4,4 = 14,4 puntos; 100 ÷ 14,4 = 6,9, cerca de 7 personas.
 *   Práctica: 12,3 − 5,6 = 6,7 puntos; 100 ÷ 6,7 = 14,9, cerca de 15 personas.
 *   Lectura: HEAT, 1 − 0,35 = 65 % menos riesgo relativo en los primeros 2,5 años.
 * Eneida, Aníbal y los demás son personajes ficticios.
 */
import { SOS, COCHRANE_IBP, KAVITT, HUANG, ISRS, CHAN2001, HEAT, VERGARA, MEDIO_ORIENTE, CHAN2007, PRIMER, BEERS, CONCERN } from './fuentes.mjs';

export default {
  titulo: 'Úlcera péptica: H. pylori, AINE y gastroprotección',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Esta clase empieza donde otras terminan: con una persona que ya sangró, ya salió del hospital y ya tiene su bolsa de medicinas. Te damos la bienvenida al Curso de Farmacología Gastrointestinal. La urgencia pasó. Ahora viene lo difícil, que es que no vuelva a ocurrir. Vamos a vaciar esa bolsa sobre el mostrador y a mirar cada caja con la misma pregunta: ¿esta protege, o esta hiere?' },
  objetivo: 'Hoy buscamos que puedas estimar el riesgo de úlcera de una persona por lo que toma y por lo que ya le pasó, y que sepas qué protección le falta. También que distingas lo que puedes corregir tú de lo que solo puede decidir su médico.',
  gancho: {
    titulo: 'Sin eso no bailo',
    texto: 'Eneida enseña porro en Montería desde hace cuarenta años. Tiene 66. Entra a tu farmacia despacio, del brazo de una alumna, y pone una bolsa transparente sobre el mostrador. Salió ayer del hospital. Se desmayó en pleno ensayo; llevaba tres días con las heces negras y pensó que era por la morcilla. Tenía una úlcera en el estómago. «Me encontraron la bacteria esa», dice. «Y me mandaron todo esto». Hay omeprazol, tres antibióticos con nombres largos, aspirina, sertralina. Revuelve la bolsa con un dedo, como buscando algo que no aparece. «Lo que no me dieron es el naproxeno. Es para la rodilla. ¿Me vende una cajita? Sin eso no bailo».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Un hombre de bata blanca lee con atención la caja de un medicamento frente a los estantes de una farmacia.',
      pie: 'Ninguna caja es peligrosa o segura por sí sola. Depende de con qué otras cajas viaja en la misma bolsa.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/ulcera-de-duodeno-antes-y-despues.webp', ancho: 400, alto: 356,
      alt: 'Cuatro vistas de endoscopia. En la primera fila, el duodeno con una herida de fondo blanquecino y luego la misma zona ya cerrada; en la segunda fila, dos vistas del esófago.',
      pie: 'Mira las dos fotos marcadas 1a y 1b: son el mismo duodeno en dos momentos. En la primera, las flechas rodean la úlcera abierta, con el fondo blanquecino. En la segunda ya cerró, después de eliminar la bacteria y de dos meses con un IBP. Las otras dos fotos son del esófago de la misma persona, por un problema distinto. Es un solo caso.',
      credito: { fuente: 'Nakatani S, Mizuno S, Fuji T, et al. DEN Open. 2026;6(1):e70269, figura 1', url: 'https://doi.org/10.1002/deo2.70269', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/aire-libre-bajo-el-diafragma.webp', ancho: 750, alto: 655,
      alt: 'Radiografía de tórax. Una flecha señala una franja oscura, en forma de media luna, entre el diafragma derecho y el hígado.',
      pie: 'Radiografía de un hombre de 38 años con dolor de abdomen. La flecha señala una franja negra: es aire, y no debería estar ahí. Se escapó del estómago por una úlcera que perforó la pared. En él la causa fue una glándula paratiroides que trabajaba de más, no un AINE. La imagen sirve para recordar que una úlcera también puede romperse.',
      credito: { fuente: 'Mlawa G, Khan Z, Azhar S, et al. Cureus. 2023;15(4):e37635, figura 1', url: 'https://doi.org/10.7759/cureus.37635', licencia: 'CC BY 3.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'En la bolsa de Eneida, ¿cuántas cajas pueden favorecer un sangrado?',
      respuesta: 'Dos, y ninguna es el naproxeno que pide: la aspirina y la sertralina. El naproxeno sería la tercera.',
    },
    {
      pregunta: 'Si le quitan la bacteria, ¿puede volver a tomar naproxeno con tranquilidad?',
      respuesta: 'Es la pregunta que organiza esta clase. Guarda tu respuesta y compárala al final de la tercera sección.',
    },
  ],
  objetivos: [
    'Explicar cómo se suman la bacteria y los AINE en el riesgo de úlcera.',
    'Comparar el riesgo de los AINE según el medicamento, la dosis y la compañía.',
    'Decidir qué protección necesita una persona según su historia y lo que toma.',
    'Reconocer un sangrado o una perforación y actuar sin demora.',
  ],
  conceptos: [
    { icono: 'ShieldCheck', termino: 'Prostaglandinas', definicion: 'Sustancias que el cuerpo fabrica con las enzimas COX. En el estómago mantienen el moco, el bicarbonato y la circulación que protegen la pared.' },
    { icono: 'Pill', termino: 'AINE', definicion: 'Antiinflamatorios no esteroideos. Bloquean las enzimas COX: alivian el dolor, y de paso le quitan al estómago parte de su defensa.' },
    { icono: 'Target', termino: 'Inhibidor selectivo de COX-2', definicion: 'AINE que bloquea sobre todo la COX de la inflamación y respeta más la del estómago. El ejemplo es el celecoxib. Hiere menos, no cero [1].' },
    { icono: 'Layers', termino: 'Gastroprotección', definicion: 'Medicamento que se agrega para evitar una úlcera por otro medicamento. El más usado es un inhibidor de la bomba de protones, o IBP [2].' },
    { icono: 'Droplet', termino: 'Melena', definicion: 'Heces negras, pegajosas y de muy mal olor. Son sangre digerida que viene de la parte alta del tubo digestivo.' },
  ],
  mapa: {
    centro: 'Una bolsa de medicinas',
    ramas: [
      { titulo: 'Lo que hiere', icono: 'Flame', nodos: ['H. pylori', 'AINE y aspirina', 'Las dos juntas: se suman'] },
      { titulo: 'Lo que empuja', icono: 'AlertTriangle', nodos: ['Haber sangrado antes', 'Dosis altas', 'Antidepresivos ISRS'] },
      { titulo: 'Lo que protege', icono: 'ShieldCheck', nodos: ['Eliminar la bacteria', 'IBP', 'Otro analgésico'] },
      { titulo: 'Lo que no espera', icono: 'Zap', nodos: ['Heces negras', 'Dolor en puñalada', 'Desmayo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una pared que se defiende sola',
      parrafos: [
        'Piensa un momento en lo extraño que es el estómago. Fabrica un ácido capaz de deshacer un pedazo de carne, y no se deshace a sí mismo. ¿Cómo lo logra? Con una defensa que se renueva todo el día. Moco que lo cubre. Bicarbonato que neutraliza. Sangre que llega a reparar.',
        'Una úlcera aparece cuando esa defensa pierde. Y casi siempre hay dos culpables conocidos. El primero es **H. pylori**, que inflama la pared desde adentro del moco. El segundo son los **AINE**. Para quitar el dolor bloquean unas enzimas, las COX. Pero esas mismas enzimas fabrican las prostaglandinas que mandan a producir el moco. Apagas el dolor de la rodilla y, sin quererlo, bajas la guardia del estómago.',
        'Eso explica un detalle que confunde a mucha gente. El naproxeno no hiere solo porque «caiga pesado». Hiere desde la sangre. Tomarlo con comida puede quitar la molestia, pero no quita el riesgo.',
        'Y hay otro dato que Eneida te confirma sin querer. «A mí nunca me dolió». Cerca de dos de cada tres personas con úlcera no sienten nada [3]. Su primer síntoma fue el piso del salón de baile.',
      ],
    },
    {
      titulo: 'Cuando los dos culpables coinciden',
      parrafos: [
        'Eneida tenía la bacteria y tomaba naproxeno. ¿Cuál de los dos fue? La pregunta es natural, pero está mal hecha. Cuando están juntos, se suman.',
        'Un análisis de veinticinco estudios lo midió. Frente a quien no tiene ninguno de los dos, la bacteria casi duplica el riesgo de que una úlcera sangre. Los AINE lo multiplican por casi cinco. **Los dos juntos, por seis** [4].',
        'A ese par hay que agregarle los que empujan. Haber sangrado antes es de los que más pesan. La **aspirina**, incluso en la dosis pequeña del corazón, también es un AINE. Y la **sertralina** de Eneida, que nadie sospecharía, pertenece a un grupo de antidepresivos, los ISRS. Estos dificultan un poco que la sangre coagule. Solos aumentan algo el riesgo. Al lado de un AINE, lo llevan a cuatro veces el habitual [5].',
        'Mira otra vez la bolsa. Ella pide una cajita de naproxeno. Lo que en realidad está pidiendo es la cuarta pieza de un rompecabezas que ya la tumbó una vez.',
      ],
    },
    {
      titulo: '«Pero si ya me quitan la bacteria»',
      parrafos: [
        'Este es el argumento de Eneida, y es muy bueno. Si la culpable era la bacteria y ya la van a eliminar, ¿por qué no volver al naproxeno? Hace años, un grupo de Hong Kong hizo esa misma pregunta con 400 personas que habían sangrado y tenían la infección.',
        'Dividieron a las que necesitaban seguir con naproxeno. A unas les eliminaron la bacteria. A las otras les dieron omeprazol todos los días. Seis meses después volvió a sangrar cerca de **una de cada cinco** en el primer grupo. En el segundo, menos de una de cada veinte [6].',
        'Ahí está la respuesta a la pregunta que dejaste guardada. **Eliminar la bacteria no hace seguro al naproxeno**. Quita un culpable y deja libre al otro.',
        'Con la aspirina en dosis baja, el resultado fue distinto. Eliminar la infección protegió casi igual que el omeprazol [6]. Pero tampoco es un seguro de por vida. Un ensayo inglés, con personas mayores que tomaban aspirina, encontró una protección clara durante los primeros dos años y medio. Después se perdió [7].',
        'Un matiz que te va a servir con otras personas. Buscar y eliminar la bacteria ayuda más en quien **va a empezar** un AINE por largo tiempo que en quien ya lleva años tomándolo [8]. Por eso los consensos piden buscarla antes de comenzar, sobre todo si hubo úlcera [9].',
      ],
    },
    {
      titulo: 'No todos los AINE pesan lo mismo',
      parrafos: [
        '«Entonces deme otro», dice Eneida. «El que sea más suavecito». La idea no es mala. Existen diferencias, y son grandes.',
        'Un proyecto europeo juntó decenas de estudios y comparó a quienes tomaban cada AINE con quienes no tomaban ninguno. El celecoxib y el ibuprofeno quedaron en la parte baja. El naproxeno, en la mitad alta. Y muy por encima de todos, el **ketorolaco**: once veces el riesgo [1]. Es el que se vende para el dolor de muela como si fuera un dulce.',
        'Dos advertencias antes de usar esa lista. La primera es la dosis: las altas duplican o triplican el riesgo de las bajas, sea cual sea el nombre [1]. El ibuprofeno de la lista suele ser el de dosis pequeñas. Tomado a manos llenas, deja de ser el suave. La segunda es que son estudios de observación. Muestran quién sangró más, no prueban por sí solos la causa.',
        '¿Y el celecoxib, que cuida más el estómago? En personas que ya habían sangrado, tomado solo, casi una de cada once volvió a sangrar en un año. Con un IBP al lado, ninguna [10]. Fíjate en lo que eso enseña. En alguien como Eneida, **ni el AINE más cuidadoso basta sin protección**.',
      ],
    },
    {
      titulo: 'Escoger el escudo',
      parrafos: [
        'El escudo más estudiado es el IBP. Una revisión reciente reunió doce ensayos con más de ocho mil personas que tomaban un AINE. Con el IBP hubo **cerca de un tercio de las úlceras** que con el placebo. Sobre los sangrados y perforaciones, los datos apuntan en la misma dirección, pero son pocos y la certeza es baja [2]. Hay que decirlo así: protege bien contra la úlcera, y probablemente contra lo grave.',
        '¿A quién se le pone? No a todo el que toma tres días de ibuprofeno. Se le pone a quien ya tuvo una úlcera, a quien toma además anticoagulantes, aspirina o corticoides, y a muchas personas mayores que necesitan un AINE de forma continua [11,12]. Y cuando el AINE se va, el escudo también debería irse. Si no, nace otro frasco que nadie recuerda por qué existe.',
        'En el caso extremo, el de quien sangró, necesita aspirina por el corazón y no puede vivir sin antiinflamatorio, un ensayo comparó dos salidas. Todas las personas recibieron un IBP. Con celecoxib volvió a sangrar cerca de una de cada dieciocho. Con naproxeno, una de cada ocho [13]. Es mejor. No es cero. Y el celecoxib tiene sus propios riesgos para el corazón, así que esa decisión no se toma en un mostrador.',
      ],
    },
    {
      titulo: 'Lo que Eneida se llevó',
      parrafos: [
        'Vacías la bolsa y la ordenas en dos filas. En una, lo que cura: el omeprazol y los antibióticos, que se toman completos y sin saltarse días. En la otra, lo que se queda pero se vigila: la aspirina y la sertralina. La aspirina se la formularon por un infarto de hace tres años. **No se suspende por miedo al estómago**. Su cardiólogo lo sabe, y el hospital la reinició. Tu trabajo es que nadie la quite por su cuenta.',
        'El naproxeno no se lo vendes. Pero un «no» sin alternativa dura hasta la farmacia de la esquina. Así que le preguntas por la rodilla. Le duele después de clase, no antes. Acuerdan acetaminofén en las dosis de su etiqueta, hielo al terminar y una cita con su médico para hablar de fisioterapia y de otras opciones. Le escribes en la tapa del omeprazol los nombres que no debe comprar: naproxeno, diclofenaco, ibuprofeno, ketorolaco.',
        'Quedan dos fechas. Una prueba para confirmar que la bacteria se fue. Y una endoscopia de control. Las úlceras del **estómago**, a diferencia de las del duodeno, se vuelven a mirar hasta que cierran, porque algunas esconden un cáncer [11].',
        'También le enseñas a su alumna, que es quien la acompaña. Heces negras y pegajosas, vómito con sangre o como café molido, un desmayo, o un dolor de barriga que llega de golpe como una puñalada. Con cualquiera de esas, urgencias. Tres meses más tarde Eneida te manda un video. Baila la mitad del ensayo y dirige la otra mitad sentada, con el bastón marcando el compás.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Cuatro cosas que empujan hacia el sangrado',
      alt: 'La bacteria casi duplica el riesgo de sangrado, los AINE lo multiplican por casi cinco, juntos por seis, y un antidepresivo ISRS con un AINE por cuatro.',
      origen: 'Lo que Eneida tenía encima',
      nodos: [
        { icono: 'Bug', titulo: 'H. pylori', efecto: 'Casi 2 veces', texto: 'Inflama la pared del estómago y debilita su defensa [4].', tono: 'normal' },
        { icono: 'Pill', titulo: 'Un AINE', efecto: 'Casi 5 veces', texto: 'Quita las prostaglandinas que ordenan producir moco [4].', tono: 'alerta' },
        { icono: 'Layers', titulo: 'Los dos juntos', efecto: '6 veces', texto: 'No hay que escoger un culpable: se suman [4].', tono: 'alto' },
        { icono: 'Droplets', titulo: 'Un AINE con un ISRS', efecto: '4 veces', texto: 'La sertralina y sus parientes dificultan un poco la coagulación [5].', tono: 'alto' },
      ],
      resultado: 'Las cifras vienen de estudios distintos y no se multiplican entre sí. Sirven para ordenar, no para calcular.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Riesgo de sangrado o perforación con cada AINE',
      alt: 'Frente a no tomar AINE, el riesgo va de 1,45 veces con celecoxib y 1,84 con ibuprofeno a 4,1 con naproxeno, 7,43 con piroxicam y 11,5 con ketorolaco.',
      eje: 'Cuántas veces el riesgo de quien no toma AINE.',
      barras: [
        { etiqueta: 'Celecoxib', valor: 1.45, min: 1.17, max: 1.81, rotulo: '1,45', tono: 'bien' },
        { etiqueta: 'Ibuprofeno', valor: 1.84, min: 1.54, max: 2.2, rotulo: '1,84', tono: 'bien' },
        { etiqueta: 'Diclofenaco', valor: 3.34, min: 2.79, max: 3.99, rotulo: '3,34', tono: 'normal' },
        { etiqueta: 'Meloxicam', valor: 3.47, min: 2.19, max: 5.5, rotulo: '3,47', tono: 'normal' },
        { etiqueta: 'Naproxeno', valor: 4.1, min: 3.22, max: 5.23, rotulo: '4,10', tono: 'alerta' },
        { etiqueta: 'Piroxicam', valor: 7.43, min: 5.19, max: 10.63, rotulo: '7,43', tono: 'alto' },
        { etiqueta: 'Ketorolaco', valor: 11.5, min: 5.56, max: 23.78, rotulo: '11,50', tono: 'alto' },
      ],
      referencia: { valor: 1, texto: 'sin AINE' },
      nota: 'Estudios de observación. Las dosis altas suben el riesgo entre dos y tres veces frente a las bajas.',
      fuente: 'elaborado con la referencia 1.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: '¿Qué protección le falta a esta persona?',
      alt: 'Sin factores no hace falta escudo; con edad avanzada u otros medicamentos se agrega un IBP; tras un sangrado se evita el AINE y, si es inevitable, se usa celecoxib con IBP.',
      columnas: ['Quién es', 'Qué conviene', 'Qué dice la evidencia'],
      filas: [
        ['Persona joven, tres días de ibuprofeno', 'Dosis baja y poco tiempo. Sin escudo', 'El riesgo crece con la dosis y con los días [1]'],
        ['Va a empezar un AINE por meses', 'Buscar y eliminar H. pylori antes', 'Ayuda más en quien nunca lo ha tomado [8]'],
        ['Mayor de 75 años, o con corticoide, anticoagulante o aspirina', 'Evitar el AINE. Si no se puede, agregar un IBP', 'Lo piden los criterios de Beers [12]'],
        ['Ya sangró por una úlcera', 'Otro analgésico. Si no alcanza, celecoxib con IBP, decidido por su médico', 'Con celecoxib solo volvió a sangrar el 8,9 % en un año; con IBP, nadie [10]'],
        ['Ya sangró y necesita aspirina', 'Mantener la aspirina con IBP. Naproxeno, no', 'Naproxeno con IBP: 12,3 % volvió a sangrar en 18 meses [13]'],
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato',
      titulo: 'Quitar la bacteria no vuelve seguro al naproxeno',
      dato: '18,8 % frente a 4,4 %',
      texto: 'Es la probabilidad de volver a sangrar en seis meses con naproxeno: la primera, tras eliminar H. pylori; la segunda, con omeprazol diario [6]. Todas esas personas ya habían sangrado una vez.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer toma sertralina desde hace un año, sin problemas. Hoy compra diclofenaco para dos semanas. ¿Qué cambia?',
      opciones: [
        { texto: 'Nada, porque la sertralina no afecta el estómago.', correcta: false, retro: 'No lo irrita, pero dificulta un poco la coagulación. Junto a un AINE, el riesgo de sangrar sube [5].' },
        { texto: 'Conviene buscar otro analgésico o hablar de protección.', correcta: true, retro: 'La mezcla lleva el riesgo a unas cuatro veces el habitual [5]. Muchas veces el acetaminofén resuelve sin crear el problema.' },
        { texto: 'Debe suspender la sertralina mientras toma el diclofenaco.', correcta: false, retro: 'Suspender un antidepresivo de golpe tiene su propio daño. Es más fácil y más seguro cambiar el analgésico.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Alguien pide ketorolaco «porque el ibuprofeno es muy suave». ¿Qué dato le ayuda a decidir mejor?',
      opciones: [
        { texto: 'Que el ketorolaco es solo para personas menores de 40.', correcta: false, retro: 'No es una regla de edad. El problema es cuánto aumenta el sangrado en cualquiera.' },
        { texto: 'Que los dos hacen lo mismo y solo cambia el precio.', correcta: false, retro: 'Los dos son AINE, pero su riesgo de sangrado es muy distinto.' },
        { texto: 'Que con ketorolaco el riesgo de sangrar es mucho mayor.', correcta: true, retro: 'Once veces frente a no tomar AINE, contra cerca de dos veces con ibuprofeno [1]. Un dolor de muela no vale ese precio sin una valoración.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'A un hombre de 80 años con aspirina le formulan meloxicam para tres meses. No trae IBP. ¿Qué haces?',
      opciones: [
        { texto: 'Lo entrego, porque el meloxicam casi no daña el estómago.', correcta: false, retro: 'En los datos se parece al diclofenaco, no al celecoxib [1]. Y aquí hay edad y aspirina.' },
        { texto: 'Llamo a quien formuló y propongo otro analgésico o un IBP.', correcta: true, retro: 'Tiene dos razones para protegerse. La mejor salida puede ser no usar el AINE; la segunda, usarlo con escudo [12].' },
        { texto: 'Le digo que suspenda la aspirina durante esos tres meses.', correcta: false, retro: 'Quitar la aspirina puede costarle un infarto. Esa decisión nunca se toma en el mostrador.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Mira el AINE que más preocupa', texto: 'Revisa en el ketorolaco cuántos días se puede usar y en quién se evita.', boton: 'Ver el ketorolaco', ruta: '/vademecum/ketorolaco' },
    { titulo: 'Otra rodilla, otra decisión', texto: 'Un caso de artrosis donde hay que escoger el analgésico sin olvidar el estómago.', boton: 'Resolver el caso', ruta: '/casos-clinicos/artrosis' },
  ],
  ejemploResuelto: {
    titulo: 'Convencer a Eneida con siete personas',
    enunciado: 'Eneida insiste: «¿Y cuánto me va a servir el omeprazol, si ya me quitaron la bacteria?». Usemos el ensayo de las personas que siguieron con naproxeno. A los seis meses volvió a sangrar el 18,8 % de quienes solo eliminaron la bacteria y el 4,4 % de quienes tomaron omeprazol [6]. Queremos una cifra que se pueda decir en voz alta.',
    pasos: [
      { titulo: 'Resta los dos riesgos', accion: '18,8 − 4,4 = 14,4 puntos.', porque: 'La resta dice cuántas personas de cada cien se libraron de sangrar.' },
      { titulo: 'Conviértelo en personas', accion: '100 ÷ 14,4 = 6,9. Es decir, unas 7.', porque: 'Significa que por cada siete personas con omeprazol, durante seis meses, una se salvó de volver a sangrar.' },
      { titulo: 'Revisa si se le parece', accion: 'Las personas del ensayo ya habían sangrado y tenían la bacteria. Eneida también.', porque: 'En alguien que nunca sangró, el beneficio sería mucho menor. El número no se traslada solo.' },
      { titulo: 'Di también lo que queda', accion: 'Aun con omeprazol, volvió a sangrar el 4,4 %: casi una de cada veintitrés.', porque: 'El escudo reduce el riesgo, no lo borra. Por eso la primera opción es no tomar naproxeno.' },
    ],
    conclusion: 'A Eneida se lo dices así: «Quitar la bacteria no alcanza. Con el naproxeno, una de cada cinco personas como usted volvió a sangrar en seis meses». Es corto, es cierto y se entiende.',
  },
  practica: {
    titulo: 'La fórmula de Aníbal', objetivo: [2, 3],
    enunciado: 'Aníbal tiene 71 años y repara redes de pesca en Tolú. Sangró por una úlcera hace dos años, y le eliminaron la bacteria. Toma aspirina por un infarto. Un médico que no conocía su historia le formuló naproxeno de 500 mg dos veces al día con omeprazol. En el ensayo de personas como él, todas con IBP, a los 18 meses volvió a sangrar el 12,3 % con naproxeno y el 5,6 % con celecoxib [13].',
    preguntas: [
      '¿A cuántas personas habría que darles celecoxib en lugar de naproxeno para evitar un sangrado?',
      '¿La fórmula está bien porque trae omeprazol?',
      '¿Qué le escribes al médico?',
    ],
    pistas: [
      'Haz la misma resta del ejemplo y divide 100 por el resultado.',
      'Mira cuánta gente volvió a sangrar aun con el escudo puesto.',
      'Una nota útil trae un dato que el médico no tenía, y una propuesta.',
    ],
    solucion: [
      '**Unas 15 personas durante año y medio.** 12,3 − 5,6 = 6,7 puntos; 100 ÷ 6,7 = 14,9.',
      '**No basta.** El omeprazol ayuda, pero con naproxeno volvió a sangrar una de cada ocho. En alguien que ya sangró y toma aspirina, los autores del ensayo piden evitarlo [13].',
      '**Una nota corta:** «Aníbal sangró por úlcera hace dos años y toma aspirina por un infarto. Sugiero valorar acetaminofén u otra opción sin AINE. Si es indispensable, la evidencia favorece celecoxib con IBP, sopesando el riesgo del corazón».',
      'No entregas el naproxeno mientras tanto. Y no quitas la aspirina.',
    ],
  },
  caso: {
    titulo: 'El dolor que llegó de golpe', objetivo: [4],
    contexto: 'Teresita, de 58 años, toma piroxicam por su cuenta desde hace dos meses. Su hijo entra corriendo. Hace una hora ella sintió un dolor en la boca del estómago «como si le hubieran clavado un cuchillo». Está acostada, quieta, sudando. No deja que nadie le toque la barriga, que está dura como una tabla. No ha vomitado. El hijo pide una inyección para el dolor.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que le dé doble dosis de omeprazol y la observe esta noche.', correcta: false, retro: 'Ningún IBP cierra un agujero. Esperar la noche puede costarle la vida.' },
      { texto: 'Que la lleve a urgencias ya y no le dé nada por la boca.', correcta: true, retro: 'Dolor súbito, abdomen duro y un AINE de alto riesgo: puede ser una perforación. Se opera en horas. Que lleve la caja del piroxicam.' },
      { texto: 'Que le ponga la inyección y consulte si el dolor regresa.', correcta: false, retro: 'Aliviar el dolor puede esconder el problema mientras avanza. Y si la inyección es otro AINE, lo empeora.' },
      { texto: 'Que tome un antiácido y suspenda el piroxicam desde ahora.', correcta: false, retro: 'Suspenderlo es correcto, pero no alcanza. Esto ya no es una acidez.' },
    ],
  },
  errores: [
    { error: 'Decir que con comida el AINE ya no hace daño.', correccion: 'La comida calma la molestia. El daño viene desde la sangre, al quitar las prostaglandinas que protegen el estómago.' },
    { error: 'Pensar que sin bacteria se puede tomar cualquier AINE.', correccion: 'En quienes ya habían sangrado, casi una de cada cinco volvió a sangrar en seis meses con naproxeno [6].' },
    { error: 'Suspender la aspirina del corazón por una úlcera.', correccion: 'Esa decisión es del médico que la formuló. Casi siempre se protege el estómago y la aspirina continúa.' },
    { error: 'Agregar un IBP a todo el que compra tres días de ibuprofeno.', correccion: 'El escudo es para quien tiene riesgo. Lo demás son frascos que después nadie sabe por qué se toman.' },
    { error: 'Dar de alta una úlcera del estómago cuando deja de doler.', correccion: 'Necesita una endoscopia de control hasta verla cerrada, porque algunas esconden un cáncer [11].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo daña un AINE el estómago si el dolor está en la rodilla?', respuesta: 'Bloquea las enzimas COX en todo el cuerpo. Con eso también frena las prostaglandinas que ordenan producir el moco protector.' },
    { objetivo: 1, pregunta: '¿Qué pasa con el riesgo de sangrado si coinciden la bacteria y un AINE?', respuesta: 'Se suman. Llega a unas seis veces el de alguien que no tiene ninguno de los dos.' },
    { objetivo: 2, pregunta: 'Ordena de menor a mayor riesgo: naproxeno, ketorolaco, ibuprofeno.', respuesta: 'Ibuprofeno, naproxeno, ketorolaco. Y recuerda que una dosis alta sube el riesgo de cualquiera.' },
    { objetivo: 3, pregunta: '¿Cuándo conviene buscar H. pylori por un AINE?', respuesta: 'Antes de empezarlo por largo tiempo, sobre todo si hubo una úlcera. En quien ya lleva años tomándolo, ayuda menos.' },
    { objetivo: 3, pregunta: 'Alguien ya sangró y no puede dejar el antiinflamatorio. ¿Qué dice la evidencia?', respuesta: 'Celecoxib junto con un IBP es lo que menos resangrado mostró. Lo decide el médico, porque también cuenta el riesgo del corazón.' },
    { objetivo: 4, pregunta: '¿Qué señales mandan a urgencias?', respuesta: 'Heces negras y pegajosas, vómito con sangre o como café molido, desmayo, o un dolor súbito con el abdomen duro.' },
  ],
  resumen: [
    'La bacteria y los AINE **se suman**. No hace falta escoger un culpable.',
    'Eliminar H. pylori **no vuelve seguro al naproxeno** en quien ya sangró.',
    'El nombre del AINE importa, y la **dosis** también. El ketorolaco está muy por encima de los demás.',
    'El IBP es un buen escudo para quien tiene riesgo. **Reduce, no borra**.',
    'La aspirina del corazón **no se quita en el mostrador**. Y una úlcera del estómago se vuelve a mirar.',
  ],
  referencias: [SOS, COCHRANE_IBP, KAVITT, HUANG, ISRS, CHAN2001, HEAT, VERGARA, MEDIO_ORIENTE, CHAN2007, PRIMER, BEERS, CONCERN],
  keywords: ['úlcera péptica por aine', 'gastroprotección con omeprazol', 'naproxeno y úlcera', 'ketorolaco sangrado', 'aspirina y úlcera', 'celecoxib con ibp'],
};
