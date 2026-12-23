/**
 * Clase 23. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído en el texto oficial descargado: Resolución 1160 de 2016, Anexo 1, numerales 4.1 a 4.11;
 * Anexo 2, numeral 4.25; Anexo 3, numerales 4.3.1 a 4.3.5 y 12.55.1. De ahí salen la secuencia
 * DQ, IQ, OQ y PQ, la obligación de calificar lo que afecte la calidad directa o indirectamente,
 * el plan maestro de validación y el mínimo de tres lotes de la guía de inspección.
 * Leído en el texto oficial: ICH Q9(R1), Anexo II.4 y II.6, de donde sale que la gestión de
 * riesgos sirve para definir el alcance y la profundidad de la calificación y la validación.
 * Leído en lo que se cita: ICH Q10, sección 3; OMS TRS 986, Anexo 2.
 *
 * La planta de Guateque, su proyecto y sus personas son inventados. Las jornadas, los
 * instrumentos y los puntajes son un ejemplo: las escalas las decide cada empresa.
 * Comprobados con /tmp/claude-0/s/420642701064/scratchpad/rie4/cuentas23.py.
 */
import { R1160, Q9, Q10, TRS986, PETERSEN, HOGEKAMP } from './fuentes.mjs';

export default {
  titulo: 'Calificación y validación basadas en riesgo',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Bienvenida, bienvenido a esta clase del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Hoy vamos a repartir un presupuesto. No de dinero, sino de días de trabajo para calificar un área nueva. Vas a ver dónde el riesgo decide cuánto esfuerzo poner, y dónde la norma colombiana ya fijó un piso que el riesgo no puede bajar.' },
  objetivo: 'El objetivo de esta clase es que sepas decidir qué calificar, hasta dónde y con qué evidencia, distinguiendo lo que exige la norma de lo que decide tu análisis de riesgo.',
  gancho: {
    titulo: 'Diez semanas para un área nueva',
    texto: 'La planta de Guateque, en Boyacá, montó un área para un producto nuevo. Trae un sistema de agua purificada, un equipo de aire comprimido, un enfriador, una balanza, un sistema que registra la temperatura del cuarto y la iluminación del pasillo. Eulises, el ingeniero del proyecto, tiene tres personas y diez semanas. Su primer borrador califica todo con la misma profundidad y necesita el doble del tiempo disponible. Teodora, de aseguramiento, le dice que el problema no es el cronograma. Es que todavía no decidió qué toca de verdad el producto.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/equipo-carrera-farmaceutica.webp', ancho: 1920, alto: 768,
      alt: 'Equipo de profesionales de la industria farmacéutica reunido alrededor de una mesa de trabajo con documentos.',
      pie: 'Calificar no es firmar protocolos. Es decidir, antes de firmar, qué partes del área pueden cambiar la calidad del producto.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/materiales-de-una-sala-vistos-en-relieve.webp', ancho: 647, alto: 520,
      alt: 'Fotografías y mapas de relieve en tres dimensiones de cuatro materiales de superficie: aluminio, pintura negra, recubrimiento químico y laminado.',
      pie: 'Cuatro materiales de superficie, fotografiados y medidos en relieve. Las diferencias no se ven a simple vista, pero cambian cómo se limpia cada uno. Por eso el material entra en los requisitos antes de comprar, no después [3].',
      credito: { fuente: 'Petersen C, Urbano J, Hinzer A, et al. Microbiol Spectr. 2025;13(12):e02276-25, figura 1', url: 'https://doi.org/10.1128/spectrum.02276-25', licencia: 'CC BY 4.0', cambios: 'recorte de la parte superior de la figura' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/camara-instalada-para-contar-colonias.webp', ancho: 750, alto: 545,
      alt: 'Montaje de laboratorio con una cámara industrial en una carcasa protectora, un panel de luz y una caja de cultivo colocada debajo.',
      pie: 'Un equipo armado para una tarea concreta: fotografiar cajas de cultivo siempre igual. Calificarlo es demostrar que hace eso, con esa luz y esa distancia, no que la cámara funciona [7].',
      credito: { fuente: 'Hogekamp L, Hogekamp SH, Stahl MR. PLoS One. 2020;15(6):e0232869, figura 3', url: 'https://doi.org/10.1371/journal.pone.0232869', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si no existe un documento que diga qué debe hacer un equipo, ¿qué puedes calificar?',
      respuesta: 'Nada. La calificación compara el equipo contra un requisito escrito. Sin requisito solo queda describir lo que hay.',
    },
    {
      pregunta: '¿El análisis de riesgo sirve para hacer menos validación de la que pide la norma?',
      respuesta: 'No. Sirve para repartir el esfuerzo por encima del piso que fija la norma. En Colombia ese piso incluye un mínimo de tres lotes en la validación de procesos.',
    },
  ],
  objetivos: [
    'Clasificar los componentes de un área nueva por su impacto sobre la calidad del producto.',
    'Repartir el esfuerzo de calificación según esa clasificación, con un plan que quepa en el tiempo real.',
    'Distinguir el piso que fija la norma colombiana de lo que decide el análisis de riesgo.',
    'Justificar una frecuencia de calibración distinta para instrumentos críticos y no críticos.',
  ],
  conceptos: [
    { icono: 'FileText', termino: 'Requisito de usuario', definicion: 'El documento donde el usuario escribe qué debe hacer el equipo y bajo qué condiciones. Es la vara contra la que se compara todo lo demás.' },
    { icono: 'Layers', termino: 'Impacto directo', definicion: 'Un componente que toca el producto, modifica un atributo de calidad o genera un dato que sustenta una decisión de liberación.' },
    { icono: 'CornerDownRight', termino: 'Impacto indirecto', definicion: 'Un componente que no toca el producto pero sostiene a uno que sí, como el enfriador que mantiene la temperatura de una chaqueta.' },
    { icono: 'ClipboardCheck', termino: 'DQ, IQ, OQ y PQ', definicion: 'Las cuatro etapas que pide la norma colombiana: diseño, instalación, operación y desempeño. Cada una responde una pregunta distinta [1].' },
    { icono: 'BookOpen', termino: 'Plan maestro de validación', definicion: 'El documento donde quedan los elementos clave del programa de calificación y validación de la compañía. La Resolución 1160 lo exige por nombre [1].' },
  ],
  mapa: {
    centro: 'Calificar con el tiempo que hay',
    ramas: [
      { titulo: 'Primero el requisito', icono: 'FileText', nodos: ['Qué debe hacer', 'En qué condiciones', 'Quién lo aprueba'] },
      { titulo: 'Clasificar', icono: 'Layers', nodos: ['Directo', 'Indirecto', 'Sin impacto'] },
      { titulo: 'Las cuatro etapas', icono: 'ClipboardCheck', nodos: ['Diseño', 'Instalación', 'Operación', 'Desempeño'] },
      { titulo: 'El piso de la norma', icono: 'Scale', nodos: ['Tres lotes', 'Simulación aséptica', 'Revisión anual'] },
      { titulo: 'Después', icono: 'RefreshCw', nodos: ['Calibración', 'Mantenimiento', 'Recalificación'] },
    ],
  },
  secciones: [
    {
      titulo: 'El requisito va antes que el protocolo',
      parrafos: [
        'El borrador de Eulises empezaba por los protocolos. Teodora le propuso empezar por otro lado: una hoja por equipo con lo que ese equipo tiene que hacer y en qué condiciones.',
        'La diferencia no es de orden. Es de fondo. La calificación demuestra que algo cumple un requisito. Si el requisito no está escrito antes, el protocolo termina describiendo lo que el proveedor entregó.',
        'La Resolución 1160 ordena la secuencia en cuatro preguntas. El diseño responde si lo que se va a comprar cumple las buenas prácticas. La instalación, si se construyó e instaló según ese diseño. La operación, si funciona dentro de sus especificaciones. Y el desempeño, si el proceso produce de manera consistente un producto que cumple sus atributos de calidad [1].',
        'Hay un detalle del texto que suele pasarse por alto. La norma dice que cada compañía debe identificar los parámetros de calificación y validación necesarios para demostrar que los aspectos críticos de sus operaciones están controlados [1]. No trae una lista. Pide que la hagas.',
        'Eso es exactamente una decisión basada en riesgo, escrita en una norma colombiana de 2016.',
      ],
    },
    {
      titulo: 'Directo, indirecto y sin impacto',
      parrafos: [
        'Teodora propuso tres preguntas para cada componente del área. ¿Toca el producto o algo que entra al producto? ¿Puede cambiar un atributo de calidad? ¿Genera un dato que se usa para liberar?',
        'Si alguna respuesta es sí, el componente es de impacto directo. Si no toca el producto pero sostiene a uno que sí, es indirecto. Si ninguna de las tres aplica, no tiene impacto.',
        'Esta clasificación en tres grupos es una práctica extendida de la industria, no una exigencia escrita con esos nombres en la norma colombiana. Lo que sí exige la norma es más amplio: debe calificarse y validarse cualquier aspecto de la operación, incluidos los cambios significativos, que pueda afectar la calidad del producto directa o indirectamente [1].',
        'Por eso la clasificación sirve para graduar el esfuerzo, no para dejar cosas por fuera. Un componente sin impacto se verifica y se registra; no desaparece del plan.',
        'La guía ICH Q9 dice lo mismo desde el lado de la gestión de riesgos. Entre sus usos nombra determinar el alcance y la extensión de la calificación de instalaciones, edificios, equipos de producción e instrumentos de laboratorio [2]. Y en producción, definir el alcance de la verificación, la calificación y la validación, y separar los pasos críticos de los no críticos [2].',
      ],
    },
    {
      titulo: 'El piso que el riesgo no baja',
      parrafos: [
        'Aquí aparece el malentendido más caro de este tema. Mucha gente cree que un buen análisis de riesgo permite validar con menos lotes. En Colombia, no.',
        'La guía de inspección que acompaña a la Resolución 1160 pregunta, como ítem crítico, si las validaciones de proceso son prospectivas o concurrentes e incluyen como mínimo tres lotes que cumplan las especificaciones [4].',
        'La misma guía pregunta si la validación de limpieza involucra tres lotes en las mismas áreas y con los mismos equipos [4]. Y para medicamentos estériles, la norma pide tres corridas consecutivas satisfactorias de simulación del proceso aséptico [5].',
        'Entonces, ¿para qué sirve el riesgo aquí? Para decidir todo lo demás. Cuántos puntos se muestrean y dónde. Qué condición de peor caso se incluye. Cuántas corridas adicionales hacen falta cuando el proceso es nuevo. Con qué frecuencia se revisa después.',
        'La frase que Teodora dejó en el plan maestro fue corta: el riesgo agrega, no resta. Y el plan maestro de validación, que la norma exige por nombre, es donde eso queda escrito [1].',
        'Conviene además recordar que la calificación no es un ejercicio aislado. La norma pide que sea parte de un programa continuo basado en una revisión anual [1], y la guía ICH Q10 trata el control del proceso y su mejora como actividades del ciclo de vida completo [6].',
      ],
    },
    {
      titulo: 'Repartir diez semanas sin maquillar el plan',
      parrafos: [
        'Con la clasificación en la mano, el equipo rehízo el cronograma. Tres personas, cinco días por semana, diez semanas: 150 jornadas disponibles.',
        'El reparto que viene es un ejemplo. Las jornadas por nivel las acordó el equipo de Guateque con su experiencia, y quedaron escritas en el plan maestro que la norma exige [1]. Otra planta, con otros equipos, llegaría a números distintos y también estaría bien.',
        'Cuatro componentes quedaron de impacto directo: el agua purificada, el aire comprimido que llega al tanque, la balanza de pesaje y el sistema que registra la temperatura del cuarto. Este último entró por el tercer criterio: produce un dato que sustenta decisiones.',
        'Para cada uno, las cuatro etapas completas con muestreo y datos: 25 jornadas. Cuatro por 25 son 100 jornadas.',
        'El enfriador quedó de impacto indirecto. Se califica su instalación y se verifica que opera, sin el paquete completo de desempeño: 10 jornadas. La iluminación del pasillo quedó sin impacto: se verifica contra la ficha técnica y se registra, con 2 jornadas.',
        'El total son 112 jornadas y quedan 38 libres, algo más de la cuarta parte del tiempo. Ese margen no es holgura: es el espacio para las desviaciones que siempre aparecen cuando un equipo se enciende por primera vez.',
        'Eulises hizo la pregunta correcta antes de firmar. Si el margen se gasta, ¿qué se recorta? La respuesta que escribieron fue que no se recorta el alcance de los directos. Se corre la fecha de arranque o se pide ayuda, y eso lo decide el comité, no el cronograma.',
        'Teodora añadió una línea más. El plan también dice qué pasa después de cada etapa: cuánto se muestrea, con qué frecuencia se vigila y cuándo toca recalificar. La guía ICH Q9 nombra esa decisión aparte, como la extensión de las actividades de seguimiento [2].',
        'Esa línea evita el final más común de un proyecto de montaje. El área arranca, el equipo celebra, y seis meses después nadie sabe quién vigila qué.',
      ],
    },
    {
      titulo: 'Lo que pasa después de la firma',
      parrafos: [
        'Calificar un área es el comienzo. El estado calificado se mantiene con calibración, mantenimiento y recalificación, y la norma pide revisar el programa cada año [1].',
        'El área nueva llegó con 40 instrumentos. El primer borrador los calibraba todos cada seis meses, que son 80 calibraciones al año.',
        'El equipo aplicó la misma lógica del impacto. Doce instrumentos miden algo que define si un lote cumple o no: esos quedaron cada seis meses. Los otros 28 quedaron con calibración anual.',
        'La cuenta queda en 24 calibraciones de los críticos más 28 de los demás: 52 al año, frente a las 80 del borrador. La diferencia son 28 intervenciones que el equipo de metrología puede dedicar a los instrumentos que sí deciden.',
        'Las frecuencias no vienen de la norma. La Resolución 1160 pide calibración y mantenimiento, y la guía ICH Q9 nombra entre sus usos establecer los programas apropiados de calibración y mantenimiento [2]. El número concreto lo decide la empresa con su historial de desvíos.',
        'La guía de buenas prácticas de la Organización Mundial de la Salud lo mira desde el diseño. Pide que los equipos se ubiquen, diseñen, construyan, adapten y mantengan de modo que sirvan a las operaciones que se van a realizar, y que su disposición reduzca el riesgo de errores y permita limpiarlos y mantenerlos bien [8].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Clasificación del área nueva y jornadas asignadas',
      alt: 'Tabla con seis componentes del área nueva, el criterio que los clasifica, su nivel de impacto y las jornadas de calificación asignadas a cada uno.',
      columnas: ['Componente', 'Por qué', 'Impacto', 'Jornadas'],
      filas: [
        ['Agua purificada', 'Entra al producto', 'Directo', '25'],
        ['Aire comprimido al tanque', 'Contacta el producto', 'Directo', '25'],
        ['Balanza de pesaje', 'Define la cantidad de cada material', 'Directo', '25'],
        ['Registro de temperatura del cuarto', 'Genera un dato de liberación', 'Directo', '25'],
        ['Enfriador de la chaqueta', 'Sostiene un equipo directo', 'Indirecto', '10'],
        ['Iluminación del pasillo', 'No toca el producto ni su dato', 'Sin impacto', '2'],
        ['Total', 'Sobre 150 jornadas disponibles', 'Mixto', '**112**'],
      ],
      nota: 'Jornadas de ejemplo para tres personas durante diez semanas. Quedan 38 jornadas de margen.',
      fuente: 'Cálculo propio sobre los criterios de la Resolución 1160, Anexo 1, numeral 4.4 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'El riesgo agrega, no resta',
      texto: 'La guía de inspección de la Resolución 1160 pregunta, como ítem crítico, si la validación de proceso incluye al menos tres lotes, y si la validación de limpieza involucra tres lotes en las mismas áreas y equipos [4]. Para estériles, la norma pide tres corridas consecutivas satisfactorias de simulación aséptica [5]. Ningún análisis de riesgo autoriza bajar de ahí.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Calibración de los 40 instrumentos: dos planes comparados',
      alt: 'Tabla que compara calibrar los cuarenta instrumentos cada seis meses con un plan que separa doce críticos semestrales y veintiocho no críticos anuales.',
      columnas: ['Plan', 'Instrumentos', 'Frecuencia', 'Calibraciones al año'],
      filas: [
        ['Borrador', '40', 'Cada seis meses', '80'],
        ['Por riesgo, críticos', '12', 'Cada seis meses', '24'],
        ['Por riesgo, no críticos', '28', 'Anual', '28'],
        ['Por riesgo, total', '40', 'Mixta', '**52**'],
      ],
      nota: 'Números de ejemplo. Las frecuencias las decide cada empresa con su historial, y deben quedar escritas.',
      fuente: 'Cálculo propio; el uso del riesgo para fijar programas de calibración está en ICH Q9(R1), Anexo II.4 [2].',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Qué nivel de calificación le corresponde a este componente?',
      alt: 'Flujo de tres preguntas que clasifica un componente como de impacto directo, indirecto o sin impacto y asigna el nivel de calificación correspondiente.',
      preguntas: [
        {
          pregunta: '¿Toca el producto, o toca algo que entra al producto?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Impacto directo. Las cuatro etapas completas, con datos.', tono: 'alto' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Puede cambiar un atributo de calidad, o produce un dato de liberación?',
          respuestas: [
            { cuando: 'Sí, cualquiera de las dos', hacer: 'Impacto directo, aunque nunca toque el producto.', tono: 'alto' },
            { cuando: 'No', hacer: 'Pasa a la última pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Sostiene a un componente de impacto directo?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Impacto indirecto. Instalación y verificación de operación.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Sin impacto. Verificación contra ficha técnica y registro.', tono: 'bien' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un sensor mide la temperatura de un cuarto y su registro se adjunta al expediente del lote. No toca el producto. ¿Cómo lo clasificas?',
      opciones: [
        { texto: 'Sin impacto, porque el sensor está en la pared y nunca entra en contacto con el material que se fabrica.', correcta: false, retro: 'El contacto físico es solo uno de los tres criterios. El dato que sustenta una liberación pesa igual.' },
        { texto: 'De impacto directo, porque genera un dato de liberación.', correcta: true, retro: 'Así es. Si el dato sustenta la decisión, el sistema que lo produce es directo.' },
        { texto: 'De impacto indirecto, porque solo acompaña al proceso sin modificar ninguno de sus parámetros de operación.', correcta: false, retro: 'Indirecto sería si sostuviera a otro equipo. Aquí el sensor es la fuente del dato.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Tu análisis de riesgo concluye que el proceso es muy robusto. ¿Puedes validarlo con dos lotes en Colombia?',
      opciones: [
        { texto: 'Sí, siempre que el informe de riesgo esté firmado por el director técnico y quede en el plan maestro.', correcta: false, retro: 'Ninguna firma cambia un ítem crítico de la guía de inspección.' },
        { texto: 'No. La guía de inspección pregunta por un mínimo de tres lotes y eso es un piso.', correcta: true, retro: 'Correcto. El riesgo sirve para decidir qué más haces, no para bajar del mínimo.' },
        { texto: 'Sí, si el producto es de bajo riesgo sanitario y la empresa documenta la justificación con datos históricos.', correcta: false, retro: 'El historial ayuda a diseñar la validación, pero no reemplaza el mínimo que pide la guía.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: '¿Vas a recibir una visita de certificación?', texto: 'Este artículo explica cómo se prepara una planta y qué se revisa en la visita.', boton: 'Ver la preparación', ruta: '/articulos/como-preparar-auditoria-certificacion' },
    { titulo: 'Mide lo que sabes de regulación', texto: 'El examen de asuntos regulatorios incluye preguntas de calificación, validación y certificación.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'El cronograma que sí cabe',
    enunciado: 'Eulises tiene tres personas durante diez semanas. Debe calificar seis componentes: agua purificada, aire comprimido al tanque, balanza de pesaje, registro de temperatura del cuarto, enfriador de la chaqueta e iluminación del pasillo. Las jornadas por nivel son un ejemplo acordado con su equipo.',
    pasos: [
      { titulo: 'Contar el tiempo real', accion: 'Tres personas por cinco días por diez semanas dan 150 jornadas.', porque: 'Un plan que no empieza por el tiempo disponible termina ajustándose con recortes improvisados.' },
      { titulo: 'Clasificar con las tres preguntas', accion: 'Cuatro componentes resultan de impacto directo, uno indirecto y uno sin impacto.', porque: 'El registro de temperatura entra como directo por el dato, aunque no toque el producto.' },
      { titulo: 'Asignar jornadas por nivel', accion: 'Cuatro directos por 25 jornadas dan 100. El indirecto suma 10 y el de sin impacto, 2.', porque: 'La profundidad de la evidencia cambia con el impacto, no con el tamaño del equipo.' },
      { titulo: 'Revisar si cabe', accion: '100 más 10 más 2 son 112 jornadas. Sobre 150 disponibles, quedan 38 de margen.', porque: 'Un margen cercano a la cuarta parte absorbe las desviaciones del arranque sin tocar el alcance.' },
      { titulo: 'Dejar escrita la regla de recorte', accion: 'Si el margen se agota, se corre la fecha o se suman personas. El alcance de los directos no se toca.', porque: 'Esa decisión se toma mejor antes de la presión del arranque que durante.' },
    ],
    conclusion: 'El plan queda en 112 jornadas con 38 de margen, y con una regla escrita para cuando el margen se acabe. Lo que hizo que cupiera no fue trabajar más rápido: fue dejar de tratar la iluminación del pasillo como si fuera el sistema de agua.',
  },
  practica: {
    titulo: 'Un plan que no cabe', objetivo: 2,
    enunciado: 'Otra planta tiene dos personas durante seis semanas para calificar cuatro componentes: un tanque de mezcla, un sistema de aire comprimido, una balanza y un enfriador que sostiene al tanque. Los tres primeros son de impacto directo y necesitan 20 jornadas cada uno. El enfriador es indirecto y necesita 8. Los números son un ejemplo.',
    preguntas: [
      '¿Cuántas jornadas hay disponibles y cuántas pide el plan?',
      '¿Qué tan grande es la diferencia y qué significa?',
      '¿Cuáles son las salidas razonables y cuál no lo es?',
    ],
    pistas: [
      'Las jornadas disponibles salen de multiplicar personas por días hábiles por semanas.',
      'Compara el total pedido contra el disponible antes de pensar en soluciones.',
      'Pregúntate qué pasa con el producto si recortas la evidencia de un componente directo.',
    ],
    solucion: [
      '**Disponibles:** dos personas por cinco días por seis semanas dan 60 jornadas.',
      '**Pedidas:** tres directos por 20 dan 60, más 8 del indirecto, suman 68.',
      '**Diferencia:** faltan 8 jornadas, y eso sin ningún margen para desviaciones. El plan no cabe.',
      '**Salidas razonables:** correr la fecha de arranque, sumar una persona, o arrancar por etapas calificando primero lo que el primer producto necesita.',
      '**Lo que no es salida:** recortar la evidencia de los componentes directos para que el cronograma cuadre en el papel.',
    ],
  },
  caso: {
    titulo: 'El proveedor trae su propio protocolo', objetivo: 1,
    contexto: 'El proveedor del sistema de agua entrega un paquete completo de protocolos de instalación y operación, ya diligenciados y firmados por su técnico durante el montaje. Propone que la planta solo firme la aceptación para ahorrar tres semanas.',
    pregunta: '¿Qué hace Eulises?',
    opciones: [
      { texto: 'Revisa los protocolos contra el requisito de usuario y ejecuta lo que falte, dejando constancia de qué se aceptó y por qué.', correcta: true, retro: 'Correcto. El trabajo del proveedor sirve como evidencia, pero la planta responde por la comparación contra su propio requisito.' },
      { texto: 'Firma la aceptación, porque el proveedor conoce el equipo mejor que nadie y sus protocolos son más completos que los de la planta.', correcta: false, retro: 'Conocer el equipo no es lo mismo que conocer el uso previsto en esta planta, que es lo que el requisito describe.' },
      { texto: 'Rechaza todo el paquete y repite cada prueba desde cero para que la evidencia sea enteramente propia.', correcta: false, retro: 'Repetir lo que ya está demostrado gasta el margen que hará falta después. Lo que toca es revisar y completar.' },
      { texto: 'Acepta la instalación y repite solo la operación, porque la instalación es un asunto puramente mecánico del montaje.', correcta: false, retro: 'La instalación también se compara contra el diseño aprobado. Separarla así deja un hueco en la cadena.' },
    ],
  },
  errores: [
    { error: 'Escribir el protocolo antes que el requisito de usuario.', correccion: 'Define primero qué debe hacer el equipo. El protocolo compara contra eso, no contra la ficha del proveedor.' },
    { error: 'Calificar todo con la misma profundidad.', correccion: 'Clasifica por impacto y reparte el esfuerzo. ICH Q9 nombra justamente ese uso del riesgo [2].' },
    { error: 'Creer que un buen análisis de riesgo permite validar con menos lotes.', correccion: 'La guía de inspección colombiana pregunta por un mínimo de tres lotes, como ítem crítico [4].' },
    { error: 'Dejar los componentes sin impacto fuera del plan.', correccion: 'Se verifican y se registran. Quedan en el plan con menos jornadas, no fuera de él.' },
    { error: 'Tratar la calificación como un hito que se cierra y se archiva.', correccion: 'La norma pide un programa continuo con revisión anual, sostenido por calibración y mantenimiento [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las tres preguntas que clasifican un componente?', respuesta: 'Si toca el producto o algo que entra en él, si puede cambiar un atributo de calidad y si genera un dato de liberación.' },
    { objetivo: 1, pregunta: '¿Qué es un componente de impacto indirecto?', respuesta: 'Uno que no toca el producto pero sostiene a otro que sí, como un enfriador que mantiene la temperatura de una chaqueta.' },
    { objetivo: 2, pregunta: '¿Por qué conviene dejar escrito qué se recorta si el margen se agota?', respuesta: 'Porque bajo la presión del arranque la tentación es recortar evidencia de los componentes directos, que es justo lo que no debe tocarse.' },
    { objetivo: 3, pregunta: '¿Qué cuatro etapas pide la Resolución 1160 y qué responde cada una?', respuesta: 'Diseño, si cumple las buenas prácticas; instalación, si se construyó según el diseño; operación, si funciona en especificación; desempeño, si el proceso produce de manera consistente.' },
    { objetivo: 3, pregunta: '¿Qué mínimo fija la guía de inspección para la validación de procesos?', respuesta: 'Al menos tres lotes que cumplan las especificaciones, en validación prospectiva o concurrente, y es un ítem crítico.' },
    { objetivo: 4, pregunta: '¿De dónde salen las frecuencias de calibración?', respuesta: 'De la decisión de la empresa, basada en la criticidad del instrumento y su historial. La norma pide el programa, no el número.' },
  ],
  resumen: [
    'Sin **requisito escrito** no hay nada que calificar: el protocolo compara contra él.',
    'Clasifica en **directo, indirecto y sin impacto** para repartir el esfuerzo, no para excluir.',
    'La norma colombiana ordena **diseño, instalación, operación y desempeño** [1].',
    'El riesgo **agrega**: el mínimo de tres lotes de la guía de inspección no se negocia [4].',
    'El estado calificado se mantiene con **calibración, mantenimiento y revisión anual** [1].',
  ],
  referencias: [
    R1160('Anexo 1, numerales 4.1 a 4.11'),
    Q9('Anexo II.4 y II.6'),
    PETERSEN,
    R1160('Anexo 3, numerales 4.3.5 y 12.55.1'),
    R1160('Anexo 2, numeral 4.25'),
    Q10('Sección 3'),
    HOGEKAMP,
    TRS986('Anexo 2, numeral 13.1'),
  ],
  keywords: [
    'calificación basada en riesgo', 'validación de procesos Colombia', 'DQ IQ OQ PQ Resolución 1160', 'plan maestro de validación',
    'impacto directo e indirecto equipos', 'tres lotes validación', 'frecuencia de calibración por criticidad', 'requisitos de usuario equipos',
  ],
};
