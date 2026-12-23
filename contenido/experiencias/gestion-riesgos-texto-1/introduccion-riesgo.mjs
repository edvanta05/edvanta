/**
 * Clase 1. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1). Leído en lo que se cita: Resolución 1160 (numeral
 * 2.1 del Anexo 1), OMS TRS 981 Anexo 2, OMS TRS 986 (1.8 y 1.9), Spoerk 2020 y Perez 2018.
 * Solo resumen: Izutsu 2023 (caso de Japón). Por eso no se cuenta cómo entró el inductor
 * del sueño al lote ni cuántas personas se afectaron: el resumen no lo dice.
 *
 * El caso de Caloto, sus personas y sus cifras son inventados.
 */
import { IZUTSU, Q9, SPOERK, PEREZ, TRS981, R1160, TRS986 } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: por qué gestionar el riesgo en la calidad farmacéutica',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. Aquí vas a aprender a hacer algo que parece de adivinos y no lo es: encontrar el problema antes de que llegue al paciente. No necesitas saber de estadística ni haber trabajado en una planta. Basta con que alguna vez hayas dicho «menos mal que me di cuenta». De esa frase sale toda la clase.' },
  objetivo: 'El objetivo de esta clase es que entiendas para qué sirve gestionar el riesgo de calidad, qué tres preguntas lo ponen en marcha y qué cosas no se pueden justificar con él.',
  gancho: {
    titulo: 'Dos tambores casi iguales',
    texto: 'Son las cinco y cuarenta de la mañana en una planta de Caloto, Cauca. Yolima pesa las materias primas del primer lote. Frente a ella hay dos tambores azules, del mismo proveedor, con un polvo blanco adentro. Mete la cuchara en uno, levanta la vista y lee la etiqueta otra vez. No es la lactosa. Es un principio activo. Saca la cuchara, cambia de tambor y termina a tiempo. Cuando lo cuenta en el cambio de turno, su jefe le dice: «Tranquila, no pasó nada». ¿De verdad no pasó nada?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un equipo de farmacia reunido escucha a una persona que explica un tema.',
      pie: 'Gestionar riesgos empieza así: un equipo que habla de lo que podría fallar antes de que falle.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/tornillos-de-extrusora-antes-y-despues-de-limpiar.webp', ancho: 797, alto: 241,
      alt: 'Dos pares de tornillos metálicos largos. Los de arriba tienen restos blancos y opacos entre las roscas. Los de abajo brillan y se ven limpios.',
      pie: 'Son los tornillos de una máquina que mezcla y funde polvos para hacer medicamentos. Los de arriba se limpiaron pasando solo polímero, y todavía guardan residuo. Los de abajo recibieron además un lavado con solvente. Mirando solo el material que salía de la máquina, los dos casos habrían parecido limpios [4].',
      credito: { fuente: 'Spoerk M, Koutsamanis I, Matić J, et al. Pharmaceutics. 2020;12(6):588, figura 6', url: 'https://doi.org/10.3390/pharmaceutics12060588', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/contaminacion-invisible-bajo-luz-ultravioleta.webp', ancho: 694, alto: 521,
      alt: 'Fila de paletas de madera bajo luz ultravioleta. Dentro de un círculo rosado se ve una mancha azul brillante.',
      pie: 'En este experimento untaron una loción invisible por fuera de un empaque y en los guantes. Después, personas con experiencia lo abrieron con técnica aséptica. La mancha azul muestra dónde quedó tocado el contenido estéril. Con la luz normal nadie la habría visto [5].',
      credito: { fuente: 'Perez P, Bush TR, Hong HG, et al. PLoS One. 2018;13(11):e0206892, figura 1', url: 'https://doi.org/10.1371/journal.pone.0206892', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Yolima corrigió a tiempo y el lote salió bien. ¿Qué parte del problema sigue en el cuarto de pesaje?',
      respuesta: 'Los dos tambores. Siguen siendo iguales, siguen juntos y mañana puede pesar otra persona, con más sueño o con más afán.',
    },
    {
      pregunta: 'Piensa en tu trabajo. ¿Qué cosa sale bien casi siempre porque alguien está muy atento?',
      respuesta: 'Eso que pensaste es un buen candidato para gestionar. Cuando la calidad depende de que una persona no parpadee, el riesgo está ahí, aunque todavía no tenga nombre.',
    },
  ],
  objetivos: [
    'Explicar por qué un lote que cumple no demuestra que el riesgo esté controlado.',
    'Diferenciar una respuesta reactiva de una gestión proactiva del riesgo.',
    'Aplicar las tres preguntas básicas del riesgo a una situación de tu trabajo.',
    'Reconocer qué no se puede justificar con una evaluación de riesgos.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Riesgo', definicion: 'La combinación de dos cosas: qué tan probable es que ocurra un daño y qué tan grave sería [1].' },
    { icono: 'ShieldCheck', termino: 'Gestión de riesgos de calidad', definicion: 'Un proceso ordenado para evaluar, controlar, comunicar y revisar los riesgos que amenazan la calidad del medicamento [1]. En los documentos la verás con sus siglas en inglés, QRM.' },
    { icono: 'Eye', termino: 'Proactivo', definicion: 'Que actúa antes. Busca lo que podría fallar cuando todavía no ha fallado. Lo contrario es reactivo: esperar el problema y responder.' },
    { icono: 'Users', termino: 'Protección del paciente', definicion: 'El punto final de cualquier evaluación. Si un riesgo de calidad no se conecta con la persona que toma el medicamento, el análisis quedó a medias [1].' },
  ],
  mapa: {
    centro: 'Por qué gestionar el riesgo',
    ramas: [
      { titulo: 'Qué buscamos', icono: 'Target', nodos: ['Que el daño no llegue al paciente', 'Que el medicamento no falte', 'Decidir con ciencia'] },
      { titulo: 'Tres preguntas', icono: 'Search', nodos: ['Qué puede salir mal', 'Qué tan probable es', 'Qué consecuencias tendría'] },
      { titulo: 'Dos principios', icono: 'Scale', nodos: ['Ciencia y paciente', 'Esfuerzo según el riesgo'] },
      { titulo: 'Qué no permite', icono: 'Gavel', nodos: ['Saltarse la norma', 'Defender lo inaceptable', 'Ahorrar a costa del paciente'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un antifúngico que daba sueño',
      parrafos: [
        'Japón, 2020. Varias personas toman unas tabletas de itraconazol, un medicamento contra los hongos. Es un genérico, de los que se entregan sin pensarlo dos veces. Pero ese lote traía algo más: **rilmazafona**, un inductor del sueño [2].',
        'Piensa en lo que significa. Alguien se toma la pastilla del hongo, sale a trabajar o se sube al carro, y se duerme. Hubo efectos adversos graves y accidentes [2].',
        'Las autoridades inspeccionaron a ese fabricante y encontraron muchos incumplimientos de las buenas prácticas de manufactura. Luego fueron a otros, y aparecieron más. Vinieron las suspensiones temporales. Y con las suspensiones llegó un segundo problema, más silencioso: empezaron a **faltar medicamentos** en los hospitales [2].',
        'Fíjate en que hay dos daños. El primero es el de quien recibió un producto contaminado. El segundo es el de quien fue por su tratamiento y no lo encontró. Los dos nacieron en el mismo lugar, en la forma de trabajar de una fábrica.',
        'Quienes estudiaron el caso no se quedan en ese lote. Hablan de problemas de gestión de la calidad que venían de años, mientras la producción crecía rápido [2]. En otras palabras, el riesgo ya vivía ahí. Lo que cambió en 2020 fue que se notó.',
      ],
    },
    {
      titulo: 'Que no haya pasado nada no es una prueba',
      parrafos: [
        'Volvamos a Caloto. El jefe de Yolima dijo que no pasó nada. Y tiene razón a medias: no hubo daño. Pero sí hubo una advertencia gratis.',
        'La guía internacional que vamos a usar en todo el curso se llama ICH Q9. Define el riesgo con dos ingredientes: la **probabilidad** de que ocurra un daño y su **gravedad** [1]. En la definición no aparece la palabra «ocurrió». El riesgo existe antes del accidente.',
        'Hay dos maneras de vivir con eso. La reactiva espera: cuando llega la queja, investiga, corrige y respira. La proactiva se adelanta: mira los dos tambores un martes cualquiera y pregunta qué pasaría si hoy pesa alguien nuevo.',
        'Las dos hacen falta, porque siempre se escapará algo. La Organización Mundial de la Salud lo dice así: la gestión de riesgos sirve hacia adelante y también hacia atrás [3]. Pero si solo trabajas hacia atrás, el paciente se convierte en tu sistema de alarma.',
        'Queda una trampa. A veces uno mira el producto, lo ve bien y se tranquiliza. Un grupo de investigadores limpió una máquina y analizó el material que iba saliendo. A los cuatro minutos ya no se detectaba nada del fármaco anterior. Cuando la desarmaron, algunas partes todavía estaban contaminadas [4]. El producto decía «limpio». El equipo decía otra cosa.',
      ],
    },
    {
      titulo: 'Tres preguntas que caben en una servilleta',
      parrafos: [
        'Suena a trabajo de comités y formatos largos. A veces lo es. Pero el corazón son tres preguntas, y las trae la propia guía: **qué podría salir mal, qué tan probable es que salga mal y qué consecuencias tendría** [1].',
        'Hagámoslas con los tambores. ¿Qué podría salir mal? Que alguien pese el principio activo creyendo que es lactosa. ¿Qué tan probable es? Los envases son iguales, están uno al lado del otro y el turno empieza antes del amanecer. No es raro. Además, acaba de estar a punto de ocurrir.',
        '¿Y las consecuencias? Un lote con mucho más fármaco del que dice la etiqueta. Si el control de calidad lo detecta, se pierde el lote. Si no lo detecta, una persona recibe una sobredosis en una pastilla que parece normal.',
        'Nota cómo cambió la conversación. Empezamos con «casi me equivoco» y terminamos hablando de una sobredosis. Nadie exageró. Solo seguimos el hilo hasta el paciente.',
        'Tampoco hizo falta una fórmula. En este curso aprenderás a poner puntajes, a usar matrices y a armar árboles de fallas. Todas esas herramientas son maneras más ordenadas de contestar las mismas tres preguntas. Si un día te pierdes en medio de una tabla de colores, vuelve a ellas.',
        'Con esas respuestas ya puedes decidir algo. Y casi siempre la primera idea buena no es pedir más cuidado. Es cambiar la situación: separar los tambores, marcarlos distinto, hacer que un lector de código confirme el nombre antes de abrir.',
      ],
    },
    {
      titulo: 'Dos principios que ponen orden',
      parrafos: [
        'En una planta hay miles de cosas que podrían fallar. Si las analizas todas con la misma fuerza, no terminas nunca. Para eso están los dos principios de la guía.',
        'El primero dice que la evaluación se apoya en el **conocimiento científico** y se conecta al final con la **protección del paciente** [1]. Quiere decir que no alcanza con una opinión, ni con pensar en lo que le molesta al auditor. Importa lo que se sabe del producto y lo que le puede pasar a quien lo usa.',
        'El segundo dice que el esfuerzo, la formalidad y los documentos van **a la medida del riesgo** [1]. Un rayón en la caja de cartón no merece el mismo estudio que un principio activo mal pesado. Trabajar mucho en lo pequeño también es peligroso, porque le quita tiempo a lo grande.',
        'Piensa en una casa con goteras. Una cae sobre la cuna del bebé y otra sobre el patio. Nadie convoca una reunión para decidir cuál se arregla primero. En la planta cuesta más verlo, porque las goteras tienen códigos y las reportan personas distintas. Los dos principios sirven para volver a ver la cuna.',
        'La Organización Mundial de la Salud tiene su propia guía sobre el tema y pide lo mismo. Agrega que el proceso debe ser vivo: se repite, responde a los cambios y ayuda a mejorar [6]. Una evaluación guardada en una carpeta desde hace cinco años describe una planta que ya no existe.',
      ],
    },
    {
      titulo: 'Lo que ninguna evaluación puede justificar',
      parrafos: [
        'Aquí viene la parte incómoda. Una evaluación de riesgos bien escrita da mucha seguridad, y por eso se presta para abusos. La frase «hicimos el análisis y salió bajo» puede convertirse en un permiso para todo.',
        'ICH Q9 le pone un límite claro. La gestión de riesgos ayuda a cumplir, pero **no quita la obligación de cumplir** la norma. Tampoco se puede usar para defender una práctica que sería inaceptable [1]. La OMS dice algo parecido sobre el dinero: no es correcto ahorrar costos si eso perjudica al paciente [6].',
        'En Colombia esa norma es la Resolución 1160 de 2016. Ahí las buenas prácticas de manufactura se orientan, sobre todo, a bajar los riesgos propios de fabricar medicamentos. Nombra dos: la **contaminación cruzada** y las **mezclas**, por ejemplo por un mal etiquetado del envase [7]. Los tambores de Yolima están en esa segunda palabra.',
        'Entonces conviene separar tres cosas desde hoy. La resolución es **obligación**. Las guías de ICH y de la OMS son **recomendaciones** técnicas de mucho peso. Y las decisiones de tu empresa, como usar un lector de código, son **práctica propia**. Cada vez que alguien diga «es que lo exige la norma», pregunta cuál de las tres es.',
        '¿Y Yolima? No aceptó el «no pasó nada». Esa misma semana llenó un reporte de una página con las tres preguntas. El equipo separó los tambores en dos estantes y puso el lector. A los dos meses el lector rechazó un tambor equivocado, con otra persona en el turno. Tampoco pasó nada. Pero esta vez alguien lo había decidido.',
        'Ese es el oficio que vas a aprender. En esta unidad verás las palabras, las guías y la norma colombiana. Después vendrán el proceso completo, las herramientas y los casos de planta: limpieza, proveedores, cadena de frío y datos.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Una falla, dos daños',
      alt: 'Un lote contaminado en Japón produjo efectos adversos y accidentes, inspecciones con incumplimientos y, después, falta de medicamentos en los hospitales.',
      origen: 'Un lote de itraconazol contaminado con un inductor del sueño',
      nodos: [
        { icono: 'AlertTriangle', titulo: 'Las personas que lo tomaron', efecto: 'Efectos adversos graves y accidentes', texto: 'El daño por un producto de mala calidad [2].', tono: 'alto' },
        { icono: 'Search', titulo: 'Las fábricas', efecto: 'Inspecciones y suspensiones', texto: 'Aparecen incumplimientos también en otras empresas [2].', tono: 'alerta' },
        { icono: 'Package', titulo: 'Los hospitales', efecto: 'Medicamentos que no llegan', texto: 'El daño por un producto que falta [2].', tono: 'alto' },
      ],
      resultado: 'La calidad falla dos veces: cuando el medicamento hace daño y cuando no está.',
      fuente: 'Izutsu y colaboradores [2].',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'La misma planta, dos maneras de trabajar',
      alt: 'La forma reactiva empieza con una queja y pregunta qué falló; la proactiva empieza con una observación y pregunta qué podría fallar.',
      columnas: ['Pregunta', 'Reactiva', 'Proactiva'],
      filas: [
        ['¿Cuándo empieza?', 'Con una queja, una desviación o un retiro', 'Con una observación, un cambio o un proceso nuevo'],
        ['¿Qué busca saber?', 'Qué falló', 'Qué **podría** fallar'],
        ['¿Quién da la alarma?', 'A veces, el paciente', 'El equipo'],
        ['¿Qué deja?', 'Una corrección', 'Un control que ya estaba cuando hizo falta'],
        ['Con los dos tambores', 'Se investiga después del lote malo', 'Se separan después del susto'],
      ],
      nota: 'No tienes que escoger una. Se trata de que la segunda le quite trabajo a la primera.',
      fuente: 'elaboración propia a partir de ICH Q9 [1] y OMS [3].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Las tres preguntas',
      texto: '¿Qué puede salir mal? ¿Qué tan probable es? ¿Qué consecuencias tendría? Escríbelas en ese orden y no te detengas hasta llegar al paciente [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál de estas acciones es proactiva?',
      opciones: [
        { texto: 'Investigar por qué un lote salió rechazado y corregir la causa.', correcta: false, retro: 'Hace falta, pero empieza cuando el problema ya ocurrió. Es una respuesta reactiva, aunque esté muy bien hecha.' },
        { texto: 'Revisar qué podría fallar antes de estrenar una mezcladora.', correcta: true, retro: 'Exacto. Nadie se ha quejado y ningún lote se ha perdido. La pregunta llega antes que el problema.' },
        { texto: 'Llamar a los clientes para retirar un lote con una falla.', correcta: false, retro: 'Un retiro protege a las personas y debe ser rápido. Pero responde a algo que ya salió de la planta.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una norma obligatoria pide un control. El equipo hace una evaluación, le da «riesgo bajo» y propone quitarlo. ¿Qué respondes?',
      opciones: [
        { texto: 'Que se puede quitar, porque la evaluación demostró que el riesgo es bajo.', correcta: false, retro: 'La gestión de riesgos ayuda a cumplir mejor. No libera de la obligación de cumplir [1].' },
        { texto: 'Que se puede quitar si la dirección firma y acepta el riesgo.', correcta: false, retro: 'Una firma no cambia una obligación legal. La dirección puede aceptar un riesgo residual, no un incumplimiento.' },
        { texto: 'Que el control se queda, y la evaluación sirve para aplicarlo mejor.', correcta: true, retro: 'Así es. El análisis puede decirte dónde poner más atención, pero el piso lo pone la norma.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: '¿Quieres ver el tema en otras industrias?', texto: 'Este artículo cuenta cómo se gestionan los riesgos en cualquier sistema de calidad, con ejemplos fáciles.', boton: 'Leer el artículo', ruta: '/articulos/gestion-de-riesgos-en-calidad' },
    { titulo: 'Mira con qué base empiezas', texto: 'El examen de calidad farmacéutica es corto. Te muestra qué temas te conviene repasar mientras avanzas.', boton: 'Hacer el examen de calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'De un susto a una página útil',
    enunciado: 'Yolima quiere contar lo de los tambores sin que parezca una confesión. Tiene una hoja en blanco y diez minutos.',
    pasos: [
      { titulo: 'Contar el hecho', accion: 'Escribe: «A las 5:40 abrí el tambor del principio activo creyendo que era lactosa. Lo noté al releer la etiqueta. No se pesó nada de ese tambor».', porque: 'El hecho va primero y sin adjetivos. Quien lea debe poder imaginarse la escena.' },
      { titulo: 'Qué puede salir mal', accion: 'Anota: «Que se pese el principio activo en lugar de la lactosa».', porque: 'Una frase que describe una falla concreta. «Error humano» no dice nada y no se puede controlar.' },
      { titulo: 'Qué tan probable es', accion: 'Pregunta en los otros turnos y encuentra que a dos compañeros les pasó algo parecido este año. Lo anota.', porque: 'La probabilidad se apoya en datos cuando los hay. Tres veces en un año ya no es mala suerte.' },
      { titulo: 'Qué consecuencias tendría', accion: 'Escribe: «Un lote con dosis muy alta. Si no se detecta, una sobredosis».', porque: 'Llegar hasta el paciente ayuda a la dirección a ver la prioridad.' },
    ],
    conclusion: 'La página termina con una propuesta: separar los tambores y poner un lector de código. No acusa a nadie, no asusta de más y se puede decidir en una reunión corta. Las cifras de este ejemplo son inventadas.',
  },
  practica: {
    titulo: 'La nevera que avisa tarde', objetivo: 3,
    enunciado: 'En un depósito, una nevera guarda vacunas entre 2 y 8 grados. El termómetro se lee dos veces al día, a las siete de la mañana y a las cinco de la tarde. Los domingos nadie va. En la zona se va la luz unas dos veces al mes. Hasta hoy ninguna vacuna se ha dañado, y por eso el tema nunca ha llegado a una reunión.',
    preguntas: [
      '¿Qué puede salir mal? Escríbelo en una sola frase, hasta el paciente.',
      '¿Qué dato del enunciado te habla de la probabilidad?',
      '¿Qué cambiarías que no dependa de que alguien esté más atento?',
    ],
    pistas: [
      'Piensa en un corte de luz un sábado por la noche.',
      'Busca lo que se repite cada mes y lo que pasa los domingos.',
      'Un aparato puede avisar aunque no haya nadie.',
    ],
    solucion: [
      '**Qué puede salir mal:** la nevera pierde frío un domingo, nadie lo ve, y el lunes se aplica una vacuna que perdió su efecto. La persona cree que está protegida y no lo está.',
      '**Probabilidad:** hay unos dos cortes al mes y un día entero sin lectura cada semana. No es un evento extraño.',
      '**Qué cambiar:** un registrador que mida solo y mande una alarma al teléfono, y una planta de respaldo. Poner un letrero de «revisar con cuidado» dejaría el domingo igual.',
      'Que nunca se haya dañado una vacuna puede significar que todo va bien. También puede significar que nadie se dio cuenta.',
    ],
  },
  caso: {
    titulo: 'La reunión de los lunes', objetivo: 1,
    contexto: 'El reporte de Yolima llega a la reunión semanal. El gerente de planta lo lee y dice: «Llevamos cuatro años sin un solo lote rechazado por mezcla. Mover los estantes cuesta plata. Yo diría que el riesgo está controlado». Te piden tu opinión.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Que tiene razón, porque cuatro años de lotes conformes demuestran que el control actual funciona bien.', correcta: false, retro: 'Los lotes dicen que no hubo daño. No dicen que haya un control. Hoy lo único que separa los dos tambores es que alguien relea la etiqueta.' },
      { texto: 'Que se capacite otra vez a todo el personal de pesaje, porque el error nace de no leer bien las etiquetas.', correcta: false, retro: 'Yolima leyó bien, y por eso lo notó. Capacitar puede sumar, pero deja iguales los tambores, el estante y la hora.' },
      { texto: 'Que se pare el pesaje de toda la planta hasta tener un estudio completo de todas las materias primas.', correcta: false, retro: 'El esfuerzo debe ir a la medida del riesgo. Aquí la situación está clara y tiene un arreglo sencillo que se puede hacer esta semana.' },
      { texto: 'Que los lotes buenos no miden este riesgo, y que separar los tambores cuesta poco frente a una sobredosis.', correcta: true, retro: 'Eso pone cada cosa en su sitio. Hubo un aviso, la consecuencia posible es grave y la solución es proporcional.' },
    ],
  },
  errores: [
    { error: 'Decir «nunca ha pasado» como si fuera un argumento.', correccion: 'Pregunta qué lo ha impedido. Si la respuesta es «la suerte» o «que Fulana es muy cuidadosa», no hay un control.' },
    { error: 'Hacer la evaluación después de tomar la decisión, para respaldarla.', correccion: 'La evaluación va antes. Si ya sabes el resultado que necesitas, estás escribiendo una excusa.' },
    { error: 'Terminar el análisis en el lote perdido.', correccion: 'Da un paso más. Pregunta qué le pasa a la persona si ese lote sale, o si ese medicamento falta.' },
    { error: 'Tratar todos los riesgos con el mismo formato y el mismo comité.', correccion: 'El esfuerzo se ajusta al riesgo [1]. Lo pequeño se resuelve rápido para dejarle tiempo a lo grave.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Un colega dice que su proceso no tiene riesgo porque todos los lotes cumplen. ¿Qué le explicas?', respuesta: 'Que el riesgo existe antes del daño. Los lotes buenos muestran que no ocurrió, no que no pueda ocurrir.' },
    { objetivo: 2, pregunta: '¿Qué diferencia hay entre gestionar de forma reactiva y proactiva?', respuesta: 'La reactiva empieza cuando algo ya falló. La proactiva empieza cuando alguien pregunta qué podría fallar.' },
    { objetivo: 3, pregunta: '¿Cuáles son las tres preguntas básicas?', respuesta: 'Qué puede salir mal, qué tan probable es que salga mal y qué consecuencias tendría.' },
    { objetivo: 4, pregunta: '¿Puede una evaluación de riesgos reemplazar una exigencia legal?', respuesta: 'No. Ayuda a cumplirla mejor, pero no quita la obligación ni sirve para defender una práctica inaceptable.' },
    { objetivo: 3, pregunta: 'En tu trabajo hay una tarea que «solo sabe hacer una persona». Hazle la primera pregunta.', respuesta: 'Una respuesta posible: esa persona se enferma, otra hace la tarea sin saber un detalle, y el error llega al producto. Ahora sigue con las otras dos preguntas.' },
  ],
  resumen: [
    'El **riesgo** combina la probabilidad de un daño y su gravedad [1]. Existe antes de que algo ocurra.',
    'Un lote bueno demuestra que esta vez no hubo daño. **No demuestra que haya un control.**',
    'Todo empieza con tres preguntas: **qué puede salir mal, qué tan probable es y qué consecuencias tendría** [1].',
    'La evaluación se apoya en la ciencia, termina en el paciente y usa un esfuerzo **a la medida del riesgo** [1].',
    'Ninguna evaluación quita la obligación de cumplir la norma [1]. La resolución obliga, las guías recomiendan y tu empresa decide el resto.',
  ],
  referencias: [
    Q9('Secciones 1, 3, 4.3, 7 y Anexo II'),
    IZUTSU,
    TRS986('Numerales 1.8 y 1.9'),
    SPOERK,
    PEREZ,
    TRS981('Secciones 1, 2 y 3'),
    R1160('Anexo 1, numeral 2.1'),
  ],
  keywords: [
    'gestión de riesgos en la calidad farmacéutica', 'qué es QRM', 'ICH Q9', 'gestión de riesgos farmacéutica Colombia',
    'riesgo de calidad en medicamentos', 'gestión proactiva del riesgo', 'contaminación cruzada y mezclas', 'curso de gestión de riesgos',
  ],
};
