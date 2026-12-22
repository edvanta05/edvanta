/**
 * Fuentes abiertas en PubMed y PubMed Central el 22-dic-2026.
 *   Texto completo: Pereira y Manizales (2024), levofloxacino y rifampicina en el
 *     centro-occidente (2026), Fundación Santa Fe de Bogotá (2019), consenso de
 *     Medio Oriente (2025) y consenso brasileño (2026).
 *   Solo resumen: Tumaco (2012), Bogotá (2013), Cauca (2014), PCR en biopsias
 *     (2015), levofloxacino en Bogotá (2016), metronidazol en Popayán (2017),
 *     Medellín (2019), Bogotá con fracasos previos (2019), Túquerres y Tumaco
 *     (2021), macrólidos en Colombia (2022) y genomas de Nariño (2023).
 *   De esos artículos solo se cita lo que dice el resumen.
 *
 * No existe en estas fuentes un promedio nacional de resistencia, y la clase no
 * inventa uno. Cada cifra va con ciudad, año y método. Para claritromicina en
 * adultos, el muestreo con fecha clara más reciente que se encontró es de 2018.
 * El artículo de Pereira y Manizales da 81 % de resistencia a metronidazol en el
 * resumen y 83,3 % (35 de 42) en su tabla: aquí se dice «más de ocho de cada diez».
 *
 * Cálculos propios (intervalo de Wilson al 95 %):
 *   Ejemplo: 8 de 42 = 19,0 %; de 10,0 % a 33,3 %.
 *   Práctica: 12 de 102 = 11,8 %; 21 de 77 = 27,3 %; 27,3 ÷ 11,8 = 2,3.
 *   Errores: 0 de 31 admite hasta 11 %.
 * Imelda, Misael y Cenobia son personajes ficticios.
 */
import { BOGOTA_FSFB, BOGOTA_CLARITRO, CAUCA, ANDES_COSTA, TUMACO, PEREIRA, PCR_BIOPSIA, GENOMAS_NARINO, MEDELLIN, MEDIO_ORIENTE, BOGOTA_LEVO, POPAYAN_METRO, BRASIL5, EJE_LEVO, BOGOTA_FALLAS, MACROLIDOS } from './fuentes.mjs';

export default {
  titulo: 'Resistencia antimicrobiana de H. pylori en Colombia',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Hay preguntas que parecen de un minuto y se llevan una tarde. «¿Cuánta resistencia hay en Colombia?» es una de ellas. Te damos la bienvenida al Curso de Farmacología Gastrointestinal. En esta clase vas a recorrer el país con una lupa, de Tumaco a Medellín, y vas a descubrir por qué dos cifras muy distintas pueden ser verdad al mismo tiempo. Lleva un mapa en la cabeza: lo vamos a llenar juntos.' },
  objetivo: 'Hoy buscamos que puedas leer una cifra de resistencia de H. pylori y preguntarle tres cosas: de qué ciudad es, de qué año y con qué método se midió. Y que sepas usarla para conversar sobre un protocolo sin inventar un promedio nacional.',
  gancho: {
    titulo: 'Solo necesito un número',
    texto: 'Son las siete de la noche en Manizales. Te escribe Imelda, la jefe del servicio farmacéutico. Mañana hay comité y quiere cambiar el protocolo de H. pylori. «Ayúdame con la diapositiva cuatro», dice el mensaje. «Solo necesito un número: el porcentaje de resistencia a la claritromicina en Colombia». Parece fácil. Abres el computador, buscas, y en diez minutos tienes seis números: cero, cuatro, catorce, diecinueve, veinte, treinta y ocho. Todos son de Colombia. Todos están publicados. Imelda insiste: «¿Ya? Es que hoy vino otra vez don Misael, el recolector de café. No se curó con la triple y quiere saber por qué».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/estudio-en-linea.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer joven con uniforme clínico toma notas junto a varios libros y una tableta.',
      pie: 'Buscar la cifra toma diez minutos. Saber de dónde salió toma un poco más, y es lo que la vuelve útil.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/helicobacter-tiras-de-sensibilidad.webp', ancho: 711, alto: 668,
      alt: 'Placa de cultivo oscura con dos tiras de papel graduadas. Alrededor de cada tira hay una zona clara donde no creció la bacteria.',
      pie: 'Dos tiras con antibiótico sobre un cultivo de H. pylori: amoxicilina, marcada AC, y claritromicina, marcada CH. La zona limpia es donde la bacteria no pudo crecer. Se lee el número donde esa zona toca la tira. Es la muestra de una persona de Rumania que no había recibido tratamiento; no dice nada de Colombia, pero así se ve la prueba.',
      credito: { fuente: 'Costache C, Colosi HA, Grad S, et al. Antibiotics (Basel). 2023;12(12):1672, figura 2', url: 'https://doi.org/10.3390/antibiotics12121672', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/helicobacter-tira-de-mutaciones.webp', ancho: 711, alto: 376,
      alt: 'Tira de laboratorio con varias líneas oscuras. Una de ellas corresponde a una mutación que da resistencia a la claritromicina.',
      pie: 'La otra manera de preguntar. Esta tira no espera a que la bacteria crezca: busca en su material genético los cambios que dan resistencia. La línea rotulada 23S MUT3 indica que esta cepa resiste la claritromicina. Viene del mismo estudio, y es una sola muestra.',
      credito: { fuente: 'Costache C, Colosi HA, Grad S, et al. Antibiotics (Basel). 2023;12(12):1672, figura 1', url: 'https://doi.org/10.3390/antibiotics12121672', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si tuvieras que contestarle ya a Imelda, ¿sacarías el promedio de los seis números?',
      respuesta: 'Es la tentación. Pero sería como promediar la temperatura de Tumaco y la de Manizales: daría un clima que no existe en ninguna parte.',
    },
  ],
  objetivos: [
    'Explicar cómo se mide la resistencia y qué ve cada método.',
    'Ubicar las cifras colombianas con su ciudad, su año y su método.',
    'Reconocer por qué dos estudios del mismo lugar dan resultados distintos.',
    'Usar los datos locales en una decisión sin exagerar lo que dicen.',
  ],
  conceptos: [
    { icono: 'Ruler', termino: 'Concentración inhibitoria mínima', definicion: 'La menor cantidad de antibiótico que frena a la bacteria en el laboratorio. Se abrevia MIC. Si pasa de un límite acordado, la cepa se llama resistente.' },
    { icono: 'FlaskRound', termino: 'Dilución en agar', definicion: 'Se siembra la bacteria en varias placas, cada una con más antibiótico que la anterior. Se mira en cuál deja de crecer.' },
    { icono: 'Scan', termino: 'PCR', definicion: 'Prueba que copia un trozo del material genético para poder leerlo. Aquí busca los cambios que dan resistencia, sin cultivar la bacteria.' },
    { icono: 'Split', termino: 'Heterorresistencia', definicion: 'En un mismo estómago conviven bacterias sensibles y resistentes. Una sola biopsia puede no ver las dos [1].' },
    { icono: 'UserCheck', termino: 'Resistencia primaria', definicion: 'La que ya traía la bacteria en alguien que nunca recibió tratamiento. La que aparece después de un tratamiento fallido se llama secundaria.' },
  ],
  mapa: {
    centro: 'La diapositiva cuatro',
    ramas: [
      { titulo: 'Tres preguntas', icono: 'Search', nodos: ['¿Qué ciudad?', '¿Qué año?', '¿Qué método?'] },
      { titulo: 'Claritromicina', icono: 'MapPin', nodos: ['De 0 a 38 %', 'Cambia con el lugar', 'Límite: 15 %'] },
      { titulo: 'Los demás', icono: 'Pill', nodos: ['Metronidazol: muy alta', 'Levofloxacino: sube', 'Tetraciclina: casi nula'] },
      { titulo: 'Qué hacer', icono: 'ClipboardCheck', nodos: ['No promediar', 'Preguntar antes de entregar', 'Registrar quién se cura'] },
    ],
  },
  secciones: [
    {
      titulo: 'Seis números y ningún error',
      parrafos: [
        'Antes de contestarle a Imelda, haz lo que haría un buen periodista. No preguntes «cuánto». Pregunta **quién lo dice, dónde y cuándo**.',
        'El catorce es de Bogotá, de personas con dispepsia, en un artículo de 2013 [2]. El treinta y ocho también es de Bogotá, pero de una sola clínica y entre 2014 y 2016 [1]. El cuatro es del Cauca [3]. El cero, de Nariño [4]. El veinte, de Tumaco, que también queda en Nariño [5]. Y el diecinueve es de Pereira y Manizales [6]. Este último te hace levantar las cejas: es tu ciudad.',
        'Ninguno está mal. Lo que está mal es la pregunta. **No hay una resistencia de Colombia**. Hay muchas, repartidas por el mapa. Y no encontramos ningún estudio que haya medido el país completo de una sola vez, con el mismo método.',
      ],
    },
    {
      titulo: 'Cómo se le pregunta a una bacteria',
      parrafos: [
        'Hay dos maneras de saber si una cepa resiste. La primera es verla vivir. Se toma una biopsia, se cultiva y se le pone el antibiótico cerca. Si crece como si nada, resiste. Así funcionan la **dilución en agar** y las tiras graduadas, que se conocen como E-test.',
        'Suena sencillo, pero esta bacteria es delicada. Crece despacio, quiere poco oxígeno y se muere con facilidad. En el estudio de Pereira y Manizales, de cincuenta y seis cultivos positivos solo se pudo completar la prueba en cuarenta y dos [6]. El resto no creció bien o se contaminó.',
        'La segunda manera es leer su material genético. Con una **PCR** se buscan los cambios que vuelven inútil a la claritromicina. Es rápida y no necesita cultivo. En biopsias colombianas acertó por completo cuando se comparó con la dilución en agar. Con el levofloxacino, en cambio, la primera versión detectó apenas la mitad de las resistencias. Hubo que rediseñarla [7].',
        'Quédate con esa diferencia. Una prueba genética solo encuentra **lo que le enseñaron a buscar**. Si la bacteria resiste por otro camino, la prueba dirá que todo está bien.',
      ],
    },
    {
      titulo: 'El mapa de la claritromicina',
      parrafos: [
        'Ahora sí, saca el mapa. Empieza por el sur. En el **Cauca**, un estudio de 2014 encontró muy poca, cerca de cuatro de cada cien [3]. En **Nariño**, el análisis del material genético de 166 bacterias dio casi lo mismo [8].',
        'Sube al centro. En **Bogotá**, la cifra de 2013 quedaba apenas por debajo del límite de quince. La de la clínica, unos años más tarde, lo pasó de largo [1,2]. En **Medellín**, entre 2016 y 2017, casi diecinueve de cada cien [9].',
        'Y llega a tu casa. En **Pereira y Manizales** la vienen midiendo desde hace años, con el mismo grupo de investigación. Eso vale oro, porque deja ver el movimiento. Primero, cerca de cuatro de cada cien. En 2018, diecinueve [6]. Por primera vez pasó el límite de quince que usan las guías para dejar de dar la triple a ciegas [10].',
        'Hay que decir también lo que falta. Ese muestreo de 2018 es el más reciente que encontramos en adultos con fecha clara. De la Amazonía, la Orinoquía, La Guajira y buena parte de la costa Caribe **no encontramos datos de adultos**. Un espacio en blanco en el mapa no significa que allá no haya resistencia. Significa que nadie ha publicado que fue a mirar.',
      ],
    },
    {
      titulo: 'El misterio de Tumaco',
      parrafos: [
        'Vuelve un momento al Pacífico, porque ahí hay algo raro. Un estudio encontró en Tumaco una de las cifras más altas de resistencia a la claritromicina: casi veinte de cada cien. También la amoxicilina salió alta, en la misma proporción [5]. Años después otro grupo estudió el mismo puerto, y no encontró **ni una sola** cepa resistente a ninguna de las dos [4].',
        '¿Mejoró la bacteria? Es poco probable. Mira los detalles. El primero estudió a más de doscientas personas con gastritis. El segundo analizó treinta y una cepas de Tumaco. Cambian los años, las personas, el laboratorio y cuántas muestras hubo.',
        'Y hay algo más escondido. En la clínica de Bogotá, a cada persona le tomaron biopsia de dos partes del estómago. En cinco de ellas aparecieron **las dos bacterias juntas**, la sensible y la resistente [1]. Con una sola biopsia, algunas habrían recibido el resultado equivocado. A eso se le llama heterorresistencia, y explica más de un tratamiento que falló «sin razón».',
        'No sabemos cuál de los dos estudios retrata mejor a Tumaco hoy. Y se vale decirlo así. Lo que no se vale es escoger el que más nos guste.',
      ],
    },
    {
      titulo: 'Los otros antibióticos',
      parrafos: [
        'Con el **metronidazol** el mapa se pinta casi de un solo color. En Pereira y Manizales lo resisten más de ocho de cada diez cepas [6]. En Tumaco, todas las del segundo estudio [4]. En Popayán, casi ocho de cada diez muestras traían los cambios genéticos que la favorecen [12]. Asusta, pero recuerda que en la cuádruple con bismuto la dosis alta suele vencer esa resistencia [13]. En otros esquemas, no.',
        'Con el **levofloxacino** preocupa la velocidad. En Bogotá pasó de cerca de doce de cada cien en 2009 a veintisiete en 2014 [11]. En el centro occidente del país ronda una de cada cuatro [14]. Y en cinco personas de Bogotá que ya habían fracasado tres o cuatro veces, **todas** las cepas lo resistían [15]. Es el antibiótico que mucha gente guarda «por si falla el primero». Conviene saber que quizá ya no esté ahí.',
        'La buena noticia es la **tetraciclina**. En Pereira y Manizales, ninguna cepa la resistió [6]. En Tumaco y Túquerres, una sola [4]. La **amoxicilina** casi siempre se conserva, aunque ya aparecen cifras que hay que vigilar, como la de casi una de cada diez en el Eje Cafetero [6].',
        'Un aviso para cuando leas más. Los estudios de genomas dan a veces cifras mucho más altas de resistencia a la amoxicilina. En Nariño, una de cada cuatro [8]. Son mutaciones vistas en el computador. No siempre equivalen a una bacteria que sobrevive al antibiótico.',
      ],
    },
    {
      titulo: 'Lo que le escribiste a Imelda',
      parrafos: [
        '¿De dónde sale todo esto? En parte, de nosotros. Un estudio revisó a más de nueve mil personas en Colombia que recibieron antibióticos de la familia de la claritromicina. Casi una de cada tres los recibió para algo que no estaba aprobado, como un resfriado [16]. Y quien ya había recibido tratamiento contra H. pylori tuvo más del triple de riesgo de llevar una cepa resistente a la claritromicina [1].',
        'A las nueve de la noche le mandas la diapositiva. No lleva un número. Lleva una frase y un mapa: «En Manizales y Pereira, **diecinueve de cada cien en 2018**, medido con E-test en cuarenta y dos cepas. Pasa del límite de quince. No hay un dato nacional». Debajo, una propuesta: cuádruple con bismuto de primera, y anotar desde el lunes quién regresa a la prueba de control y quién se curó.',
        'Imelda responde con un audio. «Me dañaste la diapositiva y me arreglaste el comité». Y luego: «¿Y a don Misael qué le digo?».',
        'A él le dices la verdad que le sirve. En el mismo estudio de su región, la triple curó a **casi todas** las personas con cepa sensible y a **menos de la mitad** de las que tenían una resistente [6]. Es posible que la suya sea de esas. No hizo nada mal. Y le preguntas si alguna vez, para la tos, le dieron un antibiótico de tres días. «Azitromicina», contesta. «Como cuatro veces». Lo anotas. Es pariente de la claritromicina, y su médico necesita saberlo antes de escoger el segundo tratamiento.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Claritromicina: resistencia según la ciudad y el año',
      alt: 'Tumaco 19,8 %, Bogotá 13,6 %, Cauca 4 %, Bogotá en una clínica 38,1 %, Medellín 18,8 %, Pereira y Manizales 19 %, y Túquerres con Tumaco 0 %.',
      eje: 'Porcentaje de cepas o de personas con resistencia.',
      barras: [
        { etiqueta: 'Tumaco, artículo de 2012', valor: 19.8, rotulo: '19,8 %', tono: 'alto' },
        { etiqueta: 'Bogotá, artículo de 2013', valor: 13.6, rotulo: '13,6 %', tono: 'alerta' },
        { etiqueta: 'Cauca, artículo de 2014', valor: 4, rotulo: '4 %', tono: 'bien' },
        { etiqueta: 'Bogotá, una clínica, 2014 a 2016', valor: 38.1, rotulo: '38,1 %', tono: 'alto' },
        { etiqueta: 'Medellín, 2016 a 2017', valor: 18.8, rotulo: '18,8 %', tono: 'alto' },
        { etiqueta: 'Pereira y Manizales, 2018', valor: 19, rotulo: '19 %', tono: 'alto' },
        { etiqueta: 'Túquerres y Tumaco, artículo de 2021', valor: 0, rotulo: '0 %', tono: 'bien' },
      ],
      referencia: { valor: 15, texto: 'límite de las guías: 15 %' },
      nota: 'No se pueden promediar: cambian las personas, los métodos y el tamaño. Cuando el resumen no dice el año del muestreo, va el del artículo.',
      fuente: 'elaborado con las referencias 1, 2, 3, 4, 5, 6 y 9.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La ficha de cada cifra',
      alt: 'Para cada ciudad se muestra a quién se estudió, con qué método y qué limita la cifra de resistencia a la claritromicina.',
      columnas: ['Lugar', 'A quién se estudió', 'Método', 'Qué le falta a la cifra'],
      filas: [
        ['Tumaco, 2012', '203 personas con gastritis crónica', 'Dilución en agar', 'Otro estudio del mismo puerto no la confirma [4,5]'],
        ['Bogotá, 2013', 'Personas con dispepsia funcional', 'Dilución en agar', 'Tiene más de diez años [2]'],
        ['Cauca, 2014', '162 personas con dispepsia funcional', 'PCR y secuenciación', 'Solo ve las mutaciones que busca [3]'],
        ['Bogotá, 2014 a 2016', '63 personas de una clínica', 'PCR y secuenciación', 'Mezcla personas con y sin tratamiento previo [1]'],
        ['Medellín, 2016 a 2017', '143 muestras de una unidad de endoscopia', 'PCR con enzimas de corte', 'Buscó dos mutaciones, no todas [9]'],
        ['Pereira y Manizales, 2018', '42 cepas', 'E-test', 'Pocas cepas; no separa quién ya se había tratado [6]'],
      ],
    },
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'Cuatro razones para que dos cifras no coincidan',
      alt: 'Dos cifras de resistencia pueden diferir por las personas, por el año, por el método y por la parte del estómago de donde salió la biopsia.',
      origen: 'Misma ciudad, distinto resultado',
      nodos: [
        { icono: 'Users', titulo: 'Las personas', efecto: 'Con o sin tratamiento previo', texto: 'Quien ya se trató tiene más cepas resistentes [1].', tono: 'normal' },
        { icono: 'CalendarClock', titulo: 'El año', efecto: 'La resistencia se mueve', texto: 'El levofloxacino en Bogotá pasó de 12 a 27 % en cinco años [11].', tono: 'alerta' },
        { icono: 'Microscope', titulo: 'El método', efecto: 'Ver crecer o leer genes', texto: 'La prueba genética solo encuentra lo que busca [7].', tono: 'normal' },
        { icono: 'MapPin', titulo: 'El lugar de la biopsia', efecto: 'Dos bacterias, un estómago', texto: 'Cinco personas de 63 tenían las dos [1].', tono: 'alerta' },
      ],
      resultado: 'Antes de discutir quién tiene razón, compara estas cuatro cosas.',
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Pereira y Manizales, 2018: qué resistía la misma colección',
      alt: 'De 42 cepas, metronidazol 81 %, levofloxacino 26,2 %, claritromicina 19 %, amoxicilina 9,5 % y tetraciclina 0 %.',
      eje: 'Porcentaje de 42 cepas resistentes, medidas con E-test.',
      barras: [
        { etiqueta: 'Metronidazol', valor: 81, rotulo: '81 %', tono: 'alto' },
        { etiqueta: 'Levofloxacino', valor: 26.2, rotulo: '26,2 %', tono: 'alto' },
        { etiqueta: 'Claritromicina', valor: 19, rotulo: '19 %', tono: 'alerta' },
        { etiqueta: 'Amoxicilina', valor: 9.5, rotulo: '9,5 %', tono: 'normal' },
        { etiqueta: 'Tetraciclina', valor: 0, rotulo: '0 %', tono: 'bien' },
      ],
      nota: 'Aquí sí se pueden comparar las barras: son las mismas cepas y el mismo laboratorio.',
      fuente: 'elaborado con la referencia 6.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'dato',
      titulo: 'Lo que la resistencia le hace a la triple',
      dato: '95,6 % frente a 42,8 %',
      texto: 'Es la curación con la triple de catorce días en Pereira y Manizales: la primera, con cepa sensible a la claritromicina; la segunda, con cepa resistente [6]. El grupo con resultado de laboratorio fue pequeño: 30 personas.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un informe de PCR dice «sin mutaciones de resistencia a claritromicina». ¿Qué puedes afirmar?',
      opciones: [
        { texto: 'Que no tiene las mutaciones que la prueba busca.', correcta: true, retro: 'Es lo exacto. Casi siempre equivale a una cepa sensible, pero no garantiza que la bacteria no resista por otro camino.' },
        { texto: 'Que la triple va a curar a esa persona con certeza.', correcta: false, retro: 'Aun con cepas sensibles hay fracasos: por dosis olvidadas, por poco control del ácido o por una segunda cepa.' },
        { texto: 'Que tampoco resiste el levofloxacino ni los demás.', correcta: false, retro: 'Cada antibiótico tiene sus propios genes. Este informe solo habla de la claritromicina.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Dos estudios de tu ciudad dan 8 % y 24 % de resistencia. ¿Cuál es el primer paso?',
      opciones: [
        { texto: 'Usar el 16 %, que es el promedio de los dos.', correcta: false, retro: 'Ese 16 % no lo midió nadie. Mezcla personas y métodos que quizá no se parecen.' },
        { texto: 'Usar el más alto, porque así hay menos riesgo.', correcta: false, retro: 'Puede terminar siendo lo prudente, pero primero hay que saber por qué difieren.' },
        { texto: 'Comparar a quién, cuándo y cómo se estudió.', correcta: true, retro: 'Puede que uno incluyera personas ya tratadas, o que los separen diez años. La explicación suele estar en los métodos.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 2,
      pregunta: 'Un médico de Bogotá quiere guardar el levofloxacino como segundo tratamiento, sin pruebas. ¿Qué dato le muestras?',
      opciones: [
        { texto: 'Que en Bogotá la resistencia bajó en los últimos años.', correcta: false, retro: 'Fue al contrario: entre 2009 y 2014 subió a más del doble [11].' },
        { texto: 'Que en 2014 lo resistía más de una de cada cuatro cepas.', correcta: true, retro: 'Y ese dato ya tiene años [11]. Si se va a usar, conviene una prueba de sensibilidad antes.' },
        { texto: 'Que el levofloxacino no actúa contra esta bacteria.', correcta: false, retro: 'Sí actúa cuando la cepa es sensible. El problema es que ya no se puede dar por hecho.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'El que muchos guardan para después', texto: 'Mira en qué otras infecciones se usa el levofloxacino y entenderás por qué se gasta tan rápido.', boton: 'Ver el levofloxacino', ruta: '/vademecum/levofloxacino' },
    { titulo: 'Lee otras resistencias', texto: 'Practica con más bacterias y más pruebas de sensibilidad en un examen de nivel avanzado.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-antibacterianos' },
  ],
  ejemploResuelto: {
    titulo: '¿Cuánto se le puede creer al 19 %?',
    enunciado: 'En el comité, un médico objeta la diapositiva: «Eso son cuarenta y dos cepas. Es muy poquito». Tiene un punto. En Pereira y Manizales resistieron la claritromicina 8 de 42 cepas [6]. Miremos qué tan firme es esa cifra y si alcanza para cambiar el protocolo.',
    pasos: [
      { titulo: 'Rehaz la cuenta', accion: '8 ÷ 42 = 0,19. Es decir, 19 %.', porque: 'Siempre conviene partir de las cepas, no del porcentaje. Con tan pocas, dos cepas más o dos menos mueven mucho el resultado.' },
      { titulo: 'Busca el margen', accion: 'Con 42 cepas, el valor real podría estar entre 10 y 33 %. Es un intervalo de confianza del 95 %.', porque: 'Una muestra pequeña deja mucho espacio alrededor. El intervalo lo pone a la vista.' },
      { titulo: 'Compáralo con el límite', accion: 'El 15 % queda dentro de ese margen. No se puede asegurar que la región esté por encima.', porque: 'El médico tiene razón en dudar. Pero tampoco se puede asegurar que esté por debajo.' },
      { titulo: 'Vuelve a la regla', accion: 'Las guías piden evitar la triple a ciegas si la resistencia es alta o si no se conoce [10].', porque: 'La duda no favorece a la triple. Favorece a la cuádruple con bismuto.' },
    ],
    conclusion: 'La respuesta al comité es honesta y firme a la vez: «Son pocas cepas y la cifra puede moverse. Aun así, ni el dato ni la duda nos permiten seguir con la triple sin probar». El protocolo cambia, y con él empieza un registro propio.',
  },
  practica: {
    titulo: 'El antibiótico de reserva', objetivo: [2, 4],
    enunciado: 'Una clínica de Bogotá quiere escribir en su protocolo: «Si falla el primer tratamiento, usar levofloxacino. La resistencia en Bogotá es del 12 %». Buscas la fuente. En 2009 resistieron 12 de 102 cepas. En 2014, 21 de 77 [11]. Todas eran de personas sin tratamiento previo.',
    preguntas: [
      '¿De qué año es el 12 % y cuánto era en 2014?',
      '¿Cuántas veces aumentó?',
      '¿Puede ser mayor en las personas a las que se les va a aplicar esta regla?',
      '¿Cómo corregirías la frase del protocolo?',
    ],
    pistas: [
      'Divide las cepas resistentes entre el total de cada año.',
      'Divide el porcentaje más reciente entre el más antiguo.',
      'La regla es para quien ya fracasó una vez. ¿A quién estudiaron?',
      'Una buena frase dice ciudad, año y qué hacer cuando no hay una prueba.',
    ],
    solucion: [
      '**Es de 2009.** 12 ÷ 102 = 11,8 %. En 2014, 21 ÷ 77 = 27,3 %.',
      '**Más del doble.** 27,3 ÷ 11,8 = 2,3 veces en cinco años.',
      '**Sí, es posible.** El estudio midió a personas sin tratamiento previo. En las que ya fracasaron varias veces, otro estudio de Bogotá encontró resistencia en todas las cepas, aunque eran solo cinco personas [15].',
      '**Una versión mejor:** «En Bogotá, la resistencia al levofloxacino fue del 27 % en 2014 y venía en aumento. No tenemos un dato más reciente. Usarlo solo con prueba de sensibilidad».',
    ],
  },
  caso: {
    titulo: 'Fuera el metronidazol', objetivo: [4],
    contexto: 'Cenobia coordina el comité de una clínica de Popayán. Leyó que en su ciudad tres de cada cuatro bacterias tienen cambios que dan resistencia al metronidazol. Propone sacar la cuádruple con bismuto del protocolo, «porque la mitad de sus antibióticos no sirve», y dejar la triple con claritromicina, ya que en el Cauca se midió 4 %. Te pide tu opinión antes de firmar.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que firme, porque el dato local siempre manda sobre las guías.', correcta: false, retro: 'El dato es real: 78 % de las muestras de Popayán tenían esos cambios [12]. Pero hay que leer qué predice. La resistencia al metronidazol no anula la cuádruple.' },
      { texto: 'Que cambie el metronidazol por levofloxacino en la cuádruple.', correcta: false, retro: 'Eso arma otro esquema y apuesta por un antibiótico cuya resistencia viene subiendo en el país.' },
      { texto: 'Que no use ningún dato, porque los estudios son contradictorios.', correcta: false, retro: 'Que haya diferencias no los vuelve inútiles. Obliga a leerlos con su ciudad, su año y su método.' },
      { texto: 'Que la cuádruple sigue sirviendo y que el 4 % ya es viejo.', correcta: true, retro: 'Con dosis alta y bismuto, esa resistencia suele vencerse [13]. La triple sería posible si un dato nuevo confirma que la claritromicina sigue baja [10].' },
    ],
  },
  errores: [
    { error: 'Escribir «la resistencia en Colombia es del 38 %».', correccion: 'Esa cifra es de 63 personas de una clínica de Bogotá, entre 2014 y 2016 [1]. Sin su ficha, el número engaña.' },
    { error: 'Leer «cero resistentes» como «aquí no hay resistencia».', correccion: 'Con 31 cepas y ninguna resistente, la cifra real todavía podría llegar a cerca del 11 %. Es un cálculo nuestro con los datos del estudio [4].' },
    { error: 'Pensar que la resistencia al metronidazol invalida la cuádruple.', correccion: 'En el laboratorio la cepa resiste. En la persona, con dosis alta y bismuto, el esquema suele curar [13].' },
    { error: 'Creer que la azitromicina de una gripa no tiene que ver.', correccion: 'Es de la misma familia que la claritromicina, y las resistencias de esa familia se comparten. Pregúntala siempre.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué se diferencian un E-test y una PCR de resistencia?', respuesta: 'El E-test mira si la bacteria viva crece frente al antibiótico. La PCR lee su material genético y busca cambios conocidos.' },
    { objetivo: 2, pregunta: '¿Qué tres datos acompañan siempre a una cifra de resistencia?', respuesta: 'La ciudad, el año y el método. Si además dice quiénes eran las personas, mejor.' },
    { objetivo: 2, pregunta: 'En Pereira y Manizales, ¿cuál antibiótico no tuvo resistencia en 2018?', respuesta: 'La tetraciclina. Ninguna de las 42 cepas la resistió.' },
    { objetivo: 3, pregunta: '¿Qué es la heterorresistencia y por qué confunde?', respuesta: 'Es tener bacterias sensibles y resistentes en el mismo estómago. Una sola biopsia puede mostrar solo unas.' },
    { objetivo: 4, pregunta: 'No hay ningún estudio en tu municipio. ¿Qué haces con el protocolo?', respuesta: 'Tratar la resistencia como si fuera alta, preferir la cuádruple con bismuto y empezar a registrar quién se cura.' },
    { objetivo: 4, pregunta: '¿Qué le preguntas a alguien antes de su primer tratamiento?', respuesta: 'Qué antibióticos ha tomado, sobre todo claritromicina, azitromicina y levofloxacino, y para qué.' },
  ],
  resumen: [
    'No existe **una** resistencia de Colombia. Hay cifras de ciudades, con año y con método.',
    'La claritromicina va de cero a treinta y ocho por ciento según el lugar. En Pereira y Manizales **pasó el límite** en 2018.',
    'El **levofloxacino** se está gastando rápido. La **tetraciclina** se conserva.',
    'Dos estudios pueden diferir por las personas, el año, el método o el lugar de la biopsia.',
    'Donde no hay datos, se actúa **como si la resistencia fuera alta**, y se empieza a medir.',
  ],
  referencias: [BOGOTA_FSFB, BOGOTA_CLARITRO, CAUCA, ANDES_COSTA, TUMACO, PEREIRA, PCR_BIOPSIA, GENOMAS_NARINO, MEDELLIN, MEDIO_ORIENTE, BOGOTA_LEVO, POPAYAN_METRO, BRASIL5, EJE_LEVO, BOGOTA_FALLAS, MACROLIDOS],
  keywords: ['resistencia h pylori colombia', 'resistencia a claritromicina colombia', 'h pylori resistente a levofloxacino', 'e-test helicobacter pylori', 'pcr resistencia claritromicina', 'heterorresistencia'],
};
