/**
 * Guion de audio de la unidad 3 de Gestión de Calidad Farmacéutica. Mismo tono
 * que las unidades 1 y 2: Andrea habla de tú, con voz estable y sin
 * exclamaciones; Laura hace a los personajes. Va lámina por lámina.
 *
 * Solo usa datos que ya están en la lectura. Una clase sin guion todavía no
 * aparece en GUIONES.
 */
import { leerExperiencia } from '../../../api/lib/experiencia.js';
import { partesDeClase } from '../../../api/lib/partes-de-clase.js';
import { CLASES } from '../../experiencias/gestion-calidad-texto-3/index.mjs';

export const VOCES = {
  andrea: { nombre: 'Andrea', id: 'qHkrJuifPpn95wK3rm2A', estabilidad: 0.6 },
  personaje: { nombre: 'Laura', id: 'Pl8gaBI339vz0ZMPYu2b', estabilidad: 0.6 },
};

const A = (texto, pausa) => ({ voz: 'andrea', texto, ...(pausa ? { pausa } : {}) });
const voz = (quien) => (texto, pausa) => ({ voz: 'personaje', quien, texto, ...(pausa ? { pausa } : {}) });
const drogueria = voz('La droguería');
const rubiel = voz('Rubiel');
const eugenia = voz('Eugenia');
const leidy = voz('Leidy');
const xiomara = voz('Xiomara');
const magnolia = voz('Magnolia');

/** Por clase, en orden: [id de la parte, líneas, música que entra]. */
const GUIONES = [
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Empezamos la tercera unidad: los modelos con los que se arma un sistema de calidad.', 0.8),
      A('Es lunes en Cali. Duván trabaja en calidad para un grupo de tres empresas, y tiene tres correos. En el laboratorio, un cliente del exterior pregunta si cumplen con ICH Q10, y pide el certificado. A la bodega le exigen ISO 9001 para una licitación. Y la droguería escribe la frase más corta.', 0.4),
      drogueria('Nosotros somos pequeños. No necesitamos sistema de calidad, ¿cierto?', 0.5),
      A('[thoughtful] Uno de los tres parte de una idea equivocada. ¿Cuál dirías tú?', 1),
    ]],
    ['s1.0', [
      A('Primero, lo básico. ¿Qué tiene una empresa cuando dice que tiene un sistema de calidad? Muchas veces señala un archivador. Pero un sistema dirige y controla, y eso lo hacen personas. Haz esta prueba. Pregúntale a alguien de planta qué haría si encuentra algo raro a las once de la noche. Si te contesta con un nombre, un teléfono y un primer paso, hay sistema, aunque los formatos sean modestos. Si te dice que mañana busca el procedimiento, hay carpeta.', 0.9),
    ]],
    ['s2.0', [
      A('Vamos con el primer modelo. Este no es opcional. Quien fabrica medicamentos que se venden en Colombia cumple las buenas prácticas de la Resolución 1160, tenga la planta en Cali o en otro continente. El INVIMA lo verifica y expide el certificado. Y fíjate en todo lo que piden: una política autorizada por la alta dirección, investigar las desviaciones, aprobar los cambios antes de hacerlos. No son una lista de paredes lavables. Ya traen gestión por dentro.', 0.9),
    ], { pista: 'curiosa' }],
    ['s2.3', [
      A('¿Y quien no fabrica? Aquí está el error más frecuente: creer que entonces no hay obligación. La hay, en otra norma. El Decreto 780 y la Resolución 1403 cubren a quien almacena, distribuye o dispensa. Les piden desarrollar y mantener un sistema de gestión de la calidad. [firm] Y no hacen excepción por tamaño. Ya sabes cuál correo estaba equivocado: el de la droguería.', 0.9),
    ]],
    ['s3.0', [
      A('El segundo modelo es ICH Q10. Lo escribieron en dos mil ocho las autoridades y la industria de varias regiones, y está pensado para medicamentos. Aporta dos cosas grandes. Acompaña al producto desde que se desarrolla hasta que se deja de fabricar. Y convierte el papel de la gerencia en una lista de tareas. Pero es una recomendación, y no crea exigencias nuevas. Tampoco se certifica. Si alguien te ofrece un certificado de Q10, desconfía: ese programa no existe.', 0.9),
    ]],
    ['s4.0', [
      A('El tercero sirve para una fábrica de zapatos, un colegio o un laboratorio. ISO 9001 es la norma de gestión más general, y su edición vigente es de septiembre de dos mil veintiséis. Aquí la empresa decide si la usa y, aparte, si se certifica. El certificado lo da un organismo independiente. A veces lo pide un cliente o una licitación. Es una razón comercial válida. Llámala por su nombre.', 0.9),
    ], { pista: 'calida' }],
    ['s4.3', [
      A('¿Se pelean los tres? No. Se apoyan. Mira la casa. Las buenas prácticas son el piso que la ley te exige. Q10 levanta las paredes de una casa farmacéutica. ISO 9001 ofrece una estructura que cualquier visitante reconoce, aunque no sepa nada de medicamentos. Cuidado con una consecuencia: una pared no reemplaza al piso. Un certificado ISO no autoriza a fabricar.', 0.9),
    ]],
    ['s5.0', [
      A('Para saber qué te toca, sigue seis pasos. Uno: escribe qué hace cada sede, con verbos. Fabrica, almacena, distribuye, dispensa. Dos: anota la norma que la obliga. Tres: mide el punto de partida, con evidencia. Si lo hacen pero no queda escrito, cuenta como en parte. Cuatro: mira si los problemas se repiten. Si cumples y aun así se repiten, usa Q10 como plano. Cinco: pregunta quién pide algo más, y para qué. Y seis: responde y lleva el plan a la dirección. El orden importa. Hay empresas que persiguen un diploma con desviaciones sin investigar. Consiguen el diploma y conservan el problema.', 0.9),
    ]],
    ['f4', [
      A('Así quedaron las respuestas de Duván. Laboratorio: ese certificado no existe, y se adjunta el de buenas prácticas. Bodega: ISO es voluntario, y la dirección decide si lo busca. Droguería: sí necesitan un sistema, a su tamaño. ¿Y cómo se ve eso? Una hoja con las funciones de cada persona, un cuaderno de reclamos, una revisión mensual de vencimientos y media hora al mes para decidir qué cambia. La matriz está en Excel, debajo de la clase.', 0.9),
    ]],
    ['resumen', [
      A('Quédate con tres preguntas, siempre en este orden. ¿Qué me obliga? ¿Qué me falta para trabajar bien? ¿Quién pide algo más, y para qué?', 0.6),
      A('Tu tarea: escribe con un verbo qué hace tu empresa y señala la norma que la obliga. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vemos qué busca ICH Q10 y a quién le pide cuentas.', 0.8),
      A('En un laboratorio de Manizales, Ingrid dirige la producción de unas tabletas. Los lotes cumplen, pero nadie está tranquilo. El tiempo de secado que está escrito nunca alcanza, y cada turno lo alarga a ojo. Esta semana, un lote quedó con la humedad por fuera del límite. El químico que desarrolló el producto renunció. Su informe tiene dos páginas. Ingrid sube a hablar con Rubiel, el gerente.', 0.4),
      rubiel('Eso es un tema de calidad. Resuélvanlo ustedes.', 0.5),
      A('[thoughtful] ¿Tiene razón?', 1),
    ]],
    ['s1.0', [
      A('Q10 empieza por el para qué, con tres metas. La primera: realizar el producto. Que salga como lo necesitan el paciente, el profesional y la autoridad. La segunda: mantener el control. Un proceso bajo control no es el que hoy cumplió. Es aquel en el que tienes buenas razones para confiar en mañana. Los lotes de Ingrid cumplían porque alguien ajustaba a ojo. Eso es suerte con uniforme. Y la tercera: facilitar la mejora, reducir la variación sin esperar a que algo falle.', 0.9),
    ]],
    ['s2.0', [
      A('¿Durante cuánto tiempo? Toda la vida del producto, en cuatro etapas. En el desarrollo se diseña la fórmula y también el proceso. En la transferencia, lo aprendido pasa a la planta. Después viene la fabricación, la más larga. Y al final, la descontinuación, que casi nadie nombra. Cuando un producto deja de fabricarse, todavía hay unidades en las casas de los pacientes. Alguien tiene que guardar los documentos y las muestras, y atender las quejas. En Manizales, el problema se vio en la tercera etapa. Pero nació en la segunda.', 0.9),
    ], { pista: 'curiosa' }],
    ['s2.3', [
      A('Mira este equipo: granula y seca de forma continua. Para manejarlo hace falta más que la receta. ¿Por qué ese tiempo de secado y no otro? ¿Qué pasa si te quedas corto? Eso es lo que se transfiere: conocimiento. A Manizales llegó un informe de dos páginas, sin esas razones. Si solo corriges el lote, el secado sigue siendo un misterio.', 0.9),
    ]],
    ['s4.0', [
      A('Llegamos a la pregunta incómoda. ¿Quién responde por todo esto? La alta dirección. Lo recomienda Q10, y en Colombia lo exige la Resolución 1160. Eso no significa que el gerente firme liberaciones. Para eso hay una unidad de calidad independiente. Significa que hay cosas que solo hace quien manda: definir quién responde por qué, aprobar la política, conseguir gente, equipos y tiempo, y revisar con datos si el sistema funciona.', 0.9),
    ], { pista: 'calida' }],
    ['f1', [
      A('Vuelve a la respuesta de Rubiel, y mira la tabla. Investigar la causa y decidir qué pasa con el lote: eso sí le toca a calidad. Pero rehacer el estudio de secado necesita personas, equipo y fechas, y eso lo aprueba la dirección. También le toca fijar una regla: ningún producto se recibe con un informe incompleto. Rubiel tenía razón a medias. La otra mitad estaba en su oficina.', 0.9),
    ]],
    ['s5.0', [
      A('¿Cómo se lleva un problema así a la dirección? En seis pasos. Uno: escribe la regla antes de necesitarla. Qué se avisa, a quién y en cuánto tiempo. Dos: lleva la cuenta de los ajustes, aunque el lote haya cumplido. Tres: nombra la meta que falla. No digas un lote malo. Di que el proceso no está bajo control, porque cumplió con ajustes. Cuatro: ubica la etapa donde nació. Cinco: separa las tareas y pide una decisión concreta. Y seis: deja esa decisión por escrito, con responsable y fecha.', 0.9),
    ]],
    ['f4', [
      A('Esta es la regla de Manizales. Un resultado fuera de límite en un lote ya distribuido sube a la gerencia el mismo día. Si el lote no ha salido, sube a la jefatura de calidad. Y mira la tercera fila: el mismo ajuste, por tercera vez, llega a la gerencia en la semana. En el registro de Ingrid, de doce lotes, nueve se habían ajustado. [firm] Con esta regla, el secado habría subido al tercer ajuste. No al primer lote perdido. La hoja en Excel lleva la cuenta y te avisa.', 0.9),
    ]],
    ['s6.0', [
      A('¿Y sirve de algo el modelo? Un grupo de la Universidad de Georgia comparó las autoevaluaciones de más de trescientas plantas, antes y después de Q10. En conjunto, las prácticas mejoraron. Pero mira las dos últimas barras. La gestión directiva casi no se movió. Hay que leerlo con cuidado: las plantas se calificaron a sí mismas, y un antes y un después no prueba la causa. Aun así, deja una idea. Es más fácil cambiar un procedimiento que cambiar una reunión de gerencia.', 0.9),
    ]],
    ['resumen', [
      A('Recuerda: tres metas, cuatro etapas y una dirección que responde al final. Y una prueba rápida de liderazgo. ¿Cuál fue la última vez que la gerencia gastó dinero, detuvo algo o cambió una fecha por una razón de calidad?', 0.6),
      A('Tu tarea: escribe qué situación de tu área debe subir el mismo día, y a quién. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy hablamos de lo que sabe la gente y de lo que puede salir mal.', 0.8),
      A('Eugenia opera el granulador de un laboratorio de Yumbo desde hace veintidós años.', 0.4),
      eugenia('Yo sé que la mezcla está lista por el sonido del motor. Y cuando llueve, le pongo menos agua.', 0.5),
      A('Se jubila en un mes, y el procedimiento no dice nada de eso. Esa misma semana, un proveedor avisa que cambió su proceso. Escribe que es el mismo producto y que cumple la misma especificación. [thoughtful] Arnulfo, de garantía de calidad, tiene una libreta en blanco y dos decisiones. ¿Por dónde empieza?', 1),
    ]],
    ['s1.0', [
      A('Para decidir bien todos los días hacen falta dos cosas: saber, y medir el peligro. Q10 los llama habilitadores. Mira dos plantas que reciben la misma queja, una tableta partida. En la primera, alguien recuerda que hace tres años pasó lo mismo por una guía desajustada. Encuentra el informe y la revisa en una hora. En la segunda nadie sabe nada, y empiezan de cero. Tienen el mismo procedimiento de quejas. La diferencia es lo que cada una conserva.', 0.9),
    ]],
    ['s2.0', [
      A('El conocimiento se gestiona con cuatro verbos. Adquirir: Arnulfo se sienta tres mañanas junto a Eugenia y le pregunta en qué momento decide parar. Analizar: lo que ella dice es una pista, y hay que probarla. Compara el agua usada con la humedad del ambiente en los lotes anteriores. Guardar: si los datos lo confirman, entra al procedimiento, por control de cambios. Y difundir: quien la reemplaza hace tres lotes con ella al lado. No hace falta comprar un programa. Hace falta que alguien use lo que se guardó.', 0.9),
    ], { pista: 'curiosa' }],
    ['i1', [
      A('Mira estas fotos. Todas son manitol, un ingrediente muy común en las tabletas. Pero los cristales están organizados de otra forma, y por eso no se comportan igual en la máquina. ¿Lo dice la etiqueta? No. Alguien tiene que saberlo, y dejarlo escrito donde otra persona lo encuentre.', 0.9),
    ]],
    ['s4.0', [
      A('Vamos al riesgo. Tiene su propia guía, ICH Q9, y su corazón son dos principios. El riesgo se conecta siempre con la protección del paciente. Y el esfuerzo corresponde al riesgo. Para empezar bastan tres preguntas. ¿Qué puede salir mal? ¿Qué tan probable es? ¿Qué consecuencias tendría? Hazlas en voz alta, con dos personas de áreas distintas. Quien opera la máquina ve un peligro, y quien hace los análisis ve otro. Y si no se sabe, dilo. También es una respuesta.', 0.9),
    ], { pista: 'calida' }],
    ['f1', [
      A('¿Cuánta estructura ponerle? Mira tres cosas: cuánto no sabemos, qué tan importante es la decisión y qué tan complejo es el asunto. Cambiar el diseño de un formato interno se resuelve con una nota. Ajustar el agua de granulación pide reunir a producción y calidad, y dejar registro. Aceptar el nuevo proceso del proveedor tiene las tres altas. Ahí va un equipo, una herramienta y un informe. Y la falta de tiempo no justifica bajar la formalidad.', 0.9),
    ]],
    ['s5.1', [
      A('¿Qué pasa cuando no se hacen esas preguntas? En dos mil dieciocho empezaron los retiros mundiales de valsartán, un medicamento para la presión. Traía impurezas que pueden causar cáncer. El origen fue un cambio en el proceso del principio activo, y nadie consideró que pudiera formarse algo así. En el dibujo, las partículas rojas son una representación. En la vida real no se ven. [firm] Una especificación solo encuentra lo que alguien pensó en buscar.', 0.9),
    ]],
    ['s5.2', [
      A('Por eso, ante un correo como el de Arnulfo, sigue seis pasos. Uno: busca lo que ya se sabe del material. Lotes, quejas, y lo que recuerda quien opera el equipo. Dos: pregunta qué cambió, por qué y desde qué lote. Tres: haz las tres preguntas. Cuatro: define la formalidad. Cinco: pide lo que falta, y mientras llega sigue con el material anterior. Y seis: decide y difunde. Un límite firme: el análisis no sirve para justificar un incumplimiento. Te ayuda a decidir cómo, no si cumples.', 0.9),
    ]],
    ['f4', [
      A('Esta es la hoja de Arnulfo. Tres riesgos: residuos del solvente nuevo, gránulos más débiles y una tableta que se disuelve distinto. ¿Qué tan probable es cada uno? No se sabe, no se sabe y no se sabe. El dictamen es no aprobar todavía. Hay material para once semanas, así que hay tiempo de pedir el perfil de residuos y muestras de tres lotes. En esta clase usamos una regla: lo que no se sabe se trata como riesgo alto, hasta que llegue el dato. La evaluación está en Excel.', 0.9),
    ]],
    ['resumen', [
      A('Lo que aprendes reduce la incertidumbre. Y lo que temes te muestra qué te falta por aprender. Los dos habilitadores trabajan de la mano.', 0.6),
      A('Tu tarea: busca a la persona con más años en tu área y pregúntale qué hace distinto, y por qué. Escríbelo con sus palabras. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vas a juntar cuatro archivos que cuentan la misma historia.', 0.8),
      A('Giovanny llega a coordinar la garantía de calidad de un laboratorio de Popayán. En producción, una tabla muestra que la dureza de una tableta baja un poco en cada lote. En quejas, dos droguerías reportan tabletas partidas. En mantenimiento, una nota dice que cambiaron la malla del molino mientras llega la original. Y en el acta de la gerencia hay una sola línea: sin novedades en producto. [thoughtful] Cada archivo está al día. ¿Por qué nadie vio lo que pasaba?', 1),
    ]],
    ['s1.0', [
      A('Q10 tiene cuatro elementos, y funcionan como una carrera de relevos. El seguimiento descubre que algo se mueve y entrega una señal. La investigación encuentra la causa. Casi siempre la solución es un cambio, y pasa a la gestión de cambios. Después, el seguimiento comprueba si funcionó. Y la dirección mira la carrera completa y pone los recursos. En Popayán, los cuatro corredores estaban en la pista. El problema fue el relevo: nadie le entregó nada a nadie.', 0.9),
    ]],
    ['s2.0', [
      A('Mira la gráfica. Ocho lotes, todos por encima del límite, que es ocho. Quien los revisó uno por uno escribió ocho veces: cumple. Y tenía razón. Pero desde el tercer lote la dureza baja siempre. Ninguno sube. Eso ya no es variación normal. Es un proceso que se está yendo. Vigilar no es mirar si cada lote cumple. Es mirar el conjunto.', 0.9),
    ], { pista: 'curiosa' }],
    ['s2.2', [
      A('¿Qué pide la norma colombiana? Evaluaciones regulares de la calidad, y revisar las quejas en busca de lo que se repite. La OMS va más al detalle: recomienda una revisión de cada producto, normalmente anual. En la foto, unos investigadores separaron las tabletas por lote y por defecto. Puestas así, se comparan de un vistazo. Tú puedes empezar con algo más sencillo. Al revisar un resultado, pon al lado los cinco anteriores. Es un minuto, y cambia lo que ves.', 0.9),
    ]],
    ['s3.0', [
      A('Llegó la señal, y toca ir por la causa. Aquí hay tres palabras que se confunden. Corrección: cambias las cajas partidas. Arreglas el caso, y la causa sigue viva. Acción correctiva: quitas la causa, para que no se repita. Acción preventiva: quitas una causa que todavía no ha hecho daño, por ejemplo en otros productos que usan el mismo molino. Y falta el paso que muchos se saltan: comprobar si sirvió. [firm] Eso se hace con un dato, no con una firma.', 0.9),
    ], { pista: 'calida' }],
    ['s4.0', [
      A('Ahora, el error de mantenimiento. Alguien puso otra malla, de buena fe, para no parar. La llamó temporal, y por eso no avisó. Pero al proceso no le importa si el cambio es temporal. La malla decide el tamaño del gránulo, y el gránulo influye en la dureza. La Resolución 1160 exige aprobar los cambios que puedan afectar la calidad. Una frase para el taller: si toca el proceso, se avisa antes.', 0.9),
    ]],
    ['s5.0', [
      A('El procedimiento tiene seis pasos. Uno: pon los datos en orden, un lote por fila. Dos: calcula a dónde llega. En Popayán la dureza cayó tres puntos en seis lotes, medio punto por lote. A ese ritmo, el lote diez toca el límite. Tres: busca qué cambió en esa fecha. Coincidir no es demostrar, así que se comparan gránulos de las dos mallas. Cuatro: cuida lo ya fabricado, también lo que está en el mercado. Cinco: separa las tres acciones. Y seis: cierra con el dato que escogiste antes de empezar.', 0.9),
    ]],
    ['f4', [
      A('Este es el plan. Corrección: una desviación para los lotes tres a ocho. Causa: la malla provisional da otro gránulo. Pero hay algo más de fondo. Faltó el repuesto, y nadie tenía que avisar. Acción correctiva: volver a la malla original, por control de cambios, porque regresar también es un cambio. Preventiva: repuestos críticos en inventario. Y el criterio de cierre: diez lotes con dureza cercana a doce. La hoja en Excel dibuja la tendencia y no deja cerrar un plan sin su dato.', 0.9),
    ]],
    ['s6.0', [
      A('Una precisión para tus documentos. En Colombia es obligatorio investigar y registrar desviaciones, y aprobar los cambios. La Resolución 1160 no describe un sistema completo de acciones correctivas y preventivas, ni nombra una revisión anual por la dirección. Eso lo recomiendan Q10 y la OMS. ¿Conviene hacerlo? Sí. Pero escribe con claridad qué pide la norma y qué decidió añadir tu empresa. En una inspección, esa diferencia importa.', 0.9),
    ]],
    ['resumen', [
      A('Giovanny no descubrió un dato nuevo. Puso cuatro archivos en orden. Señal, causa, cambio y decisión: ese es el relevo.', 0.6),
      A('Tu tarea: toma los últimos ocho resultados de un producto o de un equipo, dibuja la línea y mira hacia dónde va. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vas a aprender a llenar un contexto que sirva para algo.', 0.8),
      A('Betty dirige la parte técnica de un operador logístico de Ibagué. Un hospital le pidió avanzar hacia ISO 9001, y ella llenó con juicio la plantilla del contexto. Sesenta renglones: inflación, globalización, trabajo en equipo. Quedó impecable. Una semana después, un derrumbe cerró la vía, y un camión con vacunas estuvo nueve horas detenido. Betty volvió a la matriz para ver qué decía de la carretera. No decía nada. [thoughtful] ¿Cómo se llena una hoja con sesenta cosas y se olvida la única que importaba?', 1),
    ]],
    ['s1.0', [
      A('Todas las normas ISO de gestión comparten un esqueleto, que se llama estructura armonizada. Tiene siete capítulos de trabajo, y cuentan una historia. Primero mira dónde estás. Decide quién dirige y hacia dónde. Consigue lo que necesitas, haz el trabajo, mide cómo te fue y corrige. ¿Para qué sirve que se repita? Si mañana quieres trabajar el tema ambiental, no montas otro sistema: le sumas al que tienes. Un aviso: el texto completo de la norma se compra. Esta clase no lo reemplaza.', 0.9),
    ]],
    ['s2.0', [
      A('La edición vigente salió el dieciséis de septiembre de dos mil veintiséis. La ISO la presenta como una evolución. Mantiene los capítulos y aclara lo que ya se pedía. Pone más acento en la dirección, en la cultura de calidad y en la ética, y separa los riesgos de las oportunidades. Si tu empresa tiene un certificado de dos mil quince, vale hasta el treinta de septiembre de dos mil veintinueve. Confirma esa fecha con tu organismo de certificación, y no la dejes para el último año.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('¿Por qué fallaron los sesenta renglones? Porque describían el mundo, no la empresa. Globalización no cambia nada en la bodega el lunes. Que la vía se cerró seis veces el año pasado, sí. Un buen contexto son hechos con consecuencias, de afuera y de adentro. También toca preguntarse por el clima. En una bodega con carreteras de montaña, la respuesta sale sola. Usa la prueba del lunes: ¿qué haríamos distinto por esto? Si la respuesta es nada, bórralo.', 0.9),
    ]],
    ['s4.0', [
      A('La segunda pregunta es a quién le importa. Hospital, autoridad, laboratorio, conductor. Y una persona que se olvida con facilidad, porque no firma contratos ni manda correos: quien va a tomar el medicamento. Si la cadena de frío se rompe, la afectada es ella. ¿Cómo sabes qué necesita cada uno? Lee las quejas, los contratos y los informes de inspección. Y habla diez minutos con quien conduce el camión.', 0.9),
    ], { pista: 'calida' }],
    ['s4.1', [
      A('Hacer la lista es fácil. Falta decidir. No todo lo que alguien espera se vuelve requisito. Si lo pide una norma, entra siempre. Si está en un contrato, también compromete. Lo demás lo decide la empresa. Y ojo, porque en Colombia esto ya era tarea tuya. La Resolución 1403 pide que el sistema identifique a sus usuarios, a sus destinatarios y a sus proveedores. Con ISO o sin ISO.', 0.9),
    ]],
    ['s5.0', [
      A('Hazlo en seis pasos, en una reunión de dos horas. Uno: reúne hechos del último año, con fecha y con cifra. Dos: pasa el filtro. ¿Puede cambiar la calidad? ¿Qué haríamos distinto? ¿Quién lo vigila? Si falta una respuesta, sale. Tres: haz la cuenta. Las neveras protegían ocho horas, y el cierre duró nueve. Falta una hora. Cuatro: escribe a quién le importa. Cinco: decide qué se vuelve requisito. Y seis: pon alcance, responsable y fecha. El alcance dice qué sedes cubre el sistema, y no puede engañar a quien lo lee.', 0.9),
    ]],
    ['i2', [
      A('Mira estos códigos, grabados con láser en tabletas. Los de la derecha guardan más información. Pero para que quepa, los puntos quedan tan juntos que se montan. A la matriz de contexto le pasa lo mismo. Cuanto más metes, menos se lee. La de Betty bajó de sesenta renglones a siete.', 0.9),
    ]],
    ['f4', [
      A('Así se ve el antes y el después. Decía: desastres naturales, impacto alto. Ahora dice: la vía se cerró seis veces, el último cierre duró nueve horas y la nevera protege ocho. ¿Qué cambia el lunes? Neveras de doce horas para la cadena de frío y un punto de respaldo en la ruta. Vigila transporte. Ese renglón entra. ¿Y globalización? No hay un hecho, no cambia nada. Sale. La hoja en Excel hace las tres preguntas y te dice cuál se queda.', 0.9),
    ]],
    ['resumen', [
      A('El contexto cambia. Vuelve a leerlo cuando pase algo importante: un cliente nuevo, una norma nueva, un derrumbe. No esperes a la auditoría.', 0.6),
      A('Tu tarea: escoge tres renglones de tu matriz y hazles la prueba del lunes. Si ninguno la pasa, ya sabes por dónde empezar. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy bajamos la política de calidad de la pared.', 0.8),
      A('Leidy envasa gotas en un laboratorio de Cali. En una inspección le preguntan cuál es la política de calidad.', 0.4),
      leidy('Es ese cuadro. Dice algo de satisfacer al cliente con excelencia.', 0.5),
      A('¿Y qué haces tú, aquí, por esa política? Leidy se queda callada. Lleva seis años cuidando que ningún frasco salga mal cerrado, y nadie le dijo nunca que eso era la política. Fabián, el gerente, está a dos metros. [thoughtful] ¿Quién de los dos falló en la respuesta?', 1),
    ]],
    ['s2.0', [
      A('Escucha dos políticas. La primera: somos una empresa líder, comprometida con la excelencia. Le sirve a un banco, a un hotel o a una ferretería. La segunda: fabricamos gotas que una familia pueda usar con tranquilidad, y detenemos el proceso cuando hay una duda. Esa solo le sirve a este laboratorio, y le dice algo concreto a Leidy: puedes parar. Haz la prueba. Tapa el nombre de tu empresa y muéstrasela a alguien de afuera. Si no adivina a qué se dedican, reescríbela. Y no la escribas a solas.', 0.9),
    ]],
    ['s3.0', [
      A('Para quien fabrica en Colombia, esto no es opcional. La Resolución 1160 pide una política autorizada por la alta dirección. La guía de inspección pregunta si está documentada, y si hay registros de que se difundió. Ese último punto se califica como crítico, el nivel más alto. Un detalle: el registro prueba que hubo difusión. No prueba que se entendió. Para saberlo, hay que preguntarle a alguien, como le preguntaron a Leidy. La norma también pide personal suficiente, y comprobar que la capacitación sirvió.', 0.9),
    ], { pista: 'curiosa' }],
    ['i1', [
      A('Mira esta imagen. Es el mismo análisis y el mismo equipo, antes y después de capacitar a la gente. Arriba, las manchas quedaron disparejas. Abajo, alineadas. Las personas querían hacerlo bien desde el principio. Les faltaba un recurso: tiempo para aprender. Y ese tiempo no lo aprueba quien está en la mesa. Lo aprueba la dirección.', 0.9),
    ]],
    ['s4.0', [
      A('La política dice hacia dónde. El objetivo dice cuánto, cuándo y quién. ¿Cómo distingues un objetivo de un deseo? Con cuatro preguntas. ¿Podrías demostrar que se cumplió? ¿Tiene fecha y un responsable con nombre? ¿Tiene el tiempo, la gente o el dinero que necesita? ¿Alguien va a mirar el avance y decidir con él? [firm] Un solo no, y sigue siendo un deseo. ¿Tiene que ser un porcentaje? No siempre. Tener calificado el almacén en agosto se comprueba con un sí o un no.', 0.9),
    ], { pista: 'calida' }],
    ['s4.1', [
      A('El objetivo del año decía: garantizar la excelencia en el envasado. Fabián se sentó a escribirlo de nuevo, con la jefa de envasado y con Leidy. Revisaron doscientos cuarenta frascos, y dieciocho estaban mal cerrados. Son siete y medio de cada cien. La causa: los cabezales de la tapadora, gastados. Leidy recordó que en otra línea, con cabezales nuevos, el dato era mucho mejor. De ahí salió la meta: tres por ciento, antes del treinta de junio. Quien hace el trabajo sabe qué es alcanzable. Pregúntale.', 0.9),
    ]],
    ['f0', [
      A('Mira el hilo completo. La política promete gotas que una familia use con tranquilidad. El objetivo le pone cifra y fecha. El recurso son cabezales nuevos y dos horas de capacitación por turno. La tarea es la de Leidy: probar el cierre cada media hora, y parar si hay duda. Y el indicador se mira el lunes, en el tablero de la línea. Si falta un eslabón, todo se queda en papel. El que más se olvida es el recurso.', 0.9),
    ]],
    ['f4', [
      A('Compara el antes y el después. ¿De dónde partimos? Antes no se sabía. Ahora, dieciocho de doscientos cuarenta. ¿Quién responde? Antes, entre todos. Ahora, la jefatura de envasado. ¿Qué se necesita? Antes no se dijo. Ahora está escrito, y aprobado. ¿Cuándo se mira? Ya no es al final del año, es los lunes. La hoja está en Excel: escribes tu objetivo y te dice qué le falta.', 0.9),
    ]],
    ['s5.0', [
      A('Estos son los seis pasos. Mide de dónde partes. Escoge una meta posible. Ponle nombre y fecha. Aprueba el recurso ese mismo día, antes de anunciarla. Mira el dato en el sitio, cada semana. Y pregunta si se entendió. ¿Y si llega junio y vamos en cinco, no en tres? Eso es información. Pregunta qué cambió y qué faltó. Donde el dato malo se castiga, el próximo llega maquillado. Y con datos maquillados nadie puede dirigir.', 0.9),
    ]],
    ['resumen', [
      A('Fabián no cambió el marco. Empezó a pasar por envasado los lunes, con dos preguntas. ¿Qué los hizo parar la semana pasada? ¿Y qué necesitan de mí? El equipo aprende la política mirando qué pregunta y qué paga la dirección.', 0.6),
      A('Tu tarea: pregúntale a alguien de tu área qué hace por la política de calidad. Escucha sin corregir. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vemos qué hacer cuando un problema y una buena idea llegan el mismo día.', 0.8),
      A('Ómar compra materiales para un laboratorio de Cartagena. Le avisan que el puerto de origen está en huelga: la lactosa va a tardar setenta y cinco días. En la bodega hay para cuarenta. Esa misma mañana, otro fabricante le ofrece una lactosa granulada que fluye mejor. Ómar corre a la oficina de Xiomara, de garantía de calidad, y le dice que el problema se arregló.', 0.4),
      xiomara('Tenemos dos problemas distintos. O un problema y una oportunidad. Siéntate.', 0.5),
      A('[thoughtful] ¿Qué vio ella que él no?', 1),
    ]],
    ['s1.0', [
      A('Xiomara puso los dos correos en la mesa. Sobre el primero escribió: ¿qué nos puede salir mal? Sobre el segundo: ¿qué podríamos hacer mejor? La lactosa nueva no servía para cubrir la huelga, porque hay que probarla, y eso toma meses. La edición de dos mil veintiséis de ISO 9001 los trata por aparte. ¿Cómo saber si es una oportunidad de verdad? Que no falte material sigue hablando de un riesgo. Que la mezcla fluya mejor que hoy, eso sí es una oportunidad.', 0.9),
    ]],
    ['s2.0', [
      A('¿Qué pide cada norma? ISO pide pensar en riesgos al planear, y no obliga a usar un método. ICH Q9 conecta siempre la evaluación con la protección del paciente. En Colombia, la Resolución 1403 pide puntos de control sobre los riesgos más probables o de mayor impacto. Y a quien fabrica, la 1160 le exige evaluar los cambios y a los proveedores. No montes cuatro procesos. Haz uno solo, el que cumple la exigencia más alta.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('La primera versión de Ómar tenía dos palabras: riesgo, proveedor. ¿Qué haces con eso? Nada. Un riesgo bien escrito cuenta una historia corta. Por qué podría pasar, qué pasaría y a quién le dolería. Escucha cómo quedó.', 0.4),
      xiomara('Compramos toda la lactosa a una sola fábrica. Si no llega a tiempo, paramos las tabletas en cuarenta días, y las personas que las toman podrían quedarse sin tratamiento.', 0.5),
      A('Fíjate en el final. Que un medicamento falte también es un daño. Un producto perfecto que nunca llega tampoco cura.', 0.9),
    ]],
    ['f0', [
      A('Este es su registro. Mira la columna del peso: está en palabras, para que se pueda discutir. Que la lactosa no llegue: alto, probable y grave. Que la reserva se humedezca: medio. Que el proveedor cambie de papelería: bajo, y se acepta. Las dos últimas filas son oportunidades. Tienen lo mismo que un riesgo: una decisión y una forma de saber si sirvió. Así las buenas ideas no se pierden en un correo.', 0.9),
    ]],
    ['s4.0', [
      A('Con el riesgo escrito, hay cuatro salidas. Evitar: dejar de hacer lo que lo causa. Reducir: bajar la probabilidad o el daño. Compartir: repartir la carga, por ejemplo con un contrato que obligue al proveedor a guardar una reserva. Y aceptar: convivir con lo que queda, a sabiendas y por escrito. [firm] Sobre compartir, un cuidado. Se reparte el costo o el trabajo. La responsabilidad por el paciente no se reparte.', 0.9),
    ], { pista: 'calida' }],
    ['s4.3', [
      A('Y una pregunta que casi siempre se olvida: ¿lo que vamos a hacer trae un riesgo nuevo? Ómar podría llenar la bodega con un año de inventario. Suena seguro. Pero son más meses de calor y de humedad de Cartagena sobre el material. Cierra un riesgo y abre otro. La salida del dibujo de la derecha es más pequeña y más firme: una reserva de tres meses, en un área controlada, y un segundo proveedor ya evaluado.', 0.9),
    ]],
    ['f3', [
      A('Volvamos a los correos. Setenta y cinco días de demora, menos cuarenta de inventario: faltan treinta y cinco. Hay tres opciones. Esperar deja pacientes sin tratamiento. Traer lactosa de otra planta del grupo cubre cuarenta y cinco días, con el mismo material y el mismo proveedor aprobado. Esa sirve. Y comprar la granulada llega en veinte días, pero sin evaluar al proveedor ni validar el cambio. Llegar rápido no la hace apta.', 0.9),
    ]],
    ['s5.0', [
      A('El procedimiento, en seis pasos. Uno: mide el hueco, con una resta. Dos: separa lo urgente de lo interesante. Tres: escribe causa, consecuencia y afectado. Cuatro: compara las salidas, y descarta primero lo que no esté aprobado. Cinco: busca el riesgo nuevo. Cómo viajó el material, cómo se guardó y cuál es su fecha de reanálisis. Y seis: deja preparada la próxima, con un inventario mínimo de noventa días. La lactosa granulada también lleva responsable, fecha y una decisión. El registro está en Excel, debajo de la clase.', 0.9),
    ]],
    ['resumen', [
      A('Ómar llegó con una solución y se fue con dos planes. Uno resuelve el mes. El otro puede mejorar el proceso, y tiene tiempo para demostrarlo.', 0.6),
      A('Tu tarea: escribe un riesgo de tu área en una sola frase, con causa, consecuencia y afectado. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Cerramos la unidad juntando los tres modelos en un solo sistema.', 0.8),
      A('Magnolia llega como directora de calidad a un laboratorio de Manizales. El primer día aparece una tableta con una mancha gris. Un operario llena tres formatos: el de las BPM, el de ISO y el del cliente que pide Q10. En el primero, la causa es un sello gastado. En el segundo, error humano. En el tercero, en investigación. Es la misma tableta.', 0.4),
      magnolia('¿Cuál de estas causas es la verdadera?', 1),
    ]],
    ['s1.1', [
      A('Era el sello gastado, que soltaba partículas. Lo de error humano lo escribió alguien con prisa por cerrar el formato. Tener tres sistemas no la protegió tres veces. La protegió menos. Cada formato le quitó tiempo a la investigación, y la empresa quedó con tres versiones de un mismo hecho. ¿Cómo se llega a eso? Casi siempre con buena intención. Se añade una capa por cada cliente, y nunca se retira la anterior. [firm] La norma pide investigar la desviación. No pide contarla tres veces.', 0.9),
    ]],
    ['s2.0', [
      A('Lo bueno es que son familia. Q10 se construyó sobre las buenas prácticas y sobre las guías de la ISO. Los tres hablan de una dirección que responde, de una política, de gente capacitada, de documentos bajo control, de investigar y de mejorar. Un ejemplo de todos los días: la capacitación. ¿Necesitas tres planes? Con uno basta, si está bien pensado. Qué necesita saber cada quien, cuándo lo aprende y cómo compruebas que lo hace bien.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('La diferencia está en lo que cada uno pone en el centro. Las buenas prácticas cuidan el lote: este, el que tienes delante. Q10 cuida el producto, desde que se desarrolla hasta que deja de fabricarse. ISO 9001 cuida la organización: a quién sirve y hacia dónde va. También cambia lo que pasa si no cumples. Sin buenas prácticas no puedes fabricar. Sin ISO puedes perder un cliente. Q10 recomienda. Y los tres, al final, cuidan a la misma persona.', 0.9),
    ]],
    ['s3.1', [
      A('Cada uno trae algo que los otros no tienen con el mismo detalle. Las buenas prácticas bajan a la presión del aire, a la limpieza de un equipo, a la firma que libera un lote. Q10 habla del desarrollo y de la transferencia de tecnología. ISO empieza por el contexto y las partes interesadas, y sirve también para compras o servicio al cliente. Por eso no basta con escoger uno y botar el resto. En la clase tienes la tabla, tema por tema.', 0.9),
    ]],
    ['s4.0', [
      A('Integrar no es pegar tres manuales con una portada nueva. Es hacer una pregunta por cada tema: ¿cuál es la exigencia más alta? Diseñas para esa, y los otros quedan cubiertos. Con las desviaciones queda así. Un solo registro, una sola causa, una acción con responsable y un dato que muestra que sirvió. Y una reunión en la que se miran juntas desviaciones, reclamos y auditorías. Ahí se nota si el sello gastado también explica un reclamo del mes pasado.', 0.9),
    ], { pista: 'calida' }],
    ['f4', [
      A('¿Y cómo le demuestras a cada auditor que lo suyo está? Con esta matriz. Una fila por paso, una columna por documento, y dónde se cumple. Registrar, investigar, definir acciones y aprobar el cambio vienen de la Resolución 1160. En la última columna dice: no se puede quitar, es ley. Comprobar que sirvió lo recomienda Q10, y lo eligió la empresa. El día que haya que recortar, esa columna te dice qué se puede tocar. La matriz está en Excel, debajo de la clase.', 0.9),
    ]],
    ['s5.0', [
      A('Hazlo en seis pasos. Uno: escoge el proceso que más se repite. Dos: pon los formatos en columnas. En Manizales, diecinueve campos se repetían, y solo cuatro eran propios de alguno, como el número de lote. Esos cuatro son los que se pierden con la prisa. Tres: busca la exigencia más alta. Cuatro: arma la matriz. Cinco: prueba un mes en una línea, por control de cambios. Y seis: archiva los formatos viejos y extiende. No se botan.', 0.9),
    ]],
    ['f2', [
      A('¿Vale la pena? Haz la cuenta. Catorce desviaciones al mes, por tres formatos, por cuarenta minutos: veintiocho horas. Con un formato más completo, de sesenta minutos, son catorce. Se libera la mitad. Esas horas no son para irse antes. Son para investigar mejor. Y no prometas de más: ningún modelo garantiza resultados por sí solo. Mide si las desviaciones dejan de repetirse.', 0.9),
    ]],
    ['resumen', [
      A('Al mes siguiente apareció otra mancha gris. Hubo un formato, una causa y una acción: cambiar los sellos cada cierto número de lotes. Con esto cierras la unidad. Ya sabes para qué sirve cada plano, y que la casa es una sola.', 0.6),
      A('Tu tarea: escoge un proceso de tu empresa y cuenta cuántas veces se escribe el mismo dato. Nos vemos en la próxima unidad.', 0.6),
    ]],
  ],
];

/** Huella del texto escrito con el que se revisó cada guion. */
const LECTURAS = ['05dd44fd14c4159c', '330d1f7a6aebb67e', '2d4f0589c5db0cfc', '3b6498e92f2fa781', '0260a3b5718e50ee', '7aa70cb4e63b054e', '38aee1203540a242', 'be39e2f7eb6f3ffd'];

export const PODCAST = Object.fromEntries(GUIONES.map((partes, i) => {
  const { titulo, unidad: _u, ...exp } = CLASES[i];
  const ids = partesDeClase(leerExperiencia(exp)).map((p) => p.id);
  const inicios = partes.map(([id]) => ids.indexOf(id));
  return [titulo, {
    lectura: LECTURAS[i],
    partes: partes.map(([id, lineas, musica], j) => {
      const cubre = ids.slice(inicios[j] + 1, inicios[j + 1] ?? ids.length);
      return { id, ...(cubre.length ? { cubre } : {}), lineas, ...(j ? musica : { pista: 'calida', cortina: 1 }) };
    }),
  }];
}));
