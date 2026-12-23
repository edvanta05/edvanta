/**
 * Unidad 2, clase 2. Segmentación y público objetivo en salud.
 *
 * Leídos en el texto completo de PMC: Chong y otros, 2019; Horne y otros,
 * 2013, con su figura 2; Lublóy, 2014, con su tabla 3; Szczesniak y otros,
 * 2020, con su figura 1 y sus tablas 4 y 5. Lee y otros, 2024, leído para la
 * unidad 1. Resolución 2881 de 2018, artículos 1, 2, 6 y 12, en la
 * compilación jurídica del INVIMA.
 *
 * Ortiz y su programa son ficticios.
 */
import { SZCZESNIAK, CHONG, HORNE, LUBLOY, LEE, RES2881 } from './fuentes.mjs';

export default {
  titulo: 'Segmentación y público objetivo en salud',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de esta unidad del Curso de Fundamentos del Marketing Farmacéutico. Ya sabes investigar a un público. Ahora vas a aprender a dividirlo en grupos que necesitan cosas distintas. Vas a ver criterios para segmentar pacientes y profesionales, y dónde está el límite ético de segmentar.',
  },
  objetivo: 'Al terminar vas a poder segmentar profesionales y pacientes con criterios que cambien la forma de comunicar.',
  gancho: {
    titulo: 'El mismo mensaje para todos',
    texto: 'Ortiz coordina un programa de hipertensión en una institución de salud de Barranquilla. Cada mes envía el mismo mensaje a 1.800 pacientes: «No olvide tomar su medicamento». La adherencia no se mueve. Un químico farmacéutico del equipo le cuenta lo que oye en la entrega: unos pacientes creen que no necesitan la pastilla si se sienten bien. Otros temen que les dañe los riñones. ¿Basta con un recordatorio más insistente?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/factores-que-separan-patrones-de-adherencia-en-fibrosis-quistica.webp', ancho: 787, alto: 649,
      credito: { fuente: 'Szczesniak RD, Pestian T, Duan LL, et al. BMC Pulm Med. 2020;20:174, figura 1', url: 'https://doi.org/10.1186/s12890-020-01202-x', licencia: 'CC BY 4.0' },
      alt: 'Gráfico circular con dos ejes en inglés: capacidad de los padres, horizontal, y barreras para llegar al centro de atención, vertical. Cerca del borde están la autoeficacia a la derecha, la distancia en millas arriba y el índice de masa corporal del niño abajo.',
      pie: 'Cada punto es una característica de los padres de niños con fibrosis quística. Cuanto más cerca del borde, más ayuda a separar los patrones de adherencia. La autoeficacia, abajo a la derecha, pesa más; le siguen la distancia al centro de atención y el índice de masa corporal del niño. Los datos no dividieron a las familias por edad o sexo, sino por capacidad y barreras [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/creencias-de-necesidad-y-adherencia-metaanalisis.webp', ancho: 702, alto: 1362,
      credito: { fuente: 'Horne R, Chapman SCE, Parham R, et al. PLoS One. 2013;8(12):e80633, figura 2', url: 'https://doi.org/10.1371/journal.pone.0080633', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de bosque en inglés con decenas de estudios. Cada uno es un cuadrado con su intervalo; casi todos quedan a la derecha de la línea de 1. Abajo, un rombo resume el efecto combinado en 1,742.',
      pie: 'Cada fila es un estudio. El cuadrado muestra cuánto se asoció creer que el medicamento es necesario con tomarlo bien; la línea es su intervalo de confianza. Si queda a la derecha de 1, la asociación es positiva. El rombo de abajo combina todos los estudios: 1,742. Es una asociación, no prueba que cambiar la creencia cambie la conducta [3].',
    },
  ],
  activacion: [
    { pregunta: '¿Te ha llegado alguna vez un mensaje de salud que claramente no era para ti?', respuesta: 'Pasa cuando se le habla igual a todo el mundo. Segmentar busca que cada grupo reciba lo que necesita.' },
    { pregunta: '¿Crees que la edad y el sexo bastan para dividir a los pacientes de un programa?', respuesta: 'Rara vez. En los estudios de esta clase pesan más la necesidad, las creencias y las barreras de cada persona.' },
  ],
  objetivos: [
    'Explicar qué es segmentar y por qué un mensaje único no sirve para todos.',
    'Distinguir criterios para segmentar pacientes: necesidad, creencias y barreras.',
    'Reconocer qué características de un profesional predicen que adopte un medicamento nuevo.',
    'Identificar cuándo una segmentación cruza una línea ética.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Segmentación', definicion: 'Dividir una población en grupos relativamente homogéneos en sus necesidades para ofrecer a cada uno lo que le sirve [2].' },
    { icono: 'Database', termino: 'Segmentación basada en datos', definicion: 'Grupos que se forman después, con métodos estadísticos de agrupamiento sobre los datos de una población [2].' },
    { icono: 'Scale', termino: 'Creencias de necesidad y de preocupación', definicion: 'Juicio de la persona sobre cuánto necesita el medicamento y cuánto teme sus efectos. Las dos se asocian con la adherencia [3].' },
    { icono: 'Users', termino: 'Contagio en la prescripción', definicion: 'Difusión de un medicamento nuevo a través de las relaciones profesionales y sociales entre médicos [4].' },
  ],
  mapa: {
    centro: 'Segmentar en salud',
    ramas: [
      { titulo: 'Para qué', icono: 'Target', nodos: ['Grupos homogéneos', 'Mensaje adecuado', 'Ni de menos ni de más'] },
      { titulo: 'Pacientes', icono: 'Users', nodos: ['Necesidad', 'Creencias', 'Barreras y autoeficacia'] },
      { titulo: 'Profesionales', icono: 'UserCheck', nodos: ['Interés científico', 'Volumen en la clase', 'Red de colegas'] },
      { titulo: 'Herramientas', icono: 'Database', nodos: ['Criterio de expertos', 'Agrupamiento de datos', 'Personas'] },
      { titulo: 'Límite ético', icono: 'AlertTriangle', nodos: ['No buscar vulnerables', 'Pagos reportados', 'Servir a la necesidad'] },
    ],
  },
  secciones: [
    {
      titulo: 'Segmentar: dividir para atender mejor',
      parrafos: [
        'La segmentación nació en los negocios y el marketing. Allí, las características de un producto se ajustan a lo que pide cada segmento del mercado [2]. La salud adoptó la idea por una razón práctica: no hay dos pacientes iguales. Diseñar un modelo de atención para cada persona sería carísimo e inmanejable [2].',
        'La salida es agrupar. Se divide la población en pocos grupos relativamente homogéneos en sus necesidades, y se diseña la atención para cada uno [2]. Funciona en la práctica. Un programa que estratificó a sus pacientes por riesgo logró reducir las hospitalizaciones [2].',
        'Segmentar también evita dos errores opuestos. Los servicios insuficientes llevan a peores resultados. Los excesivos suben los costos con poco o ningún beneficio para el paciente [2]. En comunicación pasa lo mismo: un mensaje que le sobra a un grupo le falta a otro.',
        'Para Ortiz, esto cambia la pregunta. Ya no es cómo insistir más, sino quiénes son los grupos de su programa y qué necesita cada uno.',
      ],
    },
    {
      titulo: 'Segmentar pacientes por su necesidad de atención',
      parrafos: [
        'Una revisión sistemática buscó las herramientas que dividen a la población adulta según su necesidad de atención en salud. De 9.970 artículos revisados salieron 16 herramientas distintas [2]. Solo 9 tenían estudios de validación publicados [2].',
        'Las herramientas se hacen de dos maneras. Unas se construyen con el criterio de expertos, que definen de antemano los segmentos [2]. Otras se basan en datos: los grupos aparecen después, con métodos estadísticos de agrupamiento [2]. Las basadas en datos usaron más criterios no médicos y tendieron a tener menos segmentos [2].',
        'Un ejemplo de herramienta hecha por expertos es el modelo Puentes hacia la Salud, que propone ocho segmentos [2]. Fue pionero y lo citan herramientas posteriores, como la de Lombardía, en Italia, y la de la Columbia Británica, en Canadá [2].',
        'Un hallazgo es útil para cualquier equipo. Aunque las herramientas eran distintas, sus bases resultaron comparables entre sí [2]. Eso sugiere que existen perfiles típicos de necesidad que se repiten [2]. Antes de inventar una segmentación desde cero, conviene buscar si ya hay una validada.',
        'También hay una advertencia práctica. Muchas herramientas dependen de historias clínicas electrónicas completas [2]. Donde no existen, hacen falta herramientas que segmenten con datos recogidos directamente de las personas [2].',
      ],
    },
    {
      titulo: 'Segmentar por lo que la persona cree del medicamento',
      parrafos: [
        'Cerca de la mitad de los medicamentos para enfermedades de largo plazo no se toman como se indicó [3]. Una razón está en lo que la persona piensa del tratamiento. El modelo de necesidad y preocupaciones propone que pesan dos juicios. Uno es cuánto necesito este medicamento. El otro es cuánto me preocupan sus efectos [3].',
        'Un metaanálisis reunió 94 estudios con 25.072 pacientes que usaron el mismo cuestionario de creencias [3]. Por cada desviación estándar que aumentaba la creencia de necesidad, las probabilidades de tomar bien el medicamento se multiplicaban por 1,7 [3]. Por cada desviación estándar que aumentaba la preocupación, se reducían a la mitad [3].',
        'Las relaciones se mantuvieron al separar los estudios por tamaño, por país y por la forma de medir la adherencia [3]. Los autores advierten un límite: hubo pocos estudios de seguimiento con mediciones objetivas [3].',
        'Para la comunicación, la consecuencia es clara. Un paciente que duda de necesitar la pastilla y uno que teme sus efectos no necesitan el mismo mensaje. Al primero hay que explicarle para qué sirve aunque se sienta bien. Al segundo hay que escucharle el temor y responderle con información.',
      ],
    },
    {
      titulo: 'De los datos a las personas: el ejemplo de la fibrosis quística',
      parrafos: [
        'Un estudio con padres de niños con fibrosis quística muestra cómo se combinan números y conversaciones. Primero agruparon los datos de 87 padres y encontraron tres patrones distintos de adherencia a los tratamientos respiratorios [1]. El diseño fue explicativo secuencial: primero los números y después las entrevistas para entenderlos [1].',
        'Lo que separaba los patrones no era la edad ni el sexo de los padres. Pesaban sobre todo la autoeficacia, la distancia al centro de atención y el índice de masa corporal del niño [1]. La autoeficacia es la confianza de la persona en que puede cumplir el tratamiento.',
        'Después entrevistaron a padres y clínicos para interpretar esos patrones. De ahí salieron ocho personas: perfiles con nombre, metas, rasgos y acciones sugeridas para el equipo [1]. Una madre que vivía cerca del centro, con poco apoyo y que olvidaba las enzimas, necesitaba sobre todo apoyo familiar [1]. Un padre que vivía lejos y era muy adherente, pero ansioso, necesitaba que el equipo planeara el cuidado con él [1].',
        'La lección para el marketing es directa. Una persona útil no se inventa en una reunión. Sale de datos y entrevistas, y cada perfil trae una acción distinta.',
      ],
    },
    {
      titulo: 'Segmentar profesionales: qué predice que adopten un medicamento',
      parrafos: [
        'Con los profesionales también se segmenta, y la investigación dice qué criterios importan. Una revisión sistemática reunió 35 estudios sobre quiénes formulan primero los medicamentos nuevos [4].',
        'La primera conclusión desarma un mito. Adoptar temprano no es un rasgo personal que se aplique a cualquier medicamento [4]. Un médico puede ser pionero en un área y conservador en otra.',
        'Lo que sí predice la adopción temprana es el interés por el área terapéutica, la participación en ensayos clínicos y el volumen de prescripción [4]. El volumen dentro de la clase del medicamento nuevo fue significativo en 10 de 11 estudios [4]. Los esfuerzos de marketing de las empresas y el contagio entre colegas también predicen con fuerza [4].',
        'En cambio, las características sociodemográficas del médico y muchos factores del consultorio pesan poco [4]. Segmentar médicos por edad o sexo es fácil, pero dice poco. Segmentar por área de interés y por la red de colegas dice más.',
        'Los pacientes del médico también cuentan. Los médicos con pacientes más jóvenes, de mayor nivel socioeconómico o con peor estado de salud tienden a formular antes los medicamentos nuevos [4]. Por eso el mismo producto entra rápido en unos consultorios y despacio en otros, sin que el médico sea más o menos innovador.',
      ],
    },
    {
      titulo: 'La línea ética: segmentar para servir, no para explotar',
      parrafos: [
        'La misma herramienta sirve para bien o para mal. Los documentos internos de una empresa de opioides en Estados Unidos, revelados en un juicio, lo muestran [5]. La empresa buscaba médicos con poca experiencia en dolor y clínicas con menos controles [5]. Hacía perfiles de cada médico con sus puntos sensibles y pagaba a los que más formulaban para dar charlas a sus colegas [5].',
        'Eso también es segmentar, pero para encontrar a quien se deja influir más, no a quien más necesita. La diferencia está en la pregunta. Segmentar bien pregunta qué necesita cada grupo. Segmentar mal pregunta quién es más fácil de convencer.',
        'En Colombia, una parte de esa relación es visible. La Resolución 2881 de 2018 creó el Registro de Transferencias de Valor del Sector Salud para dar transparencia a las relaciones entre los actores del sector [6]. Las entregas en dinero o en especie a un mismo profesional deben reportarse cuando superan un salario mínimo en un semestre [6]. El reporte es semestral [6].',
        'Una prueba sencilla ayuda. Si el criterio de un segmento no podría explicarse en voz alta al propio profesional o paciente, probablemente cruzó la línea.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Dos pacientes, dos mensajes',
      texto: 'Quien duda de necesitar el medicamento necesita entender para qué sirve. Quien teme sus efectos necesita que lo escuchen y le respondan. El mismo recordatorio no sirve para los dos.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Qué predice que un médico adopte temprano un medicamento nuevo',
      alt: 'Tabla con seis características del médico y en cuántos de los estudios que las evaluaron resultaron significativas.',
      columnas: ['Característica', 'Estudios en que fue significativa'],
      filas: [
        ['Volumen de prescripción en la clase del medicamento', '10 de 11'],
        ['Participación en ensayos clínicos', '3 de 3'],
        ['Contagio a través de la red de colegas', '5 de 6'],
        ['Especialidad', '10 de 16'],
        ['Visita médica de la empresa', '4 de 6'],
        ['Muestras médicas', '2 de 2'],
      ],
      fuente: 'Lublóy, 2014, tabla 3 [4].',
    },
    {
      tipo: 'esquema', despuesDe: 5, titulo: 'Cuatro criterios que cambian el mensaje',
      alt: 'Esquema con cuatro bloques: necesidad de atención, creencias sobre el medicamento, barreras y autoeficacia, e interés y red del profesional.',
      nodos: [
        { icono: 'Activity', titulo: 'Necesidad de atención', efecto: 'Qué tanto cuidado requiere', texto: 'Perfiles típicos que se repiten entre herramientas [2].', tono: 'normal' },
        { icono: 'Scale', titulo: 'Creencias', efecto: 'Necesidad y preocupación', texto: 'Las dos se asocian con la adherencia [3].', tono: 'bien' },
        { icono: 'Route', titulo: 'Barreras y autoeficacia', efecto: 'Lo que impide cumplir', texto: 'Distancia y confianza separan patrones [1].', tono: 'bien' },
        { icono: 'UserCheck', titulo: 'Profesional', efecto: 'Interés y red', texto: 'Pesan más que la edad o el sexo [4].', tono: 'normal' },
      ],
      resultado: 'Un buen segmento cambia lo que se dice y cómo se dice; si no cambia nada, no vale la pena.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta',
      titulo: 'Segmentar no es elegir a quién presionar',
      texto: 'Buscar a quien tiene menos experiencia o menos controles para venderle más es la cara oscura de la segmentación. El criterio de un segmento debe poder decirse en voz alta.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Por qué se segmenta una población en salud?',
      opciones: [
        { texto: 'Para dar a cada grupo lo que necesita, ni de menos ni de más.', correcta: true, retro: 'Correcto. Los servicios insuficientes empeoran los resultados y los excesivos suben costos sin beneficio [2].' },
        { texto: 'Para dejar por fuera a los pacientes que cuestan más.', correcta: false, retro: 'No. Segmentar busca ajustar la atención, no excluir.' },
        { texto: 'Porque cada paciente necesita un modelo propio.', correcta: false, retro: 'Al revés: un modelo por persona sería inmanejable, por eso se agrupa.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué encontró el metaanálisis sobre las preocupaciones por el medicamento?',
      opciones: [
        { texto: 'Que no tienen ninguna relación con la adherencia al tratamiento.', correcta: false, retro: 'Sí la tienen, y es fuerte.' },
        { texto: 'Que a más preocupación, menos probabilidad de tomarlo bien.', correcta: true, retro: 'Exacto. Por cada desviación estándar, las probabilidades se reducían a la mitad [3].' },
        { texto: 'Que solo importan en los pacientes jóvenes de los estudios.', correcta: false, retro: 'La relación se mantuvo en distintos países, tamaños de estudio y medidas.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Cuál de estas características predice mejor que un médico adopte temprano un medicamento?',
      opciones: [
        { texto: 'Su edad, sin importar el área en que trabaja.', correcta: false, retro: 'Las características sociodemográficas pesan poco.' },
        { texto: 'Su sexo, sin importar el área en que trabaja.', correcta: false, retro: 'Tampoco: las características sociodemográficas pesan poco.' },
        { texto: 'Su volumen de prescripción en la clase.', correcta: true, retro: 'Correcto. Fue significativo en 10 de 11 estudios [4].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Piensa en un tratamiento de por vida', texto: 'Revisa la ficha de levotiroxina y anota qué creencia de necesidad y qué preocupación podría tener alguien que la toma todos los días.', boton: 'Ver la ficha', ruta: '/vademecum/levotiroxina' },
    { titulo: 'Practica la atención a pacientes crónicos', texto: 'Ponte a prueba con el examen de atención farmacéutica: muchas preguntas dependen de entender qué cree y qué necesita el paciente.', boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Ortiz divide su programa',
    enunciado: 'Ortiz decide dejar el mensaje único y segmentar a los 1.800 pacientes del programa de hipertensión.',
    pasos: [
      { titulo: 'Fijar el objetivo', accion: 'Define que el objetivo es mejorar la adherencia, medida con la entrega mensual de medicamentos.', porque: 'Un segmento sirve si cambia algo que se puede medir.' },
      { titulo: 'Usar los datos que ya tiene', accion: 'Separa a quienes reclaman a tiempo de quienes se atrasan o dejan de reclamar.', porque: 'Antes de inventar una segmentación, conviene usar lo que ya se registra [2].' },
      { titulo: 'Preguntar por las creencias', accion: 'A quienes se atrasan les aplica un cuestionario corto sobre cuánto creen necesitar el medicamento y cuánto les preocupa.', porque: 'La necesidad y la preocupación se asocian con la adherencia [3].' },
      { titulo: 'Escribir un mensaje por grupo', accion: 'A quienes dudan de la necesidad les explica que la presión alta no duele. A quienes temen efectos les ofrece una consulta con el farmacéutico.', porque: 'Creencias distintas piden respuestas distintas [3].' },
      { titulo: 'Revisar las barreras', accion: 'Identifica a quienes viven lejos del punto de entrega y prueba los domicilios con ellos.', porque: 'La distancia al centro de atención separó patrones de adherencia en otro programa [1].' },
    ],
    conclusion: 'Ortiz pasa de un mensaje para 1.800 personas a tres o cuatro mensajes con un propósito claro. Ahora puede medir cuál funciona.',
  },
  practica: {
    titulo: 'El lanzamiento del inhalador',
    objetivo: [3, 4],
    enunciado: 'Un laboratorio va a lanzar un inhalador y quiere segmentar a los neumólogos. El equipo propone cuatro criterios: sexo del médico, volumen de prescripción de inhaladores, participación en ensayos clínicos y «médicos que aceptan invitaciones con facilidad».',
    preguntas: [
      '¿Cuáles dos criterios tienen respaldo como predictores de adopción temprana?',
      '¿Cuál de los criterios pesa poco según la evidencia?',
      '¿Cuál cruza la línea ética y por qué?',
    ],
    pistas: [
      'Recuerda la tabla de la revisión de Lublóy.',
      'Piensa en las características sociodemográficas.',
      'Pregúntate si el criterio busca necesidad o vulnerabilidad.',
    ],
    solucion: [
      'El volumen de prescripción en la clase y la participación en ensayos clínicos [4].',
      'El sexo del médico: las características sociodemográficas pesan poco [4].',
      'El de las invitaciones, porque busca a quien es más fácil de influir y no a quien más necesita la información [5].',
    ],
  },
  caso: {
    titulo: 'La paciente que teme a los riñones',
    objetivo: [2],
    contexto: 'En el programa de Ortiz, una paciente de 58 años dejó de reclamar su antihipertensivo. En el cuestionario dice que sabe que lo necesita, pero teme que le dañe los riñones.',
    pregunta: '¿Qué mensaje le corresponde?',
    opciones: [
      { texto: 'Un recordatorio más frecuente para que no lo olvide.', correcta: false, retro: 'No lo está olvidando: lo deja por un temor. El recordatorio no responde a eso.' },
      { texto: 'Una explicación más fuerte de por qué necesita el medicamento.', correcta: false, retro: 'Ya cree que lo necesita. Insistir en la necesidad no toca su preocupación.' },
      { texto: 'Una conversación con el farmacéutico sobre su temor.', correcta: true, retro: 'Correcto. Su barrera es la preocupación, y es lo que hay que atender [3].' },
    ],
  },
  errores: [
    { error: 'Enviar el mismo mensaje a todo el programa.', correccion: 'Los grupos tienen necesidades distintas; lo que le sobra a uno le falta a otro [2].' },
    { error: 'Segmentar a los médicos solo por edad o sexo.', correccion: 'Esas características pesan poco; el interés por el área, el volumen en la clase y la red de colegas predicen más [4].' },
    { error: 'Tratar igual al paciente que duda y al que teme.', correccion: 'La creencia de necesidad y la preocupación son distintas y piden mensajes distintos [3].' },
    { error: 'Inventar personas en una reunión.', correccion: 'Una persona útil sale de datos y entrevistas, con una acción para cada perfil [1].' },
    { error: 'Buscar a los profesionales más fáciles de influir.', correccion: 'Es la práctica que mostraron los documentos de una empresa de opioides; un segmento se define por necesidad [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos errores evita una buena segmentación?', respuesta: 'Dar servicios insuficientes, que empeoran resultados, y excesivos, que suben costos sin beneficio.' },
    { objetivo: 2, pregunta: '¿Qué dos creencias se asocian con la adherencia según el modelo de necesidad y preocupaciones?', respuesta: 'Cuánto cree la persona que necesita el medicamento y cuánto le preocupan sus efectos.' },
    { objetivo: 2, pregunta: '¿Qué separó los patrones de adherencia en el estudio de fibrosis quística?', respuesta: 'Sobre todo la autoeficacia, la distancia al centro de atención y el índice de masa corporal del niño.' },
    { objetivo: 3, pregunta: '¿Es la adopción temprana un rasgo personal del médico?', respuesta: 'No. Un médico puede adoptar temprano en un área y no en otra.' },
    { objetivo: 4, pregunta: '¿Qué pagos a profesionales deben reportarse en Colombia?', respuesta: 'Las entregas en dinero o en especie a un mismo receptor que superen un salario mínimo en un semestre.' },
    { objetivo: 4, pregunta: '¿Qué pregunta distingue una segmentación ética de una que no lo es?', respuesta: 'Si busca qué necesita cada grupo o quién es más fácil de convencer.' },
  ],
  resumen: [
    'Segmentar es dividir una población en grupos homogéneos para dar a cada uno lo que necesita, ni de menos ni de más [2].',
    'En pacientes, la necesidad de atención, las creencias sobre el medicamento y las barreras cambian el mensaje [1,2,3].',
    'En profesionales, el interés por el área, el volumen en la clase y la red de colegas predicen la adopción mejor que la edad o el sexo [4].',
    'Segmentar para encontrar a quien se deja influir más es una práctica documentada y reprochable; en Colombia, los pagos a profesionales se reportan [5,6].',
  ],
  referencias: [SZCZESNIAK, CHONG, HORNE, LUBLOY, LEE, RES2881],
  keywords: ['segmentación en salud', 'público objetivo', 'creencias sobre los medicamentos', 'adherencia', 'adopción de medicamentos nuevos', 'ética del marketing farmacéutico'],
};
