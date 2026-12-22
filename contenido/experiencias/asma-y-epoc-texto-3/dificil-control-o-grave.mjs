/**
 * El caso de Etelvina es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: resumen oficial de GINA 2026 publicado en AJRCCM (Reddel
 *     2026). El informe completo y la guía de asma grave de GINA no se abrieron.
 * Solo resumen: Hekking 2015, Sanchis 2016, Heaney 2019, Busby 2025, Kim 2021 y
 *   Alí-Munive 2025.
 * De Crawford 2022 y Al-Sergani 2026 se usan las figuras y sus leyendas.
 *
 * Diferencias entre fuentes: Heaney midió la prueba de supresión en 7 días;
 * Busby la leyó entre 1 y 3 meses después, y llamó positiva a una caída mayor
 * de 42 %. No hay un corte único y la clase lo dice. Hekking calculó 3,6 % de
 * asma grave con registros de Holanda; no hay un dato así para Colombia.
 *
 * Cálculos propios: 130 ÷ 201 = 65 %; (62 − 24) ÷ 62 = 61 %; 5 cajas de 12 =
 * 42 %; 27,4 − 22,7 = 4,7 puntos, cerca de 1 de cada 21 personas;
 * (58 − 52) ÷ 58 = 10 %.
 */
import { GINA, HEKKING, AAT, SANCHIS, HEANEY, BUSBY, KIM } from './fuentes.mjs';

export default {
  titulo: 'Asma de difícil control vs asma grave: evaluación y opciones del paso 5',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Esta es tu bienvenida a una clase de detectives dentro del Curso de Farmacoterapia del Asma y la EPOC. El misterio se repite en todas partes: una persona con dosis altas, inhaladores caros y un asma que no cede. ¿El tratamiento fracasó, o nunca llegó a donde tenía que llegar? De la respuesta depende que reciba lo que necesita, y también que no reciba lo que no.' },
  objetivo: 'El objetivo de esta clase es que sepas distinguir un asma difícil de tratar de un asma grave, que conozcas las comprobaciones que van antes del paso 5 y que puedas explicar qué opciones se abren cuando todo lo demás ya se revisó.',
  gancho: {
    titulo: 'Quiero la inyección',
    texto: 'Etelvina cose uniformes en Dosquebradas, en un taller con doce máquinas y mucha pelusa. Tiene cuarenta y seis años. Este año le han dado prednisona tres veces, y usa salmeterol con fluticasona en la dosis más alta. Deja sobre el mostrador un recorte de revista. Habla de una inyección para el asma grave. «Yo tengo de esa», dice, con la seguridad de quien ya hizo el diagnóstico. «El inhalador a mí no me sirve. Dígame qué papel hay que llenar para la inyección».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco profesionales de la salud revisan juntos la información de una tableta.',
      pie: 'El asma que no mejora se resuelve en equipo: quien diagnostica, quien enseña la técnica, quien cuenta las entregas y la persona que respira.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/obstruccion-laringea-inducible.webp', ancho: 754, alto: 554,
      alt: 'Cuatro fotografías de la laringe con una cámara. En varias, el paso de aire queda reducido a una rendija.',
      pie: 'La laringe vista con una cámara, en personas con obstrucción laríngea inducible. El paso del aire se cierra ahí, en la garganta, y no en los bronquios. En la imagen D se juntan las cuerdas vocales. Se siente como asma y ningún inhalador lo arregla. Una pista: el ruido suele sonar en el cuello y al meter el aire.',
      credito: { fuente: 'Crawford AL, Blakey JD, Baumwol K. Front Allergy. 2022;3:1054791, figura 2', url: 'https://doi.org/10.3389/falgy.2022.1054791', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/aspergilosis-broncopulmonar-alergica-tac.webp', ancho: 750, alto: 777,
      alt: 'Seis cortes de tomografía del tórax. Los círculos marcan bronquios ensanchados y las flechas, masas claras de moco.',
      pie: 'Tomografía de una persona con asma y alergia a un hongo, el aspergillus. Los círculos continuos marcan bronquios ensanchados. Las flechas, moco tan denso que se ve claro. Los círculos punteados, vías pequeñas llenas. Esta complicación necesita otro tratamiento, además del inhalador.',
      credito: { fuente: 'Al-Sergani AH, Zaini RH, Alsergani AH, et al. Cureus. 2026;18(5):e108457, figura 3', url: 'https://doi.org/10.7759/cureus.108457', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Una máquina de coser empieza a saltarse puntadas. ¿Qué revisarías antes de comprar una nueva?',
      respuesta: 'La aguja, el hilo, la tensión y si la tela es la adecuada. Casi siempre es una de esas. Con el asma que no cede se hace una lista parecida.',
    },
    {
      pregunta: 'De cada cien adultos con asma, ¿cuántos crees que tienen un asma grave de verdad?',
      respuesta: 'Anota tu número. En un estudio de Holanda, después de descartar a quienes no usaban bien o no usaban el tratamiento, quedaron menos de cuatro.',
    },
  ],
  objetivos: [
    'Diferenciar asma de difícil control de asma grave.',
    'Ordenar lo que se revisa antes de llamar «grave» a un asma.',
    'Interpretar una prueba de supresión de óxido nítrico.',
    'Describir las opciones del paso 5 y lo que se puede esperar de ellas.',
    'Decidir qué informa la farmacia y cuándo se remite.',
  ],
  conceptos: [
    { icono: 'Puzzle', termino: 'Asma difícil de tratar', definicion: 'La que sigue sin control aunque tenga formulada una dosis media o alta de corticoide con LABA, o corticoide oral fijo. No dice por qué [1].' },
    { icono: 'Target', termino: 'Asma grave', definicion: 'La que sigue sin control aunque se use bien y a diario una dosis alta, y después de corregir lo que la empeora [1].' },
    { icono: 'Gauge', termino: 'Óxido nítrico exhalado', definicion: 'Gas que se mide al soplar y que sube con cierta inflamación del bronquio. En los informes aparece como FeNO, en partes por billón.' },
    { icono: 'ClipboardCheck', termino: 'Prueba de supresión', definicion: 'Se mide el óxido nítrico, se asegura que la persona use su inhalador y se mide otra vez. Si baja mucho, antes no le estaba llegando [1].' },
    { icono: 'Layers', termino: 'Triple terapia', definicion: 'Corticoide, LABA y LAMA. Es una de las opciones que se agregan en el paso 5 [1].' },
  ],
  mapa: {
    centro: 'El asma que no cede',
    ramas: [
      { titulo: '¿Es asma?', icono: 'Search', nodos: ['Laringe', 'EPOC', 'Corazón', 'Bronquios ensanchados'] },
      { titulo: '¿Llega?', icono: 'Wind', nodos: ['Técnica', 'Dispositivo guardado en humedad'] },
      { titulo: '¿Se usa?', icono: 'ClipboardList', nodos: ['Cajas retiradas', 'Prueba de supresión'] },
      { titulo: '¿Qué la empeora?', icono: 'Flame', nodos: ['Humo', 'Trabajo', 'Nariz, reflujo, peso', 'Antiinflamatorios y betabloqueadores'] },
      { titulo: 'Paso 5', icono: 'Layers', nodos: ['Dosis alta, a prueba', 'LAMA', 'Biológico', 'Corticoide oral, último'] },
    ],
  },
  secciones: [
    {
      titulo: 'Puntadas que se saltan',
      parrafos: [
        'Le haces a Etelvina una pregunta de su oficio. «Cuando una máquina se salta puntadas, ¿qué hace usted?». Contesta sin pensar. «Miro la aguja. Después el hilo. Después la tensión. Si nada de eso es, llamo al técnico».',
        '¿Y comprar otra? «Al final. Si uno compra máquina cada vez que se le salta una puntada, quiebra».',
        'Acaba de explicar la diferencia entre dos nombres que se confunden. **Asma difícil de tratar** es la máquina que se salta puntadas: está mal controlada aunque la fórmula diga dosis media o alta. Es una descripción de lo que pasa. **Asma grave** es otra cosa: la que sigue mal después de revisar aguja, hilo y tensión. Es decir, usando bien una dosis alta y con lo demás corregido [1].',
        'Fíjate en lo que no está en la definición. No dice «la que usa muchos medicamentos» ni «la que ha estado en urgencias». GINA lo advierte: la etiqueta no se pone por la cantidad de tratamiento [1].',
      ],
    },
    {
      titulo: 'Cuántas son de verdad',
      parrafos: [
        '¿Vale la pena tanta revisión? Mira este número. En Holanda buscaron en sesenta y cinco farmacias a todos los adultos con tratamiento intenso para el asma. Les preguntaron por su control, miraron si retiraban los medicamentos y probaron la técnica en una muestra. Al final, **solo tres o cuatro de cada cien adultos con asma tenían la forma grave** [2].',
        'Muchos más se veían mal, pero tenían una aguja torcida. No es un dato para restarle importancia a nadie. Quien está ahogado está ahogado. Sirve para no equivocarse de solución.',
        'También hay un costo del otro lado. Mientras se discute la etiqueta, la persona sigue recibiendo prednisona, y ya sabes que ese daño se acumula. La revisión tiene que ser completa y tiene que ser rápida.',
      ],
    },
    {
      titulo: 'Aguja, hilo, tensión y tela',
      parrafos: [
        '**La tela: ¿es asma?** Hay enfermedades que se disfrazan. La laringe que se cierra, la EPOC, la insuficiencia cardíaca, los bronquios ensanchados, la alergia a un hongo. Si la espirometría nunca se hizo, este es el momento [1]. En Colombia, un estudio con adultos de asma difícil encontró cambios en el gen de la alfa-uno antitripsina en doce de cada cien [3]. Tener el cambio no prueba que sea la causa, pero es algo que casi nadie busca.',
        '**La aguja: ¿llega?** Al juntar los estudios de cuarenta años, apenas **tres de cada diez personas** usaban bien el inhalador [4]. Le pides a Etelvina que te muestre. Abre el suyo, sopla con fuerza dentro de la boquilla y después inhala. El polvo se humedece y se pega. Además, lo guarda en el baño.',
        '**El hilo: ¿se usa?** Miras el registro. De doce cajas que debía retirar en el año, retiró cinco. No la acusas. Le preguntas: «¿Qué días es más difícil acordarse?». Ella suspira. «Casi todos. Como no me hace nada…».',
        '**La tensión: ¿qué la empeora?** Humo de cigarrillo o de leña. La nariz tapada, el reflujo, el peso, la ansiedad. Algún medicamento, como un antiinflamatorio o un betabloqueador, incluidas las gotas para los ojos. Y el trabajo [1]. Etelvina pasa nueve horas respirando pelusa. ¿Mejora los domingos? «Ahora que lo dice…».',
        'Cuatro comprobaciones, y ninguna necesitó una máquina costosa.',
      ],
    },
    {
      titulo: 'Soplar para saber',
      parrafos: [
        'A veces la conversación no alcanza. La persona dice que lo usa a diario y las cajas dicen que quizá. Para eso existe una prueba que no depende de creerle a nadie.',
        'Cierta inflamación del bronquio produce un gas, el óxido nítrico, y se mide soplando en un aparato. Si está alto, puede haber dos razones: que la inflamación resista el corticoide, o que el corticoide no esté llegando. Se resuelve así. Se mide, se vigila que use el inhalador cada día, y se vuelve a medir.',
        'En centros de asma grave del Reino Unido lo hicieron con doscientas una personas, todas remitidas por asma muy difícil. En **ciento treinta, el gas bajó con una semana de tratamiento vigilado** [5]. Sus bronquios sí respondían. Lo que faltaba era que el medicamento llegara todos los días.',
        'Años después, otro grupo hizo la misma prueba en siete centros. Entre las personas que podían recibir un biológico, quienes tuvieron la prueba positiva terminaron necesitándolo menos: cuarenta y ocho de cada cien, contra sesenta y cinco [6].',
        'La prueba tiene límites. No existe en cualquier ciudad, los puntos de corte cambian de un estudio a otro, y no sirve si el gas está bajo desde el principio. Tampoco es una trampa para descubrir mentirosos. Se le explica a la persona lo que se va a medir y para qué.',
        'A Etelvina le midieron sesenta y dos. Tras una semana con la técnica corregida y alguien del equipo acompañándola a diario por videollamada, veinticuatro. Su asma no resistía el corticoide. Casi no lo había conocido.',
      ],
    },
    {
      titulo: 'Si todo estaba bien puesto',
      parrafos: [
        'Hay personas a quienes les revisas cada cosa y siguen mal. Con ellas empieza de verdad el paso 5, y se hace con un especialista [1]. ¿Qué hay ahí?',
        'Una **dosis alta** de corticoide inhalado, como prueba de unos meses y no para siempre. Un **antimuscarínico de acción larga**, sumado a los otros dos. Al reunir veinte ensayos, las crisis graves pasaron de veintisiete a veintitrés de cada cien personas. La sensación de ahogo y la calidad de vida casi no cambiaron, y hubo más boca seca y ronquera [7]. Es una ayuda modesta. Se prueba tres meses y se decide [1].',
        'Los **biológicos**, que son las inyecciones del recorte. Bajan las crisis más que el antimuscarínico, pero solo en la inflamación que atacan [1]. Por eso antes se buscan sus huellas: eosinófilos en sangre, óxido nítrico, alergia comprobada. Como esos valores suben y bajan, y los corticoides los esconden, GINA pide medirlos hasta tres veces antes de decir que no hay [1]. La clase que viene es toda sobre ellos.',
        'Y el **corticoide oral todos los días**, que se deja para lo último, en la dosis más baja posible y vigilando huesos y glándulas suprarrenales [1].',
        'Si en tu región no hay biológicos o no se pueden pagar, el orden sigue sirviendo. Lo que se gana corrigiendo la técnica no necesita autorización.',
      ],
    },
    {
      titulo: 'La máquina no estaba dañada',
      parrafos: [
        '«Entonces, ¿no me van a dar la inyección?». Hay decepción en la voz, y se entiende. Llevaba un año sintiendo que a ella nada le servía.',
        'Le muestras los dos números. «Este es el fuego antes. Este es el fuego después de una semana. Lo apagó su inhalador de siempre». Mira el papel un rato largo. Nadie le había probado que el remedio hacía algo.',
        'La respuesta que le das es exacta: hoy no, y la puerta no se cierra. Si con todo corregido vuelve a tener crisis, su asma se llamará de otra manera y se hablará de la inyección con razones. Mientras tanto, la neumóloga le simplifica el tratamiento a un solo inhalador, piden que en el taller mejoren la extracción de pelusa y queda una cita a los tres meses.',
        'En la nota que envías hay cuatro renglones: cinco cajas de doce, técnica corregida y verificada, óxido nítrico de sesenta y dos a veinticuatro, mejora los domingos. GINA insiste en que estas decisiones se tomen comprobando y volviendo a mirar, no subiendo escalones por inercia [1].',
        'A los tres meses trae un uniforme de regalo para tu hijo. No ha vuelto a usar prednisona. «¿Sabe qué era?», dice, y se ríe de sí misma. «La máquina estaba buena. Era que yo le tenía mal puesta la aguja».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Las cuatro comprobaciones, con lo que ve la farmacia',
      alt: 'Tabla con cuatro preguntas antes de llamar grave a un asma, las pistas que las resuelven y lo que se encontró en Etelvina.',
      columnas: ['Pregunta', 'Pistas', 'En Etelvina'],
      filas: [
        ['¿Es asma?', 'Nunca hubo espirometría, ruido en el cuello, fiebre, pérdida de peso, muchos años de humo', 'Espirometría compatible'],
        ['¿Llega al bronquio?', 'Sopla dentro del inhalador, no agita, no sostiene el aire', 'Soplaba adentro y lo guardaba en el baño'],
        ['¿Se usa a diario?', 'Cajas retiradas frente a cajas esperadas', '5 de 12, un 42 %'],
        ['¿Qué la empeora?', 'Humo, trabajo, nariz, reflujo, antiinflamatorios, betabloqueadores', 'Pelusa; mejora los domingos'],
      ],
      nota: 'Si una de las cuatro falla, todavía no se puede hablar de asma grave. Se corrige y se vuelve a mirar.',
      fuente: 'Elaborada con el resumen oficial de GINA 2026 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Asma muy difícil: ¿no respondía o no llegaba?',
      alt: 'Gráfico de barras: de 201 personas que terminaron la prueba de supresión de óxido nítrico, 130 respondieron al tratamiento vigilado y 71 no.',
      eje: 'Personas que terminaron la prueba, de 201',
      barras: [
        { etiqueta: 'El gas bajó: el corticoide sí sirve', valor: 130, rotulo: '130 (65 %)', tono: 'bien' },
        { etiqueta: 'El gas no bajó: inflamación resistente', valor: 71, rotulo: '71 (35 %)', tono: 'alerta' },
      ],
      nota: 'Centros especializados del Reino Unido. Eran 250 personas; 49 no la terminaron. No representa a toda la gente con asma.',
      fuente: 'Heaney et al., 2019 [5]. El 35 % se calculó para esta clase.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'De «no mejora» a «asma grave»',
      alt: 'Flujo de cuatro preguntas para llegar al diagnóstico de asma grave: diagnóstico, técnica y adherencia, factores que empeoran y persistencia con dosis alta bien usada.',
      preguntas: [
        { pregunta: '¿El diagnóstico está confirmado?', respuestas: [
          { cuando: 'No, o hay dudas', hacer: 'Remitir para estudiarlo. No subir más mientras tanto.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Mira cómo y cuánto usa el inhalador.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Lo usa bien y todos los días?', respuestas: [
          { cuando: 'No', hacer: 'Corregir y volver a mirar. Es asma difícil de tratar.', tono: 'alerta' },
          { cuando: 'Sí, y se comprobó', hacer: 'Busca qué la empeora.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Se corrigió lo que se podía corregir?', respuestas: [
          { cuando: 'Todavía no', hacer: 'Nariz, humo, trabajo, reflujo, medicamentos. Y revisar.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Mira el control otra vez.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Sigue sin control con dosis alta bien usada?', respuestas: [
          { cuando: 'Sí', hacer: 'Asma grave. Estudio de la inflamación y opciones del paso 5.', tono: 'alto' },
          { cuando: 'No, ya mejoró', hacer: 'No era grave. Mantener, y bajar con calma más adelante.', tono: 'bien' },
        ] },
      ],
      nota: 'Las crisis repetidas o el uso frecuente de prednisona se remiten desde el comienzo. La revisión se hace a la par, no antes.',
      fuente: 'Elaborado con la referencia 1.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato', dato: '3,6 %', titulo: 'Asma grave, después de revisar',
      texto: 'Es la parte de los adultos con asma que, en Holanda, seguía sin control usando bien un tratamiento intenso [2]. Para el resto con mal control había algo que corregir primero.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un hombre toma dosis altas, usa mal el inhalador y ha tenido dos crisis este año. ¿Cómo se llama hoy su asma?',
      opciones: [
        { texto: 'Grave, porque ha tenido crisis con dosis altas', correcta: false, retro: 'Las dosis altas están en la fórmula, no en el bronquio. Falta corregir la técnica para saberlo.' },
        { texto: 'Difícil de tratar, porque falta corregir algo', correcta: true, retro: 'Correcto. Puede que después resulte grave. Hoy no se puede afirmar.' },
        { texto: 'Leve, porque el problema es solo la técnica', correcta: false, retro: 'Dos crisis en un año no tienen nada de leve, sea cual sea la causa.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'A una mujer le miden óxido nítrico de 58. Tras una semana de inhalador vigilado, 52. ¿Qué indica?',
      opciones: [
        { texto: 'Que el aparato falló y hay que repetir todo', correcta: false, retro: 'Nada sugiere una falla. Que casi no baje es un resultado posible, y dice algo.' },
        { texto: 'Que antes no usaba el inhalador y ahora sí', correcta: false, retro: 'Eso se sospecharía si el gas hubiera bajado mucho. Bajó un 10 %.' },
        { texto: 'Que la inflamación sigue con el corticoide usado', correcta: true, retro: 'Así es. Es una de las personas que puede necesitar otra opción del paso 5. Ahora se estudia qué inflamación tiene.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'A un hombre le van a agregar un antimuscarínico largo. Pregunta qué puede esperar. ¿Qué le dices?',
      opciones: [
        { texto: 'Algo menos de crisis; se prueba tres meses y se decide', correcta: true, retro: 'Eso es. Una expectativa modesta y una fecha para revisar. Y le avisas de la boca seca.' },
        { texto: 'Que el ahogo desaparece y podrá dejar el corticoide', correcta: false, retro: 'El ahogo casi no cambia en promedio, y el corticoide no se retira.' },
        { texto: 'Que evita las crisis igual que lo haría un biológico', correcta: false, retro: 'El efecto es menor que el de los biológicos en quienes tienen la inflamación adecuada.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Practica la revisión completa',
      texto: 'El examen avanzado de asma y EPOC tiene casos que no mejoran. Antes de escoger un medicamento, busca qué falta revisar.',
      boton: 'Ir al examen avanzado', ruta: '/examenes/examen-avanzado-de-asma-y-epoc',
    },
    {
      titulo: 'El costo de la prednisona',
      texto: 'Abre la ficha de la prednisona y haz la lista de lo que vigilarías en alguien que ha recibido tres cursos en un año.',
      boton: 'Ver prednisona', ruta: '/vademecum/prednisona',
    },
  ],
  ejemploResuelto: {
    titulo: 'Y cuando la máquina sí está dañada',
    enunciado: 'Un topógrafo de 51 años tuvo tres crisis con prednisona en el año. Usa a diario budesonida con formoterol en dosis alta de mantenimiento. Retiró doce cajas de doce, inhala bien, no fuma y no toma antiinflamatorios. Le operaron la nariz hace dos años. Tiene espirometría con obstrucción reversible y eosinófilos en 480 por microlitro. Alguien propone darle prednisona fija.',
    pasos: [
      { titulo: 'Confirma la tela', accion: 'La obstrucción es variable y reversible: es asma.', porque: 'Sin esto, todo lo demás sobra.' },
      { titulo: 'Revisa aguja e hilo', accion: 'Técnica correcta y doce cajas de doce.', porque: 'Retirar no prueba usar. Si existe, una prueba de supresión lo confirma.' },
      { titulo: 'Revisa la tensión', accion: 'No fuma, no toma antiinflamatorios. Preguntas por la nariz y por el trabajo de campo.', porque: 'Una cirugía nasal hace pensar en pólipos, que acompañan a cierto tipo de asma.' },
      { titulo: 'Ponle nombre', accion: 'Sigue con crisis usando bien una dosis alta y con lo demás corregido: asma grave.', porque: 'Ahora la etiqueta tiene respaldo.' },
      { titulo: 'Compara opciones', accion: 'Con eosinófilos altos y crisis repetidas, lo estudian para un biológico antes que para prednisona fija.', porque: 'El corticoide oral diario se deja para lo último, por el daño que acumula.' },
    ],
    conclusion: 'La misma lista que evitó un biológico en Etelvina es la que lo justifica aquí.',
  },
  practica: {
    titulo: 'Dos remisiones para el mismo cupo', objetivo: [2, 3, 5],
    enunciado: 'El servicio de asma grave tiene un cupo esta semana y tú preparas los resúmenes. Ovidia, 34 años: dosis alta, cuatro cajas de doce, fuma cinco cigarrillos al día, una crisis. Arnobio, 60 años: dosis alta, once cajas de doce, técnica verificada, cuatro cursos de prednisona este año, nunca le han hecho una espirometría.',
    preguntas: [
      '¿Quién necesita el cupo primero y por qué?',
      '¿Qué le falta a cada uno por revisar?',
      '¿Qué escribirías en un renglón para cada uno?',
    ],
    pistas: [
      'Cuatro cursos de corticoide oral en un año pesan mucho.',
      'En uno falla el hilo y en el otro nadie ha mirado la tela.',
      'Un buen renglón lleva cajas, técnica, crisis y lo que no se sabe.',
    ],
    solucion: [
      'Arnobio. Recibe corticoides orales muy seguido y su diagnóstico nunca se confirmó. Las dos cosas son motivo de remisión pronta.',
      'A Arnobio le falta lo básico: saber si es asma. A los sesenta años puede ser EPOC, corazón u otra cosa. A Ovidia le faltan la adherencia y el tabaco, que se pueden trabajar desde hoy sin gastar el cupo.',
      'Arnobio: «11 de 12 cajas, técnica correcta, 4 cursos de prednisona en 2026, sin espirometría». Ovidia: «4 de 12 cajas, 5 cigarrillos al día, 1 crisis; inicia acompañamiento; se revisa en un mes».',
      'Ovidia no queda de última por ser «culpable». Queda en otra ruta, con fecha, y se remite si no mejora.',
    ],
  },
  caso: {
    titulo: 'La autorización urgente', objetivo: [1, 2, 5],
    contexto: 'Te llega para trámite la solicitud de un biológico para un conductor de 39 años. Trae dos crisis en el año y dice «asma grave refractaria». En tu registro aparecen tres inhaladores retirados de doce. La fecha límite del trámite es hoy.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Tramitarla sin comentarios, porque el diagnóstico no me corresponde', correcta: false, retro: 'El diagnóstico no te corresponde, y el dato de las cajas sí. Callarlo deja decidir a ciegas a quien formula.' },
      { texto: 'Llamar hoy a quien la formula y contarle lo de las tres cajas', correcta: true, retro: 'Correcto. Quizá compra por otro lado, quizá no lo usa. Quien trata decide con el dato completo. Y el paciente no se queda sin plan mientras tanto.' },
      { texto: 'Devolverla y decirle al paciente que primero cumpla el tratamiento', correcta: false, retro: 'Es un juicio sin preguntar, y no te toca negarla. Dos crisis en un año también piden atención pronta.' },
    ],
  },
  errores: [
    { error: 'Llamar grave a toda asma con dosis altas.', correccion: 'Con la dosis alta en la fórmula y mal uso en la casa, es asma difícil de tratar [1].' },
    { error: 'Preguntar «¿se lo aplica todos los días?» y anotar «adherente».', correccion: 'Casi todos dicen que sí. Compara cajas retiradas con cajas esperadas y pregunta qué días cuesta más.' },
    { error: 'Descartar la inflamación con un solo hemograma.', correccion: 'Los eosinófilos cambian y la prednisona los esconde. GINA pide medir hasta tres veces [1].' },
    { error: 'Esperar a terminar toda la revisión para remitir a quien usa mucha prednisona.', correccion: 'Se remite pronto y se revisa a la par [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué le falta a un asma difícil de tratar para llamarse grave?', respuesta: 'Que siga sin control usando bien una dosis alta y después de corregir lo que la empeora.' },
    { objetivo: 2, pregunta: '¿Cuáles son las cuatro comprobaciones?', respuesta: 'Si es asma, si el medicamento llega, si se usa a diario y qué la está empeorando.' },
    { objetivo: 3, pregunta: 'El óxido nítrico cae mucho tras una semana vigilada. ¿Qué significa?', respuesta: 'Que la inflamación sí responde al corticoide inhalado y que antes no estaba llegando.' },
    { objetivo: 4, pregunta: '¿Qué ofrece agregar un antimuscarínico de acción larga?', respuesta: 'Una reducción modesta de crisis graves. El ahogo y la calidad de vida casi no cambian. Se prueba tres meses.' },
    { objetivo: 5, pregunta: '¿Qué cuatro datos de la farmacia ayudan más al especialista?', respuesta: 'Cajas retiradas, técnica verificada, cursos de prednisona del año y otros medicamentos que empeoran el asma.' },
  ],
  resumen: [
    'Difícil de tratar describe lo que pasa. Grave es lo que queda cuando ya se corrigió todo lo demás.',
    'Primero el diagnóstico, después la técnica, el uso diario y lo que la empeora.',
    'La prueba de supresión distingue una inflamación resistente de un medicamento que no llegaba.',
    'En el paso 5, el antimuscarínico ayuda poco, los biológicos ayudan a quien tiene su blanco y la prednisona fija va de última.',
    'Con crisis repetidas o prednisona frecuente, se remite y se revisa al tiempo.',
  ],
  referencias: [GINA, HEKKING, AAT, SANCHIS, HEANEY, BUSBY, KIM],
  keywords: ['asma de difícil control', 'asma grave', 'paso 5 de GINA', 'supresión de FeNO', 'óxido nítrico exhalado', 'triple terapia en asma', 'adherencia a inhaladores', 'remisión a especialista'],
};
