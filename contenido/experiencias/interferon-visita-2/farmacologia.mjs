/**
 * Unidad 2, clase 4. Farmacología del interferón alfa-2b.
 *
 * Leídos en el texto completo de PMC: Xiong y otros, 2022, con sus figuras
 * 1B y 3; Yeoh y otros, 2022, sección 3.3.1; Shi y otros, 2022, sección de
 * la señal del interferón alfa; Sripawadkul y otros, 2023; Ghaffari y otros,
 * 2021; Tsatsos y otros, 2025. Leído en el resumen de PubMed: Park y otros,
 * 2022.
 *
 * La residente es ficticia. Andrés es el visitador de la unidad 1.
 */
import { XIONG, YEOH, SHI, SRIPAWADKUL, GHAFFARI, TSATSOS, PARK } from './fuentes.mjs';

export default {
  titulo: 'Farmacología del interferón alfa-2b',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la cuarta clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Con ella empiezas la segunda unidad, dedicada al medicamento. Hoy vas a ver qué es el interferón alfa-2b, cómo llega su señal al núcleo de la célula y cómo produce sus tres efectos. Al final sabrás explicar por qué actúa despacio, por qué suele irritar menos que los quimioterápicos y por qué necesita un sistema inmune que funcione.',
  },
  objetivo: 'Al terminar vas a poder explicar cómo actúa el interferón alfa-2b y qué consecuencias tiene su mecanismo en la clínica.',
  gancho: {
    titulo: 'La pregunta de la residente',
    texto: 'En un hospital de Medellín, una residente de oftalmología detiene a Andrés en el pasillo. «Si el interferón es quimioterapia, ¿por qué casi no irrita? Y si no lo es, ¿cómo destruye un tumor?». Andrés sabe que la respuesta no cabe en una frase de folleto. Necesita entender qué hace la molécula dentro de la célula. Esta clase le da esa respuesta, contada en términos que un médico respeta.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/via-de-senal-del-interferon-alfa-2b-hasta-el-nucleo.webp', ancho: 708, alto: 796,
      credito: { fuente: 'Xiong F, Wang Q, Wu GH, et al. Biomark Res. 2022;10:69, figura 3', url: 'https://doi.org/10.1186/s40364-022-00415-y', licencia: 'CC BY 4.0' },
      alt: 'Esquema de una célula. En la membrana, el interferón alfa-2b se une a un receptor de dos piezas. Debajo se activan dos enzimas que marcan con fosfato a dos proteínas mensajeras. Estas se unen a una tercera, entran al núcleo, se pegan al ADN y encienden genes antivirales, antiproliferativos e inmunomoduladores.',
      pie: 'La vía principal del interferón alfa-2b, de la membrana al núcleo. En el centro de la parte superior, el interferón se une a su receptor de dos piezas. Justo debajo se activan dos enzimas de la familia JAK, que marcan con fosfato a dos proteínas STAT. En la parte inferior, ya dentro del núcleo, esas proteínas se pegan al ADN y encienden cientos de genes. En inglés, «Cytoplasm» es citoplasma y «Cell nucleus» es núcleo. La última línea nombra los tres efectos: antiviral, antiproliferativo e inmunomodulador. Los recuadros naranjas resumen cómo otras moléculas frenan o refuerzan la vía [1].',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/diferencia-entre-el-interferon-alfa-2a-y-el-alfa-2b.webp', ancho: 777, alto: 203,
      credito: { fuente: 'Xiong F, Wang Q, Wu GH, et al. Biomark Res. 2022;10:69, figura 1B', url: 'https://doi.org/10.1186/s40364-022-00415-y', licencia: 'CC BY 4.0', cambios: 'Recorte del panel B' },
      alt: 'Tres filas de letras, una por proteína: el interferón alfa-2 natural, el alfa-2a y el alfa-2b. Casi todas las letras coinciden y van en rojo. Solo una casilla, resaltada en amarillo, cambia: R en dos filas y K en la del alfa-2a.',
      pie: 'Cada letra es un aminoácido y cada fila, una proteína: la primera es el interferón alfa-2 natural, la segunda el alfa-2a y la tercera el alfa-2b. Las tres son casi idénticas. Aparte del trozo inicial en gris, la única diferencia está en la casilla amarilla de la primera línea: arginina, la letra R, en el alfa-2b, y lisina, la letra K, en el alfa-2a. Ese trozo gris solo lo tiene la proteína natural y la figura lo cuenta. Por eso esa casilla no cae en el número 23 [1].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que el interferón alfa-2b destruye las células del tumor como lo hace un quimioterápico clásico?', respuesta: 'No del todo. Tiene efectos directos sobre la célula tumoral, pero buena parte de su acción pasa por el sistema inmune [1,2].' },
    { pregunta: '¿Qué crees que pasa con el resultado si el paciente tiene las defensas alteradas?', respuesta: 'Suele ser peor. En una serie grande, las alteraciones del sistema inmune redujeron la probabilidad de que la lesión desapareciera [5].' },
  ],
  objetivos: [
    'Describir qué es el interferón alfa-2b y en qué se diferencia del alfa-2a.',
    'Explicar cómo pasa su señal del receptor al núcleo de la célula.',
    'Diferenciar sus efectos antiproliferativo, antiviral e inmunomodulador.',
    'Relacionar su mecanismo con la necesidad de un sistema inmune que funcione.',
    'Explicar la farmacología a un oftalmólogo sin exagerar lo que se sabe.',
  ],
  conceptos: [
    { icono: 'MessageCircle', termino: 'Citocina', definicion: 'Proteína pequeña con la que las células se comunican. El interferón alfa-2b es una citocina que modula el sistema inmune [2].' },
    { icono: 'Layers', termino: 'Interferón de tipo I', definicion: 'Familia que incluye al interferón beta y a más de veinte variantes del alfa. Todos usan el mismo receptor de la membrana [1].' },
    { icono: 'GitBranch', termino: 'Vía JAK-STAT', definicion: 'Cadena de señales que lleva el mensaje del receptor al núcleo. Las enzimas JAK activan a las proteínas STAT, que encienden genes [1,3].' },
    { icono: 'Dna', termino: 'Genes estimulados por interferón', definicion: 'Cientos de genes que la vía enciende. Sus proteínas frenan virus, detienen la división celular y llaman a las defensas [1].' },
    { icono: 'FlaskConical', termino: 'Proteína recombinante', definicion: 'Proteína fabricada con técnicas de ADN recombinante. El alfa-2a y el alfa-2b se producen así y difieren en un solo aminoácido [1].' },
  ],
  mapa: {
    centro: 'Cómo actúa el interferón alfa-2b',
    ramas: [
      { titulo: 'La molécula', icono: 'FlaskConical', nodos: ['Citocina de tipo I', 'Recombinante', 'Un aminoácido la separa del 2a'] },
      { titulo: 'La señal', icono: 'GitBranch', nodos: ['Receptor de dos piezas', 'Enzimas JAK', 'Proteínas STAT al núcleo'] },
      { titulo: 'Efecto directo', icono: 'Target', nodos: ['Frena la división', 'Apoptosis', 'Menos vasos nuevos'] },
      { titulo: 'Efecto inmune', icono: 'Shield', nodos: ['Células asesinas naturales', 'Linfocitos T', 'Necesita inmunidad'] },
      { titulo: 'En la consulta', icono: 'Stethoscope', nodos: ['Actúa despacio', 'Irrita menos', 'Proteína frágil'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una molécula que el cuerpo ya conoce',
      parrafos: [
        'Empecemos por el nombre. El interferón se descubrió en 1957 y se llamó así porque interfiere con la multiplicación de los virus [1]. Hoy sabemos que forma una familia de citocinas, proteínas pequeñas con las que las células se comunican [2]. Los interferones de tipo I incluyen al beta y a más de veinte variantes del alfa [1]. Todos usan el mismo receptor en la membrana de la célula [1].',
        'El interferón alfa-2b de uso clínico es una proteína recombinante, fabricada con técnicas de ADN recombinante [1,4]. Lo mismo ocurre con su pariente, el alfa-2a. Los dos son casi idénticos. Se diferencian en un solo aminoácido, el de la posición 23: el alfa-2a tiene lisina y el alfa-2b tiene arginina [1,2]. A ambos les falta además un pequeño trozo inicial que sí tiene la proteína natural [1].',
        'Esa cercanía con lo natural explica parte de su perfil. A diferencia del fluorouracilo y la mitomicina, no es una sustancia ajena al cuerpo. Es una versión de una molécula que nuestras propias células producen [2]. Por eso, en gotas, sus efectos adversos suelen ser leves, como irritación y ojo rojo, y casi siempre ceden al suspenderlo [2].',
        'En la literatura de la neoplasia escamosa, el alfa-2b es la forma más usada [2]. El alfa-2a aparece sobre todo en reportes de casos, cuando el alfa-2b es difícil de conseguir o más costoso [2]. Si un oftalmólogo pregunta si son intercambiables, la respuesta honesta es que la evidencia con el alfa-2a es mucho más escasa [2].',
      ],
    },
    {
      titulo: 'De la gota al gen: cómo viaja la señal',
      parrafos: [
        'El interferón no necesita entrar a la célula. Se queda afuera y se une a su receptor, que tiene dos piezas en la membrana [1]. Al unirse, las dos piezas se acercan. Cada una lleva pegada por dentro una enzima de la familia JAK [1]. Al acercarse, esas enzimas se activan.',
        'Las enzimas JAK marcan con fosfato a dos proteínas mensajeras de la familia STAT [1,3]. Ya marcadas, las dos se unen entre sí y se juntan con una tercera proteína. El trío viaja al núcleo de la célula [1]. Allí se pega a zonas concretas del ADN y enciende los llamados genes estimulados por interferón [1,3].',
        'Esos genes son cientos. Sus proteínas tienen tareas distintas: unas frenan a los virus, otras detienen la división de la célula y otras llaman a las defensas [1]. Que se enciendan muchos genes a la vez es la señal de que la vía funciona [1]. Por eso un solo medicamento tiene varios efectos.',
        'La vía también tiene frenos. Una vez activada, la célula produce proteínas que bajan la intensidad de la señal [1]. Lo que debes recordar es la secuencia: receptor, enzimas JAK, proteínas STAT, núcleo y genes [1,3]. Con esa frase puedes seguir a cualquier oftalmólogo que te hable del mecanismo.',
      ],
    },
    {
      titulo: 'Tres efectos que se suman',
      parrafos: [
        'El primer efecto es directo sobre la célula tumoral. El interferón alfa-2b puede detener su ciclo de división y empujarla a la apoptosis, que es la muerte celular programada [1,3]. Las células tumorales expuestas al interferón muestran los rasgos clásicos de esa muerte: se encogen y su ADN se fragmenta [5]. También frena la formación de los vasos nuevos que alimentan al tumor [1,2].',
        'El segundo efecto es el que le dio su nombre. Varios de los genes encendidos producen proteínas que bloquean la entrada, la copia y la salida de los virus [1]. Esto importa porque el virus del papiloma humano se ha asociado con parte de estas lesiones. Se ha propuesto que el interferón actúe también sobre ese virus [6]. Pero un estudio encontró la misma eficacia con o sin virus del papiloma, así que no conviene presentar el efecto antiviral como la clave [6].',
        'El tercer efecto es indirecto y quizá el más importante. El interferón activa a las células dendríticas, a los macrófagos y a las células asesinas naturales [1]. Mejora la forma en que esas células muestran el tumor a los linfocitos T [1]. En la neoplasia escamosa se propone que atrae a la lesión a las células asesinas naturales y a los linfocitos T citotóxicos, que terminan destruyéndola [5].',
        'Además sube la producción de interleucina 2 y de interferón gamma, y baja la de interleucina 10 [2]. En palabras simples, inclina el ambiente del tumor hacia el ataque y no hacia la tolerancia. Los efectos directos e indirectos se refuerzan entre sí: las células destruidas liberan señales que activan más defensas [1].',
      ],
    },
    {
      titulo: 'Por qué necesita un sistema inmune que funcione',
      parrafos: [
        'Si buena parte del efecto pasa por las defensas, la consecuencia es lógica. El interferón alfa-2b necesita un sistema inmune competente para funcionar bien [2]. Por eso una revisión de 2022 sugiere que, en pacientes inmunosuprimidos, se pueden preferir medicamentos que no dependen de la inmunidad, como el fluorouracilo o la mitomicina [2].',
        'Un estudio de Estados Unidos lo midió en 143 pacientes tratados solo con gotas [5]. Ocho de cada diez lograron que la lesión desapareciera por completo. Pero quienes tenían alguna alteración del sistema inmune tuvieron mucha menos probabilidad de lograrlo [5]. Entre los que no respondieron, casi cuatro de cada diez tenían una alteración así. Al excluirlos, la respuesta subió a unos 86 de cada 100 [5].',
        'Para el visitador esto tiene un uso práctico. Cuando un oftalmólogo te cuente de un paciente con VIH, con un trasplante o con inmunosupresores, no prometas el mismo resultado. Lo correcto es mencionar este dato y dejar que él decida [2,5].',
      ],
    },
    {
      titulo: 'Lo que la farmacología explica en la consulta',
      parrafos: [
        'El mecanismo también explica el ritmo. El interferón no destruye la lesión de golpe: pone a trabajar a la célula y a las defensas. En los estudios, la lesión tarda en promedio unos cuatro meses en desaparecer con las gotas [2,5]. Pero despacio no quiere decir esperar sin límite. En la serie de Miami, una de cada cinco lesiones no resolvió y pasó a otras gotas o a cirugía [5]. Si no hay respuesta, reevaluar le corresponde al oftalmólogo.',
        'Explica además la tolerancia. Al ser una molécula propia del cuerpo, irrita menos que los quimioterápicos [2]. En la serie de 143 pacientes, los efectos más comunes fueron ojo rojo leve, en cerca de 19 de cada 100, y dolor, en unos 11 [5].',
        'Y explica su fragilidad. Como toda proteína, el interferón natural es poco estable y el cuerpo lo degrada rápido [1]. Para alargar su vida se le une una cadena de polietilenglicol, lo que se llama pegilación [1]. La forma pegilada del alfa-2a es más estable y dura más que el alfa-2b [2]. Un grupo coreano la usó en gotas en ocho pacientes, con buena tolerancia, pero esa evidencia es todavía muy pequeña [7].',
        'Esa fragilidad es la razón por la que el colirio de interferón se prepara en una farmacia especializada y se guarda en nevera [2]. Por lo mismo tiene una fecha límite de uso corta. Es el tema de la próxima clase.',
      ],
    },
    {
      titulo: 'Tu explicación en un minuto',
      parrafos: [
        'Con todo esto, Andrés vuelve donde la residente. Primero aclara que el interferón alfa-2b no es un quimioterápico clásico: es una citocina que actúa sobre la célula y sobre las defensas [1,2]. Luego resume la vía en una frase: receptor, enzimas JAK, proteínas STAT y genes. Después nombra los tres efectos y su consecuencia: actúa despacio, suele irritar menos que los quimioterápicos y necesita un sistema inmune que funcione [2,5].',
        'Fíjate en lo que no dice. No dice que cura el cáncer ni que es mejor que otras opciones. Tampoco atribuye todo al efecto antiviral, porque la evidencia no lo respalda [6]. Hablar con esta precisión es lo que hace que un oftalmólogo vuelva a escucharte.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2, titulo: 'El viaje de la señal, paso a paso',
      alt: 'Cinco pasos en orden: unión al receptor, activación de las enzimas JAK, marcado de las proteínas STAT, entrada al núcleo y encendido de genes.',
      hitos: [
        { cuando: 'Paso 1', titulo: 'Se une al receptor', texto: 'Las dos piezas de la membrana se acercan [1].', tono: 'normal' },
        { cuando: 'Paso 2', titulo: 'Se activan las JAK', texto: 'Dos enzimas pegadas al receptor se encienden [1].', tono: 'normal' },
        { cuando: 'Paso 3', titulo: 'Se marcan las STAT', texto: 'Dos mensajeras reciben fosfato y se unen [1,3].', tono: 'normal' },
        { cuando: 'Paso 4', titulo: 'Entran al núcleo', texto: 'Con una tercera proteína se pegan al ADN [1].', tono: 'alerta' },
        { cuando: 'Paso 5', titulo: 'Se encienden genes', texto: 'Cientos de genes antivirales, antiproliferativos e inmunes [1].', tono: 'bien' },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Los tres efectos del interferón alfa-2b',
      alt: 'Tabla con los efectos antiproliferativo, antiviral e inmunomodulador, lo que hace cada uno y lo que significa en la clínica.',
      columnas: ['Efecto', 'Qué hace', 'Qué significa en la clínica'],
      filas: [
        ['Antiproliferativo', 'Detiene la división, lleva a la apoptosis y frena los vasos nuevos [1,3]', 'Actúa sobre toda la superficie que toca la gota [2]'],
        ['Antiviral', 'Enciende genes que bloquean la copia de los virus [1]', 'Su papel frente al virus del papiloma no está demostrado [6]'],
        ['Inmunomodulador', 'Activa células asesinas naturales y linfocitos T, y sube la interleucina 2 [1,2]', 'Necesita un sistema inmune que funcione [2,5]'],
      ],
      nota: 'Los tres efectos se refuerzan entre sí. En el paciente no se pueden separar.',
      fuente: 'Xiong y otros, 2022; Yeoh y otros, 2022; Sripawadkul y otros, 2023.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Antes de hablar de resultados',
      texto: 'Pregunta siempre por el sistema inmune del paciente. Con alteraciones inmunes, la probabilidad de que la lesión desaparezca baja [5].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿En qué se diferencian el interferón alfa-2a y el alfa-2b?',
      opciones: [
        { texto: 'En un solo aminoácido de su cadena.', correcta: true, retro: 'Correcto. En la posición 23 el alfa-2a tiene lisina y el alfa-2b, arginina [1].' },
        { texto: 'En que uno es natural y el otro es sintético.', correcta: false, retro: 'Los dos son recombinantes, fabricados con técnicas de ADN recombinante [1].' },
        { texto: 'En que solo el alfa-2b actúa sobre las defensas.', correcta: false, retro: 'Los dos usan el mismo receptor y la misma vía. Lo que cambia es la evidencia en gotas, mayor con el alfa-2b [1,2].' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Qué hacen las enzimas JAK cuando el interferón se une a su receptor?',
      opciones: [
        { texto: 'Llevan el interferón hasta el núcleo.', correcta: false, retro: 'El interferón se queda afuera. Lo que viaja al núcleo son las proteínas STAT [1].' },
        { texto: 'Marcan con fosfato a las proteínas STAT.', correcta: true, retro: 'Exacto. Ese marcado pone en marcha el viaje de la señal hacia el núcleo [1,3].' },
        { texto: 'Destruyen por sí solas la célula tumoral.', correcta: false, retro: 'Las enzimas solo transmiten la señal. Los efectos vienen de los genes que se encienden [1].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Qué paciente tuvo menos probabilidad de responder a las gotas en el estudio de 143 pacientes?',
      opciones: [
        { texto: 'El que tenía buena adherencia a las gotas.', correcta: false, retro: 'La adherencia ayuda, no resta. El factor en contra fue otro [5].' },
        { texto: 'El que no tenía antecedente de cáncer de piel.', correcta: false, retro: 'Al revés: el antecedente de cáncer de piel fue el que redujo la respuesta [5].' },
        { texto: 'El que tenía una alteración del sistema inmune.', correcta: true, retro: 'Correcto. Es coherente con un medicamento que actúa a través de las defensas [2,5].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Compara con otra inmunoterapia', texto: 'Abre la monografía del pembrolizumab y mira cómo otra molécula también pone a las defensas a atacar un tumor.', boton: 'Ver pembrolizumab', ruta: '/vademecum/pembrolizumab' },
    { titulo: 'Refuerza la farmacología oncológica', texto: 'Pon a prueba lo que sabes de mecanismos de acción antes de estudiar la preparación del colirio.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-farmacologia-oncologica' },
  ],
  ejemploResuelto: {
    titulo: 'Andrés responde a la residente',
    enunciado: 'Andrés vuelve al hospital con una respuesta preparada para las dos preguntas de la residente.',
    pasos: [
      { titulo: 'Ubicar la molécula', accion: 'Explica que el interferón alfa-2b es una citocina recombinante, casi idéntica a una que el cuerpo produce.', porque: 'Así lo describen las revisiones de 2022 [1,2].' },
      { titulo: 'Resumir la vía', accion: 'Dice en una frase: se une al receptor, activa las enzimas JAK, las proteínas STAT llegan al núcleo y encienden genes.', porque: 'Es la vía principal descrita para el alfa-2b [1,3].' },
      { titulo: 'Responder por qué irrita menos', accion: 'Cuenta que, al ser una molécula propia del cuerpo, irrita menos que los quimioterápicos.', porque: 'Es la explicación que da la literatura de su buena tolerancia [2].' },
      { titulo: 'Responder cómo destruye el tumor', accion: 'Explica que frena la división, lleva a la apoptosis y atrae linfocitos y células asesinas a la lesión.', porque: 'Son sus efectos directos e indirectos [1,5].' },
    ],
    conclusion: 'La residente queda con una explicación correcta y breve. Andrés no exageró nada y dejó claro que el efecto depende de las defensas del paciente.',
  },
  practica: {
    titulo: 'El paciente trasplantado',
    objetivo: [3, 4],
    enunciado: 'Un oftalmólogo le cuenta a Andrés que tiene un paciente con trasplante de riñón, que toma inmunosupresores y tiene una neoplasia escamosa. Le pregunta qué dice la literatura sobre el interferón en ese caso [2,5].',
    preguntas: [
      '¿Qué efecto del interferón depende más del sistema inmune?',
      '¿Qué encontró el estudio de 143 pacientes sobre las alteraciones inmunes?',
      '¿Qué alternativa menciona la revisión de 2022 para estos pacientes?',
    ],
    pistas: [
      'Piensa en las células asesinas naturales y los linfocitos T.',
      'Recuerda qué pasó con la probabilidad de respuesta.',
      'Busca los medicamentos que no dependen de la inmunidad.',
    ],
    solucion: [
      'El efecto inmunomodulador, que atrae y activa a las defensas contra la lesión [1,5].',
      'Que las alteraciones inmunes redujeron mucho la probabilidad de que la lesión desapareciera [5].',
      'Que se pueden preferir el fluorouracilo o la mitomicina, que no dependen de la inmunidad. La decisión es del oftalmólogo [2].',
    ],
  },
  caso: {
    titulo: 'El efecto antiviral como gancho',
    objetivo: [5],
    contexto: 'Un compañero nuevo le propone a Andrés decir en las visitas que el interferón «elimina el virus del papiloma que causa el tumor». Asegura que así los médicos lo recuerdan mejor [6].',
    pregunta: '¿Qué debería responderle Andrés?',
    opciones: [
      { texto: 'Que la frase va más allá de la evidencia y no debe usarse.', correcta: true, retro: 'Correcto. El efecto sobre el virus se ha propuesto, pero un estudio halló la misma eficacia con o sin virus [6].' },
      { texto: 'Que la use, porque el interferón sí es un antiviral.', correcta: false, retro: 'Ser antiviral en general no demuestra que actúe así en este tumor. La frase exagera [1,6].' },
      { texto: 'Que mejor diga que el interferón es una quimioterapia suave.', correcta: false, retro: 'Tampoco es exacto. Es una citocina que actúa sobre la célula y sobre las defensas [1,2].' },
    ],
  },
  errores: [
    { error: 'Decir que el interferón alfa-2b es una quimioterapia.', correccion: 'Es una citocina recombinante que actúa sobre la célula y sobre las defensas [1,2].' },
    { error: 'Afirmar que actúa sobre todo porque mata el virus del papiloma.', correccion: 'Ese efecto se ha propuesto, pero la eficacia fue igual con o sin virus en un estudio [6].' },
    { error: 'Prometer el mismo resultado en un paciente inmunosuprimido.', correccion: 'Las alteraciones inmunes reducen la probabilidad de respuesta [2,5].' },
    { error: 'Presentar el alfa-2a como un equivalente probado del alfa-2b en gotas.', correccion: 'Difieren en un aminoácido y la evidencia en gotas con el alfa-2a es mucho más escasa [1,2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué el interferón alfa-2b suele irritar menos que los quimioterápicos?', respuesta: 'Porque es una versión de una molécula que el propio cuerpo produce.' },
    { objetivo: 1, pregunta: '¿Qué aminoácido distingue al alfa-2b del alfa-2a?', respuesta: 'La arginina de la posición 23; el alfa-2a tiene lisina.' },
    { objetivo: 2, pregunta: '¿Cuál es la secuencia de la vía principal del interferón?', respuesta: 'Receptor, enzimas JAK, proteínas STAT, núcleo y genes estimulados por interferón.' },
    { objetivo: 3, pregunta: '¿Qué hace el efecto antiproliferativo?', respuesta: 'Detiene la división de la célula tumoral, la lleva a la apoptosis y frena los vasos nuevos.' },
    { objetivo: 3, pregunta: '¿Qué células activa el efecto inmunomodulador?', respuesta: 'Células dendríticas, macrófagos, células asesinas naturales y linfocitos T.' },
    { objetivo: 4, pregunta: '¿Qué pacientes respondieron menos en el estudio de 143 pacientes?', respuesta: 'Los que tenían alguna alteración del sistema inmune.' },
    { objetivo: 5, pregunta: '¿Qué tres consecuencias clínicas resume Andrés?', respuesta: 'Que actúa despacio, que suele irritar menos que los quimioterápicos y que necesita un sistema inmune que funcione.' },
  ],
  resumen: [
    'El interferón alfa-2b es una citocina recombinante que se diferencia del alfa-2a en un solo aminoácido [1,2].',
    'Se une a su receptor, activa las enzimas JAK y las proteínas STAT, que encienden cientos de genes en el núcleo [1,3].',
    'Tiene efectos antiproliferativo, antiviral e inmunomodulador que se refuerzan entre sí [1,2].',
    'Necesita un sistema inmune que funcione, actúa despacio y suele irritar menos que los quimioterápicos [2,5].',
  ],
  referencias: [XIONG, YEOH, SHI, TSATSOS, SRIPAWADKUL, GHAFFARI, PARK],
  keywords: ['farmacología del interferón alfa-2b', 'mecanismo de acción del interferón', 'vía JAK-STAT', 'interferón alfa-2a y alfa-2b', 'genes estimulados por interferón', 'inmunomodulador', 'neoplasia escamosa de la superficie ocular', 'interferón en colirio', 'visitador médico'],
};
