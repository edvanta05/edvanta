/**
 * Casimiro, su esposa y las demás personas de los ejercicios son ficticios.
 *
 * Fuentes comprobadas en PubMed el 22-dic-2026.
 *   texto completo: NCD-RisC 2021, SABE Colombia (Barrera 2019), BPLTTC 2021, Giacona 2026 y
 *     Brown 2026 (las dos últimas explican la guía AHA/ACC 2025).
 *   resumen y figura: Quibdó (Palomino 2025).
 *   solo resumen: RE-HOPE Santander 2026, Mills 2024, HOPE 4 2019, Gastens 2025.
 *   partes sobre medición en farmacias: guía brasileña 2023 (Feitosa 2024).
 *
 * Donde las fuentes no coinciden:
 *   - SABE dice en el resumen que 98 % estaba en tratamiento y en el texto 88,8 %. No se usa.
 *   - Los tres estudios colombianos miden cosas distintas: SABE da el control entre quienes
 *     toman medicamento; Quibdó y Santander, sobre todas las personas con hipertensión.
 *
 * Cálculos propios: Quibdó, 148 de 892 = 16,6 %; 271 de 892 = 30,4 %.
 * Ejemplo resuelto: 150/240 = 62,5 %; 120/150 = 80 %; 78/120 = 65 %; 78/240 = 32,5 %.
 *
 * Las normas colombianas sobre servicio farmacéutico no se pudieron abrir y no se citan.
 */
import { bplttc, brown, feitosa, gastens, giacona, hope4, mills, ncd, palomino, rehope, sabe } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: la hipertensión arterial en Colombia y el rol del químico farmacéutico',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Empezamos lejos de las pastillas, en un acueducto de vereda, con un hombre que lleva treinta años buscando fugas. Si alguna vez abriste la llave y salió un hilito de agua, ya tienes media clase entendida.' },
  objetivo: 'El objetivo de esta clase es que veas en qué punto se pierden las personas con hipertensión, por qué vale la pena bajar una presión que no duele y qué parte de ese trabajo te toca desde la farmacia.',
  gancho: {
    titulo: '«Yo me siento perfecto»',
    texto: 'Casimiro tiene cincuenta y cuatro años y cuida el acueducto de una vereda de Chiquinquirá. Entra a la farmacia por el jarabe de su esposa. Hay un tensiómetro sobre el mostrador y él pone el brazo por curiosidad. Sale 158 sobre 96. Lo sientas, esperan cinco minutos y repites. Sale 154 sobre 94. Casimiro mira la pantalla, mira la puerta y se ríe. «Eso está dañado. Yo me siento perfecto».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Un grupo de profesionales de la salud conversa alrededor de una tableta.',
      pie: 'La presión alta casi nunca la controla una sola persona. Alguien la detecta, alguien formula, alguien enseña y alguien nota que la caja del mes no salió. Hace falta que se hablen.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/cascada-de-la-hipertension-en-quibdo.webp', ancho: 750, alto: 480,
      alt: 'Diagrama por pasos: 4.259 personas tamizadas, 892 con hipertensión, 415 que lo sabían, 271 en tratamiento y 148 controladas.',
      pie: 'La escalera de Quibdó. De 892 personas con hipertensión, 415 lo sabían, 271 tomaban tratamiento y 148 tenían la presión controlada. Son diecisiete de cada cien [4]. La figura está en inglés: «aware» es quien lo sabía, «treated» quien tomaba medicamento y «controlled» quien llegó a la meta.',
      credito: { fuente: 'Palomino KD, Molano D, Lucumí DI, et al. Biomedica. 2025;45(4):584–98, figura 1', url: 'https://doi.org/10.7705/biomedica.7721', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/mapa-de-hipertension-en-mujeres.webp', ancho: 425, alto: 290,
      alt: 'Mapa del mundo coloreado según el porcentaje de mujeres de 30 a 79 años con hipertensión en 2019.',
      pie: 'Porcentaje de mujeres de treinta a setenta y nueve años con hipertensión en 2019. Mientras más rojo, más alto. El mapa muestra quién la tiene. No muestra quién la tiene controlada, que es la pregunta de esta clase [1].',
      credito: { fuente: 'Zhou B. Lancet. 2021;398(10304):957–80, figura 2', url: 'https://doi.org/10.1016/S0140-6736(21)01330-1', licencia: 'CC BY 4.0', cambios: 'Autoría: NCD Risk Factor Collaboration. Se recortó el mapa de mujeres; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/cascada-mundial-de-la-hipertension.webp', ancho: 358, alto: 770,
      alt: 'Dos gráficos mundiales, uno de mujeres y otro de hombres, con las personas sin diagnóstico, diagnosticadas, tratadas y controladas.',
      pie: 'El mundo entero, en 2019. Entre las mujeres con hipertensión, 59 de cada 100 tenían diagnóstico, 47 recibían tratamiento y 23 estaban controladas. Entre los hombres fueron 49, 38 y 18 [1].',
      credito: { fuente: 'Zhou B. Lancet. 2021;398(10304):957–80, figura 3', url: 'https://doi.org/10.1016/S0140-6736(21)01330-1', licencia: 'CC BY 4.0', cambios: 'Autoría: NCD Risk Factor Collaboration. Se recortó el panel mundial; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Del tanque salen cien litros y a la última casa llegan diecisiete. ¿Le echas más agua al tanque?',
      respuesta: 'Primero buscas la fuga. Si no, el agua nueva se pierde por el mismo hueco. Con la hipertensión pasa igual: formular más no sirve si la persona no sabe que la tiene o dejó de tomarla.',
    },
    {
      pregunta: '¿Qué le dirías a alguien que tiene la presión alta y no siente nada?',
      respuesta: 'Que no sentir es lo normal. La presión alta trabaja callada durante años, y el primer aviso puede ser un infarto o un derrame. Por eso se busca con un tensiómetro y no con un síntoma.',
    },
  ],
  objetivos: [
    'Describir la cascada de detección, tratamiento y control con datos de Colombia.',
    'Explicar por qué bajar la presión sirve aunque la persona no sienta nada.',
    'Delimitar qué hace el químico farmacéutico y qué le corresponde a medicina.',
    'Reconocer qué lectura se remite a consulta y cuál va a urgencias.',
  ],
  conceptos: [
    { icono: 'Gauge', termino: 'Presión sistólica y diastólica', definicion: 'La sistólica, el número grande, es la presión en las arterias cuando el corazón se contrae. La diastólica, el pequeño, es la que queda cuando se relaja. Se miden en milímetros de mercurio.' },
    { icono: 'Filter', termino: 'Cascada de atención', definicion: 'El camino de una persona con hipertensión: saber que la tiene, recibir tratamiento y llegar a la meta. En cada paso se pierde gente [1].' },
    { icono: 'Target', termino: 'Control', definicion: 'Tener la presión por debajo del límite acordado mientras se toma tratamiento. Cuál es ese límite cambia según la guía, y lo verás en la clase cinco.' },
    { icono: 'Users', termino: 'Atención en equipo', definicion: 'Repartir el cuidado entre medicina, enfermería, farmacia, nutrición y agentes comunitarios. La guía estadounidense de 2025 la considera necesaria para sostener el control [2].' },
  ],
  mapa: {
    centro: 'La hipertensión y tu lugar en ella',
    ramas: [
      { titulo: 'Las fugas', icono: 'Droplets', nodos: ['No lo sabe', 'Lo sabe y no toma', 'Toma y no llega', 'Llega y abandona'] },
      { titulo: 'Por qué bajarla', icono: 'Activity', nodos: ['No duele', 'Cada 5 puntos cuentan', 'Menos derrames', 'Menos falla cardíaca'] },
      { titulo: 'Lo que haces', icono: 'ClipboardCheck', nodos: ['Medir bien', 'Vigilar el retiro', 'Buscar problemas', 'Avisar al equipo'] },
      { titulo: 'Lo que remites', icono: 'Route', nodos: ['El diagnóstico', 'La fórmula', 'La urgencia'] },
    ],
  },
  secciones: [
    {
      titulo: 'El agua que no llega',
      parrafos: [
        'Casimiro no se sienta porque te crea. Se sienta porque le preguntas por el acueducto. Y ahí se le suelta la lengua.',
        '«Del tanque salen cien», dice. «A la última casa llegan veinte, y todos me piden un tanque más grande. El tanque está bien. El agua se queda en el camino». Lleva treinta años recorriendo tubos con el oído pegado al piso.',
        'Le dices que con la presión alta pasa lo mismo, y no exageras. Un equipo internacional reunió datos de ciento cuatro millones de personas. En 2019, de cada cien mujeres con hipertensión en el mundo, cincuenta y nueve lo sabían. Cuarenta y siete tomaban tratamiento. **Veintitrés tenían la presión controlada** [1].',
        'En los hombres sale todavía menos agua por la llave: dieciocho de cada cien. En América Latina el primer tramo del tubo está mejor. Lo sabían setenta y dos de cada cien mujeres y cincuenta y siete de cada cien hombres. Aun así, el control quedó en treinta y cinco y en veintitrés [1].',
        'Los tratamientos existen, muchos son económicos y funcionan. Se pierden en el recorrido. A ese recorrido se le llama **cascada de atención**, y tiene tres tramos: saberlo, tratarlo y controlarlo.',
      ],
    },
    {
      titulo: 'Las fugas de aquí',
      parrafos: [
        '¿Y en Colombia? Depende de dónde pongas el oído.',
        'Una encuesta nacional visitó a casi veinticuatro mil personas de sesenta años o más. Más de la mitad tenía hipertensión, y nueve de cada diez lo sabían. El primer tramo casi no gotea. El problema viene después: entre quienes tomaban medicamento, solo la mitad estaba controlada. A los hombres les iba peor que a las mujeres [3].',
        'En Quibdó el agua se va mucho antes. Un equipo tamizó a más de cuatro mil adultos. Menos de la mitad de quienes tenían hipertensión lo sabía. De ahí hacia adelante se perdió otro tanto en cada paso. Al final quedaron **diecisiete de cada cien** [4].',
        'Hay un dato de ese estudio que da para pensar. Nueve de cada diez participantes se habían tomado la presión en el último año [4]. O sea que tensiómetro hubo. Faltó que alguien le explicara el número a la persona y le dijera qué seguía.',
        'En Santander, un estudio reciente siguió a unas tres mil quinientas personas con hipertensión. Ocho de cada diez lo sabían y tres de cada cuatro tenían medicamento. Controladas, una de cada cuatro [5].',
        'Casimiro hace sus cuentas. «O sea que en Quibdó el hueco está en la bocatoma y en Santander está llegando a las casas». Exacto. Y ninguno de los dos se arregla con el mismo parche. En el primero hay que explicarle el número a la gente. En el segundo hay que preguntar qué pasa con las tabletas.',
        'Tres lugares, tres fugas distintas. **Antes de proponer una solución, averigua en qué tramo se pierde tu gente.** Un tamizaje más no le sirve a quien ya sabe y dejó las pastillas.',
      ],
    },
    {
      titulo: 'Cinco puntos que no se sienten',
      parrafos: [
        '«Pero si no me duele», insiste Casimiro. Tiene razón en lo que siente. Un tubo con demasiada presión tampoco se queja. Aguanta, aguanta, y un día revienta en la casa de alguien.',
        'La mejor manera de contestarle viene de casi trescientos cuarenta y cinco mil personas que participaron en cuarenta y ocho ensayos. Unas recibieron un tratamiento más fuerte que otras. Por cada **cinco milímetros** que bajó la sistólica, los eventos cardiovasculares graves bajaron cerca de una décima parte [6].',
        'Los derrames cerebrales y la insuficiencia cardíaca bajaron un poco más, trece por ciento. La enfermedad de las coronarias, ocho. Pasó en quienes ya habían tenido un problema del corazón y en quienes no [6].',
        'Léelo con calma, porque es fácil exagerarlo. Es una décima parte del riesgo que cada persona tenía. Si el riesgo era alto, se evitan muchos eventos. Si era bajo, pocos. Además, ese análisis no midió los efectos adversos, y los autores aclaran que no significa darle pastillas a todo el mundo [6]. A quién sí, lo verás en las clases cuatro y cinco.',
        'También conviene decir qué no promete. Bajar la presión no quita el cansancio ni el dolor de espalda. Si alguien empieza la tableta esperando sentirse mejor, a las dos semanas la va a dejar, porque se siente igual. Esa decepción es una fuga que tú puedes tapar antes de que empiece.',
        'A Casimiro se lo dices así: «No le vamos a quitar un dolor, porque no lo tiene. Le vamos a bajar la probabilidad de un derrame».',
      ],
    },
    {
      titulo: 'Tu tramo del tubo',
      parrafos: [
        'Aquí conviene ser claros. **Una lectura alta en la farmacia no es un diagnóstico.** Es una sospecha con fecha y hora. Confirmarla, buscar la causa y formular le corresponde a medicina.',
        'Lo tuyo empieza un segundo después de la lectura. Mides bien y repites. Anotas los números, el brazo y la hora. Preguntas qué toma, también lo que nadie le formuló. Le explicas el número sin asustar. Y lo mandas con un papel y un plazo, no con un «vaya cuando pueda».',
        'Después viene la parte que casi nadie ve. ¿Volvió por el medicamento? ¿Lo toma como se lo explicaron? ¿Le cayó mal algo? La guía brasileña de medición dice que la farmacia es útil para detectar sospechosos, y reconoce que falta un protocolo claro para hacerlo [7]. En la unidad cinco vas a armar uno.',
        '¿Y sirve? Un análisis de cien publicaciones comparó programas según quién los dirigía. Los que encabezó un farmacéutico bajaron la sistólica unos **siete milímetros** más que la atención habitual. Fueron de los mejores, junto con los de agentes comunitarios [8]. En personas con diabetes, el resultado de sumar un farmacéutico fue casi idéntico [9].',
        'También hay una prueba hecha aquí. En treinta comunidades de Colombia y Malasia, trabajadores de salud que no eran médicos siguieron un plan con supervisión médica. Llevaron medicamentos sin costo y pidieron la ayuda de un familiar. Al año, **sesenta y nueve de cada cien** estaban controlados. En las comunidades de comparación, treinta [10].',
      ],
    },
    {
      titulo: 'El tramo tres',
      parrafos: [
        'Casimiro se fue ese día con un papel: dos lecturas, la hora y una cita para esa semana. La cumplió. Le tomaron la presión en dos consultas, le pidieron que la anotara en la casa y confirmaron la hipertensión. Salió con una tableta diaria.',
        'Volvió por la caja del primer mes y por la del segundo. En el tercero no apareció.',
        'Si la farmacia solo despacha, ahí se acaba la historia. Nadie nota una caja que se quedó en el estante. Pero tú revisas cada viernes quién no vino, y lo llamas. «Es que ya me salió bien, 126 sobre 78», te dice. «Para qué más pastillas».',
        'Le devuelves su propia frase. «Don Casimiro, cuando usted tapa una fuga y el agua vuelve, ¿quita el parche?». Hay un silencio largo. **La presión está bien porque la toma.** Si la deja, lo más probable es que vuelva a subir.',
        'Antes de colgar le das la otra regla, la de las prisas. Si algún día marca más de 180 o el número pequeño pasa de 120, se sienta y repite. Si además le duele el pecho, le falta el aire, se le tuerce la cara, se le va la fuerza o ve borroso, va a urgencias de inmediato. Si no siente nada raro, también necesita que lo valoren pronto, pero sin bajarla de golpe [11].',
        'Al otro día llega por la caja. Trae al presidente de la junta del acueducto, que tampoco se siente nada.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Tres estudios de Colombia, tres fugas',
      alt: 'Tabla con tres estudios colombianos: a quién midieron, cuántos sabían que tenían hipertensión y cuántos estaban controlados.',
      columnas: ['Estudio', 'A quién', 'Lo sabía', 'Controlados'],
      filas: [
        ['SABE, todo el país', '60 años o más', '94 %', '50 % de los tratados'],
        ['Quibdó', 'Adultos de la ciudad', '47 %', '17 % de todos'],
        ['RE-HOPE, Santander', '3.481 con hipertensión', '81 %', '26 % de todos'],
      ],
      nota: 'Lee bien el dato de controlados antes de comparar. «De los tratados» y «de todos» no son lo mismo, y las edades también cambian. Los años de los estudios son distintos.',
      fuente: 'SABE [3], Quibdó [4] y RE-HOPE [5]. El 17 % de Quibdó se calculó con sus datos: 148 de 892.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato', dato: '5 puntos',
      titulo: 'Una décima parte menos de eventos graves',
      texto: 'Bajar cinco milímetros la sistólica reduce cerca de un 10 % los eventos cardiovasculares mayores, con o sin enfermedad previa. Es una reducción sobre el riesgo que ya tenía cada persona [6].',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Cuánto baja la sistólica según quién dirige el programa',
      alt: 'Barras: farmacia 7,3; agentes comunitarios 7,1; educadores en salud 5,2; varias profesiones 4,2; enfermería 3,0; medicina 2,4 milímetros.',
      eje: 'Milímetros que bajó de más la sistólica frente a la atención habitual',
      barras: [
        { etiqueta: 'Farmacia', valor: 7.3, rotulo: '7,3', tono: 'bien' },
        { etiqueta: 'Agente comunitario', valor: 7.1, rotulo: '7,1', tono: 'bien' },
        { etiqueta: 'Educador en salud', valor: 5.2, rotulo: '5,2', tono: 'normal' },
        { etiqueta: 'Varias profesiones', valor: 4.2, rotulo: '4,2', tono: 'normal' },
        { etiqueta: 'Enfermería', valor: 3.0, rotulo: '3,0', tono: 'normal' },
        { etiqueta: 'Medicina', valor: 2.4, rotulo: '2,4', tono: 'normal' },
      ],
      nota: 'No es una competencia entre profesiones: los programas eran distintos entre sí. Lo que muestra es que sumar a farmacia agrega algo.',
      fuente: 'Mills et al., 2024: 100 publicaciones y 90.474 personas [8].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Una lectura alta en la farmacia: qué haces',
      alt: 'Si pasa de 180 sobre 120 y hay síntomas, urgencias; sin síntomas, valoración pronta; si es de 140 sobre 90 o más, remitir a consulta; si es menor, control.',
      preguntas: [
        {
          pregunta: 'Ya esperó cinco minutos y repetiste. ¿Pasa de 180 o de 120?',
          respuestas: [
            { cuando: 'Sí, con dolor de pecho, ahogo, debilidad, confusión o visión borrosa', hacer: 'Urgencias ya, con compañía. No le des nada para bajarla.', tono: 'alto' },
            { cuando: 'Sí, pero sin ningún síntoma', hacer: 'Contacto con su equipo médico ese mismo día. Pregunta si dejó el tratamiento.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿El promedio llega a 140 sobre 90 o más?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Remite a consulta con las lecturas escritas y un plazo.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Anota y conversa. Entre 130 y 139 las guías cambian: lo ves en la próxima clase.', tono: 'bien' },
          ],
        },
      ],
      nota: 'En embarazo los límites son más bajos y esta ruta no aplica: una presión alta se valora ese mismo día. La unidad 4 trata las crisis y el embarazo.',
      fuente: 'Límites de 180 y 120 según la guía AHA/ACC 2025, en Giacona y Vongpatanasin [11]. Los plazos de la farmacia son una propuesta de esta clase.',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'El recorrido del curso',
      alt: 'Cinco unidades: fundamentos, bloqueo de la angiotensina y calcioantagonistas, diuréticos y otros, estrategia, y servicio farmacéutico.',
      origen: 'Una persona con la presión alta',
      nodos: [
        { icono: 'Gauge', titulo: 'Unidad 1', efecto: 'Medir, clasificar, decidir', texto: 'Qué número es alto, en quién preocupa más y hasta dónde bajarlo.', tono: 'bien' },
        { icono: 'Pill', titulo: 'Unidad 2', efecto: 'Primeras familias', texto: 'Enalapril, losartán y amlodipino, con sus parientes.', tono: 'normal' },
        { icono: 'Droplet', titulo: 'Unidad 3', efecto: 'Diuréticos y otros', texto: 'Cuándo sumarlos y qué vigilar.', tono: 'normal' },
        { icono: 'Route', titulo: 'Unidad 4', efecto: 'Situaciones difíciles', texto: 'Combinaciones, presión resistente, embarazo, vejez y crisis.', tono: 'alerta' },
        { icono: 'ClipboardCheck', titulo: 'Unidad 5', efecto: 'Tu servicio', texto: 'Adherencia, medición en casa, interacciones y farmacovigilancia.', tono: 'bien' },
      ],
      resultado: 'Al final hay un anexo con las fichas de losartán, enalapril, amlodipino e hidroclorotiazida.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En tu barrio casi todos los mayores saben que tienen hipertensión y toman algo, pero la mitad sigue alta. ¿Dónde pones el esfuerzo?',
      opciones: [
        { texto: 'En más jornadas para tomar la presión en el parque.', correcta: false, retro: 'Eso arregla el primer tramo, el de quienes no lo saben. Aquí ese tramo casi no gotea.' },
        { texto: 'En revisar qué pasa con quienes ya tienen tratamiento.', correcta: true, retro: 'La fuga está entre tomar y llegar a la meta. Es el patrón que encontró la encuesta SABE en personas mayores de Colombia.' },
        { texto: 'En esperar a que vuelvan cuando tengan síntomas.', correcta: false, retro: 'La mayoría no va a sentir nada. El primer síntoma puede ser un derrame.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una clienta marca 152 sobre 92 en dos lecturas bien tomadas. No tiene diagnóstico ni síntomas. ¿Qué le corresponde a la farmacia?',
      opciones: [
        { texto: 'Decirle que ya es hipertensa y que debe tomar losartán.', correcta: false, retro: 'Es un diagnóstico y una fórmula. Ninguna de las dos cosas sale de una visita al mostrador.' },
        { texto: 'Decirle que vuelva en unos meses, porque no siente nada.', correcta: false, retro: 'No sentir nada no descarta nada. Así se pierde gente en el primer tramo.' },
        { texto: 'Anotar las lecturas, explicarlas y remitirla con un plazo.', correcta: true, retro: 'Entregas una sospecha bien documentada. Con eso, en la consulta avanzan más rápido.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Conoce a un viejo conocido', texto: 'El losartán es uno de los medicamentos para la presión que verás en la unidad 2. Échale una mirada a su ficha.', boton: 'Abrir la ficha', ruta: '/vademecum/losartan' },
    { titulo: 'Mide desde dónde arrancas', texto: 'Haz el examen de hipertensión ahora y guarda el resultado. Al terminar el curso lo repites y comparas.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-hipertension-arterial' },
  ],
  ejemploResuelto: {
    titulo: 'Busca la fuga de una farmacia',
    enunciado: 'Una farmacia tiene 240 personas con fórmula para la presión. Este trimestre, 150 recogieron el medicamento a tiempo. De esas 150, hay 120 con una lectura registrada. Y 78 de esas 120 están por debajo de 140 sobre 90. El informe dice «65 % de control». ¿Es cierto? ¿Por dónde empiezas?',
    pasos: [
      { titulo: 'Escribe la escalera', accion: '240 con fórmula, 150 recogieron, 120 con lectura, 78 controladas.', porque: 'Si pones los números en orden, los escalones se ven solos. En un informe con un único porcentaje quedan escondidos.' },
      { titulo: 'Revisa de dónde salió el 65 %', accion: '78 entre 120 da 65 %.', porque: 'La cuenta está bien, pero solo mira a quienes tienen lectura. Las otras 120 personas desaparecieron del informe.' },
      { titulo: 'Calcula sobre todas', accion: '78 entre 240 da 32,5 %.', porque: 'Es el dato honesto: de cada cien personas con fórmula, consta que unas 33 están controladas. De las demás no se sabe o están altas.' },
      { titulo: 'Mide cada escalón', accion: 'Se pierden 90 al recoger, 30 al medir y 42 al llegar a la meta.', porque: 'La pérdida más grande está en el retiro. Ahí una llamada rinde más que cualquier otra cosa.' },
    ],
    conclusion: 'El 65 % no era mentira, era un pedazo. Empieza por las 90 personas que no recogieron: llámalas y pregunta por qué. Después, consigue la lectura que les falta a otras 30.',
  },
  practica: {
    titulo: 'Eufrasia y las escaleras',
    objetivo: [3, 4],
    enunciado: 'Eufrasia tiene 66 años y toma medicamento para la presión desde hace tres. Sube las escaleras de la farmacia y mete el brazo en el tensiómetro sin sentarse. Sale 176 sobre 98. No tiene dolor, ahogo ni nada nuevo. En el sistema ves que no recoge su fórmula hace siete semanas.',
    preguntas: [
      '¿Qué haces antes de creerle al número?',
      'La segunda ronda da 164 sobre 94. ¿Qué le preguntas?',
      '¿Qué entregas y a quién?',
      '¿Qué dato la mandaría a urgencias en vez de a consulta?',
    ],
    pistas: [
      'Acaba de subir escaleras y nadie la dejó descansar.',
      'Siete semanas sin recoger la fórmula es una fuga con dirección exacta.',
    ],
    solucion: [
      'La sientas, esperan cinco minutos sin hablar y repites dos veces. El esfuerzo y la prisa suben la presión por un rato.',
      'Le preguntas qué pasó con las tabletas, sin regaño: si se acabaron, si le cayeron mal, si no hubo entrega o si se sintió bien y las dejó. Cada respuesta tiene una solución distinta. También preguntas por antiinflamatorios y antigripales.',
      'Le entregas las lecturas escritas y avisas a su equipo médico ese día, con el dato de las siete semanas. Ese dato evita que le suban la dosis de algo que no está tomando.',
      'No reinicias ni cambias dosis por tu cuenta. Si la fórmula sigue vigente, el equipo decide cómo retomarla.',
      'La mandarías a urgencias si pasara de 180 o de 120 con dolor en el pecho, ahogo, debilidad en un lado, confusión o visión borrosa. Los síntomas, y no solo el número, marcan la emergencia.',
    ],
  },
  caso: {
    titulo: 'Primitivo no quiere molestar',
    objetivo: 4,
    contexto: 'Primitivo, de 59 años, entra pálido y pide «algo para bajar la presión». Le tomas 196 sobre 122 y, a los pocos minutos, 194 sobre 120. Hace una hora tiene una opresión en el pecho que le sube al cuello. «No es para tanto», dice.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Lo envías a urgencias ya, acompañado, con las lecturas y la hora del dolor.', correcta: true, retro: 'Presión muy alta con dolor en el pecho puede ser una emergencia: hay que descartar un daño en curso, y eso no se hace en un mostrador. Llamas a la línea de emergencias si no hay transporte seguro.' },
      { texto: 'Le ofreces una tableta de captopril debajo de la lengua y repites la presión en media hora.', correcta: false, retro: 'Pierdes media hora de un posible infarto. Además, una bajada brusca y sin vigilancia puede hacer daño.' },
      { texto: 'Lo dejas descansar un rato, le das agua y le pides una cita para el día siguiente.', correcta: false, retro: 'El reposo sirve cuando no hay síntomas. Con dolor en el pecho cada minuto cuenta.' },
      { texto: 'Le escribes al médico tratante para que le suba la dosis y lo mandas para la casa.', correcta: false, retro: 'Avisar está bien, pero después de que esté atendido. Primero va la urgencia.' },
    ],
  },
  errores: [
    { error: 'Creer que quien se siente bien tiene la presión bien.', correccion: 'La mayoría no siente nada. La única manera de saberlo es medirla.' },
    { error: 'Decirle a alguien que «es hipertenso» por una lectura en la farmacia.', correccion: 'Tienes una sospecha. El diagnóstico necesita más mediciones y le corresponde a medicina.' },
    { error: 'Contar solo a quienes tienen lectura y anunciar un control excelente.', correccion: 'Calcula también sobre todas las personas con fórmula. Quien no volvió también cuenta.' },
    { error: 'Dar una tableta para bajar rápido una presión muy alta sin síntomas.', correccion: 'Sin daño agudo no hay que correr a bajarla. Se confirma, se busca la causa y se avisa ese mismo día [11].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los tres tramos de la cascada?', respuesta: 'Saber que se tiene hipertensión, recibir tratamiento y llegar al control. En cada uno se pierde gente, y el lugar de la fuga cambia de una ciudad a otra.' },
    { objetivo: 1, pregunta: '¿Por qué no puedes comparar directamente el 50 % de SABE con el 17 % de Quibdó?', respuesta: 'SABE lo calcula entre quienes toman medicamento y solo en mayores de 60. El de Quibdó es sobre todos los adultos con hipertensión, lo supieran o no.' },
    { objetivo: 2, pregunta: 'Alguien te dice que no toma la pastilla porque no le duele nada. ¿Qué le contestas en una frase?', respuesta: 'Que la pastilla no quita un dolor: baja la probabilidad de un derrame, de un infarto y de que el corazón se canse.' },
    { objetivo: 3, pregunta: 'Nombra dos tareas tuyas y dos que remites.', respuesta: 'Tuyas: medir bien, vigilar el retiro, buscar problemas con los medicamentos, educar. Remites: el diagnóstico, la fórmula y cualquier urgencia.' },
    { objetivo: 4, pregunta: '¿Qué diferencia una emergencia de una presión muy alta que puede esperar unas horas?', respuesta: 'Los signos de daño en curso: dolor en el pecho, ahogo, debilidad, confusión, visión borrosa. El número solo no alcanza para decidirlo.' },
  ],
  resumen: [
    'La hipertensión se pierde por tramos: no saberlo, no tratarla, no llegar a la meta. En Quibdó quedaron controladas 17 de cada 100 personas.',
    'Bajar cinco milímetros la sistólica reduce cerca de una décima parte los eventos graves, aunque la persona no sienta nada.',
    'Tú mides, vigilas el retiro, buscas problemas y avisas. El diagnóstico y la fórmula le corresponden a medicina.',
    'Más de 180 o de 120 con síntomas va a urgencias. Sin síntomas, valoración pronta y sin bajarla de golpe.',
  ],
  referencias: [ncd, brown, sabe, palomino, rehope, bplttc, feitosa, mills, gastens, hope4, giacona],
  keywords: ['hipertensión arterial en Colombia', 'cascada de atención', 'rol del químico farmacéutico', 'control de la presión', 'atención farmacéutica', 'tamizaje de presión arterial'],
};
