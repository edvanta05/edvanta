/**
 * Unidad 4, clase 23. Roflumilast, azitromicina y biológicos en EPOC.
 *
 * Fuentes: GOLD 2026 según Agustí y otros y Cazzola y otros, leídos completos.
 * De los ensayos REACT, de azitromicina (Albert y su análisis por Han), BOREAS,
 * NOTUS, MATINEE, METREX y METREO, de las revisiones Cochrane y del diseño de
 * RELIANCE se leyó el resumen de PubMed.
 *
 * Lo que no se pudo comprobar y por eso no se afirma: registro, indicación
 * aprobada y cobertura en Colombia de roflumilast, dupilumab y mepolizumab para
 * la EPOC. La clase manda a consultarlo.
 *
 * Diferencia con la versión anterior del curso: allí el corte de eosinófilos de
 * mepolizumab era 150. GOLD 2026 pide 300.
 *
 * Cálculo propio: 1,83 menos 1,48 y su inverso en el ejemplo resuelto.
 * El caso de Tarazona y los demás son ficticios.
 */
import { CAZZOLA, AGUSTI, REACT, PDE4, AZITRO, HAN, PROFILAXIS, BOREAS, NOTUS, MATINEE, METREX, RELIANCE } from './fuentes.mjs';

export default {
  titulo: 'Roflumilast, azitromicina y biológicos (dupilumab y mepolizumab) en EPOC',
  estiloCitas: 'vancouver',
  duracion: '21 minutos',
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Hay personas que usan bien la triple terapia y aun así se siguen exacerbando. Para ellas quedan cuatro medicamentos, y ninguno es para todos. En esta clase vas a conocer qué hace cada uno, a quién le ha servido y qué daño hay que buscar antes de que aparezca.',
  },
  objetivo: 'Al terminar vas a poder reconocer qué paciente podría beneficiarse de roflumilast, azitromicina, dupilumab o mepolizumab, y qué revisar antes y durante cada uno.',
  gancho: {
    titulo: 'La voz de las seis de la mañana',
    texto: 'Tarazona despertó a Barrancabermeja durante treinta años. Era locutor. Dejó el cigarrillo hace seis, y la EPOC siguió. Usa la triple terapia con una técnica impecable. Este año lleva tres crisis, una con hospital. Tose flema casi a diario. Pesa cincuenta y cuatro kilos, duerme mal y lleva un audífono en el oído izquierdo. Un conocido le habló de una pastilla «que quita las recaídas». «En la consola», te dice, «subir la perilla equivocada no arregla el sonido: lo daña». Tiene razón. ¿Cuál es la suya?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco profesionales de la salud, hombres y mujeres, miran juntos la pantalla de una tableta.',
      pie: 'Estos cuatro medicamentos casi nunca los decide una sola persona. Los formula el especialista, y quien dispensa suele ser el primero en ver el daño.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/pared-de-bronquio-gruesa-en-epoc.webp', ancho: 796, alto: 814,
      credito: { fuente: 'Nauck S, Pohl M, Jobst BJ, et al. Eur Radiol. 2024;34(9):5597–609, figura 3', url: 'https://doi.org/10.1007/s00330-024-10610-0', licencia: 'CC BY 4.0' },
      alt: 'Tomografía y resonancia del tórax de una persona con EPOC. Una flecha señala bronquios de pared gruesa en la base del pulmón derecho.',
      pie: 'Una mujer de cincuenta y siete años con EPOC. La flecha señala bronquios de pared gruesa. Es la clase de EPOC que suele venir con tos y flema, distinta de la que destruye alvéolos. La imagen no dice qué medicamento necesita: para eso faltan las crisis, los eosinófilos y sus otras enfermedades.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/electrocardiograma-antes-de-azitromicina.webp', ancho: 750, alto: 435,
      credito: { fuente: 'Foster A, Cancarevic I, Haseeb ul Rasool M, et al. Cureus. 2023;15(4):e37653, figura 2', url: 'https://doi.org/10.7759/cureus.37653', licencia: 'CC BY 3.0', cambios: 'Recorte: se retiraron las franjas superior e inferior con datos de identificación.' },
      alt: 'Electrocardiograma de doce derivaciones en papel cuadriculado, con ritmo regular.',
      pie: 'El electrocardiograma de una mujer colombiana de setenta y un años, con enfermedad coronaria. Es de antes de recibir azitromicina por vena por una infección aguda. El QT corregido medía 385 milisegundos, un valor normal. No tomaba azitromicina para prevenir crisis de EPOC.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/electrocardiograma-despues-de-azitromicina.webp', ancho: 750, alto: 401,
      credito: { fuente: 'Foster A, Cancarevic I, Haseeb ul Rasool M, et al. Cureus. 2023;15(4):e37653, figura 3', url: 'https://doi.org/10.7759/cureus.37653', licencia: 'CC BY 3.0', cambios: 'Recorte: se retiró la franja superior con datos de identificación.' },
      alt: 'Electrocardiograma de la misma persona, en papel rosado, con doce derivaciones y tres tiras largas de ritmo.',
      pie: 'La misma mujer, después de una sola dosis por vena. Una hora más tarde tuvo una arritmia grave y un paro del que se recuperó. El QT corregido subió a 465. También tenía el corazón enfermo y la tiroides alterada, así que el antibiótico no explica todo. Enseña a preguntar por el corazón antes.',
    },
  ],
  activacion: [
    { pregunta: 'De todo lo que contó Tarazona, ¿qué dato te haría dudar de la azitromicina?', respuesta: 'El audífono. En el ensayo principal no admitieron personas con problemas de audición, y aun así hubo más pérdida auditiva con el antibiótico.' },
    { pregunta: '¿Y cuál te haría dudar del roflumilast?', respuesta: 'El peso bajo y el mal dormir. El roflumilast hace bajar de peso y puede alterar el sueño y el ánimo.' },
  ],
  objetivos: [
    'Comprobar que la triple terapia se usa bien antes de pensar en un medicamento adicional.',
    'Describir a quién le sirve el roflumilast y qué efectos adversos obligan a vigilar peso, sueño y ánimo.',
    'Reconocer los riesgos de la azitromicina de largo plazo: audición, corazón, resistencia y micobacterias.',
    'Diferenciar dupilumab y mepolizumab por su blanco, sus requisitos y lo que demostraron.',
    'Relacionar las características de una persona con la opción que mejor encaja, sin inventar comparaciones que no existen.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Bronquitis crónica', definicion: 'Tos con flema al menos tres meses al año, dos años seguidos. Muchas personas con EPOC la tienen; otras, no.' },
    { icono: 'Pill', termino: 'Roflumilast', definicion: 'Tableta diaria que frena la fosfodiesterasa 4, una enzima de las células inflamatorias. No es broncodilatador de rescate.' },
    { icono: 'Bug', termino: 'Azitromicina de largo plazo', definicion: 'El mismo antibiótico de siempre, en dosis bajas durante meses, para prevenir crisis. No trata una crisis en curso.' },
    { icono: 'Syringe', termino: 'Biológicos', definicion: 'Anticuerpos inyectables que bloquean una señal precisa. Dupilumab bloquea las interleucinas 4 y 13. Mepolizumab, la 5 [1].' },
    { icono: 'Activity', termino: 'QT corregido', definicion: 'Lo que tarda el corazón en recargarse entre latidos, medido en el electrocardiograma. Si se alarga demasiado puede aparecer una arritmia grave.' },
  ],
  mapa: {
    centro: 'Crisis a pesar de la triple',
    ramas: [
      { titulo: 'Primero', icono: 'Eye', nodos: ['Técnica y adherencia', 'Tabaco', 'Otras causas'] },
      { titulo: 'Roflumilast', icono: 'Pill', nodos: ['Obstrucción grave con flema', 'Vigilar peso', 'Vigilar sueño y ánimo'] },
      { titulo: 'Azitromicina', icono: 'Bug', nodos: ['Mejor si ya no fuma', 'Audición y QT', 'Resistencia'] },
      { titulo: 'Dupilumab', icono: 'Syringe', nodos: ['300 eosinófilos o más', 'Con bronquitis crónica', 'Cada dos semanas'] },
      { titulo: 'Mepolizumab', icono: 'Syringe', nodos: ['300 eosinófilos o más', 'Con o sin bronquitis', 'Cada cuatro semanas'] },
      { titulo: 'Lo que falta', icono: 'Search', nodos: ['Comparaciones directas', 'Costo y acceso'] },
    ],
  },
  secciones: [
    {
      titulo: 'Antes de tocar otra perilla',
      parrafos: [
        'Piensa en una consola de radio. Si el sonido sale mal, lo primero no es mover los controles finos. Es mirar si el micrófono está conectado.',
        'Con la triple terapia pasa igual. Antes de sumar un medicamento caro o riesgoso se comprueba que el inhalador llega al pulmón, que se usa a diario y que la persona no sigue fumando. GOLD recuerda que buena parte de los fracasos aparentes son errores de técnica o dosis que no se aplicaron [2].',
        'Después se confirma que las crisis fueron crisis. Una falla del corazón o un coágulo en el pulmón pueden disfrazarse de EPOC. Ningún medicamento de esta clase los corrige.',
        'Solo entonces se abre la consola. Y se descubre que cada perilla mueve algo distinto: la inflamación que trae flema, las bacterias que viven en el bronquio o la inflamación de los eosinófilos.',
      ],
    },
    {
      titulo: 'Roflumilast: menos crisis, menos kilos',
      parrafos: [
        'El roflumilast se toma por boca, una vez al día. No abre el bronquio de inmediato, así que nadie debe esperarlo como alivio. Actúa sobre las células que sostienen la inflamación y la flema.',
        'Se estudió en un perfil estrecho: obstrucción grave, bronquitis crónica y al menos dos crisis en el año. En el ensayo REACT, esas personas ya usaban corticoide con LABA, y podían usar también tiotropio. Con roflumilast tuvieron un 13 % menos de crisis. El resultado quedó al borde de lo que se considera concluyente [3].',
        'La revisión más amplia, con decenas de ensayos, apunta al mismo lado. Hay menos personas con crisis, una mejora pequeña de la función y ningún efecto sobre la mortalidad [4]. Ayuda, pero poco.',
        'El costo se paga pronto. De cada quince personas tratadas, una tiene diarrea que no habría tenido. También hay náuseas, pérdida de peso, insomnio y ánimo bajo. Los efectos psiquiátricos fueron cerca del doble que con placebo [4].',
        'Por eso la primera entrega necesita una balanza. Pesa a la persona ese día y en cada retiro. Pregunta cómo duerme y cómo está de ánimo, con esas palabras. En alguien delgado o con depresión, el roflumilast suele ser mala idea.',
      ],
    },
    {
      titulo: 'Azitromicina: el antibiótico que no se toma por infección',
      parrafos: [
        'Usar un antibiótico durante un año suena a error. Aquí tiene una razón: además de frenar bacterias, los macrólidos moderan la inflamación. En un ensayo con 1142 personas, 250 miligramos al día bajaron las crisis de 1,83 a 1,48 por año [5].',
        'Pero la perilla no funciona en todas las consolas. Un análisis de ese mismo ensayo no encontró ningún beneficio en quienes seguían fumando. Les fue mejor a los mayores y a los que tenían una obstrucción menos avanzada [6].',
        'Hay cuatro cosas que revisar antes. La audición, porque un 25 % perdió algo de oído con azitromicina, contra un 20 % con placebo [5]. El corazón, con un electrocardiograma y la lista completa de medicamentos, porque puede alargar el QT.',
        'La tercera son las micobacterias, parientes de la tuberculosis que a veces viven en pulmones dañados. Si están y se da azitromicina sola, se vuelven resistentes. La cuarta es la resistencia de las demás bacterias: todos los estudios que la midieron la encontraron [7].',
        'Fíjate en un detalle del ensayo. No dejaron entrar a quien oía mal, tenía el pulso acelerado o riesgo de QT largo [5]. Es decir, sus buenos resultados son de gente ya filtrada. Si tu paciente no habría podido entrar, no le puedes prometer lo mismo.',
        '¿Y por cuánto tiempo? El ensayo duró un año. Más allá de ese plazo sabemos poco, así que nadie debería quedarse con la azitromicina por costumbre. Cada pocos meses se pregunta si hubo menos crisis, si oye igual y si cambió algún medicamento del corazón. Si no hubo beneficio, el médico la retira.',
      ],
    },
    {
      titulo: 'Dos biológicos para la EPOC con muchos eosinófilos',
      parrafos: [
        'En algunas personas con EPOC la inflamación se parece un poco a la del asma. Tienen muchos eosinófilos en sangre. Para ellas se probaron anticuerpos que ya se usaban en el asma grave.',
        'Dupilumab se inyecta bajo la piel cada dos semanas. Sus dos ensayos admitieron a personas con triple terapia, bronquitis crónica y 300 eosinófilos o más. Las crisis bajaron un 30 % en uno y un 34 % en el otro [8,9]. La función pulmonar también mejoró, unos 80 mililitros más que con placebo a las doce semanas.',
        'Mepolizumab se inyecta cada cuatro semanas. En su ensayo más reciente, las crisis pasaron de 1,01 a 0,80 por año, un 21 % menos. No mejoró de forma demostrable los síntomas ni la calidad de vida [10].',
        'Su historia fue más accidentada. En dos ensayos anteriores se admitían personas con 150 eosinófilos. Uno dio positivo por poco. El otro no alcanzó la significación después de los ajustes [11]. Por eso hoy se exige más.',
        'GOLD 2026 incluye los dos, siempre encima de la triple y con 300 eosinófilos o más. Dupilumab, para quien además tiene bronquitis crónica. Mepolizumab, con ella o sin ella [1].',
      ],
    },
    {
      titulo: 'Escoger sin inventar una carrera',
      parrafos: [
        'La pregunta natural es cuál es mejor. La respuesta honesta es que no se sabe. No hay un ensayo que enfrente a los dos biológicos [1]. Comparar el 34 % de uno con el 21 % del otro es comparar emisoras con distintos oyentes.',
        'Con las dos tabletas pasa lo mismo, aunque ya hay un ensayo en marcha. Se llama RELIANCE y compara roflumilast con azitromicina en la práctica diaria. Su diseño se publicó en 2026 [12]. Al cierre de esta clase no encontramos los resultados.',
        'Mientras tanto se escoge por descarte. Miras qué busca cada medicamento, y luego qué daño no puede permitirse esta persona. Lo segundo suele decidir.',
        'Queda el acceso. Los biológicos cuestan mucho y su relación entre costo y beneficio se discute [1]. No pudimos comprobar si en Colombia tienen aprobada la indicación de EPOC ni cómo se cubren. Antes de hablarle a un paciente de ellos, consulta el registro sanitario vigente y la ruta de su asegurador. Crear una esperanza que no se puede formular también hace daño.',
      ],
    },
    {
      titulo: 'La perilla de Tarazona',
      parrafos: [
        'Ya sabes escuchar esta consola. Tarazona usa bien la triple y no fuma. Tiene bronquitis crónica, obstrucción grave y tres crisis. Por ese lado, las cuatro puertas parecen abiertas.',
        'Ahora mira lo que no puede perder. El oído que le queda: la azitromicina arriesga justo eso. El peso y el sueño: el roflumilast los golpea. Quedan sus eosinófilos, 340 y 390 en fase estable. Encaja en el perfil de los dos biológicos, y la bronquitis crónica lo acerca al que se estudió en gente como él.',
        'Tú no decides nada de esto. Lo que haces es armar una página para el neumólogo: técnica comprobada, retiros completos, fechas de las tres crisis, dos conteos de eosinófilos, peso, sueño, audífono y lista de medicamentos [2]. Con esa hoja, la consulta de quince minutos alcanza.',
        'A Tarazona le dices la verdad. Que sí hay opciones, que la pastilla del conocido no era la suya y que el trámite puede tardar. Te contesta con la voz de antes: «Mejor un minuto de silencio que una hora de ruido».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Las cuatro opciones, una al lado de la otra',
      alt: 'Tabla de roflumilast, azitromicina, dupilumab y mepolizumab con la persona en que se estudiaron, el resultado, el daño y la revisión previa.',
      columnas: ['Medicamento', 'En quién se estudió', 'Qué logró', 'Qué daño buscar', 'Qué revisar antes'],
      filas: [
        ['Roflumilast, tableta diaria', 'Obstrucción grave, bronquitis crónica y dos crisis o más', '13 % menos crisis, al límite de lo concluyente [3]', 'Diarrea, pérdida de peso, insomnio, ánimo bajo', 'Peso, sueño, antecedente de depresión'],
        ['Azitromicina, 250 mg al día', 'Crisis en el año u oxígeno en casa, sin sordera ni riesgo de QT largo', 'De 1,83 a 1,48 crisis por año [5]', 'Pérdida de audición, arritmia, resistencia', 'Audición, electrocardiograma, micobacterias, tabaco'],
        ['Dupilumab, cada 2 semanas', 'Triple, bronquitis crónica y 300 eosinófilos o más', '30 % y 34 % menos crisis; mejor función [8,9]', 'Efectos graves parecidos a los del placebo en los ensayos', 'Dos conteos de eosinófilos, bronquitis crónica'],
        ['Mepolizumab, cada 4 semanas', 'Triple y 300 eosinófilos o más', '21 % menos crisis; sin cambio claro en síntomas [10]', 'Similar al placebo en los ensayos', 'Dos conteos de eosinófilos'],
      ],
      nota: 'Las cifras no se comparan entre filas: vienen de ensayos con personas distintas.',
      fuente: 'Ensayos citados en cada fila.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Lo que costó cada tableta en su ensayo',
      alt: 'Cuatro barras en porcentaje: abandono por efectos adversos, 11 con roflumilast y 5 con placebo; pérdida de audición, 25 con azitromicina y 20 con placebo.',
      eje: 'Personas de cada cien',
      barras: [
        { etiqueta: 'Dejó roflumilast por efectos adversos', valor: 11, rotulo: '11 %', tono: 'alto' },
        { etiqueta: 'Dejó el placebo por efectos adversos', valor: 5, rotulo: '5 %', tono: 'normal' },
        { etiqueta: 'Perdió audición con azitromicina', valor: 25, rotulo: '25 %', tono: 'alto' },
        { etiqueta: 'Perdió audición con placebo', valor: 20, rotulo: '20 %', tono: 'normal' },
      ],
      nota: 'Son dos ensayos. Compara cada medicamento solo con su placebo. Una parte de la pérdida de audición es propia de la edad.',
      fuente: 'REACT, 2015, y Albert y otros, 2011 [3,5].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Qué perilla encaja con esta persona?',
      alt: 'Árbol de tres preguntas: si la triple se usa bien, si hay 300 eosinófilos o más, y qué daño no puede permitirse la persona.',
      preguntas: [
        { pregunta: '¿Usa bien la triple terapia, no fuma y las crisis están confirmadas?', respuestas: [
          { cuando: 'No', hacer: 'Se corrige eso primero.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Se miran los eosinófilos en fase estable.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Tiene 300 eosinófilos o más, en al menos dos mediciones?', respuestas: [
          { cuando: 'Sí', hacer: 'El especialista valora un biológico. Con bronquitis crónica caben los dos; sin ella, mepolizumab.', tono: 'normal' },
          { cuando: 'No', hacer: 'Se piensa en roflumilast o azitromicina.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Qué daño no se puede permitir?', respuestas: [
          { cuando: 'Bajar de peso, dormir peor o recaer en una depresión', hacer: 'Se evita el roflumilast.', tono: 'alto' },
          { cuando: 'Perder audición, o tiene riesgo de QT largo', hacer: 'Se evita la azitromicina.', tono: 'alto' },
          { cuando: 'Todavía fuma', hacer: 'La azitromicina no mostró beneficio. Se insiste en dejar de fumar.', tono: 'alerta' },
        ] },
      ],
      nota: 'Tener eosinófilos altos no excluye las tabletas. Elaboración propia para ordenar la conversación con el especialista [1,6].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Zumbido, desmayo o palpitaciones',
      texto: 'Quien toma azitromicina por meses debe consultar el mismo día si aparece un zumbido, oye menos, se desmaya o siente palpitaciones. No se espera al siguiente retiro.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer retira roflumilast por tercera vez. ¿Qué dato no puede faltar en esa visita?',
      opciones: [
        { texto: 'La presión arterial de ese día, tomada en los dos brazos.', correcta: false, retro: 'Es buena costumbre, pero no es lo que este medicamento suele dañar.' },
        { texto: 'El peso de ese día, comparado con el de la primera entrega.', correcta: true, retro: 'La pérdida de peso es frecuente y se nota tarde si nadie la mide. Aprovecha y pregunta por sueño y ánimo.' },
        { texto: 'La glucemia en ayunas del último mes, si se la tomaron.', correcta: false, retro: 'No es el efecto característico del roflumilast.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un señor que fuma diez cigarrillos al día pregunta por la azitromicina para prevenir crisis. ¿Qué le aporta más?',
      opciones: [
        { texto: 'Explicarle que a los fumadores activos no les redujo las crisis.', correcta: true, retro: 'Es un argumento nuevo para hablar de dejar de fumar, y le evita un riesgo sin beneficio demostrado.' },
        { texto: 'Decirle que funciona igual, pero que debe tomarla con comida.', correcta: false, retro: 'En fumadores activos no se vio reducción de las crisis.' },
        { texto: 'Sugerirle que la use solo los días en que tenga más flema.', correcta: false, retro: 'Eso no es prevención, y favorece la resistencia.' },
      ],
    },
    {
      despuesDe: 5, objetivo: [4, 5],
      pregunta: 'Un colega afirma: «Dupilumab es mejor que mepolizumab, porque baja un 34 % las crisis y el otro solo un 21 %». ¿Qué le falta?',
      opciones: [
        { texto: 'Sumar los dos porcentajes de dupilumab para que la cuenta sea justa.', correcta: false, retro: 'Los porcentajes de dos ensayos no se suman.' },
        { texto: 'Nada: las dos cifras son reales y salen de ensayos publicados.', correcta: false, retro: 'Las cifras son reales. La comparación, no: participaron personas distintas.' },
        { texto: 'Un ensayo que los compare entre sí, y todavía no existe.', correcta: true, retro: 'Hasta que lo haya, se escoge por el perfil de la persona y por el acceso.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Busca con qué se cruza la azitromicina', texto: 'Abre su ficha y anota qué medicamentos alargan el QT. Compáralos con los que usa un paciente tuyo.', boton: 'Ver azitromicina', ruta: '/vademecum/azitromicina' },
    { titulo: 'Mide lo que llevas de la unidad', texto: 'El examen de asma y EPOC mezcla lo inicial y lo avanzado. Marca las preguntas que fallaste y vuelve a su sección.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asma-y-epoc' },
  ],
  ejemploResuelto: {
    titulo: '¿Cuántas personas para evitar una crisis?',
    enunciado: 'Quieres explicar el beneficio de la azitromicina sin exagerar. En el ensayo hubo 1,83 crisis por persona al año con placebo y 1,48 con azitromicina. La pérdida de audición fue de 20 % y 25 % [5].',
    pasos: [
      { titulo: 'Calcula lo que se evita', accion: '1,83 menos 1,48 son 0,35 crisis menos por persona al año.', porque: 'La diferencia absoluta dice más que un porcentaje suelto.' },
      { titulo: 'Conviértelo en personas', accion: '1 dividido entre 0,35 da casi 3. Hay que tratar a tres personas un año para evitar una crisis.', porque: 'Sirve para contarlo en voz alta. Alguien puede evitar dos crisis y otro ninguna.' },
      { titulo: 'Haz lo mismo con el daño', accion: '25 menos 20 son 5 personas más de cada cien con pérdida de audición. Es una de cada veinte.', porque: 'Beneficio y daño se cuentan con la misma regla.' },
      { titulo: 'Aterrízalo', accion: 'Para alguien con buen oído y tres crisis al año, el cambio puede valer. Para Tarazona, no.', porque: 'El mismo número pesa distinto según lo que cada quien puede perder.' },
    ],
    conclusion: 'Un beneficio medible no es una orden de formular. Es el comienzo de una conversación con la persona y su médico.',
  },
  practica: {
    titulo: 'La cocinera de los eosinófilos bajos',
    objetivo: [1, 5],
    enunciado: 'Murillo cocina para una obra en Yopal. Tiene sesenta y dos años y dejó de fumar hace nueve. Usa bien la triple. Tuvo tres crisis en el año, todas con flema purulenta. Sus eosinófilos: 90 y 110. Pesa ochenta y un kilos y duerme bien. Oye bien. Toma citalopram desde hace un año por una depresión, hoy controlada. No le han hecho electrocardiograma.',
    preguntas: [
      '¿Tiene sentido un biológico?',
      '¿Qué te frena con el roflumilast?',
      '¿Qué hay que averiguar antes de la azitromicina?',
      '¿Qué le mandas a su médico?',
    ],
    pistas: [
      'Mira el corte de eosinófilos de los dos biológicos.',
      'Hay un antecedente que pesa aunque esté controlado.',
      'El citalopram y la azitromicina coinciden en un mismo efecto sobre el corazón.',
    ],
    solucion: [
      'No. Sus dos conteos están muy por debajo de 300, que es lo que pide GOLD 2026 [1].',
      'La depresión. El peso y el sueño están bien, pero el roflumilast se asoció con más efectos psiquiátricos [4]. No está prohibido en su caso; lo tiene que valorar el médico con ella.',
      'El electrocardiograma, porque el citalopram también puede alargar el QT. Además, una audiometría y descartar micobacterias en la flema.',
      'Una nota con las tres crisis y sus fechas, los eosinófilos, la técnica comprobada y la pregunta concreta: si se piensa en azitromicina, ¿se puede pedir antes un electrocardiograma por el citalopram?',
    ],
  },
  caso: {
    titulo: '«No le veo gracia a nada»',
    objetivo: 2,
    contexto: 'Una mujer de sesenta y seis años empezó roflumilast hace siete semanas. Bajó cinco kilos. Se despierta a las tres de la mañana y no vuelve a dormir. Mientras paga, dice en voz baja: «Será la edad, pero ya no le veo gracia a nada». Este mes no ha tenido crisis.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'La felicitas porque no ha tenido crisis y le recomiendas comer más por la noche.', correcta: false, retro: 'Perdió peso, sueño y ánimo al mismo tiempo, tras empezar un medicamento que hace justo eso.' },
      { texto: 'Le sugieres tomar la tableta día de por medio hasta la próxima cita de control.', correcta: false, retro: 'Es un cambio de dosis por tu cuenta, y deja sin atender lo más grave: cómo se siente.' },
      { texto: 'Le preguntas en privado si ha pensado en hacerse daño y llamas al médico hoy.', correcta: true, retro: 'Correcto. Preguntarlo no siembra la idea. Si dice que sí, no la dejes sola: hay que activar urgencias. El médico decide si suspende el roflumilast.' },
    ],
  },
  errores: [
    { error: 'Ofrecer un cuarto medicamento sin mirar cómo se usa la triple.', correccion: 'Primero técnica, adherencia y tabaco. Una parte de los fracasos se resuelve ahí [2].' },
    { error: 'Tomar la azitromicina preventiva para tratar una crisis.', correccion: 'Son usos distintos. La crisis se valora aparte, con sus propios criterios.' },
    { error: 'Usar 150 eosinófilos como corte para mepolizumab en la EPOC.', correccion: 'Ese fue el corte de los primeros ensayos. GOLD 2026 pide 300 o más [1].' },
    { error: 'Prometer que el biológico quitará el ahogo.', correccion: 'Se dan para prevenir crisis. Con mepolizumab no se demostró mejoría de los síntomas [10].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué se comprueba antes de agregar algo a la triple terapia?', respuesta: 'Que se usa bien y a diario, que la persona no fuma y que las crisis fueron realmente de EPOC.' },
    { objetivo: 2, pregunta: '¿A quién se estudió con roflumilast?', respuesta: 'A personas con obstrucción grave, bronquitis crónica y al menos dos crisis en el año.' },
    { objetivo: 2, pregunta: '¿Qué tres cosas preguntas en cada retiro de roflumilast?', respuesta: 'Peso, sueño y ánimo. Además, si tiene diarrea.' },
    { objetivo: 3, pregunta: '¿Qué se revisa antes de una azitromicina de largo plazo?', respuesta: 'Audición, electrocardiograma y medicamentos que alargan el QT, micobacterias en la flema y si todavía fuma.' },
    { objetivo: 4, pregunta: '¿Qué comparten y qué separa a dupilumab y mepolizumab?', respuesta: 'Los dos van sobre la triple y piden 300 eosinófilos o más. Dupilumab bloquea las interleucinas 4 y 13 y se reserva para bronquitis crónica. Mepolizumab bloquea la 5 y no exige bronquitis.' },
    { objetivo: 5, pregunta: '¿Por qué no se puede decir cuál de los cuatro es mejor?', respuesta: 'Porque faltan ensayos que los comparen entre sí. Se escoge por el perfil, por el daño que la persona no puede permitirse y por el acceso.' },
  ],
  resumen: [
    'Estos medicamentos son para quien se exacerba con la triple bien usada, no para quien no la usa.',
    'Roflumilast: obstrucción grave con flema. Se vigilan peso, sueño y ánimo.',
    'Azitromicina: mejor en quien ya no fuma. Se cuidan el oído, el corazón y las resistencias.',
    'Dupilumab y mepolizumab: 300 eosinófilos o más. El primero, además, con bronquitis crónica.',
    'No hay una carrera ganada. Se escoge por la persona, y el acceso se consulta antes de prometer.',
  ],
  referencias: [CAZZOLA, AGUSTI, REACT, PDE4, AZITRO, HAN, PROFILAXIS, BOREAS, NOTUS, MATINEE, METREX, RELIANCE],
  keywords: ['roflumilast', 'azitromicina en EPOC', 'dupilumab', 'mepolizumab', 'biológicos en EPOC', 'exacerbaciones a pesar de triple terapia'],
};
