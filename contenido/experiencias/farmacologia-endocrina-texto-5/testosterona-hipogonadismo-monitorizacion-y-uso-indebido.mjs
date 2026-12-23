/**
 * Los casos de Ciriaco y de Jhoan son ficticios, construidos para estudiar.
 *
 * Fuentes abiertas el 23-dic-2026 desde PubMed y PubMed Central.
 * Texto completo: Grant 2026 (declaración de posición de la Society for Endocrinology sobre uso no
 *   médico de andrógenos), Curtis 2024 (recomendaciones de práctica, apartado nuevo sobre uso de
 *   testosterona y riesgo de embarazo).
 * Solo resumen: Bhasin 2018 (guía de la Endocrine Society) y Lincoff 2023 (ensayo TRAVERSE).
 *
 * Diferencias entre fuentes que la clase muestra con nombre propio: la guía de la Endocrine Society
 * de 2018 desaconseja iniciar testosterona ante varias situaciones cardiovasculares, y el ensayo
 * TRAVERSE de 2023 encontró no inferioridad en eventos cardiovasculares mayores, aunque con más
 * fibrilación auricular, lesión renal aguda y embolia pulmonar en el grupo de testosterona.
 *
 * Cálculo propio: ninguno. Todas las cifras se transcriben de las fuentes.
 */
import { bhasin, grant, traverse, usspr } from './fuentes.mjs';

export default {
  titulo: 'Testosterona: hipogonadismo masculino, monitorización y uso indebido',
  estiloCitas: 'vancouver',
  duracion: 32,
  bienvenida: { texto: 'Te damos la bienvenida a la última clase del Curso de Farmacología Endocrina. Estamos en Magangué, en una farmacia de esquina. Dos hombres muy distintos vienen por lo mismo, y no es lo mismo.' },
  objetivo: 'El objetivo de esta clase es que sepas cómo se confirma un hipogonadismo, qué se vigila durante el tratamiento y cómo se reconoce y se acompaña el uso de andrógenos fuera de una fórmula médica.',
  gancho: {
    titulo: 'Dos frascos iguales',
    texto: 'Ciriaco tiene sesenta y tres años y vende pescado. Llega con una fórmula de testosterona en gel y una pregunta sencilla: cada cuánto le van a hacer exámenes. Media hora después llega Jhoan, de veintiséis, instalador de redes de internet. Pide una ampolla «de la misma que compré la vez pasada». No trae fórmula. Dice que es para el gimnasio y que lleva dos ciclos. El frasco es parecido. Todo lo demás es distinto.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/empleo-farmaceutico.webp', ancho: 1440, alto: 811,
      alt: 'Profesional de farmacia atendiendo detrás de un mostrador.',
      pie: 'Las dos consultas de hoy llegan al mismo mostrador y no se parecen en nada.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/circulo-de-obesidad-e-hipogonadismo.webp', ancho: 735, alto: 484,
      credito: { fuente: 'Genchi VA, Rossi E, Lauriola C, et al. Int J Mol Sci. 2022;23(15):8194, figura 1', url: 'https://doi.org/10.3390/ijms23158194', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Esquema circular que une el tejido graso con señales inflamatorias, la caída de hormonas del eje y la baja de testosterona, que a su vez vuelve a alimentar el tejido graso.',
      pie: 'Un círculo que conviene reconocer. La expansión del tejido graso libera señales inflamatorias, el eje hormonal baja, y la testosterona cae. Esa caída vuelve a favorecer el aumento de grasa.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/presentaciones-de-testosterona.webp', ancho: 684, alto: 454,
      credito: { fuente: 'Kowalik K, Harasny P, Kaliczyńska L, et al. Front Endocrinol (Lausanne). 2026;17:1781416, figura 1', url: 'https://doi.org/10.3389/fendo.2026.1781416', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tres columnas con listas de nombres de sustancias androgénicas agrupadas según a cuál hormona se parece su efecto.',
      pie: 'El catálogo de sustancias androgénicas, agrupado en tres familias según a qué hormona se parece su efecto. La lista es larga, y muy poco de ella aparece alguna vez en una fórmula médica.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/ruta-ante-el-uso-no-medico-de-androgenos.webp', ancho: 994, alto: 1468,
      credito: { fuente: 'Grant B, Jayasena CN, Nag S, et al. Endocr Connect. 2026;15(9):e260361, figura 1', url: 'https://doi.org/10.1530/EC-26-0361', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Diagrama de flujo clínico que va desde los motivos de consulta hasta la evaluación, los exámenes y las dos rutas posibles: seguir usando o recuperarse, con una barra roja al final.',
      pie: 'La ruta completa de la declaración de posición. Arranca en los motivos de consulta, pasa por una historia sin juicios y por los exámenes, y se abre en dos caminos: quien sigue usando y quien se recupera. La barra roja del final dice que el uso rutinario de testosterona, gonadotropina coriónica, moduladores del receptor de estrógeno o inhibidores de la aromatasa no está respaldado por la evidencia actual.',
    },
  ],
  activacion: [
    {
      pregunta: 'Dos personas compran la misma herramienta. Una la necesita para su oficio y la otra la vio en un video. ¿Cambia tu respuesta?',
      respuesta: 'Cambia la conversación, no el trato. A las dos se las escucha. A una se le explica el mantenimiento y a la otra se le pregunta para qué la quiere.',
    },
    {
      pregunta: 'De la primera clase de esta unidad: ¿qué pide la guía antes de formular testosterona?',
      respuesta: 'Síntomas o signos, más una testosterona baja medida en ayunas, en la mañana y confirmada con una segunda medición.',
    },
  ],
  objetivos: [
    'Describir cómo se confirma un hipogonadismo antes de tratarlo.',
    'Nombrar las situaciones en que no se recomienda iniciar testosterona.',
    'Decir qué se vigila durante el tratamiento y con qué frecuencia.',
    'Reconocer las señales de uso de andrógenos fuera de una fórmula médica.',
    'Acompañar ese uso sin juzgar y sin ofrecer tratamientos sin respaldo.',
  ],
  conceptos: [
    { icono: 'Microscope', termino: 'Hipogonadismo', definicion: 'Síntomas o signos acompañados de una testosterona baja de manera inequívoca y consistente [1].' },
    { icono: 'Sun', termino: 'Muestra matinal', definicion: 'La testosterona total se mide en ayunas y en la mañana, y se repite para confirmar [1].' },
    { icono: 'Droplets', termino: 'Eritrocitosis', definicion: 'Aumento de glóbulos rojos y del hematocrito. Es el efecto que más se vigila con andrógenos [1,2].' },
    { icono: 'Users', termino: 'Uso no médico', definicion: 'Uso de andrógenos sin fórmula. Alrededor del seis por ciento de los hombres lo ha hecho alguna vez [2].' },
    { icono: 'HeartHandshake', termino: 'Reducción de daños', definicion: 'Acompañar y vigilar a quien sigue usando, en vez de condicionar la atención a que deje de hacerlo [2].' },
  ],
  mapa: {
    centro: 'Testosterona',
    ramas: [
      { titulo: 'Diagnóstico', icono: 'Microscope', nodos: ['Síntomas más valor bajo', 'Dos mediciones matinales'] },
      { titulo: 'Cuándo no iniciar', icono: 'Ban', nodos: ['Deseo de fertilidad cercano', 'Varias situaciones de próstata y corazón'] },
      { titulo: 'Qué se vigila', icono: 'Activity', nodos: ['Hematocrito', 'Síntomas, adherencia y próstata'] },
      { titulo: 'Uso no médico', icono: 'Users', nodos: ['Señales de laboratorio', 'Hormona luteinizante suprimida'] },
      { titulo: 'Cómo se acompaña', icono: 'HeartHandshake', nodos: ['Sin juicios', 'Sin tratamientos sin respaldo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero el diagnóstico',
      parrafos: [
        'Ciriaco trae una fórmula. Antes de hablar de controles, repasa cómo se llegó hasta ahí.',
        'La guía de la Endocrine Society es clara en el orden. Se diagnostica hipogonadismo solo cuando hay síntomas o signos, acompañados de una testosterona baja de manera inequívoca y consistente [1].',
        'Esa palabra, consistente, significa repetir. Se mide la testosterona total en ayunas, en la mañana, y se confirma con una segunda medición [1].',
        'Cuando el valor queda cerca del límite bajo, o cuando la proteína transportadora de hormonas sexuales está alterada, se mide la testosterona libre con un método confiable [1]. Después se busca la causa del hipogonadismo [1].',
        'Esa búsqueda de causa importa, y mucho. La guía pide evaluar la causa del hipogonadismo [1]. No es lo mismo un problema del testículo que uno del eje que lo manda. Y tampoco es lo mismo una causa que se puede corregir que una que no.',
        'Un hombre cansado no es automáticamente un hombre con hipogonadismo. Ese atajo es el origen de muchas fórmulas innecesarias.',
      ],
    },
    {
      titulo: 'Cuándo no se inicia',
      parrafos: [
        'La misma guía enumera situaciones en las que desaconseja iniciar testosterona. Vale la pena conocerlas de memoria.',
        'No se inicia si hay deseo de fertilidad en un plazo cercano [1]. Tampoco con cáncer de mama o de próstata, con un nódulo prostático palpable, o con un antígeno prostático por encima de cuatro nanogramos por mililitro, o por encima de tres en hombres con riesgo aumentado, sin evaluación urológica previa [1].',
        'Se suman el hematocrito elevado, la apnea obstructiva del sueño grave sin tratar, los síntomas urinarios bajos graves, la insuficiencia cardíaca no controlada, un infarto o un ictus en los últimos seis meses, y la trombofilia [1].',
        'Sobre el corazón hay una discusión que conviene contar con los dos nombres. La guía de 2018 mantiene esas advertencias. En 2023, el ensayo TRAVERSE siguió a 5246 hombres de 45 a 80 años con síntomas y dos mediciones en ayunas por debajo de trescientos nanogramos por decilitro [3].',
        'Recibieron gel transdérmico o placebo. Los eventos cardiovasculares mayores fueron del siete por ciento frente al siete coma tres por ciento, con una razón de riesgo de cero coma noventa y seis, lo que cumplió el criterio de no inferioridad [3].',
        'Pero el mismo ensayo encontró más fibrilación auricular, más lesión renal aguda y más embolia pulmonar en el grupo que recibió testosterona [3]. Las dos cosas salieron del mismo estudio y las dos se cuentan.',
      ],
    },
    {
      titulo: 'Qué se vigila',
      parrafos: [
        'Ahora sí, la pregunta de Ciriaco.',
        'El objetivo del tratamiento es llevar la testosterona al rango medio de lo normal [1]. No al tope, ni por encima.',
        'Durante el primer año se vigilan cinco cosas: los síntomas, los efectos adversos, la adherencia, la testosterona en sangre y el hematocrito. Y se evalúa el riesgo de cáncer de próstata [1].',
        'El hematocrito merece atención aparte porque es el efecto más constante de los andrógenos. La declaración de posición de 2026 recomienda vigilar hemoglobina y hematocrito dos veces al año en quien usa andrógenos [2].',
        'Y advierte algo que sorprende a muchos: la extracción de sangre de rutina para bajar el hematocrito no está respaldada, y podría incluso aumentar el riesgo de trombosis [2]. No es una maniobra inocente.',
        'A Ciriaco le explicas el calendario, le anotas los exámenes y le dices que no se aumente la dosis por su cuenta si no siente cambios. Eso último se dice siempre.',
      ],
    },
    {
      titulo: 'La otra consulta',
      parrafos: [
        'Jhoan no trae fórmula y no viene a mentir. Viene a comprar, como quien compra una proteína.',
        'El uso de andrógenos sin indicación médica es frecuente. La prevalencia a lo largo de la vida ronda el seis por ciento de los hombres en el mundo, y la mayoría empieza entre los veinte y los treinta años [2].',
        'Las consecuencias están descritas y son serias. La mortalidad por cualquier causa se multiplica por tres, y la enfermedad cardiovascular es la principal causa de muerte en este grupo [2]. Se describen además eritrocitosis, alteración de lípidos, hipertensión, enfermedad del músculo cardíaco, daño hepático, tumores hepáticos poco frecuentes, infecciones transmitidas por sangre, manifestaciones psiquiátricas, alteraciones del semen y disfunción sexual [2].',
        'Hay un dato que une las dos consultas de hoy. En una clínica de andrología, el cuarenta y tres por ciento de los hombres que llegaron con hipogonadismo profundo reportó uso previo de andrógenos sin fórmula [2]. El Jhoan de hoy puede ser el Ciriaco de mañana.',
        'Las señales de laboratorio son reconocibles: hemoglobina y hematocrito altos, proteína transportadora de hormonas sexuales baja, colesterol bueno bajo, estradiol alto y hormona luteinizante suprimida [2]. Una sola hormona luteinizante suprimida identifica el uso en cerca del ochenta y nueve por ciento de los casos [2].',
        'Y una trampa de laboratorio que conviene saber: la nandrolona no la detectan los inmunoensayos habituales de testosterona [2]. Un valor normal no descarta nada.',
      ],
    },
    {
      titulo: 'Cómo se acompaña, y cierre del curso',
      parrafos: [
        'La declaración de posición insiste en algo que no es un adorno: se atiende con compasión y sin juicio [2]. Quien se siente juzgado no vuelve, y no contar es lo que hace peligroso este uso.',
        'Lo que sí se ofrece: vigilancia de hemoglobina y hematocrito, revisión del perfil de lípidos y del hígado, estudio del semen si hay deseo de fertilidad, y seguimiento con exámenes cada cuatro a seis meses en quien está en recuperación [2].',
        'Lo que no se ofrece: la declaración es explícita en que el uso rutinario de testosterona, gonadotropina coriónica, moduladores del receptor de estrógeno o inhibidores de la aromatasa no está respaldado por la evidencia actual [2]. Un ensayo con letrozol se terminó antes de tiempo y las mejoras no se sostuvieron [2].',
        'Dos datos más para la conversación. La mayoría recupera el eje en términos de laboratorio dentro de unos doce meses, aunque los tiempos varían mucho entre personas y entre hormonas [2]. Y los síntomas pueden persistir aunque los exámenes ya estén normales [2]. Prometer que «todo vuelve a la normalidad» no es honesto.',
        'Queda un apunte que conecta con el resto de la unidad. Las recomendaciones de práctica de 2024 incorporaron por primera vez el uso de testosterona y el riesgo de embarazo. En un estudio de veintidós participantes que usaban testosterona, una de ellas ovuló, con una certeza de la evidencia calificada como muy baja [4]. La conclusión práctica es directa: la testosterona no es un método anticonceptivo.',
        'Y con eso cerramos el curso. Empezaste por la diabetes y la insulina. Seguiste con los antidiabéticos no insulínicos y la obesidad. Luego vinieron tiroides y glucocorticoides, después hueso e hipófisis, y terminas aquí, en las hormonas sexuales. Son cinco unidades y treinta y cinco clases.',
        'Lo que queda no es una lista de cifras. Es una forma de pararse frente a una consulta: preguntar antes de responder, distinguir lo que está probado de lo que se repite, decir los números con su incertidumbre y reconocer el límite del propio oficio. Las dos frases que más se repitieron en estas clases son las que más te van a servir: eso se documenta, y eso lo decide quien formula.',
        'Jhoan sale sin la ampolla y con una cita. Ciriaco sale con el calendario de exámenes. Y tú sales con el curso terminado. Ahora falta la parte que no se enseña: usarlo mañana, en tu mostrador.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Dos consultas, lado a lado',
      alt: 'Tabla que compara la consulta por un tratamiento formulado con la consulta por uso de andrógenos sin fórmula.',
      columnas: ['Qué se mira', 'Tratamiento formulado', 'Uso sin fórmula'],
      filas: [
        ['Punto de partida', 'Síntomas más testosterona baja confirmada', 'Decisión propia, con frecuencia desde los veinte años'],
        ['Objetivo de la dosis', 'Rango medio de lo normal', 'No hay objetivo definido'],
        ['Qué se vigila', 'Síntomas, adherencia, testosterona, hematocrito y próstata', 'Hemoglobina y hematocrito dos veces al año, lípidos e hígado'],
        ['Señal de laboratorio típica', 'Testosterona dentro del rango buscado', 'Hormona luteinizante suprimida, estradiol alto, proteína transportadora baja'],
        ['Qué no se hace', 'Subir la dosis por cuenta propia', 'Extracción de sangre de rutina para bajar el hematocrito'],
      ],
      nota: 'La nandrolona no la detectan los inmunoensayos habituales de testosterona.',
      fuente: 'Elaborada con las referencias [1,2].',
    },
    {
      tipo: 'esquema', despuesDe: 4, titulo: 'Cuando alguien cuenta que usa andrógenos',
      alt: 'Esquema con cuatro pasos desde la construcción de confianza hasta el seguimiento.',
      origen: 'Alguien lo cuenta, o aparece una señal de laboratorio',
      nodos: [
        { icono: 'HeartHandshake', titulo: 'Confianza', efecto: 'Primero', texto: 'Historia sin juicios. La atención no se condiciona a que deje de usar.', tono: 'bien' },
        { icono: 'Microscope', titulo: 'Exámenes', efecto: 'Después', texto: 'Hemoglobina, hematocrito, lípidos, hígado, hormonas del eje y semen si hay deseo de fertilidad.', tono: 'normal' },
        { icono: 'Activity', titulo: 'Vigilancia', efecto: 'Mientras tanto', texto: 'Hemoglobina y hematocrito dos veces al año. Sin extracciones de sangre de rutina.', tono: 'alerta' },
        { icono: 'CalendarCheck', titulo: 'Seguimiento', efecto: 'Si está en recuperación', texto: 'Controles cada cuatro a seis meses. Los síntomas pueden persistir aunque el laboratorio mejore.', tono: 'normal' },
      ],
      resultado: 'El uso rutinario de testosterona, gonadotropina coriónica, moduladores del receptor de estrógeno o inhibidores de la aromatasa no está respaldado por la evidencia actual.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato', titulo: 'Dos lecturas del mismo ensayo',
      texto: 'TRAVERSE encontró no inferioridad en eventos cardiovasculares mayores frente a placebo. Y también más fibrilación auricular, más lesión renal aguda y más embolia pulmonar con testosterona. Quien cite solo una mitad no está contando el estudio.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un hombre de 58 años llega cansado, con una sola testosterona baja tomada a las cuatro de la tarde. ¿Qué falta?',
      opciones: [
        { texto: 'Repetir la medición en ayunas y en la mañana antes de concluir', correcta: true, retro: 'Correcto. Hace falta un valor bajo inequívoco y consistente, medido en la mañana y confirmado.' },
        { texto: 'Nada, con un valor bajo ya se puede iniciar el tratamiento', correcta: false, retro: 'Un valor aislado de la tarde no cumple el criterio de la guía.' },
        { texto: 'Pedir directamente una resonancia de la hipófisis esta misma semana', correcta: false, retro: 'El estudio de causa viene después de confirmar el valor.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Qué se vigila durante el primer año de tratamiento con testosterona?',
      opciones: [
        { texto: 'Síntomas, efectos adversos, adherencia, testosterona, hematocrito y próstata', correcta: true, retro: 'Correcto. Y el objetivo de dosis es el rango medio de lo normal.' },
        { texto: 'Únicamente el nivel de testosterona cada tres meses y nada más', correcta: false, retro: 'Falta el hematocrito, que es el efecto más constante, y la evaluación de próstata.' },
        { texto: 'Solamente el peso corporal y la fuerza muscular medida en el gimnasio', correcta: false, retro: 'Eso no es la monitorización que indica la guía.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Un hombre joven trae exámenes con hematocrito alto, estradiol alto y hormona luteinizante suprimida. ¿Qué sospechas?',
      opciones: [
        { texto: 'Uso de andrógenos sin fórmula, y conviene preguntarlo con tacto', correcta: true, retro: 'Correcto. Una sola hormona luteinizante suprimida identifica el uso en cerca del ochenta y nueve por ciento de los casos.' },
        { texto: 'Un hipogonadismo primario del testículo de larga evolución', correcta: false, retro: 'En ese caso la hormona luteinizante estaría alta, no suprimida.' },
        { texto: 'Un error del laboratorio que debe repetirse sin preguntar nada', correcta: false, retro: 'El patrón es demasiado característico para atribuirlo a un error.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Reportar lo que ves',
      texto: 'El examen de farmacovigilancia te prepara para lo que sigue después de detectar un efecto adverso o un uso fuera de indicación.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia',
    },
    {
      titulo: 'Cierra el curso midiendo',
      texto: 'En la primera clase de esta unidad te propusimos el examen de farmacología general. Este es el momento de repetirlo y ver cuánto se movió.',
      boton: 'Repetir el examen', ruta: '/examenes/examen-de-farmacologia-general',
    },
  ],
  ejemploResuelto: {
    titulo: 'El frasco sin fórmula',
    enunciado: 'Jhoan, de 26 años, pide una ampolla de testosterona sin fórmula. Dice que lleva dos ciclos, que se la consigue un compañero del gimnasio y que «hasta ahora todo bien». Pregunta si le puedes vender y, de paso, si eso afecta en algo tener hijos más adelante.',
    pasos: [
      { titulo: 'No vendas, pero no cierres la puerta', accion: 'Se niega la venta y se abre la conversación.', porque: 'Quien se siente juzgado no vuelve, y el silencio es lo que hace peligroso este uso.' },
      { titulo: 'Pregunta lo que importa', accion: 'Qué sustancia, cada cuánto, desde cuándo, si comparte agujas y si tiene síntomas.', porque: 'Entre las consecuencias descritas hay infecciones transmitidas por sangre y problemas de corazón.' },
      { titulo: 'Responde lo de la fertilidad', accion: 'Sí afecta: están descritas alteraciones del semen, incluida la ausencia de espermatozoides.', porque: 'Es la consecuencia que más mueve a consultar en hombres de su edad.' },
      { titulo: 'Ofrece lo que sí tiene respaldo', accion: 'Vigilancia de hemoglobina y hematocrito, lípidos, hígado y estudio del semen.', porque: 'La declaración de posición lo recomienda como parte del acompañamiento.' },
      { titulo: 'Aclara lo que no vas a ofrecer', accion: 'No se recomiendan de rutina gonadotropina coriónica, moduladores del receptor de estrógeno ni inhibidores de la aromatasa.', porque: 'La evidencia actual no los respalda como parte de la atención habitual.' },
      { titulo: 'Deja algo escrito', accion: 'Qué exámenes pedir y a dónde acudir.', porque: 'Sin un siguiente paso concreto, la conversación se pierde al salir.' },
    ],
    conclusion: 'Jhoan no sale con la ampolla. Sale con una lista de exámenes y con la sensación de que puede volver a contar lo que hace. Eso último es lo que más protege.',
  },
  practica: {
    titulo: 'El control de Ciriaco', objetivo: [3, 2],
    enunciado: 'Ciriaco lleva ocho meses con testosterona en gel. Trae exámenes: la testosterona quedó en el rango medio y el hematocrito subió por encima de lo normal. Cuenta que un conocido le dijo que se haga sacar sangre «para bajar eso» y que así puede seguir con la misma dosis. También menciona que hace poco empezó a levantarse varias veces en la noche a orinar.',
    preguntas: [
      '¿Qué le respondes sobre la idea de sacarse sangre?',
      '¿Qué significa el hematocrito alto en este contexto?',
      '¿Qué haces con lo que cuenta de las noches?',
    ],
    pistas: [
      'La declaración de posición dice algo expreso sobre las extracciones de rutina.',
      'La eritrocitosis es el efecto más constante de los andrógenos.',
      'Hay síntomas urinarios dentro de la lista de situaciones que la guía tiene en cuenta.',
    ],
    solucion: [
      'Que la extracción de sangre de rutina para bajar el hematocrito no está respaldada y que incluso podría aumentar el riesgo de trombosis. No es una solución para seguir igual.',
      'Que es el efecto adverso que más se vigila con andrógenos y que forma parte de los controles del primer año. Lo que corresponde es que quien formuló revise dosis y conducta, no que se compense por fuera.',
      'Se registra y se informa. Los síntomas urinarios bajos están entre lo que la guía considera al decidir sobre testosterona, y además merecen estudio por sí mismos.',
      'Todo esto se escribe y se remite. El mostrador no ajusta la dosis ni suspende el tratamiento.',
    ],
  },
  caso: {
    titulo: 'El mensaje del gimnasio', objetivo: [5, 4],
    contexto: 'Un entrenador del gimnasio de Jhoan manda a varios muchachos a la farmacia con una lista. Pide testosterona y, además, un inhibidor de la aromatasa «para evitar los efectos» y gonadotropina coriónica «para recuperar después».',
    pregunta: '¿Cuál es la conducta correcta?',
    opciones: [
      { texto: 'Entregar solo lo de la recuperación, que es lo menos riesgoso de la lista', correcta: false, retro: 'Ninguno de esos tres está respaldado para ese uso. No hay una opción «menos mala» que entregar.' },
      { texto: 'No dispensar nada de esa lista y ofrecer acompañamiento y exámenes', correcta: true, retro: 'Correcto. El uso rutinario de esos tres no está respaldado por la evidencia actual, y lo que sí se ofrece es vigilancia y seguimiento.' },
      { texto: 'Dispensar todo, porque de todos modos lo van a conseguir en otro lugar', correcta: false, retro: 'Ese argumento no cambia lo que la evidencia respalda ni el papel del servicio farmacéutico.' },
    ],
  },
  errores: [
    { error: 'Formular o avalar testosterona con un solo valor bajo tomado en la tarde.', correccion: 'Hace falta un valor bajo inequívoco y consistente, medido en ayunas, en la mañana y repetido [1].' },
    { error: 'Citar TRAVERSE solo por su resultado principal.', correccion: 'Hubo no inferioridad en eventos cardiovasculares mayores y, a la vez, más fibrilación auricular, lesión renal aguda y embolia pulmonar [3].' },
    { error: 'Recomendar sacar sangre de rutina para bajar el hematocrito.', correccion: 'No está respaldado y podría aumentar el riesgo de trombosis [2].' },
    { error: 'Descartar el uso de andrógenos porque la testosterona salió normal.', correccion: 'La nandrolona no la detectan los inmunoensayos habituales. Mira también la hormona luteinizante [2].' },
    { error: 'Condicionar la atención a que la persona deje de usar.', correccion: 'La declaración de posición pide compasión y ausencia de juicio, y ofrece vigilancia a quien sigue usando [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué se necesita para diagnosticar un hipogonadismo?', respuesta: 'Síntomas o signos más una testosterona baja de manera inequívoca y consistente, medida en ayunas y en la mañana, y confirmada con una segunda medición.' },
    { objetivo: 2, pregunta: 'Menciona tres situaciones en que no se recomienda iniciar testosterona.', respuesta: 'Deseo de fertilidad cercano, cáncer de mama o de próstata, y un infarto o un ictus en los últimos seis meses. También hematocrito elevado, apnea grave sin tratar, síntomas urinarios graves, insuficiencia cardíaca no controlada y trombofilia.' },
    { objetivo: 3, pregunta: '¿Qué se vigila durante el primer año y cuál es el objetivo de dosis?', respuesta: 'Síntomas, efectos adversos, adherencia, testosterona en sangre, hematocrito y riesgo de cáncer de próstata. El objetivo es el rango medio de lo normal.' },
    { objetivo: 4, pregunta: '¿Qué patrón de laboratorio sugiere uso de andrógenos sin fórmula?', respuesta: 'Hemoglobina y hematocrito altos, proteína transportadora baja, colesterol bueno bajo, estradiol alto y hormona luteinizante suprimida.' },
    { objetivo: 5, pregunta: '¿Qué se ofrece y qué no se ofrece a quien usa andrógenos sin fórmula?', respuesta: 'Se ofrece acompañamiento sin juicio, vigilancia de hemoglobina y hematocrito, lípidos, hígado y estudio del semen. No se ofrece de rutina testosterona, gonadotropina coriónica, moduladores del receptor de estrógeno ni inhibidores de la aromatasa.' },
    { objetivo: 5, pregunta: '¿La testosterona sirve como método anticonceptivo?', respuesta: 'No. En un estudio pequeño incluido en las recomendaciones de 2024 hubo ovulación en una participante, con certeza de la evidencia muy baja.' },
  ],
  resumen: [
    'El diagnóstico va primero: síntomas más un valor bajo confirmado en la mañana.',
    'Hay situaciones en que no se inicia testosterona, y conviene saberlas de memoria.',
    'Se vigila el hematocrito, y la extracción de sangre de rutina no está respaldada.',
    'La hormona luteinizante suprimida es la señal que más delata el uso sin fórmula.',
    'Se acompaña sin juzgar y sin ofrecer tratamientos que la evidencia no respalda.',
  ],
  referencias: [bhasin, grant, traverse, usspr],
  keywords: ['testosterona', 'hipogonadismo masculino', 'TRAVERSE', 'eritrocitosis', 'uso no médico de andrógenos', 'hormona luteinizante', 'reducción de daños'],
};
