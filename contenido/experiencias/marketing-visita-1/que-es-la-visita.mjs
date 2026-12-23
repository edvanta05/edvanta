/**
 * Unidad 1, clase 1. Introducción al curso: qué es la visita médica y cómo ha
 * cambiado.
 *
 * Fuentes leídas completas: criterios éticos de la OMS de 1988, en IRIS;
 * Resolución 1896 de 2023 y Resolución 2881 de 2018, en la compilación
 * jurídica del INVIMA. Artículos leídos en el texto completo de PMC: R B y
 * Mangalasserri, 2026; Lee y otros, 2024. Leídos en el resumen de PubMed:
 * Larkin y otros, 2017; O'Brien y otros, 2007; Mintzes y otros, 2026.
 *
 * Patiño y su sobrina son ficticios.
 */
import { RB, RES1896, MINTZES, LEE, RES2881, OMS1988, OBRIEN, LARKIN } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: qué es la visita médica y cómo ha cambiado',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Visita Médica y Comunicación Basada en Evidencia. En esta primera clase vas a ver qué es la visita médica, qué se espera de quien la hace y cómo ha cambiado en las últimas décadas. Vas a conocer la diferencia entre una visita comercial y una académica. Y vas a ver qué pasó cuando algunos hospitales le pusieron reglas a la puerta.',
  },
  objetivo: 'Al terminar vas a poder explicar qué es la visita médica, qué se espera del visitador y qué cambios de la última década afectan tu forma de hacerla.',
  gancho: {
    titulo: 'Esto ya no es lo que yo hacía',
    texto: 'Patiño fue visitador médico durante quince años en Cali. Empezó con un maletín de muestras y folletos y una lista de cuarenta médicos por semana. Hoy su sobrina empieza en el mismo oficio. Su primera semana incluye una capacitación sobre ensayos clínicos, una plataforma para agendar videollamadas y un hospital que no recibe visitadores sin cita. «Esto ya no es lo que yo hacía», le dice Patiño. ¿Qué cambió y qué sigue igual?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/casos-clinicos.webp', ancho: 1920, alto: 815,
      alt: 'Dos profesionales con bata blanca revisan juntos una tableta en un pasillo luminoso con plantas.',
      pie: 'Una buena visita se parece a una conversación entre colegas sobre datos concretos. Este curso te enseña a prepararla con evidencia.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/plan-de-visitas-segun-restricciones-de-la-institucion.webp', ancho: 669, alto: 502,
      credito: { fuente: 'Lee C, Tsui A, Xu S, et al. BMC Public Health. 2024;24:2153, figura 2', url: 'https://doi.org/10.1186/s12889-024-19642-z', licencia: 'CC BY 4.0' },
      alt: 'Diapositiva interna de una empresa farmacéutica que divide sus objetivos entre oncología comunitaria, con 55 por ciento, e instituciones, con 45 por ciento, y lista estrategias para cada grupo.',
      pie: 'Diapositiva interna de 2012 de Insys Therapeutics, que vendía un aerosol de fentanilo. Pide priorizar a los oncólogos de consultorios pequeños «con menos restricciones» y, en las instituciones, los centros con acceso más fácil a sus comités de farmacia [4].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/fortalezas-de-un-territorio-de-ventas.webp', ancho: 669, alto: 500,
      credito: { fuente: 'Lee C, Tsui A, Xu S, et al. BMC Public Health. 2024;24:2153, figura 3', url: 'https://doi.org/10.1186/s12889-024-19642-z', licencia: 'CC BY 4.0' },
      alt: 'Diapositiva con el título fortalezas y cuatro puntos sobre un territorio de ventas: población densa, médicos jóvenes y motivados, muchos hospitales y consultorios cercanos.',
      pie: 'Otra diapositiva de la misma empresa, de 2014. Entre las fortalezas de un territorio cuenta a los «médicos jóvenes y motivados» y los consultorios cercanos, que permiten «maximizar el tiempo de venta» [4].',
    },
  ],
  activacion: [
    { pregunta: 'Si piensas en un visitador médico, ¿qué imagen te viene primero: alguien que informa o alguien que vende?', respuesta: 'Las dos son ciertas. La visita es promoción, porque busca inducir la prescripción. Este curso te enseña a hacerla con información completa y verificable.' },
    { pregunta: '¿Crees que un hospital que restringe las visitas cambia lo que formulan sus médicos?', respuesta: 'La evidencia dice que sí, aunque el cambio es moderado. Lo verás con un estudio de diecinueve centros académicos.' },
  ],
  objetivos: [
    'Definir la visita médica y distinguir la visita comercial de la académica.',
    'Describir lo que la OMS espera del visitador y de su empleador.',
    'Explicar con evidencia cómo las restricciones institucionales cambiaron la visita.',
    'Reconocer cuándo la planeación de un territorio sirve a la evidencia y cuándo a la sobrepromoción.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Visita médica comercial', definicion: 'Interacción promocional en la que un representante de la empresa entrega a los profesionales información clínica y de marca con un fin comercial [1].' },
    { icono: 'GraduationCap', termino: 'Visita académica', definicion: 'Intervención educativa basada en evidencia que hacen expertos sin interés comercial para apoyar la prescripción racional [1].' },
    { icono: 'Target', termino: 'Promoción', definicion: 'En la norma colombiana, toda actividad informativa y persuasiva que busca inducir la prescripción, la dispensación o el uso de un medicamento [2].' },
    { icono: 'ShieldCheck', termino: 'Política de conflicto de interés', definicion: 'Reglas de una institución que limitan los regalos, el acceso de los representantes o las muestras [3].' },
    { icono: 'MapPin', termino: 'Territorio', definicion: 'Zona y lista de profesionales e instituciones que la empresa asigna a cada visitador para planear sus visitas [4].' },
  ],
  mapa: {
    centro: 'La visita médica',
    ramas: [
      { titulo: 'Qué es', icono: 'Users', nodos: ['Promoción a profesionales', 'Información clínica y de marca', 'Visita académica como contraste'] },
      { titulo: 'Qué se espera', icono: 'BadgeCheck', nodos: ['Formación suficiente', 'Información completa', 'Sin incentivos'] },
      { titulo: 'Puertas con reglas', icono: 'Lock', nodos: ['Citas y comités', 'Sin regalos', 'Menos prescripción promovida'] },
      { titulo: 'El territorio', icono: 'MapPin', nodos: ['Criterios de necesidad', 'Riesgo de buscar al vulnerable', 'Segmentos distintos'] },
      { titulo: 'La visita de hoy', icono: 'Layers', nodos: ['Presencial y digital', 'Tiempo escaso', 'La relación sigue pesando'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué es la visita médica',
      parrafos: [
        'La visita médica es el encuentro en el que un representante de una empresa farmacéutica presenta información de sus productos a quienes prescriben. Sus raíces se remontan al siglo diecinueve. El modelo moderno apareció en los años cuarenta y se extendió por toda la industria [1].',
        'Una revisión reciente la define con precisión. La visita comercial es una interacción promocional, con fin de lucro, en la que el representante entrega información clínica y de marca dirigida a ciertos profesionales [1]. No es solo informar. Tampoco es solo vender. Es las dos cosas a la vez.',
        'La ley colombiana lo deja claro. La promoción incluye toda actividad informativa y de persuasión que busque inducir la prescripción, la dispensación o el uso de un medicamento [2]. Por eso la visita médica es promoción y se rige por sus reglas.',
        'Y deja rastro. Cuando una empresa entrega muestras médicas a un profesional, debe reportar las cantidades al Registro de Transferencias de Valor, por cada identificador del medicamento [5].',
      ],
    },
    {
      titulo: 'Lo que la OMS espera de quien visita',
      parrafos: [
        'Los criterios éticos de la OMS de 1988 piden que el visitador tenga una formación adecuada y conocimientos médicos y técnicos suficientes. También integridad para informar con exactitud y responsabilidad [6].',
        'La carga no recae solo en la persona. El empleador responde por su formación básica y continua, que debe incluir conducta ética. La OMS añade algo que pocas empresas aplican: exponer a los visitadores a la opinión de los profesionales y del público, sobre todo en lo que toca a los riesgos [6].',
        'En cada visita, el representante debe poner a disposición información completa y sin sesgo de cada producto, como la ficha científica aprobada [6]. El empleador responde por lo que su visitador dice y hace [6]. Fíjate en un detalle: la OMS no habla solo de médicos. Habla de prescriptores y de dispensadores [6]. La visita también llega a la farmacia y a la droguería, y allí valen las mismas reglas.',
      ],
    },
    {
      titulo: 'Visita comercial y visita académica',
      parrafos: [
        'Existe otra forma de visita que no busca vender. Se llama visita académica o visita educativa. La hace una persona formada, que va al lugar de trabajo del profesional a conversar sobre la mejor evidencia [7].',
        'La diferencia está en el propósito. La visita comercial impulsa decisiones a favor de una marca. La académica se alinea con la práctica basada en evidencia [1]. Los autores de la revisión advierten que el interés comercial puede introducir un sesgo persuasivo que la autorregulación no siempre corrige [1].',
        '¿Funciona la visita académica? Una revisión Cochrane reunió 69 estudios con más de quince mil profesionales [7]. En prescripción, la mejora fue pequeña pero muy constante: una mediana de 4,8 puntos porcentuales en el cumplimiento de la práctica deseada [7]. Además, fue algo mejor que la auditoría con retroalimentación [7]. En los resultados que se miden como cifras continuas, la mejora relativa mediana fue del 21 % [7]. Hay un vacío importante: solo seis estudios compararon de frente distintos tipos de visita, así que aún no se sabe bien qué formato funciona mejor [7].',
        'La lección para quien visita es útil. El formato de la visita funciona. Lo que define si ayuda al paciente es el contenido.',
      ],
    },
    {
      titulo: 'Cuando los hospitales pusieron reglas a la puerta',
      parrafos: [
        'Entre 2006 y 2012, varios centros médicos académicos de Estados Unidos restringieron las visitas de los representantes. Un estudio comparó la prescripción de 2126 médicos de 19 de esos centros con la de 24.593 médicos parecidos sin esas reglas [8].',
        'Tras las restricciones, la cuota de los medicamentos promovidos bajó 1,67 puntos porcentuales. La de los no promovidos subió 0,84 puntos [8]. El cambio fue significativo en seis de ocho grupos de medicamentos [8]. Entre ellos estaban los hipolipemiantes, los antihipertensivos, los medicamentos para el reflujo, los hipnóticos y los antidepresivos [8]. El estudio analizó más de dieciséis millones de recetas escritas entre 2006 y 2012 [8]. Antes de las restricciones, los medicamentos promovidos tenían en promedio el 19,3 % de la cuota de cada médico [8].',
        'No todas las reglas funcionaron igual. Once centros regularon los regalos, restringieron el acceso y tenían cómo hacer cumplir la norma. En ocho de ellos cambió la prescripción. De los ocho centros sin esas tres medidas, solo uno mostró cambios [8].',
        'La revisión Cochrane de 2026 llega a una conclusión parecida. Las políticas de conflicto de interés de las instituciones probablemente se asocian con una prescripción más apropiada [3]. Pero las empresas también reaccionan. La diapositiva de esta sección muestra cómo una de ellas pedía priorizar a quienes tenían menos restricciones [4].',
      ],
    },
    {
      titulo: 'El territorio: a quién visitar y por qué',
      parrafos: [
        'Toda empresa asigna a sus visitadores un territorio: una zona, unas instituciones y una lista de profesionales. Planear es necesario. La pregunta es con qué criterio se escoge a quién visitar.',
        'Los documentos internos de Insys Therapeutics, revelados en juicios, muestran un criterio dañino. Para vender su aerosol de fentanilo, la empresa buscó instituciones con menos recursos y muy cercanas entre sí, profesionales con menos experiencia o con alto volumen de pacientes, y pacientes con cáncer y sus asociaciones [4].',
        'La empresa suponía que los oncólogos de consultorios comunitarios, con menos acceso a especialistas en dolor o cuidados paliativos, serían más receptivos a su producto [4]. Es decir, buscaba a quien tenía menos con qué contrastar la información. En los centros académicos, en cambio, apuntaba a profesionales influyentes que impulsaban iniciativas nuevas y a miembros de los comités de farmacia [4]. Los investigadores llegaron a estas conclusiones tras revisar una colección de más de un millón y medio de documentos y escoger los 21 más relevantes [4].',
        'La investigación muestra que la influencia de la visita varía según la especialidad, la experiencia y el volumen de prescripción de cada profesional [1]. Conocer esas diferencias sirve para adaptar la información. Usarlas para buscar al más expuesto es sobrepromoción.',
      ],
    },
    {
      titulo: 'La visita de hoy y lo que recorrerás en el curso',
      parrafos: [
        'La visita ya no es solo presencial. La visita electrónica permite entregar información en cualquier momento y a más profesionales. Los modelos híbridos, que combinan conversación y canales digitales, son una evolución y no un reemplazo [1]. La relación personal con el representante sigue siendo lo que más influye [1]. Esa revisión reunió 23 estudios publicados entre 2014 y 2025 [1]. Encontró además que las restricciones regulatorias reducen de forma constante la prescripción ligada a una marca [1].',
        'El tiempo es el otro gran cambio. La revisión cita estudios de la India donde una consulta dura en promedio entre 2 y 2,2 minutos. Con tan poco tiempo, el profesional depende más de información ya resumida por otros [1]. Esa dependencia le da poder al visitador. Y le exige más responsabilidad.',
        'Este curso tiene cuatro unidades. Esta primera termina con dos clases: cómo influye la visita en la prescripción y qué valora el médico de ella. La segunda te enseña a leer un ensayo clínico y a explicar riesgos y seguridad. La tercera trabaja la conversación: preparar, escuchar y responder con evidencia. La cuarta trata el territorio, la visita remota y una simulación completa.',
        'Vuelve Patiño. Cambiaron las puertas, los canales y lo que se exige saber. No cambió lo esencial: el médico necesita información completa para decidir por su paciente.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Visita comercial y visita académica',
      alt: 'Tabla que compara la visita comercial y la académica según quién la hace, su propósito, su contenido y la evidencia de su efecto.',
      columnas: ['Rasgo', 'Visita comercial', 'Visita académica'],
      filas: [
        ['Quién la hace', 'Representante de la empresa', 'Experto sin interés comercial'],
        ['Propósito', 'Inducir la prescripción de una marca', 'Apoyar la prescripción racional'],
        ['Contenido', 'Información clínica y de marca', 'La mejor evidencia disponible'],
        ['Riesgo principal', 'Sesgo persuasivo', 'Alcance limitado por su costo'],
      ],
      fuente: 'R B y Mangalasserri, 2026; O\'Brien y otros, 2007 [1,7]. El riesgo de la visita académica es una observación de esta clase.',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Centros donde cambió la prescripción tras restringir la visita',
      alt: 'Dos barras. Centros con las tres medidas: 73 % mostró cambios, ocho de once. Centros sin las tres medidas: 13 %, uno de ocho.',
      eje: 'Porcentaje de centros con un cambio significativo',
      barras: [
        { etiqueta: 'Con regalos regulados, acceso restringido y control', valor: 73, rotulo: '8 de 11', tono: 'bien' },
        { etiqueta: 'Sin las tres medidas', valor: 13, rotulo: '1 de 8', tono: 'alerta' },
      ],
      nota: 'Diecinueve centros médicos académicos de cinco estados de Estados Unidos, entre 2006 y 2012.',
      fuente: 'Larkin y otros, 2017 [8].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Planear no es buscar al más vulnerable',
      texto: 'Escoger a quién visitar según su necesidad de información es buena práctica. Escogerlo porque tiene menos con qué contrastar lo que le dices es sobrepromoción.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6, titulo: 'Cómo ha cambiado la visita médica',
      alt: 'Línea de tiempo desde los orígenes de la visita en el siglo diecinueve hasta la norma colombiana de 2023.',
      hitos: [
        { cuando: 'Siglo XIX', titulo: 'Los orígenes', texto: 'Aparecen los primeros representantes que visitan a los médicos [1].', tono: 'normal' },
        { cuando: 'Años cuarenta', titulo: 'El modelo moderno', texto: 'La visita se vuelve la estrategia central de la industria [1].', tono: 'normal' },
        { cuando: '1988', titulo: 'Criterios de la OMS', texto: 'Fijan lo que se espera del visitador y de su empleador [6].', tono: 'bien' },
        { cuando: '2006 a 2012', titulo: 'Puertas con reglas', texto: 'Centros académicos de Estados Unidos restringen las visitas [8].', tono: 'alerta' },
        { cuando: '2018', titulo: 'Transparencia en Colombia', texto: 'Se crea el registro de transferencias de valor, que incluye las muestras [5].', tono: 'normal' },
        { cuando: '2023', titulo: 'Norma vigente', texto: 'La Resolución 1896 define la promoción y quién responde por ella [2].', tono: 'bien' },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Según la norma colombiana, ¿la visita en la que un representante presenta un medicamento a un médico es promoción?',
      opciones: [
        { texto: 'Sí, porque busca inducir la prescripción del producto.', correcta: true, retro: 'Correcto. Toda actividad informativa y persuasiva con ese fin es promoción.' },
        { texto: 'No, porque solo transmite información científica aprobada.', correcta: false, retro: 'Aunque informe, su fin es inducir la prescripción. Eso la hace promoción.' },
        { texto: 'Solo si durante la visita se entregan muestras médicas.', correcta: false, retro: 'Las muestras se reportan aparte, pero la visita es promoción con o sin ellas.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 1,
      pregunta: '¿Qué distingue a la visita académica de la visita comercial?',
      opciones: [
        { texto: 'Que la hace un experto sin interés comercial para apoyar el uso racional.', correcta: true, retro: 'Exacto. El propósito y quién la hace marcan la diferencia.' },
        { texto: 'Que siempre se hace a distancia, por videollamada o por correo.', correcta: false, retro: 'Es una visita personal en el lugar de trabajo del profesional.' },
        { texto: 'Que evita los datos de ensayos clínicos para no confundir al médico.', correcta: false, retro: 'Al contrario: se basa en la mejor evidencia disponible.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'En el estudio de Larkin, ¿qué tenían los centros donde más cambió la prescripción?',
      opciones: [
        { texto: 'Regalos regulados, acceso restringido y mecanismos para hacer cumplir.', correcta: true, retro: 'Correcto. Ocho de los once centros con esas tres medidas mostraron cambios.' },
        { texto: 'Una prohibición total de la entrada de representantes al hospital.', correcta: false, retro: 'El estudio no se basó en prohibiciones totales sino en tres tipos de medidas.' },
        { texto: 'Médicos con más años de experiencia que los del grupo de control.', correcta: false, retro: 'Los grupos se emparejaron. La diferencia estuvo en las políticas.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Una visita académica empieza por la farmacología', texto: 'Pon a prueba tus bases de farmacología general antes de hablar de un producto con un médico.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-general' },
    { titulo: 'Prepara tu primera visita con una ficha real', texto: 'Lee la ficha de la metformina y anota tres datos que un médico podría preguntarte: contraindicaciones, ajustes y efectos adversos.', boton: 'Ver metformina', ruta: '/vademecum/metformina' },
  ],
  ejemploResuelto: {
    titulo: 'La primera semana de la sobrina de Patiño',
    enunciado: 'La sobrina de Patiño recibe un territorio con veinte consultorios y dos hospitales. Uno de ellos solo recibe visitadores con cita y sin regalos. Tiene que organizar su semana.',
    pasos: [
      { titulo: 'Escoger con criterio', accion: 'Priorizar a los profesionales cuyos pacientes pueden beneficiarse del producto según su especialidad, no a los menos experimentados.', porque: 'Buscar a quien tiene menos con qué contrastar fue la estrategia de una empresa que fomentó la sobreprescripción [4].' },
      { titulo: 'Llevar la ficha aprobada', accion: 'Preparar la información completa del producto, con riesgos y contraindicaciones, para entregarla en cada visita.', porque: 'La OMS pide información completa y sin sesgo de cada producto presentado [6].' },
      { titulo: 'Respetar las reglas del hospital', accion: 'Pedir cita por el canal del hospital y llegar sin obsequios.', porque: 'Las políticas institucionales se asocian con una prescripción más apropiada [3].' },
      { titulo: 'Registrar las muestras', accion: 'Anotar las cantidades que entregue a cada profesional para el reporte de la empresa.', porque: 'Las muestras médicas se reportan por cantidad e identificador del medicamento [5].' },
    ],
    conclusion: 'Su semana tiene menos visitas que las de Patiño. Pero cada una está mejor preparada y se puede defender.',
  },
  practica: {
    titulo: 'La propuesta del gerente regional',
    objetivo: [2, 4],
    enunciado: 'Un gerente regional propone dos cambios: priorizar a los médicos recién graduados porque «son más receptivos», y medir a cada visitador solo por las unidades vendidas en su territorio.',
    preguntas: [
      '¿Qué problema tiene el primer criterio?',
      '¿Qué dice la OMS sobre el segundo?',
      '¿Qué alternativa propondrías?',
    ],
    pistas: [
      'Recuerda a quién buscó Insys Therapeutics.',
      'Revisa lo que la OMS dice de la remuneración del visitador.',
      'Piensa en criterios ligados a la necesidad de los pacientes.',
    ],
    solucion: [
      'Elegir a los menos experimentados por ser más receptivos repite la estrategia que una empresa usó para fomentar la sobreprescripción [4].',
      'La OMS recomienda que la mayor parte de la remuneración del visitador no dependa directamente del volumen de ventas, para evitar la sobrepromoción [6].',
      'Priorizar por especialidad y necesidad de información, y evaluar también la calidad y la integridad de la información entregada [6].',
    ],
  },
  caso: {
    titulo: 'El hospital que cambió sus reglas',
    objetivo: [1, 3],
    contexto: 'Un hospital de Cali anuncia que solo recibirá visitadores con cita, sin regalos, y que un comité revisará el material que se entrega a sus médicos.',
    pregunta: '¿Cómo debería responder la empresa?',
    opciones: [
      { texto: 'Mover esas visitas a consultorios cercanos con menos restricciones.', correcta: false, retro: 'Es lo que hizo una empresa que fomentó la sobreprescripción. Rodea la regla en vez de cumplirla.' },
      { texto: 'Ajustarse: pedir cita, llevar información completa y aceptar la revisión.', correcta: true, retro: 'Correcto. Cumple la política y mantiene una relación que se puede defender.' },
      { texto: 'Ofrecer patrocinio al comité para que apruebe el material más rápido.', correcta: false, retro: 'Es un incentivo para influir en una decisión. Rompe la regla que se busca cumplir.' },
    ],
  },
  errores: [
    { error: 'Creer que la visita es solo información y no promoción.', correccion: 'Toda actividad que busca inducir la prescripción es promoción y se rige por sus reglas [2].' },
    { error: 'Medir al visitador solo por las unidades vendidas.', correccion: 'La OMS recomienda que la mayor parte de su pago no dependa del volumen de ventas [6].' },
    { error: 'Ver las reglas de un hospital como un obstáculo que hay que rodear.', correccion: 'Esas reglas se asocian con una prescripción más apropiada. Se cumplen, no se esquivan [3,8].' },
    { error: 'Pensar que la visita digital reemplaza la conversación.', correccion: 'Los modelos híbridos la complementan. La relación personal sigue siendo lo que más influye [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué década apareció el modelo moderno de visita médica?', respuesta: 'En los años cuarenta.' },
    { objetivo: 1, pregunta: '¿Cuánto mejoró en mediana la prescripción con la visita académica, según Cochrane?', respuesta: '4,8 puntos porcentuales en el cumplimiento de la práctica deseada.' },
    { objetivo: 2, pregunta: '¿Quién responde por la formación del visitador, según la OMS?', respuesta: 'Su empleador, tanto la formación básica como la continua.' },
    { objetivo: 3, pregunta: '¿Cuánto bajó la cuota de los medicamentos promovidos en los centros con restricciones?', respuesta: '1,67 puntos porcentuales.' },
    { objetivo: 4, pregunta: 'Nombra dos grupos que buscó Insys Therapeutics para vender su fentanilo.', respuesta: 'Instituciones con menos recursos y profesionales con menos experiencia o con alto volumen de pacientes. También pacientes con cáncer y sus asociaciones.' },
    { objetivo: 4, pregunta: '¿Por qué la poca duración de la consulta le da más poder al visitador?', respuesta: 'Porque el profesional depende más de información ya resumida por otros.' },
  ],
  resumen: [
    'La visita médica es promoción: informa y persuade para inducir la prescripción [1,2].',
    'La OMS pide visitadores bien formados, información completa y un empleador que responda [6].',
    'Las restricciones institucionales completas se asocian con menos prescripción de lo promovido [8].',
    'La visita de hoy es híbrida y el tiempo del médico es escaso: eso exige más rigor [1].',
  ],
  referencias: [RB, RES1896, MINTZES, LEE, RES2881, OMS1988, OBRIEN, LARKIN],
  keywords: ['visita médica', 'visitador médico', 'visita académica', 'políticas de conflicto de interés', 'territorio de ventas', 'visita híbrida'],
};
