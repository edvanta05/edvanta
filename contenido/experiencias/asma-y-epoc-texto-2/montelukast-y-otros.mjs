/**
 * El caso de Neftalí y Ximena, el de Pánfilo y el de Renata son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026:
 *   texto completo: resumen ejecutivo de GINA 2026 (Reddel 2026), Kakehi 2024 y
 *     Hopkins 2016;
 *   leídas en sus partes clave, en PubMed Central: Barnes 2010 (teofilina), revisión
 *     de GOLD 2026 (Cazzola 2026) y Al-Sergani 2026.
 * Solo resumen: las cuatro revisiones Cochrane de Chauhan (2012, 2013, 2014, 2017),
 *   Clarridge 2021 (FDA), Sansing-Foster 2021, Paljarvi 2024, Wintzell 2025, Xian
 *   2026, Hauser 2008 y TWICS (Devereux 2018).
 *
 * No se abrió la ficha técnica de montelukast ni ningún informe de INVIMA: por eso
 * no se dan dosis por edad ni datos de registro en Colombia. La conducta ante un
 * cambio de ánimo o de sueño (no dar la siguiente dosis y hablar con el médico el
 * mismo día) coincide con la ficha del vademécum de Edvanta.
 *
 * Cálculos propios (Paljarvi 2024): 71 − 54 = 17 por cada 1.000; 1.000 ÷ 17 = 58,8.
 * El artículo da un número necesario para dañar de 58, con 1,71 por cada 100.
 *
 * Diferencias entre fuentes: Paljarvi (EE. UU., comparó con no usar montelukast)
 * halló más diagnósticos; Wintzell (Suecia, comparó con usar un LABA) no halló
 * diferencia. La revisión de Xian no fue concluyente en el total. La clase explica
 * por qué pueden diferir y no toma partido.
 */

import { KAKEHI, CHAUHAN12, CLARRIDGE, TEOFILINA, CHAUHAN17, CHAUHAN14, CHAUHAN13, GINA, PALJARVI24, WINTZELL, SANSING, XIAN, HAUSER, ALSERGANI, HOPKINS, TWICS, GOLD } from './fuentes.mjs';

export default {
  titulo: 'Montelukast y otros controladores: eficacia comparada y seguridad neuropsiquiátrica',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Hola, y bienvenida, bienvenido de nuevo al Curso de Farmacoterapia del Asma y la EPOC. Hoy salimos de los inhaladores y abrimos un frasco de tabletas. El montelukast tiene fama de fácil: una al día, sin cámara y sin técnica. También tiene un aviso que muchas familias nunca han oído. Vamos a escuchar a una mamá de Riohacha que lo descubrió por las noches.' },
  objetivo: 'El objetivo de esta clase es que compares el montelukast y la teofilina con los inhaladores, que sepas para quién tienen lugar, y que adviertas y reconozcas a tiempo sus efectos sobre el sueño, el ánimo y el corazón.',
  gancho: {
    titulo: 'Las noches de Neftalí',
    texto: 'Ximena llega a la droguería con los ojos hinchados de no dormir. Vive en Riohacha y tiene un hijo de nueve años, Neftalí, con asma. «Hace un mes le cambiaron el inhalador por una pastica», cuenta. «Masticable, de cereza. Me pareció una bendición». Se queda callada. «Pero ya no es él. Se levanta gritando. Ayer rompió un cuaderno porque la eme le quedó torcida. Y anoche me dijo que se quería desaparecer». Pone la caja sobre el vidrio. Es montelukast. «La profesora dice que es la separación, que el niño está triste. ¿Será eso?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una madre y su hija miran juntas una tableta electrónica en una mesa donde también hay un pastillero.',
      pie: 'Quien vive con el paciente nota primero los cambios. Por eso la advertencia se le da a la familia, no solo a quien toma la tableta.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/bronquios-engrosados-por-antiinflamatorio.webp', ancho: 750, alto: 420,
      alt: 'Corte de tomografía de tórax con las paredes de los bronquios engrosadas.',
      pie: 'Pulmones de una mujer de cincuenta y nueve años con asma y pólipos en la nariz. Se ahogó después de tomar un antiinflamatorio para el dolor. Las paredes de sus bronquios se ven gruesas. En estas personas, frenar una vía de la inflamación hace que se dispare la de los leucotrienos [1].',
      credito: { fuente: 'Kakehi E, Kotani K. Cureus. 2024;16(11):e74384, figura 1', url: 'https://doi.org/10.7759/cureus.74384', licencia: 'CC BY 4.0', cambios: 'Recorte: solo el panel B.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/vasculitis-eosinofilica-pulmon.webp', ancho: 750, alto: 311,
      alt: 'Dos cortes de tomografía de tórax con manchas grises borrosas repartidas en los dos pulmones.',
      pie: 'Esto parecía asma y era algo más: una vasculitis con eosinófilos altos y sinusitis. Las manchas grises son zonas inflamadas del pulmón [14]. Es muy rara. Se cuenta aquí porque se ha discutido si el montelukast la destapa.',
      credito: { fuente: 'Al-Sergani AH, Zaini RH, Alsergani AH, et al. Cureus. 2026;18(5):e108457, figura 4', url: 'https://doi.org/10.7759/cureus.108457', licencia: 'CC BY 4.0', cambios: 'Recorte: solo los paneles A y B.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si una tableta es más cómoda que un inhalador, ¿eso la hace mejor tratamiento?',
      respuesta: 'La hace más fácil de tomar, y eso cuenta. Pero hay que preguntar qué tanto protege y qué riesgo trae. Las tres respuestas juntas son la decisión.',
    },
    {
      pregunta: '¿Alguna vez le preguntaste a una familia si el niño duerme distinto desde que empezó un medicamento?',
      respuesta: 'Casi nadie lo hace. Desde hoy, con el montelukast, esa va a ser tu primera pregunta.',
    },
  ],
  objetivos: [
    'Explicar qué bloquea el montelukast y por qué eso cubre solo una parte de la inflamación.',
    'Comparar su eficacia con la del corticoide inhalado y la del LABA.',
    'Interpretar los estudios sobre efectos en el sueño, el ánimo y la conducta, incluidos los que no coinciden.',
    'Advertir a la familia, reconocer las señales y actuar sin demora.',
    'Reconocer los riesgos de la teofilina y las interacciones que la vuelven tóxica.',
  ],
  conceptos: [
    { icono: 'Wind', termino: 'Leucotrienos', definicion: 'Sustancias que cierran el bronquio, lo hinchan y lo llenan de moco. Sobran en quienes se ahogan con aspirina y otros antiinflamatorios [1].' },
    { icono: 'Pill', termino: 'Montelukast', definicion: 'Tableta diaria que tapa el receptor de los leucotrienos. No alivia un ahogo y protege menos que el corticoide inhalado [2].' },
    { icono: 'AlertTriangle', termino: 'Advertencia de recuadro', definicion: 'El aviso más fuerte que exige la agencia de medicamentos de Estados Unidos. El montelukast lo lleva desde 2020 por efectos en el ánimo, el sueño y la conducta [3].' },
    { icono: 'Ruler', termino: 'Margen estrecho', definicion: 'Cuando la dosis que ayuda y la que intoxica están muy cerca. Es el caso de la teofilina, y por eso se mide en sangre [4].' },
  ],
  mapa: {
    centro: 'Controladores que no se inhalan',
    ramas: [
      { titulo: 'Montelukast', icono: 'Pill', nodos: ['Tapa una sola vía', 'Menos eficaz que el corticoide', 'Ayuda con el ejercicio'] },
      { titulo: 'La señal', icono: 'AlertTriangle', nodos: ['Sueño, ánimo, conducta', 'Los estudios no coinciden', 'Se advierte siempre'] },
      { titulo: 'Qué hacer', icono: 'ShieldCheck', nodos: ['Preguntar por las noches', 'No dar la siguiente dosis', 'Ideas de muerte: urgencias'] },
      { titulo: 'Teofilina', icono: 'Ruler', nodos: ['Margen estrecho', 'Muchas interacciones', 'No evitó crisis de EPOC'] },
      { titulo: 'Biológicos', icono: 'Target', nodos: ['Asma grave', 'EPOC con eosinófilos altos', 'Los inicia un especialista'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cerrar una ventana cuando sopla el viento',
      parrafos: [
        'En Riohacha el viento de enero se mete por todas partes. Si cierras una ventana, entra menos arena. Si las cierras todas, la casa queda tranquila. La inflamación del asma entra por muchas ventanas. El montelukast cierra una: la de los leucotrienos.',
        'Los leucotrienos aprietan el músculo, hinchan la pared y espesan el moco. Bloquearlos ayuda, sobre todo en personas donde esa vía manda mucho. Hay quienes se ahogan con una aspirina o un ibuprofeno, y en ellas los leucotrienos se disparan [1]. Pero la mayoría de los asmas tienen las otras ventanas abiertas de par en par.',
        'El corticoide inhalado las entrecierra casi todas a la vez. **Esa es la diferencia de fondo, y no la borra el sabor a cereza.** La tableta gana en comodidad. No en alcance.',
      ],
    },
    {
      titulo: 'Qué tanto protege, con números',
      parrafos: [
        'Una revisión Cochrane comparó las dos opciones de frente, en miles de adultos y niños. Con el montelukast y sus parientes hubo la mitad más de crisis que necesitaron corticoide en tableta. Dicho de otro modo: por cada veintiocho personas que usaron la tableta en lugar del inhalador, una tuvo una crisis que se pudo evitar [2]. Es una diferencia que en una familia se siente.',
        '¿Y si se suma al corticoide? En adultos, agregarlo redujo las crisis a la mitad frente a seguir igual [5]. Suena muy bien. Pero cuando se comparó con agregar un LABA, ganó el LABA por poco, aunque el montelukast protegió mejor del ahogo por ejercicio [6]. Y en niños, sumarlo no mostró un beneficio claro sobre las crisis [7].',
        'Con eso se entiende el puesto que le da el resumen de GINA 2026: una alternativa con menos respaldo, después del corticoide [8]. Tiene sentido cuando el inhalador es imposible de usar, cuando se necesita una ayuda adicional o cuando el ejercicio es el gran problema. **No tiene sentido como reemplazo cómodo de un corticoide que estaba funcionando.** Eso fue lo que le pasó a Neftalí.',
      ],
    },
    {
      titulo: 'El aviso de la caja',
      parrafos: [
        'En 2007 empezaron a llegar reportes: niños con pesadillas, adolescentes agresivos, personas con ideas de muerte. La agencia de Estados Unidos revisó los datos varias veces. En 2020 puso su advertencia más fuerte y pidió reservar el montelukast, en la rinitis alérgica, para quienes no mejoran con otra cosa [3].',
        '¿Está probado que lo causa? Aquí hay que ir despacio, porque los estudios no dicen lo mismo. En Estados Unidos siguieron a más de cien mil niños y jóvenes con asma. Entre quienes usaron montelukast setenta y uno de cada mil recibieron un diagnóstico de este tipo en un año. Entre quienes no lo usaron, cincuenta y cuatro. Lo que más subió fue el trastorno del sueño [9].',
        'En Suecia compararon el montelukast con un LABA en setenta y cuatro mil niños y adolescentes. No hubo diferencia [10]. ¿Quién tiene razón? Tal vez los dos. En Suecia compararon a dos grupos que necesitaban un paso más de tratamiento. En Estados Unidos, a quienes recibieron la tableta con quienes no. Y ninguno mide bien una pesadilla, porque nadie va al médico a que le pongan código a una mala noche.',
        'La propia agencia, con cerca de medio millón de personas, tampoco vio más hospitalizaciones por depresión ni más autolesiones que con corticoide inhalado [11]. Y una revisión de 2026 juntó veintiún estudios sin cerrar la discusión [12]. Entonces, ¿qué haces con una duda así? Lo mismo que con una curva sin baranda. La mayoría pasa sin problema. **Pero avisas a todos, porque a quien le toca, le cambia la vida.**',
      ],
    },
    {
      titulo: 'La conversación que cabe en un minuto',
      parrafos: [
        'GINA pide advertir a la persona y a su familia, sin importar la edad [8]. Se puede hacer sin asustar: «A la mayoría le cae bien. A algunos les cambia el sueño o el genio. Si lo nota distinto, me llama ese mismo día, aunque parezca bobada».',
        'Antes de entregar, pregunta tres cosas. ¿Ha tenido depresión, ansiedad u otro problema de salud mental? En el estudio de la agencia, la mayoría de los eventos aparecieron en quienes ya tenían ese antecedente [11]. ¿Cómo duerme hoy? Así tendrás con qué comparar. ¿Y sigue usando su corticoide inhalado?',
        'Si aparecen pesadillas, irritabilidad, tristeza o miedo, no se da la siguiente dosis y se habla con el médico ese mismo día. Si hay ideas de hacerse daño, no se espera al médico: es urgencias, con compañía. No hace falta probar que fue la tableta para actuar. Eso se averigua después.',
        'Hay una señal más, muy rara. Si alguien con asma presenta fiebre, manchas en la piel, hormigueo en los pies y eosinófilos muy altos, puede tener una vasculitis. Un estudio la encontró con más frecuencia en los tres meses después de iniciar montelukast. Los mismos autores advierten que quizá el asma ya venía empeorando por ella [13]. Sea cual sea la explicación, se remite pronto.',
      ],
    },
    {
      titulo: 'La teofilina y los que llegaron después',
      parrafos: [
        'Todavía verás fórmulas de teofilina. Fue el gran broncodilatador de otra época. Funciona, pero tiene un margen muy estrecho: con un poco más de la cuenta llegan las náuseas, el temblor, las arritmias y las convulsiones [4]. En un caso publicado, una persona que la tomaba hacía años llegó con molestias vagas. Su nivel en sangre era casi tres veces el máximo aceptado. Se le agravaron otras enfermedades y murió en el hospital [15].',
        'Lo que la vuelve peligrosa suele ser otro medicamento. La ciprofloxacina y la eritromicina frenan su eliminación. Dejar de fumar también, porque el humo la aceleraba [4]. Una persona puede llevar cinco años estable, tomar un antibiótico por una infección urinaria e intoxicarse en tres días sin cambiar ni una tableta.',
        '¿Y en dosis bajas, como antiinflamatorio? Se probó en más de mil quinientas personas con EPOC que ya usaban corticoide inhalado. Las crisis fueron las mismas con teofilina que con placebo [16]. No hay razón para empezarla por eso.',
        'En el otro extremo están los biológicos, inyecciones que apuntan a una sola señal. GINA los reserva para el asma grave, después de revisar técnica y adherencia. La revisión de GOLD incluye dos para la EPOC con eosinófilos altos y crisis repetidas [8,17]. Los inicia un especialista. Tu parte es reconocer a quien debería llegar allá: esa persona que vive de crisis en crisis y de prednisona en prednisona.',
      ],
    },
    {
      titulo: 'La casa en calma',
      parrafos: [
        'Vuelves con Ximena. Le acercas una silla. «Puede ser la tristeza por la separación. También puede ser la pastica. No tenemos que adivinar esta noche. Lo que dijo Neftalí de desaparecer lo tomamos en serio desde ya».',
        'Le preguntas qué dijo exactamente, si tiene un plan, si está acompañado. Está con la abuela, tranquilo. Aun así, esta tarde lo valoran en urgencias del hospital, y tú llamas para avisar. La tableta de hoy no se da. Explicas que GINA pide informar de este efecto a toda familia, y que nadie se lo contó a ella [8]. Llenas el reporte de sospecha de reacción adversa.',
        'Queda la otra mitad. Sin montelukast y sin inhalador, el asma queda con todas las ventanas abiertas. Se lo dices al médico: el niño estaba bien con su beclometasona y la dejó hace un mes. Él la reinicia ese mismo día, con cámara. Le enseñas a Ximena a dársela en veinte segundos, antes del cepillado.',
        'Dos semanas después vienen los dos. La psicóloga lo sigue viendo, porque la separación también duele. Neftalí duerme. Trae un cuaderno nuevo y te muestra una página llena de emes. Algunas están torcidas. «Esas», dice, «son las del viento».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Una ventana o todas',
      alt: 'Esquema: la inflamación del asma entra por varias vías. El montelukast bloquea la de los leucotrienos; el corticoide inhalado reduce varias a la vez.',
      origen: 'Inflamación del bronquio en el asma',
      nodos: [
        { dibujo: 'celula', titulo: 'Vía de los leucotrienos', efecto: 'La tapa el montelukast', texto: 'Aprietan el músculo y espesan el moco.', tono: 'bien' },
        { dibujo: 'celula', titulo: 'Las demás vías', efecto: 'Siguen abiertas', texto: 'Eosinófilos, citocinas y otras señales no se bloquean con la tableta.', tono: 'alto' },
        { dibujo: 'pulmon', titulo: 'Corticoide inhalado', efecto: 'Baja muchas a la vez', texto: 'Por eso protege más, aunque cueste aprender la técnica.', tono: 'bien' },
      ],
      resultado: 'Más cómodo no es lo mismo que más protector.',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'El montelukast frente a las otras opciones',
      alt: 'Tabla que resume cuatro comparaciones del montelukast: contra corticoide inhalado, sumado al corticoide en adultos, sumado en niños y contra agregar un LABA.',
      columnas: ['Comparación', 'Qué pasó con las crisis', 'Lectura práctica'],
      filas: [
        ['En lugar del corticoide inhalado', 'La mitad más de crisis; una adicional por cada 28 personas', 'No reemplaza al corticoide'],
        ['Sumado al corticoide, en adultos', 'La mitad de crisis en 6 a 16 semanas', 'Es una ayuda posible'],
        ['Sumado al corticoide, en niños', 'Sin diferencia clara, con 559 niños', 'Poca prueba'],
        ['Frente a sumar un LABA', '13 % con montelukast, 11 % con LABA', 'El LABA gana por poco'],
        ['Ahogo por ejercicio', 'Mejor con montelukast que con LABA', 'Un lugar donde sí destaca'],
      ],
      nota: 'Los estudios incluyen también parientes del montelukast, como el zafirlukast.',
      fuente: 'Chauhan BF, et al. Revisiones Cochrane de 2012, 2013, 2014 y 2017.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Diagnósticos de sueño, ánimo y conducta en un año',
      alt: 'Gráfico de barras de Estados Unidos: 71 diagnósticos por cada 1.000 niños y jóvenes con montelukast y 54 por cada 1.000 sin él.',
      eje: 'Niños y jóvenes con un diagnóstico, por cada 1.000 en un año',
      barras: [
        { etiqueta: 'Con montelukast', valor: 71, rotulo: '71', tono: 'alerta' },
        { etiqueta: 'Sin montelukast', valor: 54, rotulo: '54', tono: 'normal' },
      ],
      nota: 'Estados Unidos, de 3 a 17 años, todos con corticoide inhalado. En Suecia, comparado con un LABA, no hubo diferencia: 2,39 y 2,41 por cada 100 niños al año. Mira las dos cosas antes de concluir.',
      fuente: 'Paljarvi T, et al. Thorax. 2024;80(1):9-15. Wintzell V, et al. JAMA Pediatr. 2025;179(4):418-27.',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'Un cambio desde que empezó el montelukast',
      alt: 'Diagrama de decisión: ideas de hacerse daño van a urgencias; pesadillas, irritabilidad o tristeza llevan a no dar la siguiente dosis y llamar al médico; sin cambios, se sigue y se vuelve a preguntar.',
      preguntas: [
        { pregunta: '¿Habla de morir, de desaparecer o de hacerse daño?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ya, con compañía. No dar más dosis.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pregunta por el sueño y el genio.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Hay pesadillas, irritabilidad, tristeza o miedo que antes no tenía?', respuestas: [
          { cuando: 'Sí', hacer: 'No dar la siguiente dosis y llamar al médico hoy.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Continúa. Vuelve a preguntar en cada entrega.', tono: 'bien' },
        ] },
        { pregunta: '¿Con qué queda protegido el asma?', respuestas: [
          { cuando: 'Usa corticoide inhalado a diario', hacer: 'Confirma la técnica y reporta la sospecha.', tono: 'bien' },
          { cuando: 'No tiene o lo dejó', hacer: 'Pide que se lo definan el mismo día.', tono: 'alto' },
        ] },
      ],
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'La pregunta que no puede faltar',
      texto: 'Cada vez que entregues montelukast, pregunta: «¿Cómo ha dormido y cómo está de genio?». Si algo cambió, no des la siguiente dosis hasta hablar con el médico. Si hay ideas de hacerse daño, es urgencias.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1, 2],
      pregunta: 'Una familia quiere cambiar la budesonida por montelukast «porque es natural y no es corticoide». La niña está controlada. ¿Qué les explicas?',
      opciones: [
        { texto: 'Que protege menos y que el cambio puede traer crisis que hoy no tiene.', correcta: true, retro: 'Eso muestran los ensayos. Además, no es natural: es un medicamento con su propia advertencia.' },
        { texto: 'Que es una buena idea si la niña ya lleva varios meses sin toser.', correcta: false, retro: 'Está sin toser porque el tratamiento funciona. Con tres meses de control se puede bajar la dosis, no cambiarla por algo que protege menos.' },
        { texto: 'Que hagan el cambio y usen la budesonida solo si vuelve a toser.', correcta: false, retro: 'Pierden la protección diaria y esperan a que falle. Es al revés de lo que se busca.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un colega dice: «El estudio de Suecia demostró que el montelukast es inofensivo». ¿Qué le contestas?',
      opciones: [
        { texto: 'Que Suecia es un país muy distinto y su estudio no sirve aquí.', correcta: false, retro: 'Es un buen estudio y sí aporta. El problema no es el país: es la conclusión tan absoluta.' },
        { texto: 'Que no halló diferencia con un LABA, y otros estudios sí vieron un aumento.', correcta: true, retro: 'Así se lee la evidencia. No está cerrada, y por eso la advertencia sigue.' },
        { texto: 'Que la agencia ya probó que causa depresión en la mayoría de los niños.', correcta: false, retro: 'Tampoco. La mayoría no presenta problemas, y la causa no está demostrada.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Una señora toma teofilina hace años. Hoy trae una fórmula de ciprofloxacina. ¿Qué haces?',
      opciones: [
        { texto: 'Le sugieres separar las dos tabletas por dos horas y ya.', correcta: false, retro: 'No es un problema del estómago. La ciprofloxacina frena la eliminación en el hígado, sin importar la hora.' },
        { texto: 'Le dices que suspenda la teofilina hasta terminar el antibiótico.', correcta: false, retro: 'Quizá el médico lo decida así, pero no es tu decisión. Podría ahogarse sin ella.' },
        { texto: 'Llamas al médico antes de entregar y propones otro antibiótico.', correcta: true, retro: 'Correcto. O bien se cambia el antibiótico, o se ajusta la dosis y se mide el nivel.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Abre la ficha del montelukast', texto: 'Busca la sección de advertencias y practica decirla en voz alta en menos de un minuto.', boton: 'Ver montelukast', ruta: '/vademecum/montelukast' },
    { titulo: 'Mídete con el examen avanzado', texto: 'Asma, controladores y seguridad en un solo examen. Ideal para hacerlo hoy, con esto fresco.', boton: 'Hacer el examen de asma', ruta: '/examenes/examen-avanzado-de-asma' },
  ],
  ejemploResuelto: {
    titulo: 'Contarle el riesgo a un papá',
    enunciado: 'Un papá leyó que el montelukast aumenta un 32 % los problemas de ánimo y sueño. Está asustado. Tienes el estudio: 71 por cada 1.000 niños con el medicamento y 54 por cada 1.000 sin él, en un año.',
    pasos: [
      { titulo: 'Quita el porcentaje suelto', accion: '32 % es el aumento relativo. No significa que a 32 de cada 100 niños les pase algo.', porque: 'Es la confusión más común, y la que más miedo da.' },
      { titulo: 'Resta los dos grupos', accion: '71 menos 54 son 17 niños más por cada 1.000 en un año.', porque: 'Aun sin medicamento, 54 de cada 1.000 recibieron un diagnóstico. Esos no se le pueden cargar.' },
      { titulo: 'Dilo al revés', accion: '1.000 entre 17 son cerca de 59. El artículo, con sus decimales, da 58: uno más por cada 58 niños tratados un año.', porque: 'Una persona se imagina 58 niños: son dos salones de clase.' },
      { titulo: 'Agrega la duda', accion: 'Otro estudio, en Suecia, no encontró aumento. No sabemos con certeza si lo causa.', porque: 'Decir lo que no se sabe también es informar bien.' },
    ],
    conclusion: '«En dos salones de niños que lo toman un año, quizá uno más tenga un problema de sueño o de ánimo. Es poco probable que sea su hijo, y por si acaso vamos a estar pendientes».',
  },
  practica: {
    titulo: 'Pánfilo no quiere comer',
    objetivo: 5,
    enunciado: 'Pánfilo tiene setenta y un años y EPOC. Fue boga en el río y vive en Magangué. Toma teofilina hace años, sin problemas. Hace una semana dejó de fumar, «por fin». Hace tres días le dieron ciprofloxacina por una infección urinaria. Hoy tiene náuseas, no quiere comer, le tiemblan las manos y siente que el corazón le salta. La familia cree que es la falta del cigarrillo.',
    preguntas: [
      '¿Qué sospechas?',
      '¿Qué dos cosas cambiaron al mismo tiempo?',
      '¿Basta con que se tome menos teofilina esta noche?',
      '¿Qué información mandas con él?',
    ],
    pistas: [
      'Náuseas, temblor y palpitaciones, juntas, en alguien que toma este medicamento.',
      'El humo acelera la eliminación. ¿Qué pasa cuando falta?',
      'Hay un examen de sangre que responde la pregunta.',
    ],
    solucion: [
      'Una intoxicación por teofilina. Con palpitaciones, puede haber una arritmia.',
      'Dejó de fumar, así que elimina más lento. Y la ciprofloxacina frena todavía más esa eliminación. Las dos suben el nivel sin cambiar la dosis.',
      'No. Hay que ir a urgencias hoy, no tomar la siguiente dosis hasta que lo valoren, medir el nivel en sangre y hacer un electrocardiograma.',
      'Dosis y hora de la última teofilina, fecha en que dejó de fumar, fecha de inicio de la ciprofloxacina y los síntomas en orden. Y una frase para Pánfilo: dejar el cigarrillo fue una gran decisión, y hay que seguir; lo que se ajusta es el medicamento.',
    ],
  },
  caso: {
    titulo: 'Rinitis, y algo más',
    objetivo: [3, 4],
    contexto: 'Renata tiene dieciséis años. No tiene asma. Estornuda cada mañana y le formularon montelukast, sin haber probado nada antes. Al preguntarle, cuenta que el año pasado la trataron por depresión y que ya está mejor. La mamá no sabía que había relación.',
    pregunta: '¿Cuál es la mejor conducta?',
    opciones: [
      { texto: 'Entregarlo y pedirle que avise si se siente triste.', correcta: false, retro: 'Avisar está bien, pero llega tarde. Hay opciones para la rinitis sin esa advertencia, y ella tiene un antecedente que pesa.' },
      { texto: 'Llamar a quien formula, contar el antecedente y proponer otra opción.', correcta: true, retro: 'Correcto. En la rinitis, la agencia de Estados Unidos pide reservarlo para cuando lo demás no funciona. Un corticoide nasal suele probarse antes.' },
      { texto: 'Decirle a la mamá que rompa la fórmula, porque está prohibido.', correcta: false, retro: 'No está prohibido, y la decisión se conversa. Asustar a la familia no ayuda a nadie.' },
    ],
  },
  errores: [
    { error: 'Cambiar el corticoide inhalado por montelukast por comodidad.', correccion: 'Una crisis adicional por cada veintiocho personas [2]. Si el inhalador es el problema, se cambia el aparato o se enseña la técnica.' },
    { error: 'Tomar la tableta cuando empieza el ahogo.', correccion: 'No es rescate. Tarda en actuar. Para el ahogo está el inhalador de alivio y, si no alcanza, urgencias.' },
    { error: 'Explicar todo cambio de ánimo por «la edad» o «la casa».', correccion: 'Puede ser eso y puede ser el medicamento. Se pregunta cuándo empezó y se compara con la fecha de inicio.' },
    { error: 'Iniciar teofilina en dosis bajas para prevenir crisis de EPOC.', correccion: 'No redujo las crisis en más de mil quinientas personas [16].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué bloquea el montelukast?', respuesta: 'El receptor de los leucotrienos, una de las varias vías de la inflamación del asma. Las demás siguen activas.' },
    { objetivo: 2, pregunta: '¿Cómo le va frente al corticoide inhalado y frente al LABA?', respuesta: 'Frente al corticoide, peor: más crisis y peor función del pulmón. Sumado al corticoide, rinde un poco menos que el LABA, aunque protege mejor del ahogo por ejercicio.' },
    { objetivo: 3, pregunta: '¿Por qué dos estudios grandes dieron resultados distintos?', respuesta: 'Porque compararon con grupos distintos. En Estados Unidos, con quienes no lo usaban. En Suecia, con quienes usaban un LABA. Además, muchos síntomas leves no quedan registrados.' },
    { objetivo: 4, pregunta: '¿Qué preguntas haces antes de entregarlo y en cada reclamo?', respuesta: 'Antecedentes de salud mental, cómo duerme y cómo está de genio, y si sigue con su corticoide inhalado.' },
    { objetivo: 4, pregunta: '¿Qué haces si un niño habla de desaparecer?', respuesta: 'No se da otra dosis y va a urgencias acompañado. No se espera a saber si fue el medicamento.' },
    { objetivo: 5, pregunta: 'Nombra tres cosas que suben la teofilina en sangre.', respuesta: 'La ciprofloxacina, la eritromicina y dejar de fumar. También la falla del corazón y la enfermedad del hígado.' },
  ],
  resumen: [
    'El montelukast cierra una sola ventana de la inflamación. Protege menos que el corticoide inhalado.',
    'Puede ayudar como agregado o en el ahogo por ejercicio. No es un reemplazo por comodidad.',
    'Los estudios sobre ánimo y sueño no coinciden. Por eso se advierte a todas las familias.',
    'Cambio de sueño o de genio: no dar la siguiente dosis y llamar. Ideas de hacerse daño: urgencias.',
    'La teofilina tiene margen estrecho. Un antibiótico o dejar de fumar pueden volverla tóxica.',
  ],
  referencias: [KAKEHI, CHAUHAN12, CLARRIDGE, TEOFILINA, CHAUHAN17, CHAUHAN14, CHAUHAN13, GINA, PALJARVI24, WINTZELL, SANSING, XIAN, HAUSER, ALSERGANI, HOPKINS, TWICS, GOLD],
  keywords: ['montelukast', 'efectos neuropsiquiátricos', 'leucotrienos', 'teofilina', 'biológicos asma', 'advertencia montelukast'],
};
