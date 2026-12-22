/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Nassar 2025, Wu 2024, Gembillo 2026,
 *     Gori 2026, Craciun 2026 y los casos de las imágenes (Naddaf 2024, Lee 2019).
 *   Solo el resumen: TRANSFORM-HF y ReBIC-1.
 *
 * NO se abrió ninguna ficha técnica. No se afirma qué presentaciones de torasemida
 * o bumetanida hay en Colombia: la clase pide confirmarlo.
 *
 * Diferencias entre fuentes. Torasemida que equivale a 40 mg de furosemida oral:
 * de 10 a 20 mg (Nassar) o 20 mg (Gembillo). Bumetanida: 1 mg equivale a 20 a
 * 40 mg de furosemida (Nassar) o a 40 mg (Gembillo). Absorción de la furosemida:
 * 10 a 90 % (Nassar), cerca de 50 % en promedio (Wu). El rango de peso con dosis
 * ajustable en casa es un algoritmo de autores, no un ensayo; Craciun advierte
 * que solo es seguro con vigilancia fiable y acceso rápido al equipo.
 *
 * Cálculos propios: 4 × 10 = 40 mg de torasemida. Con 20 = 40, son 80 mg de
 * furosemida; con 10 = 40, son 160 mg. Frente a sus 40 mg: 2 y 4 veces más.
 * Peso: 62,4 − 58,2 = 4,2 kg.
 * Bumetanida 2 mg: 40 a 80 mg (Nassar), 80 mg (Gembillo).
 */
import { CRACIUN, GEMBILLO, GORI, NASSAR, REBIC, TRANSFORM, WU } from './fuentes.mjs';

export default {
  titulo: 'Diuréticos de asa en IC: furosemida, torasemida y bumetanida — dosis, equivalencias y autoajuste',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Hoy vas a hacer cuentas con una mujer que pasó treinta años cambiando billetes en la frontera. Ella sabe mejor que nadie que cuarenta no siempre es igual a cuarenta.' },
  objetivo: 'El objetivo de esta clase es que puedas comparar los tres diuréticos de asa, convertir una dosis sin equivocarte y explicar cómo se usa un plan escrito para ajustar el diurético en casa.',
  gancho: {
    titulo: 'Cuatro pastillas para completar cuarenta',
    texto: 'Edilma trabajó treinta años en una casa de cambio de Cúcuta. Contaba billetes sin mirarlos. Hoy, a los sesenta y seis, le cuesta abrir el monedero: los dedos se le encogen solos. «Calambres», dice. «Hace cinco días». También hace cinco días que no conseguía su furosemida de cuarenta. Su sobrino le trajo otra del mismo tipo, torasemida de diez. «Hicimos la cuenta en la mesa», cuenta. «Si la mía es de cuarenta y esta es de diez, son cuatro». Saca el blíster. Faltan veinte pastillas.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una química farmacéutica revisa un pastillero junto a un hombre mayor, en una mesa.',
      pie: 'Pide ver los blísteres y cuenta los espacios vacíos. Dicen lo que la persona tomó de verdad.',
    },
    {
      tipo: 'revista', despuesDe: 3,
      src: '/img/clases/pies-y-pierna-con-edema.webp', ancho: 800, alto: 264,
      credito: { fuente: 'Lee G, Cho JH, Son CG, et al. Medicine (Baltimore). 2019;98(41):e17551, figura 1', url: 'https://doi.org/10.1097/MD.0000000000017551', licencia: 'CC BY 4.0', cambios: 'Recorte: fila superior, al ingreso.' },
      alt: 'Tres vistas de los pies y una pierna muy hinchados, con la piel tensa y los tobillos borrados.',
      pie: 'Un hombre de sesenta y cuatro años con meses de edema que no cedía con diuréticos. Su causa era el hígado, no el corazón. Antes de subir una dosis conviene saber de dónde viene el líquido.',
    },
    {
      tipo: 'revista', despuesDe: 4,
      src: '/img/clases/vena-cava-normal-y-dilatada-en-ecografia.webp', ancho: 736, alto: 271,
      credito: { fuente: 'Naddaf N, Dianati Maleki N, Goldschmidt ME, et al. J Pers Med. 2024;14(7):766, figura 7', url: 'https://doi.org/10.3390/jpm14070766', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos ecografías de la vena cava: a la izquierda delgada y se cierra al inspirar; a la derecha, ancha y casi no cambia.',
      pie: 'La vena que devuelve la sangre al corazón, vista con ecografía. A la izquierda mide 17 milímetros y se cierra a la mitad al tomar aire. A la derecha mide 30 y casi no se mueve: está llena. Así puede confirmar el equipo cuál es el peso seco de alguien.',
    },
  ],
  activacion: [
    { pregunta: 'La furosemida quita la hinchazón en horas. ¿Por qué no se cuenta entre los cuatro pilares?', respuesta: 'Porque alivia, pero no se ha demostrado que alargue la vida. Es indispensable cuando hay líquido de más. Cuando no lo hay, se usa la dosis más baja que mantenga seco, o ninguna.' },
    { pregunta: '¿Qué pasa si alguien toma el doble de diurético durante una semana?', respuesta: 'Pierde agua, sodio, potasio y magnesio. Aparecen calambres, mareo, boca seca y sube la creatinina. Puede llegar a una arritmia o a una caída.' },
  ],
  objetivos: [
    'Comparar absorción, duración y potencia de furosemida, torasemida y bumetanida.',
    'Convertir la dosis de un diurético de asa a otro y reconocer el margen de incertidumbre.',
    'Identificar las señales de exceso y de falta de diurético.',
    'Explicar las condiciones que hacen seguro un plan escrito de ajuste en casa.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Diurético de asa', definicion: 'Bloquea la salida de sal en un tramo del riñón llamado asa. Hace orinar sal y agua en pocas horas.' },
    { icono: 'Scale', termino: 'Dosis equivalente', definicion: 'La cantidad de un medicamento que produce un efecto parecido al de otro. No son los mismos miligramos.' },
    { icono: 'Target', termino: 'Peso de referencia', definicion: 'El peso sin líquido de más, fijado en consulta. También se llama peso seco. Es el punto con el que se compara cada mañana.' },
    { icono: 'FileText', termino: 'Plan escrito', definicion: 'Hoja firmada por quien formula. Dice qué hacer si el peso sube o baja, por cuántos días y a quién llamar.' },
  ],
  mapa: {
    centro: 'Diurético de asa sin tropiezos',
    ramas: [
      { titulo: 'Absorción', icono: 'Pill', nodos: ['Furosemida: muy variable', 'Las otras dos: más parejas'] },
      { titulo: 'Equivalencia', icono: 'Scale', nodos: ['40 mg de furosemida', '10 a 20 mg de torasemida', '1 mg de bumetanida, o más'] },
      { titulo: 'Señales', icono: 'AlertTriangle', nodos: ['De más: calambres y mareo', 'De menos: peso y almohadas'] },
      { titulo: 'En casa', icono: 'FileText', nodos: ['Pesarse cada mañana', 'Plan escrito y acordado'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que vale cada billete',
      parrafos: [
        'Le preguntas a Edilma cuántos pesos le daban por un billete de veinte dólares. Se ríe. Depende del día, contesta. ¿Y nunca le entregaste veinte pesos a alguien que traía veinte dólares? «Me habrían linchado».',
        'Pues eso fue lo que pasó en la mesa de su casa. El número era el mismo, pero **la moneda era otra**. Diez miligramos de torasemida no son diez miligramos de furosemida.',
        'La tasa de cambio es esta. Cuarenta miligramos de furosemida por boca equivalen a unos diez o veinte de torasemida [1]. Otra revisión pone veinte, y advierte que varía mucho de una persona a otra [2].',
        'Rehaz la cuenta con ella. Cuatro pastillas de diez son cuarenta miligramos de torasemida. Con la tasa más prudente, eso es como tomar ochenta de furosemida. Con la otra, ciento sesenta. Edilma lleva cinco días con **entre el doble y el cuádruple** de su dosis. Deja el monedero en el mostrador. «Con razón», dice. «Me estafé yo misma».',
      ],
    },
    {
      titulo: 'Tres parientes con distinto carácter',
      parrafos: [
        'Los tres hacen lo mismo y en el mismo lugar. En dosis equivalentes, sacan una cantidad parecida de sal [1]. Se diferencian en cómo llegan.',
        'La furosemida es la más usada y la más caprichosa. Por boca se absorbe la mitad, en promedio [3]. Pero entre una persona y otra puede ir del diez al noventa por ciento, y empeora cuando el intestino también está hinchado [1]. Eso explica una frase que habrás oído: «tomo lo mismo y ya no me hace». A veces la pastilla no ha dejado de servir. **No está entrando.**',
        'Y entrar no es llegar. El diurético trabaja desde adentro del tubo por donde pasa la orina. Para eso, el riñón tiene que recogerlo de la sangre y soltarlo ahí. Los antiinflamatorios como el ibuprofeno le estorban en ese paso [3]. Por eso, cuando a alguien se le hinchan los pies de un momento a otro, conviene preguntar qué se tomó para el dolor antes de pedir más furosemida.',
        'La torasemida y la bumetanida entran mejor, siempre por encima del ochenta por ciento [3]. La torasemida además dura más en la sangre. Con esas ventajas, muchos pensaron que alargaría la vida.',
        'Se puso a prueba con casi tres mil personas que salían del hospital. La mitad recibió torasemida y la mitad furosemida. A los diecisiete meses, habían muerto veintiséis de cada cien en los dos grupos [4]. Hubo cambios de un medicamento a otro durante el estudio, y eso puede tapar una diferencia pequeña. Una grande, no.',
        'La conclusión es práctica. Se usa la que se consiga siempre y le sirva a esa persona, sin prometerle más vida por cambiar de marca o de nombre. Antes de proponer un cambio, confirma que tenga registro vigente, en qué presentación viene y si se podrá volver a conseguir el próximo mes.',
      ],
    },
    {
      titulo: 'Cuando sobra y cuando falta',
      parrafos: [
        'Edilma se pesa todos los días, como le enseñaron. Tiene los números en el teléfono. El lunes pasado, sesenta y dos con cuatro. Hoy, cincuenta y ocho con dos. **Perdió más de cuatro kilos en cinco días**, y no fue por la dieta.',
        'Le mides la presión: noventa y cuatro sentada, setenta y ocho de pie, con mareo. La lengua está seca. No tiene nada de edema. Los calambres hablan de sodio, potasio y magnesio que se fueron por la orina.',
        'Esto no se resuelve con suero casero en el mostrador. Hubo una mujer de setenta años que tomaba furosemida con otro diurético. Llevaba tres semanas débil y cayéndose. Llegó al hospital con el potasio en 2,1 y el riñón lesionado [1]. Un potasio así puede parar un corazón.',
        'La falta se ve al revés. El peso sube, los zapatos aprietan, aparece otra almohada. Dos kilos o más en dos días merecen una llamada [5]. En las dos direcciones, la balanza avisa días antes que el cuerpo.',
      ],
    },
    {
      titulo: 'La hoja que va en la nevera',
      parrafos: [
        'Llamas a la médica y Edilma sale para el laboratorio esa misma tarde. El potasio está en 3,2 y la creatinina subió. La médica suspende el diurético dos días, repone el potasio y la cita al tercero. Cuando vuelve, le hace una propuesta: que ella misma ajuste la dosis según el peso.',
        'Suena riesgoso después de lo que pasó. No lo es, si está bien hecho. Algunos autores recomiendan fijar en la consulta un peso de referencia y un rango, y dar **instrucciones escritas por quien formula** para subir o bajar la dosis [1]. Es la opinión de especialistas, no el resultado de un ensayo.',
        'La revisión que recoge la guía de 2026 pone la condición que falta. Ese plan solo es seguro si la persona se puede vigilar bien y si alguien le contesta rápido. Sin eso, los cambios por cuenta propia deshidratan o retrasan una urgencia [6].',
        'Edilma cumple. Se pesa, anota, tiene quién le conteste. Y sabe de tasas de cambio. En su hoja queda el medicamento con su dosis, el peso de referencia, qué hacer si sube, qué hacer si baja y por cuántos días. Al final van dos teléfonos.',
      ],
    },
    {
      titulo: 'La dosis más pequeña que alcanza',
      parrafos: [
        'Queda una pregunta que casi nadie hace: ¿cuánto diurético necesita Edilma de verdad?',
        'Se busca la dosis más baja que la mantenga seca [3]. A veces es ninguna. En Brasil les quitaron la furosemida a personas estables, sin edema y con dosis bajas. A los tres meses no se ahogaban más que las que siguieron tomándola. Tres de cada cuatro no necesitaron volver a ella [7].',
        'Hay una razón de peso para no dejarla de más. El diurético alivia y no protege. Pero gasta presión, potasio y riñón, justo lo que hace falta para subir los medicamentos que sí protegen. **Cada miligramo que sobra le quita espacio a otro.**',
        'Eso sí, no se quita por cuenta propia. Lo decide quien formula, en alguien estable, y con la balanza de testigo.',
      ],
    },
    {
      titulo: 'Los martes de bingo',
      parrafos: [
        'Antes de irse, Edilma pregunta algo en voz baja. «¿Y si un día no me la tomo?». La miras. «Es que los martes hay bingo. Con esa pastilla no puedo sentarme diez minutos. Entonces los martes no me la tomo. Desde febrero».',
        'Ahí estaba, y no salía en ninguna historia. Le explicas que la furosemida trabaja unas seis u ocho horas y después descansa [1]. No tiene que ser a las siete de la mañana. El martes la puede tomar al volver del bingo, si no es muy tarde y no le daña el sueño. Lo escriben en la hoja, con el visto bueno de la médica.',
        'Tres semanas después entra con el monedero cerrado y los dedos firmes. Su furosemida volvió a llegar. Pesa sesenta y uno con ocho, dentro del rango. Trae la caja vieja de torasemida para que la descartes.',
        'En el borde escribió con marcador, para el sobrino: «OJO. ESTA ES DE OTRA MONEDA». Y el martes ganó una licuadora.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los tres diuréticos de asa por vía oral',
      alt: 'La furosemida se absorbe de forma variable; la torasemida y la bumetanida, por encima de 80 %. A igual efecto, los miligramos son muy distintos.',
      columnas: ['Característica', 'Furosemida', 'Torasemida', 'Bumetanida'],
      filas: [
        ['Se absorbe', 'Cerca de 50 %; de 10 a 90 %', 'Más de 80 %', 'Más de 80 %'],
        ['Vida media', '1,5 a 2 horas', '3 a 4 horas', 'Cerca de 1 hora'],
        ['Duración del efecto', '6 a 8 horas', '6 a 8 horas', '4 a 6 horas'],
        ['Equivale a 40 mg de furosemida', '40 mg', '10 a 20 mg', '1 a 2 mg'],
      ],
      nota: 'Para la bumetanida, una fuente dice que 1 mg equivale a 20 a 40 mg de furosemida, y otra, a 40 mg. Para la torasemida, 10 a 20 mg y 20 mg. Son puntos de partida: después del cambio se vigila el peso.',
      fuente: 'referencias 1, 2 y 3.',
    },
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Tres pasos antes de orinar',
      alt: 'El diurético debe absorberse en el intestino, viajar en la sangre y ser recogido por el riñón; si falla un paso, el efecto se pierde.',
      origen: 'La persona toma la pastilla',
      nodos: [
        { dibujo: 'intestino', titulo: 'Se absorbe', efecto: 'Puede fallar', texto: 'Con el intestino hinchado entra menos, sobre todo la furosemida.', tono: 'alerta' },
        { dibujo: 'vaso', titulo: 'Viaja en la sangre', efecto: 'Pegado a la albúmina', texto: 'Con muy poca albúmina llega menos al riñón.', tono: 'normal' },
        { dibujo: 'rinon', titulo: 'Entra al tubo de la orina', efecto: 'Puede fallar', texto: 'Los antiinflamatorios y un riñón enfermo dificultan este paso.', tono: 'alerta' },
      ],
      resultado: 'Si la dosis dejó de funcionar, busca cuál paso falló antes de aumentarla.',
      fuente: 'referencias 1 y 3.',
    },
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Torasemida o furosemida al salir del hospital',
      alt: 'Las muertes y las muertes u hospitalizaciones fueron casi iguales con los dos medicamentos.',
      eje: 'Personas por cada 100',
      barras: [
        { etiqueta: 'Muerte, con torasemida', valor: 26.1, rotulo: '26,1', tono: 'normal' },
        { etiqueta: 'Muerte, con furosemida', valor: 26.2, rotulo: '26,2', tono: 'normal' },
        { etiqueta: 'Muerte u hospitalización al año, con torasemida', valor: 47.3, rotulo: '47,3', tono: 'alerta' },
        { etiqueta: 'Muerte u hospitalización al año, con furosemida', valor: 49.3, rotulo: '49,3', tono: 'alerta' },
      ],
      nota: 'Fueron 2859 personas, seguidas una mediana de 17,4 meses. Ninguna de las dos diferencias fue significativa.',
      fuente: 'ensayo TRANSFORM-HF, referencia 4.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'La hoja de Edilma',
      alt: 'Un plan escrito dice qué hacer si el peso está en el rango, si sube, si baja y cuándo ir a urgencias.',
      columnas: ['Si la balanza dice', 'Edilma hace', 'Y llama'],
      filas: [
        ['Entre 61 y 63 kilos', 'Su dosis de siempre', 'No hace falta'],
        ['Dos kilos más en dos días', 'La dosis extra que la médica escribió, máximo tres días', 'El mismo día'],
        ['Menos de 61 kilos, o mareo y calambres', 'No toma la dosis de ese día', 'El mismo día'],
        ['Vómito o diarrea', 'No toma la dosis mientras dure', 'El mismo día'],
        ['Ahogo en reposo, desmayo o confusión', 'Va a urgencias', 'De camino'],
      ],
      nota: 'Es el ejemplo de una persona. Los pesos, la dosis extra y los días los escribe quien formula, para cada quien. Sin plan escrito no se ajusta en casa.',
      fuente: 'elaborada con las referencias 1, 5 y 6.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'dato',
      dato: '40 = 10 a 20',
      titulo: 'La tasa que más se confunde',
      texto: 'Cuarenta miligramos de furosemida por boca equivalen a entre diez y veinte de torasemida. Nunca a cuarenta.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 2,
      pregunta: 'Un hombre toma furosemida de 80 mg al día por boca. Su médico quiere pasarlo a torasemida y te pregunta la dosis. ¿Qué respondes?',
      opciones: [
        { texto: 'Ochenta miligramos, para que el efecto sobre el líquido sea el mismo.', correcta: false, retro: 'Es el error de la mesa de Edilma. Serían entre dos y cuatro veces la dosis que necesita.' },
        { texto: 'Entre veinte y cuarenta miligramos, con control de peso en pocos días.', correcta: true, retro: 'Correcto. Si 40 equivalen a 10 o 20, entonces 80 equivalen a 20 o 40. Las fuentes no coinciden en la cifra exacta, y por eso se vigila el peso.' },
        { texto: 'Cinco miligramos, porque la torasemida se absorbe mucho mejor por boca.', correcta: false, retro: 'Se absorbe mejor, pero esa ventaja ya está incluida en la equivalencia. Con cinco se quedaría corto.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una mujer con furosemida dice que desde el sábado tiene calambres, boca seca y mareo. Pesa tres kilos menos que la semana pasada. ¿Qué te preocupa más?',
      opciones: [
        { texto: 'Que haya perdido agua, sodio y potasio, y necesite laboratorio hoy mismo.', correcta: true, retro: 'Así es. Es el cuadro de exceso de diurético. Un potasio bajo puede causar arritmias, y eso no se ve a simple vista.' },
        { texto: 'Que le falte magnesio, y por eso conviene ofrecerle hoy un suplemento.', correcta: false, retro: 'Puede faltarle, pero darle un suplemento y despedirla esconde el problema. Primero hay que saber por qué perdió tres kilos.' },
        { texto: 'Que esté entrando en congestión, y haya que aumentarle la furosemida.', correcta: false, retro: 'La congestión sube el peso. Aquí bajó. Aumentar la dosis la secaría todavía más.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Un hombre quiere «una hoja como la de mi vecina» para ajustar la furosemida. No tiene balanza y vive solo, en una vereda sin señal. ¿Qué haces?',
      opciones: [
        { texto: 'Le copias la hoja de la vecina, porque los pasos son iguales para todos.', correcta: false, retro: 'Los pesos y la dosis extra son de cada persona. La hoja de otra puede deshidratarlo.' },
        { texto: 'Le dices que tome otra pastilla cada vez que se vea los pies hinchados.', correcta: false, retro: 'Eso es ajustar a ciegas. Los pies avisan tarde, y además se hinchan por otras causas.' },
        { texto: 'Le cuentas a su médico qué falta, para dejarle una dosis fija por ahora.', correcta: true, retro: 'Correcto. Sin balanza ni quien le conteste, el plan flexible no es seguro [6]. Conseguir la balanza puede ser el primer paso.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa la furosemida', texto: 'Abre la ficha y ubica tres datos: con qué se toma, qué electrolitos baja y con qué medicamentos pierde efecto.', boton: 'Ver furosemida', ruta: '/vademecum/furosemida' },
    { titulo: 'Lleva las equivalencias a un caso', texto: 'Resuelve situaciones de insuficiencia cardíaca en las que hay que decidir si sobra o falta diurético.', boton: 'Resolver casos', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
  ],
  ejemploResuelto: {
    titulo: 'De la vena a la boca',
    enunciado: 'Un hombre está hospitalizado con furosemida de 40 mg por vena cada doce horas. Ya está seco y mañana se va. En la casa tomaba furosemida de 40 mg por boca al día. El equipo te pregunta a qué dosis por boca equivale lo que recibe hoy, y si debe irse con ella.',
    pasos: [
      { titulo: 'Suma la dosis del día', accion: '40 por 2 son 80 mg diarios por vena.', porque: 'Se compara día con día.' },
      { titulo: 'Pásala a la vía oral', accion: 'Por 2: son 160 mg por boca al día.', porque: 'Por boca se absorbe cerca de la mitad, así que se necesita el doble [2].' },
      { titulo: 'Pregunta si todavía la necesita', accion: '160 mg es lo que lo secó. No es, por fuerza, lo que lo mantiene seco.', porque: 'Al llegar al peso seco se busca la dosis más baja que lo conserve [3].' },
      { titulo: 'Propón cómo decidir', accion: 'Pasarlo hoy a la dosis por boca que escoja el equipo y mirar peso y orina antes de la salida.', porque: 'Si se vuelve a cargar de líquido, es mejor saberlo en el hospital [6].' },
      { titulo: 'Escribe la salida', accion: 'Dosis, peso de referencia, qué hacer si sube y fecha de control en una o dos semanas.', porque: 'Es lo que Edilma no tenía cuando le cambiaron la moneda.' },
    ],
    conclusion: 'La conversión da el punto de partida: 160 mg por boca. La dosis de salida la define cuánto necesita para seguir seco, y suele ser menor.',
  },
  practica: {
    titulo: 'Tres fórmulas sobre la mesa de cambio',
    objetivo: [1, 2],
    enunciado: 'Un servicio se queda sin furosemida oral por dos semanas. Hay torasemida de 10 mg y bumetanida de 1 mg. Tres personas toman furosemida: Pilar, 40 mg al día; Ovidio, 80 mg al día; Graciela, 40 mg cada doce horas. El comité te pide una tabla de conversión.',
    preguntas: ['¿A cuánta torasemida equivale la dosis diaria de cada quien?', '¿Y a cuánta bumetanida?', '¿Qué tres cosas pides para los siete días siguientes?'],
    pistas: ['Primero suma la dosis total del día.', 'Da un rango cuando las fuentes no coincidan.', 'Piensa en qué te habría avisado a tiempo del problema de Edilma.'],
    solucion: [
      'Torasemida: Pilar, 10 a 20 mg. Ovidio, 20 a 40 mg. Graciela suma 80 mg al día, así que también 20 a 40 mg.',
      'Bumetanida: Pilar, 1 a 2 mg. Ovidio y Graciela, 2 a 4 mg. El rango sale de que las fuentes no coinciden.',
      'En alguien estable y sin edema es prudente empezar por el extremo bajo. Si hay congestión, la decisión es de quien formula.',
      'Pides peso diario con un teléfono para avisar, presión de pie y, según el riesgo, potasio y creatinina en una semana.',
      'En la entrega dices el número de pastillas en voz alta, y que no se comparan los miligramos con la caja anterior.',
    ],
  },
  caso: {
    titulo: 'Dos kilos desde el jueves',
    objetivo: [3, 4],
    contexto: 'Un hombre de cincuenta y nueve años tiene un plan escrito por su cardióloga. Su peso de referencia es de 78 kilos. Si sube dos kilos en dos días, puede tomar una furosemida extra de 40 mg por máximo tres días, y debe llamar. Hoy es domingo. El jueves pesaba 78 y hoy pesa 82. Ya tomó la dosis extra el viernes, el sábado y esta mañana. Anoche durmió en una silla.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que siga con la dosis extra dos días más, porque a veces tarda en hacer efecto.', correcta: false, retro: 'El plan decía máximo tres días. Ya los usó, y pesa cuatro kilos más. Seguir es salirse del plan justo cuando avisa que no alcanza.' },
      { texto: 'Que hoy vaya a urgencias, porque el plan no funcionó y duerme sentado.', correcta: true, retro: 'Correcto. Cuatro kilos con tres días de dosis extra y ahogo al acostarse necesitan valoración hoy, y quizá diurético por vena. Que lleve la hoja y la lista.' },
      { texto: 'Que duplique hoy la dosis extra y espere a llamar mañana a la cardióloga.', correcta: false, retro: 'Nadie acordó esa dosis. Y dormir en una silla no espera al lunes.' },
      { texto: 'Que cambie la furosemida por torasemida, porque se absorbe mucho mejor.', correcta: false, retro: 'Quizá sea una buena idea más adelante. Hoy el problema es que está descompensado, y eso no se arregla cambiando de pastilla.' },
    ],
  },
  errores: [
    { error: 'Igualar miligramos al cambiar de un diurético de asa a otro.', correccion: 'Se usa la equivalencia: 40 mg de furosemida por boca son 10 a 20 mg de torasemida [1]. Y se vigila el peso.' },
    { error: 'Presentar la torasemida como el diurético que alarga la vida.', correccion: 'En el ensayo más grande murió la misma proporción con las dos [4]. Se escoge por absorción, acceso y respuesta.' },
    { error: 'Decirle a alguien que tome una pastilla extra «cuando se sienta hinchado».', correccion: 'El ajuste en casa necesita balanza, plan escrito por quien formula y alguien que conteste.' },
    { error: 'Mantener la misma furosemida durante años en alguien seco y estable.', correccion: 'Pregunta si se puede bajar. En personas seleccionadas, incluso retirarla no aumentó el ahogo [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la furosemida por boca puede dejar de hacer efecto en alguien con edema?', respuesta: 'Porque su absorción es muy variable y empeora cuando el intestino también está hinchado. La torasemida y la bumetanida se absorben de forma más pareja.' },
    { objetivo: 2, pregunta: '¿A cuánta furosemida equivalen 40 mg de torasemida?', respuesta: 'A entre 80 y 160 mg por boca, según la fuente que se use.' },
    { objetivo: 3, pregunta: 'Nombra dos señales de exceso y dos de falta de diurético.', respuesta: 'Exceso: calambres, mareo al pararse, boca seca o peso que cae. Falta: peso que sube, edema, ahogo al acostarse.' },
    { objetivo: 4, pregunta: '¿Qué necesita una persona para ajustar el diurético en su casa?', respuesta: 'Un plan escrito y acordado con quien la trata, balanza, un registro diario y un teléfono donde le contesten pronto.' },
  ],
  resumen: [
    'Los tres hacen lo mismo. Cambian la absorción, la duración y los miligramos.',
    'Cuarenta de furosemida por boca equivalen a diez o veinte de torasemida, y a uno o dos de bumetanida [1,2].',
    'La torasemida no redujo las muertes frente a la furosemida [4].',
    'Calambres, mareo y kilos perdidos: sobra diurético, y hace falta laboratorio.',
    'El ajuste en casa es seguro solo con plan escrito, balanza y alguien que conteste [6].',
  ],
  referencias: [NASSAR, GEMBILLO, WU, TRANSFORM, GORI, CRACIUN, REBIC],
  keywords: ['furosemida', 'torasemida', 'bumetanida', 'equivalencia de diuréticos de asa', 'peso seco', 'autoajuste del diurético', 'TRANSFORM-HF', 'insuficiencia cardíaca'],
};
