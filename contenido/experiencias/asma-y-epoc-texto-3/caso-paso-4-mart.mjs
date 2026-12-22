/**
 * El caso de Leonor Ximena es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: resumen oficial de GINA 2026 publicado en AJRCCM (Reddel
 *     2026). El informe completo de GINA no se abrió.
 * Solo resumen: Morales 2014, Rajan 2015, Dunican 2018 y Kim 2021.
 * De Tajiri 2026 y Bosma 2026 se usan las figuras y sus leyendas.
 *
 * Lo que el caso deja abierto a propósito: si es asma grave. Al final sigue
 * habiendo una crisis con el tratamiento bien usado, pero está en dosis media
 * de mantenimiento (paso 4), no en dosis alta, y la definición de GINA pide
 * dosis alta optimizada. Lo resuelve el especialista.
 *
 * Cálculos propios: formuladas 2 + 2 = 4 al día; 120 ÷ 60 días = 2 al día en
 * total, con las de alivio incluidas: como mucho, la mitad. En 240 días:
 * 240 × 4 ÷ 120 = 8 inhaladores esperados y 4 retirados. Budesonida: 4 × 160 =
 * 640 µg liberados u 800 medidos; 2 × 160 = 320 liberados o 400 medidos.
 * Después: 120 ÷ 26 días = 4,6 al día. Práctica: 180 × 4 ÷ 120 = 6 inhaladores.
 */
import { GINA, MORALES, AERD, DUNICAN, KIM } from './fuentes.mjs';

export default {
  titulo: 'Caso: asma no controlada en el paso 4 con MART',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Última clase de la unidad, y te toca a ti. Bienvenida, bienvenido otra vez al Curso de Farmacoterapia del Asma y la EPOC. Hoy hay un solo caso, contado en orden, con las pistas donde aparecen en la vida real: mezcladas. Ve anotando tu sospecha al final de cada parte. Al terminar vas a comparar lo que pensaste primero con lo que resultó ser.' },
  objetivo: 'El objetivo de esta clase es que puedas revisar de principio a fin un asma que no cede en el paso 4, encontrar lo que se puede corregir, hacer las llamadas que correspondan y preparar una remisión que le ahorre tiempo a todo el mundo.',
  gancho: {
    titulo: 'Le falta aire al final de la frase',
    texto: 'Leonor Ximena toca la flauta y enseña música en Roldanillo, en el norte del Valle. Tiene treinta y ocho años. Mide su asma de un modo que no sale en los cuestionarios: el largo de una frase musical. «Antes llegaba al final. Ahora respiro en la mitad, y los alumnos se dan cuenta». Lleva ocho meses con budesonida y formoterol en el paso 4. En ese tiempo ha tenido dos crisis con prednisona. Le ofrecieron subirle el tratamiento. «¿A dónde?», pregunta. «¿Qué viene después de esto?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/estudio-en-linea.webp', ancho: 1440, alto: 811,
      alt: 'Una estudiante con uniforme azul escribe en un cuaderno, con libros y una tableta sobre la mesa.',
      pie: 'Ten un cuaderno a mano. Escribir la sospecha antes de conocer el final es la mejor forma de aprender de un caso.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/polipos-nasales-tres-momentos.webp', ancho: 709, alto: 434,
      alt: 'Tres columnas marcadas a, b y c. Cada una tiene dos cortes de tomografía de la nariz y una fotografía de su interior tomada con cámara.',
      pie: 'La nariz de un hombre de 55 años con asma grave y pólipos, en tres momentos, con tomografía y con cámara. En la columna a, el puntaje de pólipos era de seis; en la b, de tres; en la c, de cero. Recibió dos biológicos, uno después del otro. Los pólipos no duelen, y mucha gente cree que solo tiene la nariz tapada.',
      credito: { fuente: 'Tajiri T, Takemoto N, Minakata T, et al. Respirol Case Rep. 2026;14(8):e70715, figura 1', url: 'https://doi.org/10.1002/rcr2.70715', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/tapones-de-moco-tac.webp', ancho: 1300, alto: 1246,
      alt: 'Cortes de tomografía del pulmón con flechas amarillas que señalan bronquios llenos, sin aire en su interior.',
      pie: 'Las flechas señalan tapones de moco en la tomografía. Un bronquio con aire se ve negro por dentro; uno tapado se ve claro. Es una de las razones por las que alguien puede hacer todo bien y seguir corto de aire.',
      credito: { fuente: 'Bosma CB, Aaron SD, Celli BR, et al. Am J Respir Crit Care Med. 2026;212(9):1947–61, figura 2', url: 'https://doi.org/10.1093/ajrccm/aamag309', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se redujo y se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Una banda suena mal en el ensayo. ¿Qué hace un buen director antes de cambiar a los músicos?',
      respuesta: 'Pide que toque una sección a la vez. Así encuentra si es la flauta, el bombo o una partitura equivocada. Con este caso vas a hacer lo mismo.',
    },
    {
      pregunta: 'Antes de seguir, escribe una hipótesis: ¿por qué crees que Leonor Ximena no mejora?',
      respuesta: 'No hay respuesta correcta todavía. Guárdala. Si al final cambiaste de idea, quiere decir que dejaste hablar a las pistas.',
    },
  ],
  objetivos: [
    'Calcular con el contador de dosis cuánto usa de verdad una persona con MART.',
    'Detectar medicamentos que empeoran el asma y manejarlos con quien los formuló.',
    'Reconocer las señales que piden remisión pronta, aunque falte corregir cosas.',
    'Decidir si ya se puede hablar de asma grave y qué opciones siguen.',
    'Redactar una remisión breve y útil.',
  ],
  conceptos: [
    { icono: 'Calculator', termino: 'Contador de dosis', definicion: 'Número que muestra cuántas inhalaciones quedan. Con la fecha en que se empezó, dice cuántas se usan al día.' },
    { icono: 'AlertTriangle', termino: 'Betabloqueador no selectivo', definicion: 'Como el propranolol. Bloquea en el bronquio el mismo receptor que activa el formoterol para abrir.' },
    { icono: 'Wind', termino: 'Asma que empeora con antiinflamatorios', definicion: 'Asma, pólipos en la nariz y ataques de ahogo tras tomar aspirina o parientes como el naproxeno.' },
    { icono: 'Route', termino: 'Remisión en paralelo', definicion: 'Pedir la cita con el especialista mientras se corrige lo demás, sin esperar a terminar.' },
  ],
  mapa: {
    centro: 'Ensayo por secciones',
    ramas: [
      { titulo: 'El uso', icono: 'Calculator', nodos: ['4 al día formuladas', '2 al día reales'] },
      { titulo: 'El freno', icono: 'AlertTriangle', nodos: ['Propranolol', 'Llamar a quien lo formuló'] },
      { titulo: 'El disparador', icono: 'Pill', nodos: ['Naproxeno y crisis', 'Evitar y estudiar'] },
      { titulo: 'La nariz', icono: 'Search', nodos: ['Pólipos', 'Sin olfato'] },
      { titulo: 'La sangre', icono: 'Microscope', nodos: ['Eosinófilos 480', 'Repetir'] },
      { titulo: 'La salida', icono: 'Route', nodos: ['Corregir ya', 'Remitir ya', 'Revisar a los 3 meses'] },
    ],
  },
  secciones: [
    {
      titulo: 'La banda completa',
      parrafos: [
        'Lo primero es escuchar todo junto. Se despierta ahogada tres noches por semana. Evita las obras largas. Tuvo una crisis en marzo y otra en julio. La espirometría de este año muestra obstrucción que mejora con el broncodilatador, así que el diagnóstico está firme.',
        'La fórmula dice budesonida con formoterol, ciento sesenta y cuatro coma cinco liberados: dos inhalaciones en la mañana, dos en la noche y una cuando la necesite. Está bien escrita. La técnica también es buena; se nota que sabe manejar el aire.',
        'Con lo que hay hasta aquí, subir al paso 5 parece lo lógico. Está en el paso 4, usa bien el aparato y tiene crisis. Muchas remisiones salen con estos datos y nada más.',
        'Pero cuando una banda desafina, el director no contrata otra. Pide silencio y hace tocar cada sección por separado. GINA pide lo mismo antes de subir: confirmar el uso, la técnica, los otros medicamentos y las otras enfermedades [1].',
        '¿Qué sospechas tú, por ahora? Anótalo.',
      ],
    },
    {
      titulo: 'Primera sección: el contador',
      parrafos: [
        '«¿Me deja ver el inhalador?». La ventanita marca cero. Lo empezó hace dos meses exactos; lo recuerda porque fue el día de un concierto. Traía ciento veinte dosis.',
        'Haz la división. Ciento veinte en sesenta días son **dos al día**. Y en esas dos caben también las de alivio. Formuladas eran cuatro, sin contar el alivio. Está recibiendo, como mucho, la mitad.',
        'No le dices «usted no cumple». Le preguntas cómo es un día suyo con el inhalador. «Me lo pongo cuando lo siento. Una antes de dormir, casi siempre. Me dijeron que servía para las dos cosas, para mantener y para aliviar. Yo entendí que era lo uno o lo otro».',
        'Ahí está. No es desidia. Es una explicación que quedó a medias. Lo que ella hace es un tratamiento a necesidad con otra etiqueta. **En el papel está en el paso 4. En los bronquios, no** [1].',
        'Podrías quedarte aquí, contento. Encontraste el error. Y ese es justo el momento peligroso de una revisión, porque la primera explicación buena quita las ganas de seguir buscando.',
      ],
    },
    {
      titulo: 'Segunda sección: la caja de los nervios',
      parrafos: [
        'Le pides que nombre todo lo que toma, también lo que no es para el asma. Duda. «Unas pastillas para la migraña. Y también me quitan el temblor de las manos cuando toco en público». Saca la tira: propranolol, cuarenta miligramos, dos veces al día. Se las formuló otro médico. ¿Desde cuándo? Desde febrero.',
        'La primera crisis fue en marzo.',
        'El formoterol abre el bronquio apretando un botón, el receptor beta-dos. El propranolol se sienta sobre ese botón. En estudios con personas con asma, una dosis de un betabloqueador de este tipo bajó la capacidad de soplar cerca de un diez por ciento. En una de cada nueve la bajó veinte por ciento o más. Y **el broncodilatador de rescate perdió fuerza** [2].',
        'Los más selectivos, como el metoprolol, hacen lo mismo en menor medida. No están libres de riesgo [2].',
        '¿Le dices que lo suspenda hoy? No. Quitarlo de golpe puede acelerar el corazón y despertar la migraña. Llamas a quien lo formuló, le cuentas las fechas y le pides una alternativa y una forma segura de retirarlo. Esa llamada dura cinco minutos y es tuya. La decisión es de él.',
      ],
    },
    {
      titulo: 'Tercera sección: la nariz',
      parrafos: [
        '«¿Y en julio, qué pasó?». Le dolía un hombro de tanto ensayar. Tomó naproxeno. A la hora tenía la nariz sellada y el pecho cerrado. Ella culpó al polvo del salón.',
        'Preguntas por la nariz. Vive tapada. No huele el café desde hace dos años. Un otorrino le vio pólipos y ella no volvió.',
        'Asma de adulta, pólipos y una crisis después de un antiinflamatorio. Las tres cosas juntas tienen nombre: **asma que empeora con aspirina y sus parientes**. La tienen siete de cada cien adultos con asma, y cerca del doble entre quienes tienen asma grave [3]. No es una alergia a un producto. Es una reacción que comparten la aspirina, el ibuprofeno, el naproxeno y el diclofenaco.',
        'Todavía es una sospecha. Una sola crisis puede ser coincidencia, y confirmarlo es tarea del especialista, a veces con una prueba en un sitio preparado. Nadie lo comprueba en la casa «a ver qué pasa».',
        'Mientras tanto se actúa como si fuera cierto. Queda escrito en su historia, no toma ninguno y el dolor se consulta. Y hay más: GINA pide **remitir pronto** a quien tiene pólipos o esta sospecha, sin importar en qué paso esté [1].',
      ],
    },
    {
      titulo: 'Todos a la vez',
      parrafos: [
        'En un examen de hace un mes, sin prednisona de por medio, los eosinófilos estaban en cuatrocientos ochenta. Es una huella. Cuando hay eosinófilos y obstrucción que no cede, a veces hay también moco endurecido tapando bronquios. En un estudio lo tenían más de la mitad de las personas con asma, y en muchas seguía ahí años después [4].',
        'Entonces, ¿tiene asma grave? La respuesta honesta es **no se sabe**. No se puede decir que falló un tratamiento que recibió a medias y con un freno puesto.',
        '¿Hay que esperar tres meses para remitirla? Tampoco. Las dos cosas caminan a la vez. Hoy se corrige el uso y se llama por el propranolol. Hoy también sale la remisión, porque los pólipos, el naproxeno y dos crisis en un año no esperan.',
        'La médica no le sube el inhalador ese día. Le deja la misma fórmula, pero esta vez explicada. Dos con el café de la mañana, dos con el cepillo de la noche, y las de alivio **además**. Leonor Ximena lo escribe a su manera, en papel pentagramado: cuatro notas negras fijas y las blancas cuando hagan falta.',
      ],
    },
    {
      titulo: 'El último compás',
      parrafos: [
        'A los tres meses la ventanita habla otra vez. El inhalador le duró veintiséis días. Son cuatro o cinco al día: las fijas y alguna de alivio. El médico de la migraña le cambió el propranolol, y para los nervios trabaja con una psicóloga. No ha tocado un antiinflamatorio.',
        'Duerme casi todas las noches. Volvió a las obras largas. Pero en la mitad de ese tiempo un resfriado la llevó a urgencias, y salió con otro curso de prednisona.',
        'Ese dato vale más ahora que antes. Hace tres meses, una crisis podía tener cuatro culpables. Hoy el tratamiento llega, el freno no está y el disparador se evita. **Si aun así hay una crisis, la pregunta por el paso 5 ya es legítima** [1].',
        'El especialista repite los eosinófilos: quinientos diez. Ve los pólipos y confirma que el uso es bueno. Le explica las opciones. Una prueba corta con dosis más alta, para saber si el asma cede. Un antimuscarínico largo, que ayuda un poco con las crisis y casi nada con el ahogo [5]. O un biológico, si se confirma que es grave, que además podría aliviarle la nariz. No sale con la decisión tomada, y está bien.',
        'Vuelve por su inhalador y te cuenta que ese domingo tocó un pasillo entero sin respirar donde no debía. Se le ocurre una pregunta para ti. «¿Y si me hubieran subido el remedio aquel día?». Le dices la verdad: quizá habría mejorado un poco, y nadie sabría por qué. Mira tu primera hipótesis. ¿Era una de las cuatro?',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Lo formulado y lo que recibía',
      alt: 'Gráfico de barras de inhalaciones por día: 4 formuladas como base, 2 usadas en total al comienzo y 4,6 usadas tres meses después.',
      eje: 'Inhalaciones por día',
      barras: [
        { etiqueta: 'Base formulada, sin el alivio', valor: 4, rotulo: '4', tono: 'normal' },
        { etiqueta: 'Uso real al comienzo, con el alivio', valor: 2, rotulo: '2', tono: 'alto' },
        { etiqueta: 'Uso real a los 3 meses, con el alivio', valor: 4.6, rotulo: '4,6', tono: 'bien' },
      ],
      nota: '120 dosis ÷ 60 días = 2. 120 dosis ÷ 26 días = 4,6. En budesonida liberada: de 640 µg al día formulados recibía unos 320. En dosis medida serían 800 y 400.',
      fuente: 'Datos del caso ficticio. Equivalencia de dosis: GINA 2026, tabla 2 [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3, titulo: 'Las fechas que nadie había juntado',
      alt: 'Línea de tiempo del caso: enero paso 4, febrero propranolol, marzo primera crisis, julio naproxeno y segunda crisis, agosto eosinófilos 480 y septiembre revisión.',
      hitos: [
        { cuando: 'Enero', titulo: 'Empieza MART en el paso 4', texto: 'Lo entiende como «mantener o aliviar».', tono: 'normal' },
        { cuando: 'Febrero', titulo: 'Le formulan propranolol', texto: 'Otro médico, para la migraña.', tono: 'alerta' },
        { cuando: 'Marzo', titulo: 'Primera crisis', texto: 'Prednisona. Nadie pregunta por otros medicamentos.', tono: 'alto' },
        { cuando: 'Julio', titulo: 'Naproxeno y segunda crisis', texto: 'Una hora después de tomarlo.', tono: 'alto' },
        { cuando: 'Agosto', titulo: 'Eosinófilos en 480', texto: 'Sin prednisona reciente.', tono: 'alerta' },
        { cuando: 'Septiembre', titulo: 'Revisión en la farmacia', texto: 'El contador en cero a los 60 días.', tono: 'bien' },
      ],
      nota: 'Que una cosa pase después de otra no prueba que la causó. Dice dónde mirar.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Sección por sección: qué suena mal y quién lo arregla',
      alt: 'Tabla con cinco hallazgos del caso, por qué importan, qué hace la farmacia y quién decide.',
      columnas: ['Hallazgo', 'Por qué importa', 'Qué hace la farmacia', 'Quién decide'],
      filas: [
        ['Usa 2 al día de 4', 'El paso 4 nunca empezó', 'Explicar, acordar una rutina y volver a contar', 'Ella, con su equipo'],
        ['Propranolol', 'Le quita fuerza al alivio', 'Llamar con las fechas', 'Quien lo formuló'],
        ['Crisis tras naproxeno', 'Posible reacción a toda la familia', 'Registrar la alerta y revisar antigripales y analgésicos', 'Especialista'],
        ['Pólipos y sin olfato', 'Pide remisión pronta', 'Preparar la nota', 'Especialista y otorrino'],
        ['Eosinófilos 480', 'Huella de inflamación', 'Anotar fecha y si había prednisona', 'Especialista, que los repite'],
      ],
      fuente: 'Elaborada con las referencias 1 a 3.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta', titulo: 'No te detengas en el primer hallazgo',
      texto: 'Encontrar que usa la mitad explicaba mucho. Si la revisión hubiera terminado ahí, el propranolol y el naproxeno seguirían en su bolso.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Otra persona en el paso 4 de MART trae un inhalador de 120 dosis que le duró 24 días. ¿Qué piensas?',
      opciones: [
        { texto: 'Que usa menos de lo formulado', correcta: false, retro: 'Al contrario: 120 entre 24 son 5 al día, una más que la base.' },
        { texto: 'Que usa la base y una de alivio al día', correcta: true, retro: 'Correcto, en promedio. Ahora falta saber si ese alivio diario es por síntomas de noche o por el ejercicio.' },
        { texto: 'Que pasó de doce inhalaciones diarias', correcta: false, retro: 'Para eso el inhalador tendría que durar menos de diez días.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una mujer con asma toma propranolol hace meses y pregunta si lo deja hoy. ¿Qué le dices?',
      opciones: [
        { texto: '«Déjelo ya, porque le cierra los bronquios»', correcta: false, retro: 'El riesgo es real, y suspenderlo de golpe trae otro. Se retira con un plan.' },
        { texto: '«Sígalo tranquila, porque lleva meses con él»', correcta: false, retro: 'Lleva meses con él y no sabemos cuánto le ha costado. Hay que revisarlo.' },
        { texto: '«Hoy llamo a su médico para cambiarlo sin riesgo»', correcta: true, retro: 'Así es. Es urgente y no es brusco. Si está ahogada en este momento, va primero a urgencias.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Con lo que se sabe el día de la revisión, ¿Leonor Ximena tiene asma grave?',
      opciones: [
        { texto: 'Aún no se sabe: el tratamiento llegaba a medias', correcta: true, retro: 'Eso es. Se corrige, se remite a la par y se vuelve a mirar.' },
        { texto: 'Sí, porque lleva dos crisis en el paso 4', correcta: false, retro: 'Estaba en el paso 4 en el papel. Recibía la mitad y con un betabloqueador encima.' },
        { texto: 'No, y con usar bien el inhalador bastará', correcta: false, retro: 'Puede que baste y puede que no. Tiene pólipos y eosinófilos altos. Cerrar la puerta también es adivinar.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Los parientes del naproxeno',
      texto: 'Revisa la ficha y haz una lista de los analgésicos y antigripales de tu farmacia que ella no debería recibir sin consultar.',
      boton: 'Ver naproxeno', ruta: '/vademecum/naproxeno',
    },
    {
      titulo: 'Cierra la unidad',
      texto: 'Haz el examen avanzado de asma y EPOC. Si fallas una pregunta, vuelve a la clase donde se explicó y busca qué sección no escuchaste.',
      boton: 'Hacer el examen final', ruta: '/examenes/examen-avanzado-de-asma-y-epoc',
    },
  ],
  ejemploResuelto: {
    titulo: 'La remisión en ocho renglones',
    enunciado: 'Hay que escribirle al especialista. La primera versión decía: «Paciente con asma severa que no responde a MART. Favor valorar biológico». ¿Cómo se mejora?',
    pasos: [
      { titulo: 'Quita lo que no sabes', accion: 'Borras «severa» y «no responde».', porque: 'Son conclusiones, y todavía no tienen respaldo. Quien lea podría saltarse la revisión.' },
      { titulo: 'Empieza por el motivo', accion: '«38 años. Asma confirmada, 2 crisis con prednisona en 8 meses, pólipos y posible reacción a naproxeno».', porque: 'En un renglón se entiende por qué la cita no espera.' },
      { titulo: 'Di lo que recibía', accion: '«Formulado: budesonida-formoterol 160/4,5 liberados, 2 cada 12 horas y a necesidad. Uso real: 2 al día en total, según contador. Técnica correcta».', porque: 'Separa lo escrito de lo ocurrido y aclara qué dosis se está contando.' },
      { titulo: 'Cuenta lo que encontraste', accion: '«Propranolol 40 mg cada 12 horas desde febrero; se llamó a quien lo formuló. Eosinófilos 480 en agosto, sin prednisona reciente».', porque: 'Una fecha y una condición vuelven útil un número.' },
      { titulo: 'Cierra con lo que ya se hizo y lo que se pide', accion: '«Uso corregido hoy. Control en 4 semanas. Se solicita estudio de pólipos, de reacción a antiinflamatorios y de opciones si persisten las crisis».', porque: 'Así el especialista sabe qué esperar y qué le toca.' },
    ],
    conclusion: 'La nota no propone un medicamento. Le entrega al especialista lo que él no puede ver desde su consultorio.',
  },
  practica: {
    titulo: 'Ahora diriges tú', objetivo: [1, 2, 3],
    enunciado: 'Cruz Elena, de 61 años, está en el paso 4 de MART con 160/4,5 liberados. Se ahoga a diario. En los últimos seis meses retiró seis inhaladores de 120 dosis. Usa timolol en gotas para el glaucoma desde hace cinco meses y toma aspirina, 100 mg al día, hace diez años, sin problemas. Fumó durante treinta años.',
    preguntas: [
      '¿Cuántos inhaladores se esperaban en seis meses? ¿El uso es el problema?',
      '¿Qué medicamento te preocupa y cuál no tanto?',
      '¿Qué otra enfermedad hay que buscar?',
    ],
    pistas: [
      'Seis meses son unos 180 días, con cuatro inhalaciones fijas cada día.',
      'Las gotas también llegan al bronquio. Y diez años de tolerancia dicen algo.',
      'Mira la edad y los años de cigarrillo.',
    ],
    solucion: [
      '180 por 4 son 720 dosis: seis inhaladores. Retiró seis. Las cajas alcanzan para la base, pero no sobra nada para el alivio, y dice que se ahoga a diario. Se mira el contador y la técnica.',
      'El timolol. Es un betabloqueador no selectivo y pasa a la sangre desde el ojo. Se llama hoy a quien trata el glaucoma; no se suspende sin reemplazo, porque puede perder visión. La aspirina, tolerada diez años y con una razón cardiovascular, no se toca.',
      'EPOC, sola o junto con el asma. Hace falta espirometría.',
      'Va al especialista: síntomas diarios en el paso 4 y diagnóstico por aclarar.',
    ],
  },
  caso: {
    titulo: 'La llamada de vuelta', objetivo: [2, 3, 5],
    contexto: 'Llamas al médico que le formuló el propranolol a Leonor Ximena. Está ocupado y responde: «Ella sabía que tenía asma y nunca me dijo que le hiciera daño. Con esa dosis tan baja no pasa nada. Si le preocupa, que use más inhalador».',
    pregunta: '¿Qué le contestas?',
    opciones: [
      { texto: '«Tiene razón. Le diré que aumente las inhalaciones de alivio»', correcta: false, retro: 'El alivio pierde fuerza precisamente por el propranolol. Y ella ya tuvo dos crisis.' },
      { texto: '«Tuvo dos crisis desde que lo empezó. ¿Cuál otro podría usar?»', correcta: true, retro: 'Correcto. Un dato nuevo y una pregunta que se puede responder. Dejas constancia de la llamada y avisas a la médica del asma.' },
      { texto: '«Entonces se lo suspendo yo, porque usted no quiere hacerlo»', correcta: false, retro: 'No te corresponde y es riesgoso. Si no hay acuerdo, habla con la médica que trata el asma y deja todo por escrito.' },
    ],
  },
  errores: [
    { error: 'Leer «paso 4» en la fórmula y creer que está en el paso 4.', correccion: 'Divide las dosis del inhalador por los días que duró. Es una cuenta de diez segundos.' },
    { error: 'Terminar la revisión en el primer hallazgo.', correccion: 'Las causas se juntan. Sigue la lista completa aunque la primera explicación convenza.' },
    { error: 'Preguntar solo por los medicamentos del asma.', correccion: 'Pregunta por la migraña, los nervios, la presión, el dolor y las gotas para los ojos [1].' },
    { error: 'Tratar la reacción al naproxeno como alergia a una marca.', correccion: 'Incluye a la aspirina y a casi toda esa familia [3]. La alerta se escribe para el grupo.' },
    { error: 'Esperar a corregirlo todo para remitir.', correccion: 'Con pólipos, sospecha de reacción a antiinflamatorios o crisis repetidas, se remite el mismo día [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Un inhalador de 120 dosis duró 40 días en alguien del paso 4. ¿Qué concluyes?', respuesta: 'Usó 3 al día, menos que la base de 4. Falta tratamiento, aun sin contar el alivio.' },
    { objetivo: 2, pregunta: '¿Por qué el propranolol es un problema doble en el asma?', respuesta: 'Puede cerrar el bronquio y además le quita fuerza al medicamento que lo abre.' },
    { objetivo: 3, pregunta: '¿Qué tres datos juntos hacen sospechar una reacción a los antiinflamatorios?', respuesta: 'Asma que empezó de adulto, pólipos en la nariz y ahogo poco después de tomar uno.' },
    { objetivo: 4, pregunta: '¿Por qué la crisis de después pesa más que las dos primeras?', respuesta: 'Porque ocurrió con el tratamiento bien usado, sin betabloqueador y sin antiinflamatorios.' },
    { objetivo: 5, pregunta: '¿Qué dos palabras quitarías de una remisión si no las puedes demostrar?', respuesta: '«Grave» y «refractaria», o «no responde». Se reemplazan por datos.' },
  ],
  resumen: [
    'El contador y una fecha dicen en qué paso está de verdad una persona.',
    'Un betabloqueador, incluso en gotas, puede empeorar el asma y debilitar el alivio. Se cambia con quien lo formuló.',
    'Asma de adulto, pólipos y crisis tras un antiinflamatorio: evitar la familia completa y remitir.',
    'Corregir y remitir se hacen el mismo día.',
    'La pregunta por el asma grave se contesta después de que el tratamiento haya llegado.',
  ],
  referencias: [GINA, MORALES, AERD, DUNICAN, KIM],
  keywords: ['caso clínico de asma', 'asma no controlada', 'MART paso 4', 'propranolol y asma', 'asma y antiinflamatorios', 'pólipos nasales', 'contador de dosis', 'remisión en asma'],
};
