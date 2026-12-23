/**
 * Clase 4. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Vigencias comprobadas:
 *   - Resolución 1160 de 2016: modificada por la 886 de 2019 y la 2190 de 2020. La 2190
 *     cambió los arts. 5, 6 y 10 y derogó la 886.
 *   - Resolución 3619 de 2013: modificada por la 719 y la 4058 de 2014, la 1124 y la 4620
 *     de 2016 y la 662 de 2022, según la tabla de la Resolución 2334 de 2023. De esas solo
 *     se leyó la 662. Las demás no abrieron en minsalud.gov.co; por los resúmenes del
 *     buscador tocan certificación y plazos (arts. 7, 8, 9 y 18). Esta clase cita de la
 *     3619 solo el ámbito y numerales del anexo técnico, no sus plazos ni su trámite.
 *   - Trámite de certificados: Decreto 335 de 2022.
 *
 * Leído completo: Resolución 1160, Anexo 2 numeral 13.8, Anexo 3 criterios y capítulos 1,
 * 8 y 9, Anexo 4 numerales 17.4 a 17.9; Resolución 3619, Anexo 1 numerales 2.4, 2.5, 4,
 * 15 y 18; Jambon 2025 y Djobet 2017 en texto completo.
 * Jambon comparó 41 frascos en una farmacia de hospital: es un estudio pequeño y se dice.
 *
 * El caso de Buga es inventado.
 */
import { R1160, R3619, R2334, R2190, R662, D335, JAMBON, DJOBET } from './fuentes.mjs';

export default {
  titulo: 'Resoluciones 1160 de 2016 y 3619 de 2013 como criterios de auditoría',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Qué bueno tenerte de nuevo en el Curso de Auditoría de Calidad Farmacéutica. Te damos la bienvenida a una clase de lectura con lápiz en la mano. Vamos a abrir dos normas largas que casi nadie lee completas. La buena noticia es que no hace falta memorizarlas. Hace falta saber cuál usar, comprobar que siga vigente y convertir un numeral en una pregunta que se pueda contestar caminando por la planta.' },
  objetivo: 'El objetivo de esta clase es que uses las dos resoluciones como criterios de auditoría: que elijas la que corresponde, compruebes su vigencia y transformes un numeral en una pregunta con evidencia.',
  gancho: {
    titulo: 'La máquina que nunca se cansa',
    texto: 'Livia es bacterióloga y trabaja en una planta de Buga que hace medicamentos inyectables. Le pidieron auditar dos lugares: el salón donde se revisan los frascos llenos y el laboratorio de control de calidad. En el salón la reciben con orgullo. En mayo compraron un equipo con cámara que revisa cada frasco y reemplazó a seis personas. «No parpadea, no se cansa y no pide almuerzo», le dice el jefe. Livia sonríe y saca su libreta. Solo hace una pregunta: «¿Cómo saben que ve lo mismo que veían ellas?». Se hace un silencio largo.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-calidad.webp', ancho: 820, alto: 815,
      alt: 'Una persona con guantes morados y bata sostiene un frasco pequeño frente a sus ojos y lo examina.',
      pie: 'Mirar un frasco contra la luz parece sencillo. Convertirlo en una prueba confiable es otra cosa.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/equipos-de-inspeccion-visual-de-viales.webp', ancho: 787, alto: 330,
      alt: 'Tres equipos para revisar frascos: una cabina con fondo blanco y negro, un equipo con rodillos y tablero de mando, y un equipo con cámara conectado a un computador.',
      pie: 'Tres maneras de revisar un frasco inyectable. A la izquierda, una cabina con fondo blanco y negro para el ojo humano. En el centro, un equipo que gira los frascos mientras alguien mira. A la derecha, uno automático con cámara [7]. Los tres sirven, si alguien demostró que sirven.',
      credito: { fuente: 'Jambon A, Forat M, Marchand C, et al. Eur J Hosp Pharm. 2024;32(6):e004143, figura 1', url: 'https://doi.org/10.1136/ejhpharm-2024-004143', licencia: 'CC BY 4.0', cambios: 'Recorte: sin la leyenda inferior.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/particulas-visibles-en-viales.webp', ancho: 779, alto: 443,
      alt: 'Trece imágenes de frascos. Los dos primeros están limpios. En los demás, círculos punteados señalan fibras, fragmentos de tapón y partículas de vidrio.',
      pie: 'Lo que la máquina busca. Los frascos A y B están limpios. El C tiene fibras. El D y el E, fragmentos del tapón. Los demás llevan vidrio o partículas de prueba de distinto tamaño, dentro de los círculos [7]. Busca la fibra del C sin mirar el círculo y entenderás por qué hay que probar a quien revisa, sea persona o equipo.',
      credito: { fuente: 'Jambon A, Forat M, Marchand C, et al. Eur J Hosp Pharm. 2024;32(6):e004143, figura 2', url: 'https://doi.org/10.1136/ejhpharm-2024-004143', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/placa-de-identificacion-de-efavirenz.webp', ancho: 709, alto: 454,
      alt: 'A la izquierda, una placa de cromatografía con una fila de manchas a la misma altura. A la derecha, el registro de esa placa, con las muestras rotuladas a mano y a máquina.',
      pie: 'Una prueba de identidad de un antirretroviral. La flecha roja señala el estándar. Las muestras suben hasta la misma altura, y eso indica que son el mismo principio activo. A la derecha está el registro, con el código de cada muestra [8]. Esa hoja, con sus tachones, vale más que un informe pasado en limpio.',
      credito: { fuente: 'Djobet MPN, Singhe D, Lohoue J, et al. AIDS Res Ther. 2017;14:19, figura 1', url: 'https://doi.org/10.1186/s12981-017-0147-x', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'El equipo de la planta es nuevo, costoso y de buena marca. ¿Qué le falta para que Livia quede tranquila?',
      respuesta: 'Una demostración hecha allí, con los frascos y los defectos de esa planta. En la clase encontrarás el numeral que la pide y un estudio que explica por qué importa.',
    },
    {
      pregunta: 'Si el laboratorio está dentro de la misma planta, ¿se audita con la misma norma que producción?',
      respuesta: 'No basta con esa. El laboratorio que analiza medicamentos tiene su propia norma, esté dentro de la fábrica o sea contratado.',
    },
  ],
  objetivos: [
    'Elegir entre la Resolución 1160 y la 3619 según lo que se va a auditar.',
    'Comprobar qué parte de una norma sigue vigente antes de usarla como criterio.',
    'Transformar un numeral en una pregunta de auditoría y en la evidencia que la contesta.',
    'Interpretar las letras de criticidad de la guía sin confundirlas con la gravedad de lo que encontraste.',
  ],
  conceptos: [
    { icono: 'Factory', termino: 'Resolución 1160 de 2016', definicion: 'Contiene las buenas prácticas de manufactura para medicamentos, incluidos los estériles, y las guías con que se inspeccionan [1].' },
    { icono: 'Microscope', termino: 'Resolución 3619 de 2013', definicion: 'Contiene las buenas prácticas de los laboratorios que hacen control de calidad de productos farmacéuticos, propios o contratados [2].' },
    { icono: 'Scale', termino: 'Criticidad', definicion: 'La letra que la guía de la 1160 pone junto a cada pregunta. Indica cuánto pesaría incumplirla [1].' },
    { icono: 'CalendarClock', termino: 'Vigencia', definicion: 'Saber qué partes de una norma siguen en pie y cuáles cambió otra. Una lista oficial de 2023 dice qué reglamentos técnicos permanecen [3].' },
  ],
  mapa: {
    centro: 'Dos normas, un mismo frasco',
    ramas: [
      { titulo: 'Resolución 1160', icono: 'Factory', nodos: ['Fabricar', 'Estériles: requisitos adicionales', 'Guías con letra C, M, m o I'] },
      { titulo: 'Resolución 3619', icono: 'Microscope', nodos: ['Analizar', 'Laboratorio propio o contratado', 'Datos originales', 'Resultados dudosos'] },
      { titulo: 'Antes de usarlas', icono: 'CalendarClock', nodos: ['¿Qué la modificó?', '¿Qué parte cito?', '¿A quién obliga?'] },
      { titulo: 'Al usarlas', icono: 'FileSearch', nodos: ['Numeral', 'Pregunta', 'Evidencia', 'Hallazgo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un frasco, dos normas',
      parrafos: [
        'Piensa en el recorrido de un frasco de la planta de Buga. Lo llenan, lo tapan, lo esterilizan y lo revisan. Hasta ahí manda la **Resolución 1160**. Obliga a quienes fabrican medicamentos que se venden en Colombia, estén aquí o en otro país [1].',
        'Después, unas muestras de ese lote cruzan el pasillo y entran al laboratorio. Allí pesan, disuelven, siembran y miden. Ese trabajo tiene su propia regla, la **Resolución 3619**. Obliga a los laboratorios de control de calidad, sean de la fábrica o contratados [2].',
        'La 1160 no se despide al cruzar la puerta. También habla de control de calidad. Pero la 3619 entra en detalles que la otra no trae: cómo se guarda un dato, qué se hace con un resultado raro, quién puede auditar. Livia necesita las dos.',
        'Hay fronteras que conviene conocer. La 3619 no se aplica a los laboratorios que analizan productos biológicos ni gases medicinales [2]. Los medicamentos biológicos también tienen un manual de manufactura distinto [3]. Si la planta hiciera vacunas, la libreta de Livia empezaría con otra norma.',
        'Una regla sencilla para no perderse: no preguntes cómo se llama el lugar, pregunta **qué hacen allí**. Si transforman un producto, abre la 1160. Si le hacen un análisis para decidir si cumple, abre también la 3619. En un mismo piso puedes necesitar las dos en la misma mañana.',
      ],
    },
    {
      titulo: 'Antes de citar, comprueba que siga viva',
      parrafos: [
        'Un hallazgo apoyado en un artículo derogado se cae en la primera reunión. Y arrastra a los demás. Por eso, antes de salir a caminar, Livia dedica media hora a la vigencia.',
        'La 1160 fue modificada. La Resolución 2190 de 2020 cambió tres artículos. En ellos ordenó validar los procesos de manera escalonada, según el riesgo. También dejó un plazo: desde el 1 de septiembre de 2022, los fabricantes cumplen los anexos de la 1160 y ya no las normas anteriores [4]. Esos anexos son los que se auditan.',
        'La 3619 también ha tenido cambios. La Resolución 2334 de 2023 los enumera y confirma que las dos normas permanecen [3]. El más reciente de esa lista es la Resolución 662 de 2022, que tocó el análisis de muestras de estudios de bioequivalencia [5].',
        'Falta una pieza. El trámite para pedir los certificados ya no se busca en estas resoluciones. Desde 2022 está en el Decreto 335 [6]. Si en tu procedimiento todavía aparece el Decreto 549 de 2001, ya encontraste algo que corregir sin salir de la oficina.',
      ],
    },
    {
      titulo: 'De un numeral a una pregunta que se contesta caminando',
      parrafos: [
        'Volvamos al equipo de la cámara. El manual de estériles dice que cada envase de un producto inyectable se inspecciona uno por uno. Si lo hace una persona, la luz debe ser adecuada, la vista se controla y hay descansos frecuentes. Si se usa **otro método, hay que validarlo** y verificar su desempeño a intervalos regulares [1].',
        'Eso es el criterio. Ahora viene el oficio. Livia lo parte en preguntas pequeñas. ¿Quién decidió qué defectos debía encontrar? ¿Con qué frascos lo probaron? ¿Cuántos defectuosos dejó pasar? ¿Cada cuánto repiten la prueba? Cada pregunta pide un papel, una fecha y una firma.',
        'Fíjate en la forma. «¿El equipo está validado?» se contesta con un sí, y el sí no sirve de nada. «¿Me muestras el último frasco defectuoso que dejó pasar?» obliga a abrir una carpeta. Las buenas preguntas de auditoría hacen que alguien se levante de la silla.',
        '¿Es exagerado desconfiar de un equipo nuevo? Un grupo de una farmacia de hospital hizo la prueba con 41 frascos. Las personas, a mano o con ayuda de un equipo que gira los frascos, encontraron todas las partículas visibles. El equipo automático encontró el 28 %. Le costaban sobre todo las fibras [7].',
        'Es un estudio pequeño, con un solo equipo. **No demuestra que las cámaras no sirvan.** Demuestra algo más útil para quien audita: comprar una máquina no es lo mismo que saber qué ve.',
        'En Buga apareció una carpeta del fabricante, con pruebas hechas en su propia fábrica y con agua. Nadie había puesto en la máquina los frascos de la planta, que son de color ámbar. Ese es el hallazgo: el método nuevo se usa sin una validación con el producto propio.',
      ],
    },
    {
      titulo: 'Qué dicen las letras y qué no',
      parrafos: [
        'La 1160 trae algo que la 3619 no tiene. En sus guías de inspección, cada pregunta lleva una letra. La **C** es crítico, la **M** mayúscula es mayor, la **m** minúscula es menor y la **I** es informativo. La letra resume cuánto afectaría incumplir ese punto a la calidad del producto y a la seguridad de quien lo usa [1].',
        'La validación del método de inspección lleva una C. Que los inspectores usen sus lentes lleva una M. Ayuda mucho a repartir el tiempo: Livia empieza por las C.',
        'Pero cuidado. La letra califica **la pregunta**, no lo que pasó. Imagina que falta la firma de un día entre trescientos, en un registro marcado con C. ¿Es igual a no tener registros? Claro que no. Quien audita anota la letra de la guía y además explica qué encontró, cuántas veces y con qué riesgo.',
        'En el laboratorio no hay letras que ayuden. La guía de la 3619 pregunta y deja el espacio para responder. Allí el peso lo pones tú, con el procedimiento de tu empresa. En la unidad 4 aprenderemos a hacerlo con calma.',
      ],
    },
    {
      titulo: 'En el laboratorio, sigue un resultado hasta su origen',
      parrafos: [
        'Livia cruza el pasillo y pide algo sencillo: el certificado de análisis del lote 88. Dice «cumple». En lugar de felicitar, señala una línea y pregunta de dónde salió ese número.',
        'La norma le da la razón. Las observaciones originales, los cálculos y los datos deben conservarse. Tienen que bastar para que otra persona repita el ensayo o recalcule el resultado. También debe saberse quién muestreó, preparó y analizó [2].',
        'La analista abre la hoja de trabajo. Está la muestra, está el peso, está la firma. Y hay una nota al margen: «primera lectura rara, se repitió». El certificado solo muestra la segunda.',
        'Repetir no es trampa. Repetir sin investigar, sí es un problema. Ante un **resultado dudoso**, la norma pide revisar con quien analizó: el procedimiento, los datos, los cálculos, el equipo, los reactivos. Todo eso antes de repetir. Y solo se descarta el primer resultado si se identificó el error que lo causó [2].',
        'Por último, Livia pregunta quién audita al laboratorio. La norma pide personas capacitadas e independientes de lo que revisan, y una revisión de la gerencia al menos una vez al año [2]. La última auditoría la hizo el propio jefe del laboratorio. Otro hallazgo.',
        'Antes de irse, escribe también lo que funciona. El laboratorio guarda bien sus datos, y por eso la nota al margen se pudo leer. Un laboratorio desordenado no la habría mostrado. Uno deshonesto la habría borrado.',
        'Livia cerró con tres cosas escritas y ninguna sorpresa. El equipo de la cámara no se devolvió. Volvieron dos inspectoras por seis semanas, mientras lo probaban con frascos ámbar y defectos conocidos. El jefe del salón fue el primero en pedir los resultados. Quería saber, por fin, qué veía su máquina.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'La vida de dos normas',
      alt: 'Línea de tiempo desde 2013 hasta 2023 con la expedición de las resoluciones 3619 y 1160, sus modificaciones y la confirmación de que permanecen.',
      hitos: [
        { cuando: '2013', titulo: 'Resolución 3619', texto: 'Buenas prácticas para laboratorios de control de calidad.', tono: 'normal' },
        { cuando: '2016', titulo: 'Resolución 1160', texto: 'Manuales y guías de manufactura. Las normas anteriores siguieron un tiempo.', tono: 'normal' },
        { cuando: '2020', titulo: 'Resolución 2190', texto: 'Modifica los artículos 5, 6 y 10 de la 1160: validación por riesgo y nuevo plazo.', tono: 'alerta' },
        { cuando: '2022', titulo: 'Un año de cambios', texto: 'La 662 modifica la 3619. El Decreto 335 cambia el trámite de certificados. En septiembre empiezan a exigirse los anexos de la 1160.', tono: 'alerta' },
        { cuando: '2023', titulo: 'Resolución 2334', texto: 'Confirma que las dos permanecen y enumera lo que las modificó.', tono: 'bien' },
      ],
      nota: 'Esto es lo comprobado hasta diciembre de 2026. Antes de una auditoría, vuelve a mirar: una norma puede cambiar entre una visita y la siguiente.',
      fuente: 'resoluciones 2190 de 2020, 662 de 2022 y 2334 de 2023, y Decreto 335 de 2022 [3,4,5,6].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Las letras de la guía, con un ejemplo de cada una',
      alt: 'Tabla con las cuatro letras de criticidad de la guía de la Resolución 1160, su significado y una pregunta de ejemplo tomada de la guía.',
      columnas: ['Letra', 'Si se incumple', 'Un ejemplo de la guía'],
      filas: [
        ['C, crítico', 'Impacto alto. Puede poner en peligro a quien usa el producto', 'Evaluar a los proveedores antes de aprobarlos'],
        ['M, mayor', 'Impacto medio en la calidad y la seguridad', 'Hacer seguimiento a las correcciones de la autoinspección'],
        ['m, menor', 'Impacto bajo, sin afectar la seguridad', 'Definir en el perfil quién reemplaza a cada cargo'],
        ['I, informativo', 'Sin impacto. Sirve para conocer el lugar', 'Qué materiales se esterilizan con calor húmedo'],
      ],
      nota: 'Los ejemplos están resumidos con nuestras palabras. La guía también permite marcar «no aplica».',
      fuente: 'Resolución 1160 de 2016, anexos 3 y 4 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato', dato: '28 %',
      titulo: 'Las partículas que vio la máquina',
      texto: 'En ese estudio, las personas vieron el 100 % y el equipo automático el 28 % [7]. Otra máquina, otro ajuste u otro frasco darían otro número. Por eso la validación se hace en casa.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un fabricante de tabletas envía sus muestras a un laboratorio contratado de Bogotá. ¿Con qué criterio se audita ese laboratorio?',
      opciones: [
        { texto: 'Con la 1160, porque el medicamento lo fabrica una planta de tabletas.', correcta: false, retro: 'Lo que cuenta es la actividad que auditas. Allí no fabrican. Analizan.' },
        { texto: 'Con ninguna de las dos, porque no pertenece al fabricante.', correcta: false, retro: 'La norma de laboratorios cubre a los propios y también a los contratados.' },
        { texto: 'Con la 3619, porque hace control de calidad de medicamentos.', correcta: true, retro: 'Correcto. Y el contrato entre los dos se revisa con la 1160, que es la que obliga al fabricante.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'En la guía, un registro está marcado con C. Encuentras que falta una firma en un día de todo el año. ¿Qué haces?',
      opciones: [
        { texto: 'Anotar la letra de la guía y describir la falla, su frecuencia y su riesgo.', correcta: true, retro: 'Así quien lee sabe que el tema es delicado y también que ocurrió una sola vez.' },
        { texto: 'Declararlo crítico sin más, porque la letra ya decidió por ti.', correcta: false, retro: 'La letra califica la pregunta. No sabe si faltó una firma o si faltaron todas.' },
        { texto: 'No escribirlo, porque una sola firma en un año es algo normal.', correcta: false, retro: 'Es poco, pero es un hecho en un punto delicado. Se escribe, con su medida justa.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: '¿Cómo se decide cuánto pesa un riesgo?', texto: 'Las letras son un comienzo. Este artículo muestra herramientas para mirar gravedad, frecuencia y detección.', boton: 'Leer sobre riesgos', ruta: '/articulos/gestion-de-riesgos-en-calidad' },
    { titulo: 'Pasa de leer a decidir', texto: 'Pon a prueba lo que viste hoy con casos de manufactura y laboratorio en el examen de calidad farmacéutica.', boton: 'Ir al examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Un numeral, de la página a la planta',
    enunciado: 'Livia quiere revisar cómo cuidan la vista de las inspectoras que siguen trabajando a mano. El manual de estériles pide iluminación adecuada, controles de vista y descansos frecuentes [1]. ¿Cómo lo convierte en una revisión que se pueda hacer en una hora?',
    pasos: [
      { titulo: 'Subrayar los verbos', accion: 'Encuentra tres exigencias: controlar la luz, controlar la vista y dar descansos.', porque: 'Un numeral suele esconder varias. Si las juntas en una sola pregunta, la respuesta será un «sí» que no dice nada.' },
      { titulo: 'Escribir una pregunta por exigencia', accion: '«¿Cuándo se midió la luz de esta cabina?», «¿cuándo fue el último control de vista de quienes están aquí?», «¿a qué hora fue el último descanso?».', porque: 'Preguntar por la última vez obliga a mostrar un hecho, no una costumbre.' },
      { titulo: 'Decidir qué evidencia sirve', accion: 'Pide la medición de luz, los controles de vista del turno presente y el registro de descansos. Después se queda quince minutos mirando.', porque: 'El registro dice qué debía pasar. El sitio dice qué pasa.' },
      { titulo: 'Comparar', accion: 'Los descansos están anotados cada media hora. En quince minutos vio salir a una inspectora y el registro quedó a tiempo. La luz se midió hace dos años.', porque: 'Una parte cumple y otra necesita explicación. Las dos se escriben.' },
    ],
    conclusion: 'Con un numeral salieron tres preguntas y un hallazgo claro. La norma no dice cada cuánto medir la luz. Livia pregunta entonces qué frecuencia fijó la planta y con qué razón.',
  },
  practica: {
    titulo: 'Arma tu propia pregunta', objetivo: [1, 3],
    enunciado: 'La norma de laboratorios pide que los datos originales alcancen para que otra persona repita el ensayo o recalcule el resultado [2]. Vas a auditar un laboratorio que determina la concentración de un antibiótico. Tienes media hora y un solo lote.',
    preguntas: [
      '¿Qué documento pedirías primero y por qué?',
      'Escribe dos preguntas que no se puedan contestar solo con un «sí».',
      '¿Qué verías en la hoja de trabajo que te haría detenerte?',
    ],
    pistas: [
      'Empieza por el final, el certificado, y camina hacia atrás.',
      'Las preguntas que empiezan con «muéstrame» suelen funcionar mejor que las que empiezan con «ustedes siempre».',
      'Fíjate en los márgenes, las repeticiones y los números que cambiaron.',
    ],
    solucion: [
      'Pediría **el certificado de análisis del lote**. De ahí sale un número, y ese número se puede seguir hasta el peso de la muestra.',
      'Dos preguntas posibles: «Muéstrame de qué lectura salió este resultado» y «Si mañana alguien quisiera recalcularlo, ¿qué necesitaría?».',
      'Me detendría ante una repetición sin explicación, un dato corregido sin fecha ni firma o una hora que no calza con la del equipo.',
      'Ninguna de esas señales prueba un fraude. Cada una pide una explicación y una evidencia.',
    ],
  },
  caso: {
    titulo: 'Tres lecturas y un certificado', objetivo: [2, 3],
    contexto: 'Livia audita un laboratorio contratado por la planta. En un lote encuentra tres lecturas de la misma muestra: la primera fuera de los límites, las otras dos dentro. El certificado reporta el promedio de las dos últimas. El jefe explica: «La primera siempre sale mal porque el equipo está frío. Todos lo sabemos». No hay ninguna investigación escrita.',
    pregunta: '¿Qué debería concluir Livia?',
    opciones: [
      { texto: 'Que el resultado es válido, porque dos lecturas de tres están dentro y son la mayoría.', correcta: false, retro: 'Un resultado no se descarta por votación. Se descarta si se identificó el error que lo produjo.' },
      { texto: 'Que se descartó un resultado sin demostrar la causa, y eso debe investigarse antes de confiar en el lote.', correcta: true, retro: 'Eso pide la norma. Quizá el equipo frío sea la causa, pero entonces hay que probarlo, corregirlo y revisar otros lotes con el mismo patrón.' },
      { texto: 'Que el laboratorio falsifica resultados y hay que denunciarlo ese mismo día ante la autoridad.', correcta: false, retro: 'Los datos están a la vista, nadie los borró. Hay una falla seria de procedimiento. Una acusación así necesita otra evidencia.' },
      { texto: 'Que basta con recomendar que enciendan el equipo una hora antes de empezar los análisis.', correcta: false, retro: 'Puede ser parte de la solución. Pero deja sin respuesta qué pasó con este lote y con los anteriores.' },
    ],
  },
  errores: [
    { error: 'Citar la resolución completa, sin numeral.', correccion: 'Nadie puede comprobar «incumple la 1160». Escribe el anexo y el numeral, y qué dice.' },
    { error: 'Copiar la guía de inspección y llamarla lista de auditoría.', correccion: 'La guía sirve de base. Tu lista debe decir también qué evidencia buscarás y en qué lote, equipo o turno.' },
    { error: 'Usar solo la guía general en una planta de estériles.', correccion: 'La guía de estériles se suma a la general. En la inspección se observan las dos [4].' },
    { error: 'Dar por buena una máquina porque es nueva.', correccion: 'Se pide la validación con el producto propio y las verificaciones periódicas de su desempeño [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué decide si usas la 1160 o la 3619?', respuesta: 'La actividad que vas a revisar. Fabricar se mira con la 1160. Analizar para control de calidad, con la 3619.' },
    { objetivo: 2, pregunta: 'Encuentras un procedimiento de 2021 que cita la 1160. ¿Qué compruebas antes de darlo por bueno?', respuesta: 'Que recoja los cambios posteriores: la modificación de 2020, los anexos exigibles desde septiembre de 2022 y el trámite del Decreto 335.' },
    { objetivo: 3, pregunta: '¿Por qué conviene preguntar «¿cuándo fue la última vez?»?', respuesta: 'Porque obliga a mostrar un hecho con fecha. «¿Lo hacen?» solo pide una promesa.' },
    { objetivo: 4, pregunta: '¿La letra C convierte cualquier falla en crítica?', respuesta: 'No. Dice que el tema es delicado. La gravedad depende también de qué pasó, cuántas veces y con qué efecto.' },
    { objetivo: 3, pregunta: '¿Cuándo se puede descartar un resultado dudoso?', respuesta: 'Cuando la investigación identifica el error que lo causó. Repetir hasta que salga bien no es investigar.' },
  ],
  resumen: [
    '**Fabricar** se audita con la Resolución 1160. **Analizar**, con la 3619, aunque el laboratorio sea contratado [2].',
    'Antes de citar, comprueba la **vigencia**. La 1160 cambió en 2020 y sus anexos se exigen desde septiembre de 2022 [4].',
    'Un numeral se convierte en **preguntas pequeñas**, cada una con su evidencia.',
    'La letra de la guía califica la **pregunta**. La gravedad de lo que encontraste la explicas tú.',
    'En el laboratorio, elige un resultado y síguelo hasta el **dato original** [2].',
  ],
  referencias: [
    R1160('Artículos 1 a 4; Anexo 2, numeral 13.8; Anexo 3, criterios de calificación y numerales 8.8.4, 8.11 y 9.3.2; Anexo 4, numerales 9.1 y 17.4 a 17.9'),
    R3619('Artículo 2; Anexo técnico 1, numerales 2.4, 2.5, 4.2, 15.1 a 15.5 y 18.2 a 18.4'),
    R2334('Tabla de reglamentos técnicos que permanecen'),
    R2190('Artículos 1 a 3'),
    R662('Artículo 5, que modifica el artículo 3 de la Resolución 3619'),
    D335('Artículos 2, 3 y 17'),
    JAMBON,
    DJOBET,
  ],
  keywords: [
    'Resolución 1160 de 2016', 'Resolución 3619 de 2013', 'criterios de auditoría BPM', 'BPL laboratorio control de calidad',
    'Resolución 2190 de 2020', 'guía de inspección INVIMA', 'auditoría de laboratorio farmacéutico', 'resultado fuera de especificación',
  ],
};
