/**
 * Unidad 1, clase 3. Qué valora el médico de una visita: información, tiempo
 * y confianza.
 *
 * Artículos leídos en el texto completo de PMC: Hailu y otros, 2021, con sus
 * tablas 2 a 5 y su figura 1; Gameiro y otros, 2024, con su tabla 1; Saito y
 * otros, 2018, con su figura 1; R B y Mangalasserri, 2026; Fickweiler y otros,
 * 2017. Criterios éticos de la OMS de 1988, párrafos 17 a 20, leídos en IRIS.
 *
 * Cárdenas y la pediatra son ficticias.
 */
import { HAILU, OMS1988, RB, GAMEIRO, SAITO, FICKWEILER } from './fuentes.mjs';

export default {
  titulo: 'Qué valora el médico de una visita: información, tiempo y confianza',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la tercera clase del Curso de Visita Médica y Comunicación Basada en Evidencia. Ya viste que la visita influye. Ahora vas a ver la visita desde el otro lado del escritorio. Vas a escuchar a médicos y estudiantes de tres países sobre lo que les sirve y lo que les sobra. Y vas a salir con una forma de preparar una visita corta que el médico agradezca.',
  },
  objetivo: 'Al terminar vas a poder preparar una visita breve que responda a lo que el médico valora: información útil, respeto por su tiempo y confianza.',
  gancho: {
    titulo: 'Tres minutos entre dos pacientes',
    texto: 'Cárdenas es visitadora en Bogotá. Preparó veinte diapositivas sobre un nuevo jarabe para niños. La pediatra la recibe entre dos pacientes y le da tres minutos. Antes de la segunda diapositiva, la interrumpe: «¿Lo consigo en las droguerías del barrio? ¿Cuánto cuesta? ¿Qué estudios hay en niños?». Cárdenas tenía las respuestas en la diapositiva diecisiete. ¿Qué falló?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/empleo.webp', ancho: 1920, alto: 815,
      alt: 'Una profesional sentada junto a un escritorio con un computador portátil sostiene una carpeta de cuero.',
      pie: 'Una buena visita se gana antes de entrar al consultorio: en la preparación de lo que el médico necesita saber.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/influencia-percibida-de-la-mezcla-de-mercadeo.webp', ancho: 709, alto: 442,
      credito: { fuente: 'Hailu AD, Workneh BD, Kahissay MH. BMC Public Health. 2021;21:65, figura 1', url: 'https://doi.org/10.1186/s12889-020-10063-2', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de barras con cuatro pares de barras: promoción, producto, distribución y precio. En todos, la barra de médicos influidos supera a la de no influidos.',
      pie: 'En Dessie, Etiopía, el 61 % de los médicos dijo que la promoción influía en su prescripción. El precio, el producto y la disponibilidad también pesaron en más de la mitad [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/actitudes-de-estudiantes-de-medicina-hacia-la-industria.webp', ancho: 778, alto: 501,
      credito: { fuente: 'Saito S, Maeno T, Miyata Y, et al. BMC Med Educ. 2018;18:286, figura 1', url: 'https://doi.org/10.1186/s12909-018-1394-9', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de barras apiladas con el grado de acuerdo de estudiantes de medicina de Japón sobre la utilidad, el sesgo y la influencia de la información y los regalos de la industria.',
      pie: 'Los estudiantes de medicina de Japón esperan que la información de los representantes les sea útil. Pocos la consideran sesgada y la mayoría responde con neutralidad [5].',
    },
  ],
  activacion: [
    { pregunta: 'Si fueras médico y tuvieras diez minutos por paciente, ¿qué le pedirías a un visitador?', respuesta: 'Probablemente lo mismo que la pediatra: datos prácticos y evidencia, sin rodeos. La investigación lo confirma.' },
    { pregunta: '¿Qué crees que pesa más para un médico al formular: un regalo o saber que el medicamento se consigue?', respuesta: 'En un estudio con 136 médicos, la disponibilidad pesó bastante más que los regalos.' },
  ],
  objetivos: [
    'Identificar qué aspectos de un medicamento y de la visita pesan más para los médicos.',
    'Explicar cómo la falta de tiempo cambia lo que el médico necesita de la visita.',
    'Reconocer qué construye y qué destruye la confianza en quien visita.',
    'Preparar una visita breve con información completa y práctica.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Mezcla de mercadeo', definicion: 'Conjunto de decisiones sobre producto, precio, distribución y promoción que una empresa usa para influir en la prescripción [1].' },
    { icono: 'FileText', termino: 'Ficha científica aprobada', definicion: 'Documento con la información técnica autorizada del producto que el visitador debe poner a disposición en cada visita [2].' },
    { icono: 'Clock', termino: 'Resumen ejecutivo', definicion: 'Información clínica breve y ya procesada que el visitador entrega a un médico con poco tiempo para evaluar la evidencia por sí mismo [3].' },
    { icono: 'Eye', termino: 'Encuadre cognitivo', definicion: 'Forma de presentar la información que orienta su interpretación sin cambiar los datos [3].' },
  ],
  mapa: {
    centro: 'Lo que el médico valora',
    ramas: [
      { titulo: 'Información útil', icono: 'FileText', nodos: ['Disponibilidad', 'Precio frente a eficacia', 'Evidencia'] },
      { titulo: 'Tiempo', icono: 'Clock', nodos: ['Consultas cortas', 'Resúmenes fieles', 'Canales digitales'] },
      { titulo: 'Confianza', icono: 'ShieldCheck', nodos: ['Información completa', 'Riesgos claros', 'Sin incentivos'] },
      { titulo: 'Lo que la destruye', icono: 'XCircle', nodos: ['Regalos', 'Encuadres engañosos', 'Datos a medias'] },
      { titulo: 'La visita breve', icono: 'Route', nodos: ['Un mensaje clave', 'Respuestas prácticas', 'Ficha aprobada'] },
    ],
  },
  secciones: [
    {
      titulo: 'Escuchar a los médicos',
      parrafos: [
        'Para saber qué valora un médico, lo más sencillo es preguntarle. Tres estudios lo hicieron en países muy distintos. Ninguno es de Colombia, pero juntos dibujan un patrón útil.',
        'En Dessie, Etiopía, se encuestó a 136 médicos de hospitales públicos y privados, con una tasa de respuesta del 97 % [1]. Además, catorce médicos con mucha experiencia dieron entrevistas a profundidad [1]. Diez de ellos dijeron que recibir información de los visitadores y conocer las plantas de fabricación influía de forma positiva en su prescripción [1]. Un internista contó que fue dos veces a una planta y que eso aumentó lo que formulaba [1]. Una experiencia agradable también influye, aunque no aporte un dato clínico. En Brasil, un estudio nacional preguntó a 4601 médicos recién graduados [4]. En Japón, respondieron 6771 estudiantes de medicina de cuarenta facultades [5]. Fue la mitad de las ochenta facultades del país, con una tasa de respuesta del 74 % [5].',
        'Ten presente un límite. Estos estudios miden percepciones y opiniones, no conductas. Lo que un médico dice valorar no siempre coincide con lo que hace al formular. Ya viste en la clase anterior que casi nadie se siente influido [6].',
      ],
    },
    {
      titulo: 'Información útil: lo que más pesa',
      parrafos: [
        'En Etiopía, los médicos calificaron de 1 a 5 cuánto influía cada factor en su prescripción. El más alto fue la disponibilidad del medicamento, con 4,26 [1]. Le siguieron la relación entre precio y eficacia, con 4,13, y la calidad del medicamento, con 4,12 [1].',
        'La evidencia de eficacia entregada por la empresa obtuvo 4,01. La información del visitador, 3,85 [1]. Los regalos quedaron casi al final, con 3,09 [1]. Lo práctico y lo científico pesaron más que lo que se regala.',
        'También pesó la logística. Que el medicamento esté en el listado del hospital obtuvo 3,79 y la entrega rápida, 3,66 [1]. Conocer el precio real del producto obtuvo 3,87 [1]. Para el médico, formular un medicamento que el paciente no puede conseguir o pagar es formular en vano.',
        'Las entrevistas lo dicen con palabras. Un ginecólogo explicó que no formula un medicamento si no se consigue fuera de la farmacia del hospital, para no hacer andar al paciente por la ciudad [1]. Un médico general dijo que conocer el precio le da tranquilidad para formular desde el principio [1].',
        'Un pediatra valoró una combinación que facilita la administración en niños y reduce la carga del tratamiento [1]. Ahí está la respuesta para Cárdenas. Las preguntas de la pediatra no eran una interrupción. Eran lo que más le importaba.',
      ],
    },
    {
      titulo: 'El tiempo: la moneda de la visita',
      parrafos: [
        'En los entornos clínicos de mucho ritmo, la consulta suele durar en promedio menos de diez minutos [3]. En los entornos de alto volumen de la India, el promedio está entre 2 y 2,2 minutos [3]. Con ese ritmo, el médico casi no puede evaluar la evidencia por su cuenta.',
        'Por eso el visitador funciona como fuente de información breve y ya procesada. La revisión de 2026 lo llama un «resumen ejecutivo» [3]. Las altas cargas de pacientes aumentan la dependencia de esa información externa [3].',
        'Esa dependencia es una responsabilidad. Si el resumen omite un riesgo, el médico no tiene tiempo de descubrirlo. Por eso la OMS pide que el visitador ponga a disposición información completa y sin sesgo de cada producto [2].',
        'El canal también importa. La visita digital mejora el acceso y la frecuencia del contacto [3]. Y la conversación con contenido científico genera más respuesta en la atención especializada [3]. No todos los médicos necesitan lo mismo ni por el mismo medio. En Etiopía, la especialidad y el lugar de trabajo cambiaron la influencia percibida. La edad, el sexo y los años de experiencia no la cambiaron [1].',
      ],
    },
    {
      titulo: 'Confianza: lo que la construye',
      parrafos: [
        'Los futuros médicos llegan con expectativas altas. En Japón, el 73 % de los estudiantes en fase clínica cree que la información de los representantes le será útil [5]. Solo el 30 % la considera sesgada y el 58 % responde con neutralidad [5]. Más del 98 % de esos estudiantes ya había aceptado un regalo pequeño, como papelería, un folleto o un almuerzo [5]. Y el 71 % creía que asistir a un almuerzo patrocinado no influye en la práctica clínica [5]. Solo 13 de las 40 facultades enseñaban de forma explícita sobre promoción de medicamentos [5]. Muchos médicos llegan a su primera visita sin herramientas para evaluarla.',
        'Esa neutralidad es una oportunidad y un riesgo. La confianza no está ganada ni perdida. Se construye en cada visita con información que resista la verificación.',
        'La OMS describe lo que la construye. El visitador debe tener formación suficiente e integridad para informar con exactitud [2]. Y la OMS considera saludable que los visitadores reciban la opinión de los profesionales y del público, sobre todo en lo que toca a los riesgos [2]. Hablar de los riesgos no resta. Suma credibilidad.',
        'La revisión de 2026 cierra con la misma idea: la visita debe mantener su credibilidad y alinearse con la práctica basada en evidencia para seguir siendo eficaz [3].',
      ],
    },
    {
      titulo: 'Lo que destruye la confianza',
      parrafos: [
        'En Brasil, los médicos nuevos están divididos. El 42,6 % cree que la visita influye en la prescripción y el 44,2 % cree que no [4]. Pero en algo coinciden: cerca del 73 % piensa que se debe prohibir ligar la prescripción a beneficios materiales [4].',
        'El 64,7 % rechaza que la industria financie fiestas para estudiantes y residentes [4]. En cambio, el 61,8 % acepta que financie congresos y educación continua [4]. La línea que trazan es clara: lo que aporta conocimiento se tolera, lo que compra simpatía no. Las opiniones tampoco son iguales en todos. Los egresados de facultades públicas creen más a menudo que la visita influye que los de facultades privadas: 51,5 % frente a 39,5 % [4].',
        'La OMS lo dice sin rodeos. Los visitadores no deben ofrecer incentivos a quienes prescriben o dispensan, y estos no deben pedirlos [2]. Las muestras gratuitas se entregan en cantidades modestas y, en general, cuando el médico las pide [2].',
        'Hay una forma más sutil de perder la confianza: el encuadre. Incluso los oncólogos son susceptibles al encuadre cognitivo de los materiales promocionales, y ese efecto persiste pese a las advertencias regulatorias [3]. Un dato real presentado con un encuadre engañoso termina descubriéndose. Y cuando se descubre, el médico desconfía de todo lo demás.',
      ],
    },
    {
      titulo: 'Una visita breve que el médico agradezca',
      parrafos: [
        'Vuelve Cárdenas. Con lo que viste, su visita de tres minutos cambia de orden. Empieza por un solo mensaje clave con su evidencia. Luego responde lo práctico: disponibilidad, precio y forma de administración, que es lo que más pesa [1].',
        'Después menciona los riesgos y las contraindicaciones principales, sin esperar a que se los pregunten. Deja la ficha científica aprobada, como pide la OMS [2]. Y ofrece ampliar la información por el canal que la pediatra prefiera, presencial o digital [3].',
        'Hay un dato más para Cárdenas. Los médicos con mejores conocimientos y actitudes tienen menos interacciones con representantes [6]. Es razonable pensar que el médico mejor informado es también el más exigente. Prepararse para él es prepararse para todos.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Qué influye en la prescripción según 136 médicos de Dessie',
      alt: 'Siete barras con puntajes promedio de 1 a 5. Disponibilidad 4,26; precio frente a eficacia 4,13; calidad 4,12; evidencia de eficacia 4,01; información del visitador 3,85; visitas frecuentes 3,64; regalos 3,09.',
      eje: 'Puntaje promedio de influencia, de 1 a 5',
      barras: [
        { etiqueta: 'Disponibilidad del medicamento', valor: 4.26, rotulo: '4,26', tono: 'bien' },
        { etiqueta: 'Precio frente a eficacia', valor: 4.13, rotulo: '4,13', tono: 'bien' },
        { etiqueta: 'Calidad del medicamento', valor: 4.12, rotulo: '4,12', tono: 'bien' },
        { etiqueta: 'Evidencia de eficacia', valor: 4.01, rotulo: '4,01', tono: 'bien' },
        { etiqueta: 'Información del visitador', valor: 3.85, rotulo: '3,85', tono: 'normal' },
        { etiqueta: 'Visitas frecuentes', valor: 3.64, rotulo: '3,64', tono: 'normal' },
        { etiqueta: 'Regalos de la empresa', valor: 3.09, rotulo: '3,09', tono: 'alerta' },
      ],
      nota: 'Encuesta a médicos de hospitales públicos y privados de una ciudad de Etiopía. Mide la influencia que los médicos perciben, no su conducta.',
      fuente: 'Hailu y otros, 2021, tablas 2 a 5 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'El tiempo del médico es la moneda de la visita',
      texto: 'Cada minuto que pides debe devolver información que el médico no podría conseguir tan rápido por su cuenta. Y esa información tiene que ser completa.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Lo que opinan 4601 médicos recién graduados en Brasil',
      alt: 'Tabla con cuatro afirmaciones sobre la relación con la industria y el porcentaje de médicos de acuerdo y en desacuerdo con cada una.',
      columnas: ['Afirmación', 'De acuerdo', 'En desacuerdo'],
      filas: [
        ['La industria puede financiar congresos y educación continua', '61,8 %', '21,5 %'],
        ['El médico puede recibir regalos pequeños y viajes a congresos', '48,4 %', '32 %'],
        ['La visita del representante influye en la prescripción', '42,6 %', '44,2 %'],
        ['Es correcto que la industria financie fiestas para estudiantes', '16,2 %', '64,7 %'],
      ],
      fuente: 'Gameiro y otros, 2024, tabla 1 [4]. El resto de cada fila prefirió no responder.',
    },
    {
      tipo: 'esquema', despuesDe: 6, titulo: 'Cuatro cosas que construyen confianza en una visita',
      alt: 'Esquema con cuatro elementos que construyen la confianza del médico en el visitador y el resultado común.',
      nodos: [
        { icono: 'FileText', titulo: 'Información completa', efecto: 'En cada visita', texto: 'Ficha aprobada y datos sin sesgo de cada producto [2].', tono: 'bien' },
        { icono: 'AlertTriangle', titulo: 'Riesgos claros', efecto: 'Sin esperar la pregunta', texto: 'La opinión de los profesionales sobre los riesgos es saludable [2].', tono: 'alerta' },
        { icono: 'Package', titulo: 'Datos prácticos', efecto: 'Lo que más pesa', texto: 'Disponibilidad, precio y forma de administración [1].', tono: 'normal' },
        { icono: 'Lock', titulo: 'Sin incentivos', efecto: 'Ni ofrecerlos ni aceptarlos', texto: 'Ni regalos para formular ni muestras sin pedido [2].', tono: 'alto' },
      ],
      resultado: 'Una visita así le ahorra tiempo al médico y le da razones para volver a recibirte.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En el estudio de Etiopía, ¿qué factor obtuvo el puntaje de influencia más alto?',
      opciones: [
        { texto: 'Que el medicamento esté disponible para el paciente.', correcta: true, retro: 'Correcto. La disponibilidad obtuvo 4,26 sobre 5.' },
        { texto: 'Los regalos que entrega la empresa al médico.', correcta: false, retro: 'Los regalos quedaron casi al final, con 3,09.' },
        { texto: 'La frecuencia de las visitas del representante.', correcta: false, retro: 'Las visitas frecuentes obtuvieron 3,64, por debajo de lo práctico.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Por qué la consulta corta aumenta la responsabilidad del visitador?',
      opciones: [
        { texto: 'Porque el médico depende más de su resumen y no puede verificarlo todo.', correcta: true, retro: 'Exacto. Si el resumen omite algo, el médico no tiene tiempo de descubrirlo.' },
        { texto: 'Porque el visitador puede hablar más rato con el médico.', correcta: false, retro: 'Al contrario: el tiempo es menor y cada minuto cuenta más.' },
        { texto: 'Porque el médico ya no necesita revisar la ficha aprobada.', correcta: false, retro: 'La ficha sigue siendo necesaria. Es la base de la información completa.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Según los médicos nuevos de Brasil, ¿qué práctica genera más rechazo?',
      opciones: [
        { texto: 'Que la industria financie fiestas para estudiantes y residentes.', correcta: true, retro: 'Correcto. El 64,7 % la rechaza.' },
        { texto: 'Que la industria financie congresos y educación continua.', correcta: false, retro: 'El 61,8 % la acepta.' },
        { texto: 'Que el representante visite al médico en su consultorio.', correcta: false, retro: 'Las opiniones sobre la visita estuvieron divididas, no en rechazo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Prepara datos prácticos para un pediatra', texto: 'Revisa la ficha del ibuprofeno y anota sus presentaciones, su dosificación y sus contraindicaciones. Son las preguntas que haría la pediatra de Cárdenas.', boton: 'Ver ibuprofeno', ruta: '/vademecum/ibuprofeno' },
    { titulo: 'Piensa como el médico', texto: 'Lee este caso clínico y anota qué información le serviría al médico en una consulta corta. Úsalo para ensayar tu mensaje clave.', boton: 'Ver el caso', ruta: '/casos-clinicos/faringoamigdalitis' },
  ],
  ejemploResuelto: {
    titulo: 'Cárdenas reorganiza su visita',
    enunciado: 'Cárdenas vuelve donde la pediatra la semana siguiente. Esta vez prepara una visita de tres minutos.',
    pasos: [
      { titulo: 'Un mensaje clave', accion: 'Abre con el beneficio principal del jarabe y el estudio que lo respalda.', porque: 'La evidencia de eficacia es uno de los factores que más pesan [1].' },
      { titulo: 'Lo práctico primero', accion: 'Dice en qué droguerías del barrio está, cuánto cuesta y cómo se dosifica.', porque: 'La disponibilidad y la relación entre precio y eficacia obtuvieron los puntajes más altos [1].' },
      { titulo: 'Los riesgos sin esperar', accion: 'Menciona las contraindicaciones y los efectos adversos principales.', porque: 'La OMS pide información completa y sin sesgo de cada producto [2].' },
      { titulo: 'Dejar la ficha y ofrecer el canal', accion: 'Entrega la ficha aprobada y ofrece enviar el estudio completo por correo.', porque: 'La visita digital mejora el acceso y la frecuencia del contacto [3].' },
    ],
    conclusion: 'La pediatra le pide el estudio completo y le dice que la recibirá el próximo mes. Tres minutos bien usados valieron más que veinte diapositivas.',
  },
  practica: {
    titulo: 'Déjeme el folleto',
    objetivo: [2, 4],
    enunciado: 'Un internista recibe a un visitador en la puerta del consultorio y le dice: «No tengo tiempo. Déjeme el folleto y las muestras».',
    preguntas: [
      '¿Qué debería entregar el visitador?',
      '¿Qué debería evitar hacer con las muestras?',
      '¿Cómo puede ofrecer más información sin quitarle tiempo?',
    ],
    pistas: [
      'Recuerda lo que la OMS dice sobre la información de cada producto.',
      'Revisa el criterio de la OMS sobre muestras gratuitas.',
      'Piensa en los canales digitales.',
    ],
    solucion: [
      'La ficha científica aprobada o una fuente de contenido equivalente, no solo el folleto promocional [2].',
      'Entregar grandes cantidades. Las muestras van en cantidades modestas y, en general, a pedido del médico [2].',
      'Ofrecer enviar la información por un canal digital, que mejora el acceso sin exigir una reunión [3].',
    ],
  },
  caso: {
    titulo: 'El dato que no estaba en el folleto',
    objetivo: [3, 4],
    contexto: 'Una pediatra le pregunta a un visitador si el jarabe tiene alguna contraindicación en menores de dos años. El folleto no lo menciona, pero la ficha aprobada sí trae una restricción.',
    pregunta: '¿Qué debería hacer el visitador?',
    opciones: [
      { texto: 'Responder que el folleto no menciona ninguna restricción.', correcta: false, retro: 'Es cierto pero engañoso. Omite un riesgo que el visitador conoce.' },
      { texto: 'Mostrar la restricción en la ficha aprobada y explicarla.', correcta: true, retro: 'Correcto. Es información completa y construye confianza.' },
      { texto: 'Cambiar de tema hacia los beneficios del producto.', correcta: false, retro: 'Evadir un riesgo es la forma más rápida de perder la confianza.' },
    ],
  },
  errores: [
    { error: 'Empezar la visita con la historia de la empresa y dejar lo práctico al final.', correccion: 'La disponibilidad, el precio y la evidencia son lo que más pesa para el médico [1].' },
    { error: 'Creer que un resumen breve puede omitir los riesgos.', correccion: 'La OMS pide información completa y sin sesgo de cada producto presentado [2].' },
    { error: 'Pensar que los regalos compran confianza.', correccion: 'Los médicos rechazan ligar la prescripción a beneficios y la OMS prohíbe ofrecer incentivos [2,4].' },
    { error: 'Usar el mismo canal y el mismo contenido con todos los médicos.', correccion: 'El contenido científico genera más respuesta en la atención especializada y los canales digitales mejoran el acceso [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué puntaje obtuvo la disponibilidad del medicamento en el estudio de Etiopía?', respuesta: '4,26 sobre 5, el más alto.' },
    { objetivo: 1, pregunta: '¿Qué puntaje obtuvieron los regalos de la empresa?', respuesta: '3,09, casi al final de la lista.' },
    { objetivo: 2, pregunta: '¿Cuánto dura en promedio una consulta en los entornos de alto volumen de la India?', respuesta: 'Entre 2 y 2,2 minutos.' },
    { objetivo: 3, pregunta: '¿Qué porcentaje de estudiantes clínicos de Japón cree que la información de los representantes le será útil?', respuesta: 'El 73 %.' },
    { objetivo: 3, pregunta: '¿Qué porcentaje de médicos nuevos de Brasil cree que se debe prohibir ligar la prescripción a beneficios materiales?', respuesta: 'Cerca del 73 %.' },
    { objetivo: 4, pregunta: '¿Qué documento debe dejar el visitador según la OMS?', respuesta: 'La ficha científica aprobada u otra fuente de contenido equivalente.' },
  ],
  resumen: [
    'Para el médico pesan más la disponibilidad, el precio frente a la eficacia y la evidencia que los regalos [1].',
    'Con consultas cortas, el médico depende del resumen del visitador: por eso debe ser completo [2,3].',
    'La confianza se construye con información verificable y riesgos claros, y se pierde con incentivos y encuadres engañosos [2,3].',
    'Una visita breve bien preparada empieza por un mensaje clave y responde lo práctico [1].',
  ],
  referencias: [HAILU, OMS1988, RB, GAMEIRO, SAITO, FICKWEILER],
  keywords: ['visita médica', 'qué valora el médico', 'confianza', 'tiempo de consulta', 'información de medicamentos', 'visita breve'],
};
