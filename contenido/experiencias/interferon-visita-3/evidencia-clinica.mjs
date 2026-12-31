/**
 * Unidad 3, clase 7. La evidencia clínica del interferón tópico.
 *
 * Leídos en el texto completo de PMC: Kozma y otros, 2022, resultados,
 * discusión y figura 4; Corgiolu y otros, 2025, discusión, limitaciones y
 * figura 1; Alvarado-Castillo y otros, 2023; Sripawadkul y otros, 2023;
 * Greenfield y otros, 2024; Yeoh y otros, 2022, sección 3.3.1; Ghaffari y
 * otros, 2021; Vilaltella y Huerva, 2022.
 *
 * La oftalmóloga es ficticia. Andrés es el visitador de las unidades 1 y 2.
 */
import { CORGIOLU, KOZMA, SRIPAWADKUL, YEOH, ALVARADO, GREENFIELD_2024, GHAFFARI, SHIELDS, VILALTELLA } from './fuentes.mjs';

export default {
  titulo: 'La evidencia clínica del interferón tópico',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la séptima clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Con ella empiezas la tercera unidad, dedicada a la evidencia y la seguridad. Hoy vas a aprender a leer los estudios del interferón en gotas: qué diseño tienen, qué miden y qué tanto se puede confiar en sus cifras. Al final sabrás citar un resultado sin inflarlo ni quitarle valor.',
  },
  objetivo: 'Al terminar vas a poder interpretar los estudios de resolución y recurrencia con interferón tópico.',
  gancho: {
    titulo: 'La pregunta del ensayo clínico',
    texto: 'En un congreso en Medellín, una oftalmóloga le pregunta a Andrés sin rodeos: «¿Hay algún ensayo clínico que demuestre que el interferón en gotas es tan bueno como la cirugía?». Andrés sabe que la respuesta corta es no. Pero también sabe que hay un metaanálisis, series grandes y un ensayo pequeño contra la mitomicina [1,2]. Para responder bien, primero tiene que entender qué vale cada tipo de estudio.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/aspectos-clinicos-de-la-neoplasia-escamosa-de-la-superficie-ocular.webp', ancho: 700, alto: 540,
      credito: { fuente: 'Corgiolu L, Giannaccare G, Cuccu A. Oncol Res. 2025;33(10):2725–40, figura 1', url: 'https://doi.org/10.32604/or.2025.067221', licencia: 'CC BY 4.0', cambios: 'Se muestran solo los paneles a, b, c y d' },
      alt: 'Cuatro fotos de ojos con lesiones distintas en la superficie: una placa rosada apenas engrosada, una masa blanca abultada con vasos, una lesión rugosa en la conjuntiva y una placa blanca que invade la córnea.',
      pie: 'Cuatro lesiones de la misma enfermedad, muy distintas entre sí. En la foto a, una lesión temprana, apenas engrosada. En la b, una masa abultada y opaca con vasos que la alimentan, compatible con un carcinoma invasor. En la c, una lesión rugosa sobre la conjuntiva, de grado intermedio. En la d, una placa blanca que toma el borde de la córnea, de grado alto. Un estudio puede mezclar lesiones como estas. Por eso su promedio no dice cómo le irá a una lesión en particular [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/recurrencia-con-gotas-frente-a-cirugia-en-un-metaanalisis.webp', ancho: 669, alto: 356,
      credito: { fuente: 'Kozma K, Dömötör ZR, Csutak A, et al. Sci Rep. 2022;12:14221, figura 4', url: 'https://doi.org/10.1038/s41598-022-18545-6', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de bosque con cuatro estudios en filas. Cada uno tiene un cuadro con una línea horizontal. En la última fila, un rombo resume el total. Una línea vertical marca el punto de no diferencia.',
      pie: 'Así se lee un metaanálisis. Cada fila es un estudio que comparó gotas con cirugía. El cuadro marca su resultado y la línea horizontal, su margen de incertidumbre. La línea vertical continua es el punto de no diferencia. El rombo de la última fila resume los cuatro estudios: recurrencia en 4 de 79 pacientes con gotas y en 6 de 78 con cirugía. Debajo del eje, en inglés, la izquierda favorece las gotas y la derecha, la cirugía. Como el rombo cruza la línea vertical, ninguno resulta mejor. Con tan pocos pacientes, tampoco se puede decir que sean iguales [2].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que existe un ensayo clínico grande que compare el interferón en gotas con la cirugía?', respuesta: 'No. El análisis más completo reunió estudios retrospectivos y ninguno era un ensayo aleatorizado [2].' },
    { pregunta: '¿Qué crees que pesa más al juzgar un estudio: el porcentaje de éxito o cómo se hizo?', respuesta: 'Cómo se hizo. Un porcentaje alto en un estudio pequeño y retrospectivo dice menos de lo que parece [1,2].' },
  ],
  objetivos: [
    'Reconocer el diseño de los estudios publicados con interferón en gotas.',
    'Explicar cómo se mide la resolución y por qué las cifras varían.',
    'Interpretar las tasas de recurrencia según el tiempo de seguimiento.',
    'Leer el resultado de un metaanálisis sin confundir sin diferencia con igualdad.',
    'Citar la evidencia ante un oftalmólogo con su contexto y sus límites.',
  ],
  conceptos: [
    { icono: 'FileSearch', termino: 'Estudio retrospectivo', definicion: 'Revisa historias clínicas de pacientes ya tratados. Es útil, pero no controla quién recibió cada tratamiento [1].' },
    { icono: 'Shuffle', termino: 'Ensayo aleatorizado', definicion: 'Asigna el tratamiento al azar para que los grupos sean comparables. Con interferón en gotas hay muy pocos [2,3].' },
    { icono: 'Layers', termino: 'Metaanálisis', definicion: 'Combina los resultados de varios estudios para obtener una estimación conjunta [2].' },
    { icono: 'CheckCircle2', termino: 'Resolución', definicion: 'Desaparición de la lesión al examen, a veces confirmada con tomografía o citología [3,4].' },
    { icono: 'Repeat', termino: 'Recurrencia', definicion: 'Reaparición de la lesión después de haber desaparecido. Exige seguir al paciente durante años [4].' },
  ],
  mapa: {
    centro: 'Leer la evidencia del interferón en gotas',
    ramas: [
      { titulo: 'Diseño', icono: 'FileSearch', nodos: ['Series retrospectivas', 'Un ensayo pequeño', 'Un metaanálisis'] },
      { titulo: 'Resolución', icono: 'CheckCircle2', nodos: ['Examen del ojo', 'Tomografía o citología', 'Ocho o más de cada diez'] },
      { titulo: 'Recurrencia', icono: 'Repeat', nodos: ['Pide años', 'Pocas en series largas', 'Seguimiento corto engaña'] },
      { titulo: 'Metaanálisis', icono: 'Layers', nodos: ['Sin diferencia', 'Pocos pacientes', 'Calidad baja'] },
      { titulo: 'En la visita', icono: 'Users', nodos: ['Diseño y tamaño', 'Según la literatura', 'Sin exagerar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué tipo de estudios existen',
      parrafos: [
        'No todos los estudios valen lo mismo. Una serie de casos describe a pacientes tratados, sin grupo de comparación. Un estudio retrospectivo revisa historias clínicas de pacientes que ya recibieron el tratamiento. Un ensayo aleatorizado asigna el tratamiento al azar y por eso compara mejor. Un metaanálisis combina los resultados de varios estudios [1,2].',
        'Con el interferón en gotas, la mayoría de la evidencia son series retrospectivas [1]. La más grande, de Miami, reunió 143 pacientes tratados a lo largo de más de veinte años [4]. Hay series más pequeñas en Filadelfia, España e Irán, y esta última fue prospectiva, es decir, planeada antes de tratar a los pacientes [5,6,7].',
        'Los ensayos aleatorizados son escasos. El que encontramos con interferón en gotas se hizo en México: comparó interferón con mitomicina en 17 pacientes, solo con lesiones intraepiteliales localizadas [3]. Y el metaanálisis más citado, de 2022, comparó gotas y cirugía en cuatro estudios con 159 pacientes, ninguno aleatorizado [2]. Sus autores calificaron la calidad de la evidencia como baja [2].',
        'Eso no significa que el interferón no funcione. Significa que la evidencia viene sobre todo de la experiencia de centros especializados. Una revisión de 2025 lo resume así: estudios pequeños, retrospectivos y con definiciones de éxito distintas [1].',
      ],
    },
    {
      titulo: 'La resolución: qué se mide y por qué varía',
      parrafos: [
        'La resolución es la desaparición de la lesión. En casi todos los estudios la decide el oftalmólogo al examinar el ojo [1]. Algunos grupos la confirman además con tomografía de coherencia óptica, como el de Miami [4]. Otros usan citología de impresión: en el ensayo mexicano, la citología salió negativa en todos los pacientes con resolución [3].',
        'Las cifras publicadas son altas, pero no idénticas. Una revisión de 2022 reporta resolución en el 81 a 100 % de los pacientes con gotas [8]. En Miami fue de 80 de cada 100 [4]. En Irán, casi 97 de cada 100 tumores [5]. En España, todos los pacientes [7].',
        '¿Por qué tanta diferencia? Porque los estudios incluyen lesiones y pacientes distintos. Unos tienen lesiones pequeñas y otros, grandes o abultadas. Unos excluyen a las personas con defensas bajas y otros no [1,4]. Por eso no conviene elegir la cifra más alta y presentarla como «la» eficacia del interferón.',
        'Las características del paciente también pesan. En la serie de Miami, las alteraciones de las defensas y el antecedente de cáncer de piel redujeron la probabilidad de resolución [4]. Haber tenido antes la enfermedad, en cambio, la aumentó [4]. Y la infección por el virus de la inmunodeficiencia humana se asoció con más recurrencias [4].',
        'El tamaño cuenta, aunque no siempre igual. En Irán se resolvieron todos los tumores pequeños y cerca de nueve de cada diez de los más grandes [5]. Allí, los tumores más anchos tardaron más en desaparecer [5]. En España, en cambio, el tamaño inicial no predijo el tiempo hasta la resolución [7].',
        'Hay un detalle que conviene conocer. En la serie española, dos lesiones crecieron a los quince días de tratamiento y luego desaparecieron por completo [7]. Eso no vuelve normal todo crecimiento. En el ensayo mexicano, un paciente que no respondía al interferón tenía un carcinoma invasor y quedó por fuera del análisis [3]. Una lesión que no responde obliga a reevaluar, y eso le corresponde al oftalmólogo. Por eso la evidencia da probabilidades, no garantías para un paciente concreto.',
      ],
    },
    {
      titulo: 'La recurrencia: el dato que exige tiempo',
      parrafos: [
        'Que la lesión desaparezca no termina la historia. Puede volver meses o años después. Medir la recurrencia exige seguir a los pacientes durante mucho tiempo, y pocos estudios lo hacen más allá de uno o dos años [1].',
        'La serie de Miami es la excepción. Siguió a sus pacientes en promedio más de tres años y medio. Estimó una recurrencia de cero al año, de 2 de cada 100 a los dos años y de 3 de cada 100 a los cinco años [4]. Las revisiones reportan recurrencias entre 0 y 5 % con las gotas [8]. En el ensayo mexicano no hubo recurrencias con interferón en dos años [3].',
        'Aquí hay una trampa frecuente. Un estudio con seis meses de seguimiento puede reportar cero recurrencias solo porque no esperó lo suficiente. Antes de citar una recurrencia, pregunta siempre cuánto tiempo se siguió a los pacientes.',
      ],
    },
    {
      titulo: 'Cómo leer un metaanálisis',
      parrafos: [
        'El metaanálisis de 2022 respondió una pregunta clave: ¿las gotas funcionan igual que la cirugía? [2]. Para la resolución, combinó cuatro estudios y no encontró una diferencia significativa [2]. Para la recurrencia tampoco: hubo 4 recurrencias en 79 pacientes con gotas y 6 en 78 con cirugía, unas 6 de cada 100 en total [2].',
        'Ahora viene la parte fina. «No encontrar diferencia» no es lo mismo que «demostrar que son iguales». Con tan pocos pacientes, el margen de incertidumbre es amplio: el resultado es compatible con que las gotas sean bastante mejores o bastante peores [2]. Además, uno de los estudios incluyó solo a pacientes que habían respondido bien, lo que favorece al tratamiento [2].',
        'Los propios autores lo dicen: pocos pacientes, estudios retrospectivos, seguimientos distintos y ningún ensayo aleatorizado [2]. Su conclusión es prudente. Las gotas pueden ser tan eficaces como la cirugía, y hacen falta ensayos para confirmarlo [2].',
        'El metaanálisis también describió complicaciones. Hubo ojo seco en 59 de cada 100 pacientes después de la cirugía, dato de un solo estudio, y en 34 de cada 100 con interferón [2]. El dolor también fue mayor con la cirugía [2]. Es otro dato que el oftalmólogo pone en la balanza.',
      ],
    },
    {
      titulo: 'Cinco preguntas antes de citar un estudio',
      parrafos: [
        'Antes de usar un dato en la visita, hazle cinco preguntas al estudio. ¿Qué diseño tiene? ¿Cuántos pacientes incluyó? ¿Qué lesiones y qué pacientes eran? ¿Cómo midió la resolución? ¿Cuánto tiempo los siguió? Con esas respuestas sabrás si el dato es sólido o apenas una pista [1,2].',
        'Agrega una sexta: ¿quién lo hizo y con qué intereses? En la serie de Miami, dos autores declararon una patente en trámite y uno entró al consejo asesor de una empresa de biotecnología [4]. Declararlo es lo correcto y no invalida el estudio. Pero el oftalmólogo valora que tú también lo sepas.',
        'Con una evidencia así, la práctica ha cambiado de todos modos. En una encuesta a especialistas en córnea publicada en 2024, el 73 % usaba medicamentos tópicos como tratamiento inicial. El interferón era el preferido por 55 de cada 100 [9]. La experiencia acumulada pesa, aunque falten ensayos grandes.',
      ],
    },
    {
      titulo: 'La respuesta de Andrés',
      parrafos: [
        'Con todo esto, Andrés responde a la oftalmóloga del congreso. No hay un ensayo grande que compare las gotas con la cirugía [2]. Hay un metaanálisis de 2022 que no encontró diferencias, con pocos estudios y evidencia de baja calidad [2]. Hay series largas, como la de Miami, con ocho de cada diez lesiones resueltas y pocas recurrencias a cinco años, aunque menos de la mitad de los casos tuvo biopsia [4]. Y hay un ensayo pequeño en México en el que el interferón tardó más que la mitomicina, pero resolvió todas las lesiones analizadas, que eran intraepiteliales y localizadas [3].',
        'Fíjate en lo que logra esa respuesta. No exagera ni esconde los límites. La oftalmóloga queda con datos que puede verificar y con la sensación de que el visitador conoce la literatura mejor que el folleto.',
        'Si la oftalmóloga quiere profundizar, Andrés le ofrece los artículos completos y no un resumen hecho por la empresa. Así ella misma puede juzgar el diseño, el tamaño y el seguimiento de cada estudio [1,2].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Los estudios más citados, con su letra pequeña',
      alt: 'Tabla con cinco estudios del interferón en gotas: su diseño, su tamaño, su resultado principal y su límite más importante.',
      columnas: ['Estudio', 'Diseño y tamaño', 'Resultado', 'Límite'],
      filas: [
        ['Miami, 2023 [4]', 'Retrospectivo, 143 pacientes', '80 de cada 100 resueltas; recurrencia de 3 de cada 100 a cinco años', 'Un solo centro; menos de la mitad con biopsia [4]'],
        ['Irán, 2021 [5]', 'Prospectivo, 92 tumores', 'Casi 97 de cada 100 resueltos', 'Usó 3 millones por mililitro y a veces inyección'],
        ['España, 2022 [7]', 'Retrospectivo, 15 pacientes', 'Todas resueltas', 'Muy pocos pacientes'],
        ['México, 2023 [3]', 'Aleatorizado, 17 pacientes', 'Todas resueltas, más lento que la mitomicina', 'Muestra pequeña; solo lesiones intraepiteliales localizadas [3]'],
        ['Metaanálisis, 2022 [2]', '4 estudios de gotas frente a cirugía, 159 pacientes', 'Sin diferencia frente a cirugía', 'Calidad de evidencia baja'],
      ],
      nota: 'Ningún estudio por sí solo responde todo. Se leen juntos y con sus límites.',
      fuente: 'Sripawadkul 2023; Ghaffari 2021; Vilaltella 2022; Alvarado-Castillo 2023; Kozma 2022.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Puedo usar este dato en la visita?',
      alt: 'Flujo de tres preguntas: si el estudio está publicado en una revista científica, si se sabe su diseño y tamaño, y si su seguimiento alcanza para lo que afirma.',
      preguntas: [
        {
          pregunta: '¿Está publicado en una revista científica revisada por pares?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien' },
            { cuando: 'No', hacer: 'No lo uses como evidencia ante el médico.', tono: 'alto' },
          ],
        },
        {
          pregunta: '¿Conoces su diseño y cuántos pacientes incluyó?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Dilo junto con el dato, por ejemplo «serie retrospectiva de 143 pacientes» [4].', tono: 'bien' },
            { cuando: 'No', hacer: 'Revisa el artículo antes de citarlo.', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿El seguimiento alcanza para lo que afirma?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Cítalo «según la literatura», con su fuente.', tono: 'bien' },
            { cuando: 'No', hacer: 'Aclara que el seguimiento fue corto, sobre todo si habla de recurrencia [1].', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Sin diferencia no es lo mismo que iguales',
      texto: 'Si un estudio no encuentra diferencia con pocos pacientes, no demuestra que los tratamientos sean iguales. Solo dice que no se pudo ver una diferencia [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué tipo de estudio predomina en la evidencia del interferón en gotas?',
      opciones: [
        { texto: 'Los ensayos aleatorizados grandes.', correcta: false, retro: 'Son muy escasos. El único con gotas encontrado tenía 17 pacientes [3].' },
        { texto: 'Las series retrospectivas.', correcta: true, retro: 'Correcto. La mayoría revisa historias de pacientes ya tratados [1].' },
        { texto: 'Los estudios en animales.', correcta: false, retro: 'Hay estudios en personas, sobre todo series de centros especializados [1,4].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Por qué un estudio con seis meses de seguimiento puede engañar sobre la recurrencia?',
      opciones: [
        { texto: 'Porque la lesión puede volver después.', correcta: true, retro: 'Exacto. Medir la recurrencia exige seguir a los pacientes durante años [1,4].' },
        { texto: 'Porque seis meses es demasiado tiempo.', correcta: false, retro: 'Al contrario: es poco tiempo para ver recurrencias [1].' },
        { texto: 'Porque la recurrencia no se puede medir.', correcta: false, retro: 'Sí se puede medir, pero hace falta un seguimiento largo [4].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Qué concluye con rigor el metaanálisis de 2022 sobre gotas frente a cirugía?',
      opciones: [
        { texto: 'Que las gotas son claramente mejores.', correcta: false, retro: 'No encontró una diferencia significativa en ningún sentido [2].' },
        { texto: 'Que gotas y cirugía son idénticas.', correcta: false, retro: 'Sin diferencia no es lo mismo que iguales, sobre todo con pocos pacientes [2].' },
        { texto: 'Que no se vio diferencia y faltan ensayos.', correcta: true, retro: 'Correcto. Es la conclusión prudente de sus autores [2].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica cómo explicar evidencia', texto: 'La atención farmacéutica también exige traducir estudios en recomendaciones claras. Ponte a prueba.', boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
    { titulo: 'Refuerza la farmacología oncológica', texto: 'Antes de comparar el interferón con la mitomicina y el fluorouracilo, repasa los mecanismos de los antineoplásicos.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-farmacologia-oncologica' },
  ],
  ejemploResuelto: {
    titulo: 'Andrés analiza la serie de Miami',
    enunciado: 'Andrés quiere usar la serie de Miami en sus visitas y aplica las cinco preguntas antes de citarla.',
    pasos: [
      { titulo: 'El diseño', accion: 'Identifica que es un estudio retrospectivo de un solo centro.', porque: 'Revisó historias de pacientes tratados entre 1998 y 2021 [4].' },
      { titulo: 'El tamaño', accion: 'Anota que incluyó 143 pacientes, la serie más grande publicada.', porque: 'Un número mayor da cifras más estables [1,4].' },
      { titulo: 'La medición', accion: 'Comprueba que la resolución se confirmó con examen y tomografía.', porque: 'Así lo describen sus métodos [4].' },
      { titulo: 'El seguimiento y los intereses', accion: 'Anota el seguimiento promedio de más de tres años y la declaración de intereses de los autores.', porque: 'Ambos datos cambian cómo se interpreta la recurrencia [4].' },
    ],
    conclusion: 'Andrés puede decir: «En una serie retrospectiva de 143 pacientes, ocho de cada diez lesiones se resolvieron y la recurrencia a cinco años fue baja».',
  },
  practica: {
    titulo: 'El dato del folleto',
    objetivo: [2, 5],
    enunciado: 'Un folleto sin referencias dice: «Resolución del 100 % con interferón en gotas». Un oftalmólogo le pregunta a Andrés si es cierto [7].',
    preguntas: [
      '¿Hay estudios que reporten resolución en todos los pacientes?',
      '¿Qué preguntas haría Andrés sobre ese dato?',
      '¿Qué cifra más prudente podría citar?',
    ],
    pistas: [
      'Recuerda el estudio español.',
      'Piensa en el diseño, el tamaño y el tipo de lesiones.',
      'Busca la serie más grande.',
    ],
    solucion: [
      'Sí: en el estudio español, con 15 pacientes, todas las lesiones se resolvieron [7].',
      'Cuántos pacientes, qué lesiones, cómo se midió y cuánto tiempo se siguió. Con 15 pacientes el dato es frágil [1].',
      'La de la serie de Miami, 80 de cada 100, o el rango de las revisiones, de 81 a 100 % [4,8].',
    ],
  },
  caso: {
    titulo: 'El estudio que no encaja',
    objetivo: [4, 5],
    contexto: 'Un oftalmólogo le dice a Andrés que leyó un estudio en el que el fluorouracilo resolvió más lesiones que el interferón. Le pregunta si eso desmiente todo lo que Andrés le ha contado [2].',
    pregunta: '¿Qué debería responder Andrés?',
    opciones: [
      { texto: 'Que es real y se lee junto con los demás.', correcta: true, retro: 'Correcto. En un estudio citado por el metaanálisis, el fluorouracilo resolvió 96 de cada 100 y el interferón 81 [2].' },
      { texto: 'Que ese estudio debe estar mal hecho.', correcta: false, retro: 'Descalificar un estudio porque no conviene destruye la confianza [2].' },
      { texto: 'Que el interferón siempre es superior.', correcta: false, retro: 'Ningún estudio respalda esa frase. Cada opción tiene ventajas [1,2].' },
    ],
  },
  errores: [
    { error: 'Decir que hay ensayos que demuestran que el interferón es igual a la cirugía.', correccion: 'Hay un metaanálisis sin ensayos aleatorizados y con evidencia de baja calidad [2].' },
    { error: 'Citar la cifra más alta como la eficacia del interferón.', correccion: 'Las cifras van de 80 a 100 de cada 100 según el estudio y sus pacientes [4,8].' },
    { error: 'Presentar cero recurrencias sin decir el tiempo de seguimiento.', correccion: 'La recurrencia exige años de seguimiento; pocos estudios pasan de uno o dos [1].' },
    { error: 'Confundir «sin diferencia» con «son iguales».', correccion: 'Con pocos pacientes, no ver una diferencia no demuestra igualdad [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Con cuántos estudios y pacientes comparó el metaanálisis de 2022 las gotas y la cirugía?', respuesta: 'Con cuatro estudios y 159 pacientes, ninguno aleatorizado.' },
    { objetivo: 1, pregunta: '¿Dónde se hizo el ensayo aleatorizado con interferón en gotas y cuántos pacientes tuvo?', respuesta: 'En México, con 17 pacientes; comparó interferón con mitomicina.' },
    { objetivo: 2, pregunta: '¿Con qué pruebas se confirma a veces la resolución?', respuesta: 'Con tomografía de coherencia óptica o con citología de impresión.' },
    { objetivo: 2, pregunta: '¿Por qué varían tanto las cifras de resolución?', respuesta: 'Porque los estudios incluyen lesiones y pacientes distintos.' },
    { objetivo: 3, pregunta: '¿Qué recurrencia estimó la serie de Miami a cinco años?', respuesta: 'Unas 3 de cada 100.' },
    { objetivo: 4, pregunta: '¿Qué significa que el rombo de un metaanálisis cruce la línea vertical?', respuesta: 'Que no se puede afirmar que un tratamiento sea mejor que el otro.' },
    { objetivo: 5, pregunta: '¿Qué cinco preguntas se le hacen a un estudio antes de citarlo?', respuesta: 'Diseño, número de pacientes, tipo de pacientes y lesiones, forma de medir y tiempo de seguimiento.' },
  ],
  resumen: [
    'La evidencia del interferón en gotas viene sobre todo de series retrospectivas, un ensayo pequeño y un metaanálisis de calidad baja [1,2,3].',
    'La resolución va de 80 a 100 de cada 100 según el estudio, porque sus lesiones y pacientes son distintos [4,8].',
    'La recurrencia es baja en las series largas, pero exige años de seguimiento para medirse bien [1,4].',
    'El metaanálisis no encontró diferencias con la cirugía; eso no demuestra que sean iguales [2].',
  ],
  referencias: [CORGIOLU, KOZMA, ALVARADO, SRIPAWADKUL, GHAFFARI, SHIELDS, VILALTELLA, YEOH, GREENFIELD_2024],
  keywords: ['evidencia del interferón alfa-2b en colirio', 'estudios del interferón tópico', 'resolución de la neoplasia escamosa', 'recurrencia de la neoplasia escamosa', 'metaanálisis de quimioterapia tópica', 'lectura crítica para visitadores', 'neoplasia escamosa de la superficie ocular', 'visitador médico', 'según la literatura'],
};
