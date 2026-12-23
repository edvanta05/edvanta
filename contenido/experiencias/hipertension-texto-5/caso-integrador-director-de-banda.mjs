/**
 * Caso integrador: de la sospecha al seguimiento y la farmacovigilancia. Unidad 5, clase 33.
 *
 * El caso de Enedina Landázuri es ficticio, construido para estudiar.
 *
 * Texto completo: Zeniodi 2026 (guías europeas ESC 2024 y ESH 2023), Giacona 2026 (AHA/ACC 2025), Omboni 2024, Awdishu 2025
 * (KDIGO 2024), O'Reilly 2025, Zhang 2020, Harężlak 2022, Kunitsu 2022, Valdés 2022 y las partes citadas de la
 * Resolución 1403 y de ICH E2D.
 * Solo el resumen: Mannheimer 2021. El texto de la guía ESC 2024 no se abrió; el de la AHA/ACC 2025, solo en resumen.
 *
 * Cálculos comprobados: creatinina de 0,8 a 0,9 = 12,5 %. Control: 41/60 = 68 % entre registrados; 41/100 = 41 % en la población.
 */
import { zeniodi, giacona, omboni, awdishu, seudolinfoma, retina, harezlak, kunitsu22, mannheimer, res1403, ichE2D, cuba } from './fuentes.mjs';

export default {
  titulo: 'Caso integrador: de la sospecha diagnóstica al seguimiento y la farmacovigilancia',
  estiloCitas: 'vancouver',
  duracion: '15 minutos de lectura',
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hoy no vas a aprender un tema nuevo. Vas a acompañar a una sola persona durante ocho meses y a usar todo lo que ya sabes: medir, confirmar, entender la fórmula, preguntar, avisar y reportar. Ella dirige una banda de pueblo en Córdoba, y su historia tiene cuatro movimientos, como una partitura. En cada uno te voy a detener un momento. Antes de seguir, decide qué harías tú.' },
  objetivo: 'Al terminar, vas a poder llevar un caso completo de hipertensión, desde la primera medida alta hasta el reporte de una reacción, sabiendo en cada paso qué te toca y qué le toca al resto del equipo.',
  gancho: {
    titulo: 'La directora y el tensiómetro',
    texto: 'Es la fiesta patronal de Ciénaga de Oro. La banda acaba de tocar dos horas bajo el sol. Enedina Landázuri, la directora, tiene 54 años y el uniforme empapado. Pasa por tu mesa de salud, de pie, con un tinto en la mano. «Tómemela rápido, que ya arrancamos otra vez». El aparato marca **168 sobre 98**. Un señor de la fila le aconseja la pastilla de su esposa. ¿Qué haces con ese número?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/caso-presion.webp', ancho: 1280, alto: 714,
      alt: 'Una profesional de la salud le mide la presión en el brazo a un hombre sentado.',
      pie: 'Sentada, con la espalda apoyada y el brazo a la altura del corazón. Un número tomado de pie y con afán no cuenta esa historia.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/fondo-de-ojo-retinopatia-hipertensiva.webp', ancho: 787, alto: 296,
      credito: { fuente: 'Zhang X, Peng L, Xie Q, et al. Front Pharmacol. 2020;11:843, figura 2', url: 'https://doi.org/10.3389/fphar.2020.00843', licencia: 'CC BY 4.0', cambios: 'recorte del original' },
      alt: 'Fotografías del fondo de los dos ojos con manchas de sangre y depósitos claros cerca del centro.',
      pie: 'Los ojos de una mujer de 48 años que perdió la visión de repente, con 167 sobre 113. La presión se le había disparado con un medicamento para el cáncer [6]. Por eso, ante una presión alta nueva, también se pregunta qué está tomando.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/nodulos-de-la-piel-con-lupa-por-amlodipino.webp', ancho: 750, alto: 524,
      credito: { fuente: 'O\'Reilly JM, Kirwin DS, Frantz T, et al. Cureus. 2025;17(1):e78140, figura 2', url: 'https://doi.org/10.7759/cureus.78140', licencia: 'CC BY 4.0', cambios: 'sin cambios' },
      alt: 'Dos lesiones de la piel vistas con lupa: una bola roja y lisa, y otra más pequeña y rosada, con una regla en milímetros.',
      pie: 'Dos lesiones de una mujer de 64 años, vistas con la lupa de dermatología. La A es del cuello y la B, del antebrazo. Empezaron tres a cuatro semanas después de iniciar amlodipino. Al suspenderlo fueron cediendo despacio [1].',
    },
  ],
  activacion: [
    { pregunta: 'Una persona te muestra una sola medida de 168 sobre 98. ¿Qué tres cosas quieres saber antes de decir algo?', respuesta: 'Cómo se midió, cómo se siente y si hay otras medidas. Con eso separas una urgencia, un mal momento y una sospecha.' },
    { pregunta: 'Cuando un tratamiento falla a los cuatro meses, ¿qué suele venirte primero a la cabeza?', respuesta: 'Si pensaste en subir la dosis, guarda esa respuesta. Al tercer movimiento vas a querer cambiarla.' },
  ],
  objetivos: [
    'Convertir una medida alta en un diagnóstico confirmado, con el criterio de cada guía.',
    'Interpretar los exámenes de control después de empezar un ARA-II o una tiazida.',
    'Sospechar una reacción adversa, avisar sin suspender y reportarla a tiempo.',
    'Descubrir por qué subió la presión antes de pedir otro medicamento.',
    'Cerrar el caso con un registro que le sirva a la persona, al equipo y al programa.',
  ],
  conceptos: [
    { icono: 'Gauge', termino: 'Hipertensión confirmada', definicion: 'Presión alta que se repite, ojalá también fuera del consultorio. Una sola toma es una sospecha.' },
    { icono: 'Pill', termino: 'Dosis fija', definicion: 'Dos medicamentos en una sola tableta. Facilita tomarla y esconde un detalle: si algo cae mal, los sospechosos son dos.' },
    { icono: 'Eye', termino: 'Seudolinfoma', definicion: 'Bolitas rojas en la piel que imitan a un linfoma y son benignas. Puede causarlas un medicamento, y hace falta examinarlas para estar seguros [1].' },
    { icono: 'ClipboardList', termino: 'Cierre del caso', definicion: 'Dejar escrito qué pasó, qué se cambió, cómo terminó y qué día se vuelve a mirar.' },
  ],
  mapa: {
    centro: 'Cuatro movimientos',
    ramas: [
      { titulo: 'Confirmar', icono: 'Gauge', nodos: ['Medir bien', 'Siete días en casa', 'Exámenes'] },
      { titulo: 'Empezar', icono: 'Pill', nodos: ['Una tableta', 'Creatinina y potasio', 'Meta clara'] },
      { titulo: 'Oír', icono: 'Eye', nodos: ['La piel', 'La caja cerrada', 'El hombro'] },
      { titulo: 'Contar', icono: 'FileText', nodos: ['Reporte', 'Perfil', 'Indicador'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primer movimiento: afinar',
      parrafos: [
        '«Maestra, usted no arranca un concierto con la banda desafinada», le dices. Ella se ríe, y se sienta. Primero preguntas lo que no da espera. ¿Dolor en el pecho, falta de aire, debilidad en un lado, visión borrosa, dolor de cabeza fuerte y distinto? Nada. Entonces no es una urgencia.',
        'Cinco minutos de sombra, sin tinto y sin charla. Dos tomas más: 152 sobre 94 y 150 sobre 92. Bajó, y sigue alta. **¿Ya es hipertensión?** Todavía es una sospecha seria. Le explicas cómo medirse siete días en la casa, le prestas un aparato validado y la citas al lunes siguiente. La pastilla de la esposa del señor se queda donde está.',
        'Trae las hojas en una carpeta de partituras. El promedio es de **146 sobre 91**. En la casa, el límite europeo es 135 sobre 85, y el estadounidense, 130 sobre 80 [2,3]. Los pasa los dos. En el consultorio, su médica encuentra 154 sobre 94. Las dos guías coinciden en el nombre: hipertensión [3,4].',
        'Tu nota para la médica lleva los promedios, cómo se midió y qué más toma. Vitamina C y, a veces, algo para el dolor. «¿Para qué dolor?», le preguntaste. «El hombro. De tanto mover la batuta». Lo anotaste. Vas a necesitarlo.',
      ],
    },
    {
      titulo: 'Segundo movimiento: entra la banda',
      parrafos: [
        'Los exámenes salen limpios. Creatinina de 0,8, potasio de 4,3, albúmina en orina normal, azúcar normal. La médica le formula **valsartán con amlodipino en una sola tableta**. No es un exceso. Con esas cifras, las dos guías prefieren empezar con dos medicamentos juntos, y en una tableta si se puede [3,4].',
        'Cuando se la entregas, Enedina quiere saber para qué son dos. Le contestas en su idioma. Uno afloja las arterias y el otro le quita fuerza a la señal que las aprieta. Tocan distinto y la canción es la misma. ¿Y la meta? La europea busca entre 120 y 129 de sistólica, si lo tolera. La estadounidense, menos de 130 sobre 80 [3,4]. Ella anota en el margen: **«menos de 130»**.',
        'A las tres semanas repite los exámenes. Creatinina de 0,9 y potasio de 4,5. ¿Te preocupa que haya subido? Haz la cuenta. Una décima sobre ocho es un doce por ciento. La guía renal pide mirarlos entre dos y cuatro semanas después de empezar un ARA-II, y aceptar un aumento de **hasta treinta por ciento** [5]. Todo en orden.',
        'En junio promedia 126 sobre 78 en la casa. Se siente bien. En la carpeta escribió «allegro».',
      ],
    },
    {
      titulo: 'Tercer movimiento: alguien desafina',
      parrafos: [
        'En julio llega sin carpeta y con la camisa cerrada hasta el último botón. ¿Con este calor? Se lo suelta para mostrarte. Hace tres semanas le salieron **unas bolitas rojas y duras que pican**, dos en el cuello y una en el brazo. Le dieron una crema y no se van. Ella también toca clarinete, y la correa le roza justo ahí.',
        'Aquí es donde se nota si estás oyendo a toda la banda. ¿Qué cambió antes de las bolitas? No hay picaduras, ni collar nuevo, ni antiinflamatorio este mes. Lo único que empezó, hace unos tres meses, es la tableta. Y hay casos descritos con amlodipino que se parecen mucho a este [1].',
        '¿Le dices que la suspenda? No. No está en peligro y no sabes si es eso. Una bolita que no se va necesita que alguien la mire, y a veces una biopsia, porque puede parecerse a algo más grave [1]. Llamas a la médica con las fechas. «Nódulos rojos con picazón en cuello y brazo, tres semanas. Empezaron unas nueve semanas después de iniciar amlodipino con valsartán. ¿La valoran y revisamos el cambio?».',
        'La mandan a dermatología esa semana. La muestra sale benigna, y la dermatóloga sospecha lo mismo que tú. La médica cambia el amlodipino. Como venía en dosis fija, cambia la tableta completa: **valsartán con hidroclorotiazida**. Tu parte del reporte la hiciste el día de la llamada, sin esperar la muestra. Persona, medicamento, evento y tu nombre [7]. No hubo hospitalización ni peligro, así que no es serio. La norma te da hasta los primeros cinco días del mes siguiente [8]. Lo mandaste esa misma tarde, porque mañana siempre hay otra cosa.',
      ],
    },
    {
      titulo: 'El silencio que nadie anotó',
      parrafos: [
        'En agosto las bolitas están casi planas. La presión, en cambio, volvió a subir. **149 sobre 92** en tu mesa y casi igual en la casa. ¿Será que la hidroclorotiazida no le sirve? ¿Hace falta un tercero?',
        'Espera. Le pides que te cuente el día de ayer. Desayuno, ensayo, almuerzo, siesta, ensayo. No aparece ninguna tableta. Le preguntas dónde guarda la caja nueva y la saca de la cartera. **Está sellada**. «Yo sé que me va a regañar», dice. «Pero si la otra me dejó el cuello así, ¿esta qué me va a hacer?».',
        'No la regañas. Una reacción se va de la piel y se queda un buen rato en la cabeza. Enedina no está siendo terca. Está siendo prudente con la información que tiene. Entonces le das más.',
        '«Tiene razón en desconfiar. La sospecha es del amlodipino, y esta caja no lo trae. El valsartán ya lo tomó tres meses y siguió bien. Lo nuevo es el diurético. Le puede dar más ganas de orinar, y le digo qué señales me tiene que avisar». Le muestras la caja, los dos nombres, uno por uno. Ella los lee en voz alta.',
        'Y te acuerdas del hombro. «¿Y para la batuta, qué está tomando?». Diclofenaco, dos veces al día, desde el viernes. Con valsartán e hidroclorotiazida sería **el trío que daña el riñón** [9]. En los reportes de Japón, la mitad de los casos apareció en los primeros ocho días [10]. No ha empezado la caja, y llegaste a tiempo. Le pides que no los junte, y llamas a la médica por otra salida para el hombro. Ella le deja un analgésico distinto, por pocos días, y terapia física.',
      ],
    },
    {
      titulo: 'Cuarto movimiento: todos juntos',
      parrafos: [
        'Empieza la tableta un lunes, en el desayuno, al lado de la carpeta. A las tres semanas, exámenes. Esta vez se agrega el **sodio**, porque las tiazidas pueden bajarlo y el riesgo de terminar en el hospital por eso es mayor al comienzo [11]. Sodio de 139, potasio de 4,0, creatinina de 0,9. Y en la casa, 125 sobre 77.',
        'En octubre cierras las cuentas pendientes. La primera es el reporte. Le agregas el final: «Se suspendió el amlodipino en julio. Lesiones resueltas en ocho semanas. No reaparecieron». La segunda es su perfil. **«Sospecha de reacción en la piel por amlodipino. No formular sin revisar»**. Ella lo copia en una tarjeta, porque hay varias tabletas combinadas que lo traen adentro.',
        'La tercera es del programa. En el corregimiento se calculan cien personas con hipertensión y hay sesenta en el registro. Con Enedina son cuarenta y una controladas. Es el sesenta y ocho por ciento de los registrados, y el **cuarenta y uno** de todos. Se cuenta igual que en el programa cubano que ya conoces [12]. Faltan cuarenta por encontrar. La próxima fiesta vas a llevar dos tensiómetros.',
      ],
    },
    {
      titulo: 'La que no toca nada',
      parrafos: [
        'El día del festival te invita a la tarima. Antes de empezar le preguntas algo que traías guardado. ¿Qué se siente dirigir sin tocar ningún instrumento?',
        '«Yo no hago sonar nada», dice. «La trompeta la toca el trompetista. Yo oigo. Sé cuándo entra cada uno, me doy cuenta de quién se salió, y le hago una seña. Si me pongo a tocarle la trompeta, dejo de oír a los demás».',
        'Piensa en lo que hiciste estos ocho meses. No diagnosticaste. No formulaste ni suspendiste. Oíste una piel que picaba, una caja cerrada y un hombro. Le hiciste la seña a quien correspondía, y por escrito. En el manual eso tiene un nombre muy serio, seguimiento farmacoterapéutico, y es parte de tu oficio [8].',
        'Ahora que conoces la obra completa, toca mirar cada instrumento de cerca. En la unidad que viene están las **fichas** del losartán, el enalapril, el amlodipino y la hidroclorotiazida. Llévalas al mostrador.',
        'Enedina levanta la batuta. Te mira, y con la otra mano se señala el reloj. Son las ocho, y ya se la tomó.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'Ocho meses en una hoja',
      alt: 'Línea de tiempo del caso de Enedina, de marzo a octubre, con la presión y la decisión de cada momento.',
      hitos: [
        { cuando: 'Marzo', titulo: '146/91 en la casa', texto: 'Se confirma. Exámenes normales.', tono: 'alto' },
        { cuando: 'Abril', titulo: 'Valsartán con amlodipino', texto: 'A las 3 semanas, creatinina y potasio bien.', tono: 'normal' },
        { cuando: 'Junio', titulo: '126/78', texto: 'En meta para las dos guías.', tono: 'bien' },
        { cuando: 'Julio', titulo: 'Bolitas en el cuello', texto: 'Se avisa, se cambia y se reporta.', tono: 'alerta' },
        { cuando: 'Agosto', titulo: '149/92', texto: 'Caja sellada por miedo. Diclofenaco para el hombro.', tono: 'alto' },
        { cuando: 'Octubre', titulo: '125/77', texto: 'Seguimiento del reporte y cierre.', tono: 'bien' },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Quién tocó qué',
      alt: 'Tabla con cada momento del caso, lo que hizo farmacia y lo que decidió el resto del equipo.',
      columnas: ['Momento', 'Farmacia', 'Equipo de salud'],
      filas: [
        ['Medida alta', 'Descartar alarma, medir bien, enseñar la automedida', 'Confirmar y pedir exámenes'],
        ['Fórmula nueva', 'Explicar los dos nombres y la meta', 'Escoger medicamento y dosis'],
        ['Bolitas en el cuello', 'Relacionar fechas, llamar, reportar', 'Examinar y cambiar'],
        ['Presión alta otra vez', 'Encontrar la caja sellada y el diclofenaco', 'Dejar otra salida para el dolor'],
        ['Cierre', 'Perfil, reporte e indicador', 'Definir el próximo control'],
      ],
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'La presión volvió a subir',
      alt: 'Flujo con las preguntas que se hacen antes de pedir otro medicamento cuando la presión vuelve a subir.',
      preguntas: [
        { pregunta: '¿Hay síntomas de alarma?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias.', tono: 'alto' },
          { cuando: 'No', hacer: 'Repite la medida con buena técnica.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Se la está tomando?', respuestas: [
          { cuando: 'No, o a medias', hacer: 'Busca la razón y resuélvela con la persona. Avisa al equipo.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Mira qué más toma.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Hay un AINE u otra cosa que suba la presión?', respuestas: [
          { cuando: 'Sí', hacer: 'Llama para buscar otra opción y vuelve a medir.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Lleva los promedios de la casa. Ahora sí se habla de la fórmula.', tono: 'bien' },
        ] },
      ],
      nota: 'Saltarse una pregunta casi siempre termina en una tableta de más.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'recuerda', titulo: 'Dos en una, dos sospechosos',
      texto: 'Cuando algo cae mal con una dosis fija, escribe **los dos nombres** en el reporte y en el perfil. Y al recibir el cambio, comprueba que el sospechoso no venga otra vez escondido.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Si el promedio en la casa de Enedina hubiera dado 132 sobre 82, ¿qué escribirías?',
      opciones: [
        { texto: 'Que no tiene hipertensión según ninguna de las dos guías', correcta: false, retro: 'La estadounidense usa 130 sobre 80 en la casa, y ese promedio lo pasa.' },
        { texto: 'Que supera el límite estadounidense y no el europeo', correcta: true, retro: 'Así, con los dos nombres. La médica decide con el resto del riesgo, y tú no escondes la diferencia.' },
        { texto: 'Que tiene hipertensión confirmada según las dos guías', correcta: false, retro: 'Para la europea, el límite de la casa es 135 sobre 85. No lo alcanza.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Imagina que la creatinina hubiera pasado de 0,8 a 1,1 en esas tres semanas. ¿Qué haces?',
      opciones: [
        { texto: 'Avisar hoy: subió cerca de 38 % y hay que buscar la causa', correcta: true, retro: 'Tres décimas sobre ocho son 37,5 %. Pasa del treinta. Se pregunta por deshidratación y AINE, y la médica decide.' },
        { texto: 'Nada, porque 1,1 todavía está dentro del rango normal', correcta: false, retro: 'El rango es de todos. Lo que importa es cuánto cambió ella.' },
        { texto: 'Decirle que suspenda la tableta y repita en un mes', correcta: false, retro: 'Suspender no te toca, y un mes es mucho. Se llama el mismo día.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'La dermatóloga no está segura de que sea el amlodipino. ¿Reportas de todas formas?',
      opciones: [
        { texto: 'No, hasta que la biopsia lo confirme sin dudas', correcta: false, retro: 'Una biopsia tampoco suele dar esa certeza. Y para reportar no hace falta.' },
        { texto: 'Solo si mejora al cambiarlo por otro medicamento', correcta: false, retro: 'Ese dato es valioso y se agrega después. El plazo no lo espera.' },
        { texto: 'Sí, como sospecha, y después cuentas cómo siguió', correcta: true, retro: 'Eso es. Primero la observación, luego el desenlace.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Haz tú la entrevista',
      texto: 'Abre el caso de diabetes tipo 2 y busca tres cosas: qué no se está tomando, qué toma sin decirlo y qué examen falta.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/diabetes-tipo-2',
    },
    {
      titulo: 'Mide lo que llevas',
      texto: 'Haz el examen avanzado de farmacología cardiovascular. Después pasa a las fichas, que te esperan en la unidad seis.',
      boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-farmacologia-cardiovascular',
    },
  ],
  ejemploResuelto: {
    titulo: 'La nota que cerró el caso',
    enunciado: 'Es octubre y tienes que dejar el caso de Enedina en una nota que entienda alguien que no la conoce. Mira cómo se arma, renglón por renglón.',
    pasos: [
      { titulo: 'Dónde está hoy', accion: '«Mujer, 54 años. HTA confirmada en marzo. Casa: 125/77 en octubre».', porque: 'El estado actual va de primero.' },
      { titulo: 'Qué toma', accion: '«Valsartán con hidroclorotiazida, una tableta en el desayuno. Analgésico formulado, terminado».', porque: 'Los dos nombres de la dosis fija, no solo la caja.' },
      { titulo: 'Qué pasó', accion: '«Sospecha de seudolinfoma en la piel por amlodipino, julio. Mejoró al cambiarlo. Reportada, con seguimiento».', porque: 'Evita que alguien lo formule otra vez.' },
      { titulo: 'Qué vigilar', accion: '«Creatinina 0,9, potasio 4,0, sodio 139. Evitar AINE: dolor de hombro frecuente».', porque: 'El hombro va a volver a doler.' },
      { titulo: 'Qué sigue', accion: '«Control médico en enero. Farmacia llama en diciembre y revisa automedida».', porque: 'Una fecha y un responsable.' },
    ],
    conclusion: 'Cinco renglones y ocho meses. Quien la reciba en enero no tiene que adivinar nada.',
  },
  practica: {
    titulo: 'El vigilante de Leticia', objetivo: [3, 4, 5],
    enunciado: 'Un vigilante nocturno de 62 años toma enalapril de 20 e hidroclorotiazida de 25. Los toma al terminar el turno; en los días de descanso se le olvidan. Compra ibuprofeno para la rodilla y usa «sal light». El lunes a las 10 de la noche lo hospitalizaron con potasio de 6,2 y creatinina de 1,9; en enero la tenía en 1,1. Salió el miércoles. Hoy es jueves, son las 9 de la mañana. Trae la orden de seguir sin enalapril hasta nuevo aviso y tiene 158 sobre 94.',
    preguntas: [
      '¿Qué se juntó para llegar al hospital?',
      '¿Hay que reportar? ¿Cuánto tiempo queda?',
      'Haz tu lista de hoy, en orden, y separa lo tuyo de lo del médico.',
    ],
    pistas: [
      'Hay un trío y además una fuente de potasio en la cocina.',
      'El reloj empezó el lunes.',
      'Hay un riesgo de que vuelva a tomar lo que le quitaron.',
    ],
    solucion: [
      'Enalapril, diurético e ibuprofeno, que juntos dañan el riñón. La sal con potasio y el enalapril, que suben el potasio. Con el riñón lesionado salió todavía menos.',
      'Sí. Hubo hospitalización, así que es serio: 72 horas desde el lunes a las 10 p. m. Vence hoy jueves a las 10 p. m. Preguntas si el hospital ya lo hizo; si no, sale hoy.',
      'Lo tuyo: sacar de circulación el enalapril que tiene en la casa, para que no lo retome por costumbre; explicarle que el ibuprofeno y la sal quedan por fuera; preguntar por la orina y los síntomas; hacer el reporte; escribirlo en el perfil.',
      'Lo del médico, y lo llamas hoy: con qué se controla la presión de 158 sobre 94 mientras tanto, qué toma para la rodilla y qué día se repiten potasio y creatinina. Para los días de descanso, buscan juntos una hora que no dependa del turno.',
    ],
  },
  caso: {
    titulo: 'El saxofonista que se curó', objetivo: [5, 4],
    contexto: 'Al bajar de la tarima te busca el saxofonista, de 61 años. Toma enalapril y amlodipino. Desde enero camina a diario y bajó nueve kilos. En la casa promedia 112 sobre 68 y se marea al pararse. «Ya me curé, voy a dejar las dos», dice. Sentado marca 114 sobre 70. De pie, 96 sobre 60.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que siga con las dos igual, porque la hipertensión no se cura', correcta: false, retro: 'Eso es cierto, y no resuelve el mareo. Cae casi veinte puntos al pararse y se puede ir al piso.' },
      { texto: 'Que hoy mismo hablan con su médico para revisar las dosis', correcta: true, retro: 'Así es. Sus hábitos funcionaron y quizá necesita menos. Llevas las dos medidas, los promedios y el mareo. Mientras tanto, se levanta despacio.' },
      { texto: 'Que deje una de las dos y te cuente cómo le va en un mes', correcta: false, retro: 'Escoger cuál y cuánto no te toca. Además, un mes sin medir es una partitura a ciegas.' },
    ],
  },
  errores: [
    { error: 'Ponerle nombre a una medida tomada de pie y con afán.', correccion: 'Se repite bien y se confirma con siete días en la casa [2].' },
    { error: 'Pedir un tercer medicamento cuando la presión sube otra vez.', correccion: 'Antes, el relato de ayer, la caja y lo que toma para el dolor.' },
    { error: 'Tomar una reacción pasada como un asunto cerrado.', correccion: 'Deja miedo. Pregunta por el medicamento nuevo a los pocos días, porque puede seguir sellado.' },
    { error: 'Reportar y olvidarse.', correccion: 'El desenlace se agrega al mismo caso. Es uno de los datos que pide el manual [8].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Promedio en la casa de 138 sobre 86. ¿Qué dice cada guía?', respuesta: 'Confirma hipertensión en las dos: pasa de 135 sobre 85 y de 130 sobre 80.' },
    { objetivo: 2, pregunta: 'La creatinina pasó de 1,0 a 1,2 con valsartán. Calcula y decide.', respuesta: 'Subió 20 %. Está dentro del 30 % que se acepta. Se informa, se revisa que no haya AINE ni deshidratación y se sigue el plan.' },
    { objetivo: 3, pregunta: '¿Por qué el reporte de Enedina no tenía plazo de 72 horas?', respuesta: 'No murió, no estuvo en peligro, no quedó hospitalizada ni con discapacidad. Va en los primeros cinco días del mes siguiente.' },
    { objetivo: 4, pregunta: '¿Qué dos causas explicaban la presión de agosto?', respuesta: 'No había empezado la tableta nueva, por miedo, y tomaba diclofenaco para el hombro.' },
    { objetivo: 5, pregunta: 'Nombra los tres lugares donde queda escrito el final de este caso.', respuesta: 'En el seguimiento del reporte, en su perfil con la tarjeta que ella carga, y en el indicador del programa.' },
  ],
  resumen: [
    'Una medida alta es una sospecha. Se confirma con buena técnica y con la casa.',
    'Después de un ARA-II o una tiazida, los exámenes se comparan con los de la misma persona.',
    'Si aparece algo nuevo, mira qué empezó antes. Avisa, no suspendas, reporta.',
    'Si la presión vuelve a subir, busca la caja sellada y el dolor que nadie contó.',
    'Tu trabajo es oír a toda la banda y hacer la seña a tiempo.',
  ],
  referencias: [seudolinfoma, omboni, giacona, zeniodi, awdishu, retina, ichE2D, res1403, harezlak, kunitsu22, mannheimer, cuba],
  keywords: ['caso clínico de hipertensión', 'caso integrador hipertensión', 'diagnóstico de hipertensión', 'automedida de la presión', 'valsartán con amlodipino', 'reacción en la piel por amlodipino', 'seguimiento farmacoterapéutico', 'reporte de reacciones adversas', 'triple amenaza', 'adherencia'],
};
