/**
 * Guion de audio de la unidad 2 de Gestión de Calidad Farmacéutica. Mismo tono
 * que la unidad 1: Andrea habla de tú, con voz estable y sin exclamaciones;
 * Laura hace a los personajes. Va lámina por lámina.
 *
 * Solo usa datos que ya están en la lectura. Una clase sin guion todavía no
 * aparece en GUIONES.
 */
import { leerExperiencia } from '../../../api/lib/experiencia.js';
import { partesDeClase } from '../../../api/lib/partes-de-clase.js';
import { CLASES } from '../../experiencias/gestion-calidad-texto-2/index.mjs';

export const VOCES = {
  andrea: { nombre: 'Andrea', id: 'qHkrJuifPpn95wK3rm2A', estabilidad: 0.6 },
  personaje: { nombre: 'Laura', id: 'Pl8gaBI339vz0ZMPYu2b', estabilidad: 0.6 },
};

const A = (texto, pausa) => ({ voz: 'andrea', texto, ...(pausa ? { pausa } : {}) });
const voz = (quien) => (texto, pausa) => ({ voz: 'personaje', quien, texto, ...(pausa ? { pausa } : {}) });
const arelis = voz('Arelis');
const vendedor = voz('El vendedor');
const zulma = voz('Zulma');
const danis = voz('Danis');
const eider = voz('Eider');
const ruth = voz('Ruth');
const emilse = voz('Emilse');

/** Por clase, en orden: [id de la parte, líneas, música que entra]. */
const GUIONES = [
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Empezamos la segunda unidad: las normas que sostienen la calidad en Colombia.', 1),
      { ...A('Arelis lleva dos días como responsable de calidad en una distribuidora de Quibdó. En el computador encuentra una carpeta llamada Normas, con cuarenta y tres archivos. Hay decretos repetidos, una guía en inglés y un proyecto sin firma. A media mañana la llaman de la bodega. Llegó una caja húmeda, con el rótulo tan borroso que nadie puede leer el lote. ¿La reciben? ¿La devuelven? ¿A quién le avisan? [thoughtful] La respuesta está en esa carpeta. ¿Pero en cuál de los cuarenta y tres archivos?', 1), toma: 2 },
    ]],
    ['s1.0', [
      A('Antes de buscar qué dice la norma, averigua quién la hace cumplir. El Ministerio de Salud define la política. El INVIMA la ejecuta: expide los registros sanitarios y certifica las buenas prácticas de quien fabrica. Las secretarías de salud inspeccionan droguerías y depósitos en su territorio. Y cuando se trata de servicios de salud, aparece también la Superintendencia, dentro de su competencia.', 0.9),
    ]],
    ['s1.3', [
      A('Arelis ya resolvió media pregunta. Su empresa no fabrica: quien la autoriza y la visita es la secretaría de salud. Y hay una regla que no distingue cargos. Quien se entere de que un medicamento está alterado o es fraudulento debe informarlo. El Decreto 677 se lo exige a cualquier persona. Mira la foto. Es un mercado ilegal de Burkina Faso. En sitios como ese, unos investigadores compraron treinta muestras, y fallaron veintisiete. En los puntos con licencia fallaron cinco de cuarenta y siete. Es un estudio de otro país, pero muestra para qué sirve vigilar la cadena.', 0.9),
    ]],
    ['s2.0', [
      A('Ahora sí, la carpeta. Separa por clase de documento, porque no todos pesan lo mismo. La ley la expide el Congreso y fija las reglas grandes. El decreto la desarrolla. La resolución baja al detalle técnico, y suele traer un manual con los numerales que revisa el inspector. La guía es distinta: la escriben entidades como la OMS, y recomienda. [firm] Solo obliga si una norma colombiana la adopta. Eso pasó con las buenas prácticas de manufactura: la Resolución 1160 tomó un informe de la OMS y lo volvió manual obligatorio.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('Sigamos la caja, parada por parada. En la fábrica manda la Resolución 1160, y el certificado se tramita con el Decreto 335 de dos mil veintidós. La segunda parada es el registro sanitario. Lo exige el Decreto 677, y los cambios van por el Decreto 334. En la bodega y en el mostrador cambia el tema. Ya no se fabrica: se recibe, se almacena y se dispensa. Eso vive en el Decreto 780, y el detalle está en la Resolución 1403. Tienes entonces dos casas: una para el producto y otra para el servicio.', 0.9),
    ]],
    ['s3.4', [
      A('La caja húmeda llegó a la bodega. Por eso Arelis abre el manual de la 1403, en el capítulo de recepción. Allí se pide inspeccionar cantidad, lote, vencimiento, registro, embalaje y condiciones de transporte. Si el lote no se puede leer, la inspección no se aprueba. Y hay algo que se olvida con facilidad: lo que no cumple se le comunica a la autoridad sanitaria.', 0.4),
      arelis('Entonces la separo, la identifico como no conforme y dejo un acta con lo que vi.', 0.9),
    ]],
    ['s4.0', [
      A('Queda un problema: el año de una norma no te dice si sirve. El Decreto 2200 de dos mil cinco fue derogado. Su contenido pasó al 780, y hoy se cita el 780. La Resolución 1403 es de dos mil siete y sigue vigente. El Ministerio lo confirmó. El Decreto 677 sigue vivo, pero perdió partes. Por ejemplo, el registro ya no vence a los diez años. Antes de aplicar una norma, haz tres preguntas. ¿Este es el texto oficial? ¿Qué la modificó después? ¿Me aplica, por lo que hago?', 0.9),
    ], { pista: 'calida' }],
    ['s4.4', [
      A('Con eso armas tu inventario normativo, en seis pasos. Uno: escribe qué hace la empresa, con verbos, y también lo que no hace. Es el filtro de todo lo demás. Dos: separa por clase de documento. Tres: compara cada norma con el texto oficial, no con copias reenviadas. Cuatro: busca qué la modificó y guárdalas juntas. Cinco: decide si te aplica. La 1160 es para quien fabrica, así que sale de la carpeta de Arelis. Y seis: asigna un responsable y una fecha para volver a mirar.', 0.9),
    ]],
    ['f5', [
      A('Así queda la hoja. Una fila por norma, con cuatro datos: cuál es, qué hacer aquí, a quién se le responde y qué revisar. Mira la fila de la Resolución 1403. Qué hacer: inspeccionar lo que llega y dejar acta. A quién: a la secretaría de salud. Qué revisar: se lee junto con la 2955, que cambió algunos numerales. El inventario está en Excel, debajo de la clase. Respondes dos preguntas, y te dice a qué carpeta va cada archivo.', 0.9),
    ]],
    ['resumen', [
      A('Arelis avisó al proveedor, le comunicó el hallazgo a la secretaría de salud y pasó de cuarenta y tres archivos a nueve filas. Quédate con esto: si no puedes señalar el artículo, no digas que la norma lo exige. Di que lo recomiendas, y explica por qué.', 0.6),
      A('Tu tarea: toma cinco archivos de tu carpeta y decide dónde va cada uno. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vas a leer un registro sanitario hasta la última línea.', 0.8),
      A('Lácides compra medicamentos para un depósito de Barranquilla. Un vendedor que no conoce le ofrece amoxicilina con ácido clavulánico a mitad de precio. Son cuatrocientas cajas, y hay que decidir hoy. La muestra se ve impecable. Lácides busca el número de registro, y existe. Corresponde a ese producto y a ese laboratorio.', 0.4),
      vendedor('¿Vio? Todo en regla.', 0.5),
      A('[thoughtful] Pero Lácides sigue leyendo. Y casi al final encuentra dos palabras que cambian el negocio.', 1),
    ]],
    ['s1.0', [
      A('El registro sanitario no es un sello de calidad. Es un permiso. Dice a quién se le da, para qué y con qué condiciones. Trae el titular, el fabricante, la composición, la forma farmacéutica y la vida útil. También trae una línea que muchos saltan: la modalidad. Dice qué se puede hacer con el producto. Fabricar y vender. Importar y vender. O fabricar y exportar. Sobre esa última, el Decreto 677 es tajante: en ningún caso se puede comercializar en Colombia. [firm] Esas eran las dos palabras: y exportar. El número era real. El permiso era para vender afuera.', 0.9),
    ]],
    ['s2.0', [
      A('¿Por qué confiar en ese permiso? Porque antes de darlo, el INVIMA revisa dos expedientes. En el farmacéutico, el laboratorio muestra la fórmula, el proceso, los controles y la estabilidad, que responde cuánto dura el producto. En el legal se mira quién pide el registro, si puede usar la marca y si hay contrato con quien fabrica. Si el medicamento es nuevo, se suma la evaluación farmacológica. Fíjate en lo que queda por fuera: la caja que tienes en la mano. Que tu lote sea igual a los que se estudiaron depende de las buenas prácticas de todos los días.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('Hay un segundo permiso, y se confunde con el primero. El registro es para el producto. La licencia y el certificado son para la fábrica, y dicen qué áreas y qué tipo de producto puede elaborar. Un laboratorio autorizado para tabletas no queda autorizado para inyectables. ¿Y quién responde si algo sale mal? El titular y el fabricante, en todo momento. No solo el día de la visita.', 0.9),
    ]],
    ['s4.0', [
      A('Para el decreto, el envase, la etiqueta y el empaque hacen parte del medicamento. Por eso está prohibido entregarlo al público fuera del envase aprobado. En la etiqueta, el dato más poderoso es el lote: agrupa las unidades que nacieron juntas. Si mañana aparece un defecto, el lote permite encontrarlas a todas. Mira estas tabletas. Se vendieron como un antimalárico, en una bolsa sin rótulo. El grabado dice otra cosa. Sin empaque, nadie tenía cómo darse cuenta.', 0.9),
    ]],
    ['s5.0', [
      A('Cuando algo está mal, el decreto ofrece dos palabras. Alterado es el que nació bien y se dañó: se venció, le quitaron algo o no se conservó con cuidado. Una insulina que pasó el fin de semana al calor entra en esta lista, aunque la caja esté perfecta. Fraudulento es el que nunca fue legítimo: no tiene registro, imita a otro o lo vende quien no está autorizado. [firm] En una droguería o un depósito, los dos están prohibidos. No solo venderlos: también tenerlos.', 0.9),
    ], { pista: 'calida' }],
    ['s6.1', [
      A('El 677 es de mil novecientos noventa y cinco, y ha cambiado. La vigencia de diez años desapareció en dos mil veintitrés: hoy el registro es indefinido, mientras se conserven las condiciones con que se dio. Y las reglas para modificarlo están en el Decreto 334. Si tu manual todavía cita el artículo dieciocho, corrígelo. Que un registro no venza no significa que nadie lo vigile.', 0.9),
    ]],
    ['s6.3', [
      A('Vamos al procedimiento, en seis pasos. Uno: comprueba quién vende. Un catálogo no es una autorización. Dos: lee el registro completo. Tres: mira la modalidad y el estado. Cuatro: compara dato por dato con la muestra, y revisa que la caja y el blíster cuenten la misma historia. Cinco: decide y firma. Con una diferencia sin explicar, no se compra. Seis: si hay sospecha, separa la muestra e informa. Devolverla al vendedor no es la salida. Pierdes la evidencia, y la caja vuelve al mercado por otra puerta.', 0.9),
    ]],
    ['f6', [
      A('Esta es la matriz que llenó Lácides. Titular, composición, presentación y lote: cumplen. Ahora mira las otras tres filas. Quien vende no tiene carta del titular: no cumple. La modalidad dice fabricar y exportar: no cumple. Y el precio, a la mitad, es una alerta. Un precio bajo no prueba un fraude, pero es una razón para mirar mejor. El dictamen es claro: no comprar, e informar. Está en Excel, debajo de la clase. Con un solo no cumple, la hoja detiene la compra.', 0.9),
    ]],
    ['resumen', [
      A('Lácides guardó la muestra bajo llave y avisó a la secretaría de salud y al INVIMA. ¿Para qué avisar, si ya la rechazó? Porque las otras cajas siguen buscando comprador. Quédate con esto: el registro es un permiso con condiciones, y se lee hasta el final.', 0.6),
      A('Tu tarea: escoge una caja de tu estante y compárala con su registro, hasta la modalidad. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy aprendes a responder una pregunta que llega todas las semanas: ¿podemos arrancar ya?', 0.8),
      A('Zulma lleva los registros sanitarios de un laboratorio de Bogotá. El lunes encuentra cuatro tarjetas en su pantalla. Nos mudamos de oficina; la planta sigue donde está. Llegó el granulador nuevo, y producción lo quiere usar el miércoles. Hay una alerta internacional: toca agregar una advertencia en el inserto. Y cambiamos el color de las estibas de la bodega. Las cuatro preguntan lo mismo. [thoughtful] La respuesta no es la misma. ¿Tú con cuál empezarías?', 1),
    ]],
    ['s1.0', [
      A('Un registro describe un producto concreto: esta fórmula, este proceso, este fabricante. Si la fábrica cambia y el registro no, ya no hablan de lo mismo. Por eso el Decreto 334 de dos mil veintidós le pide al titular mantener al día esa información durante toda la vida del registro. Y hay una razón más práctica. Con la misma fórmula, un granulador que trabaja distinto produce gránulos de otro tamaño. La tableta puede pesar igual y, aun así, disolverse a otra velocidad. Así que la pregunta no es si el equipo es moderno. Es si el producto sigue siendo el mismo.', 0.9),
    ]],
    ['s2.0', [
      A('Primera decisión: ¿de qué habla el cambio? Hay tres familias. La administrativo-legal habla de la empresa: un nombre, una dirección. Ahí apunta la mudanza de oficina. La de calidad habla del proceso, la composición, los equipos. Ahí está el granulador. La de seguridad y eficacia cambia lo que se le dice a quien formula o a quien toma el medicamento. Ahí va la advertencia. ¿Y las estibas? No están en el registro ni tocan el producto. Reconocer que algo no es un trámite también es saber del tema.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('Segunda decisión: ¿cuánto puede pesar? Los cambios de calidad suben por peldaños. Sin impacto: se documenta y se aplica. Riesgo menor: según el caso, lo notificas y lo aplicas de inmediato, o esperas el acto del INVIMA. Riesgo moderado y riesgo mayor: solo con aprobación. El moderado toma de uno a tres meses de estudio. El mayor, de tres a seis. Busca la columna del cuándo. Es la que necesita producción.', 0.9),
    ]],
    ['s3.4', [
      A('¿Quién decide el peldaño? No es la intuición. Lo dicen las guías del INVIMA, que se hacen por tipo de medicamento y son obligatorias desde noviembre de dos mil veintitrés. Traen las condiciones y los documentos. Y tienen una trampa conocida: si falla una sola condición, el cambio sube de peldaño. Mientras tanto se pueden fabricar lotes para estudiar. [firm] Pero fabricar para estudiar no es fabricar para vender. Esos lotes se identifican y se retienen.', 0.9),
    ]],
    ['s4.0', [
      A('Falta demostrar que el producto no cambió. La Resolución 1160 pide aprobar el cambio antes de aplicarlo, calificar y validar, y volver a determinar la estabilidad cuando el cambio es significativo. Un ejemplo. Dos marcas de eritromicina con cubierta entérica, recubiertas con procesos distintos. Una empezó a abrirse antes de los veinte minutos. La otra tardó entre veintitrés y treinta y tres. A simple vista nadie lo habría notado. Por eso la prueba no es que se vea igual. Es un perfil de disolución, lote contra lote.', 0.9),
    ], { pista: 'calida' }],
    ['s5.0', [
      A('Ahora mira el calendario. En un cambio de riesgo mayor, el INVIMA tiene hasta seis meses. Si pide aclaraciones, el reloj se detiene. El titular tiene un mes para contestar, y puede pedir otro. En el peor caso, ocho meses. Mientras llega la respuesta, solo se fabrica con el proceso aprobado. Quien compró inventario para tres meses va a dejar a los pacientes sin medicamento. Y si no contestas a tiempo, se entiende que desististe. Se empieza de nuevo.', 0.9),
    ]],
    ['s5.4', [
      A('El procedimiento tiene seis pasos. Uno: nombra el cambio completo. No es cambio de proveedor. Es cambio de proveedor y de tamaño de partícula. Dos: ubica la familia. Tres: busca el peldaño en la guía. Cuatro: reúne las pruebas. Cinco: haz la cuenta del inventario. Si tienes materia prima para tres meses y producto para dos, cubres cinco. Frente a ocho, te faltan tres. Y seis: aplica solo cuando se pueda. La advertencia urgente tiene su propio carril: acuerdo previo con el INVIMA, se aplica, y en el mes siguiente se presenta la solicitud.', 0.9),
    ]],
    ['f5', [
      A('Estas fueron las respuestas de Zulma, en orden de urgencia. Primero, la advertencia: pidió la reunión con el INVIMA ese mismo día. Segundo, el granulador:', 0.4),
      zulma('El miércoles sí, pero no para vender. Se hacen lotes de estudio, y quedan retenidos.', 0.5),
      A('Tercero, la oficina: un trámite administrativo, después de confirmar en la guía si basta con notificar. Y las estibas: sin trámite sanitario, con el control interno de la bodega. No escribió sí o no. Escribió qué, cuándo y con qué se sostiene. La hoja y la calculadora de inventario están en Excel, debajo de la clase.', 0.9),
    ]],
    ['resumen', [
      A('Recuerda las cuatro preguntas. ¿De qué habla? ¿Cuánto pesa? ¿Cuándo se aplica? ¿Con qué se sostiene? Y planea siempre con el plazo más largo. Si te equivocas, solo te sobra inventario.', 0.6),
      A('Tu tarea: escribe el nombre completo de un cambio reciente en tu trabajo y haz la cuenta de meses. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy abrimos la Resolución 1160 con una autoinspección en marcha.', 0.8),
      A('Villavicencio, laboratorio de inyectables. Danis lleva media mañana y ya tiene tres apuntes. Una persona revisa viales contra la luz desde las seis, y no hay registro de sus descansos. El examen de la vista de otra venció hace un mes. Y en un perfil de cargo falta el nombre de quien hace los reemplazos. El gerente pide una sola frase: ¿estamos bien, o estamos mal? [thoughtful] Los tres apuntes ocupan una línea cada uno. No pesan lo mismo. ¿Cómo los ordenarías?', 1),
    ]],
    ['s1.0', [
      A('Una norma de más de cien páginas asusta menos si sabes dónde queda cada cosa. La 1160 tiene cuatro cajones. El anexo uno es el manual general. El dos, el manual de estériles, que se suma al primero. El tres y el cuatro son las guías de inspección de cada manual. Es decir: dos libros que dicen qué hacer, y dos listas que preguntan si lo hiciste. A Danis, que hace inyectables, le aplican los cuatro. Y obliga a todo fabricante que venda en Colombia, esté en el país o fuera de él.', 0.9),
    ]],
    ['s2.0', [
      A('La OMS publica guías; no legisla. En dos mil dieciséis, Colombia tomó como base dos informes suyos: el treinta y siete para el manual general, y el cuarenta y cinco para estériles. Los revisó y los escribió dentro de la resolución. Lo obligatorio es ese texto, no el original en inglés. La OMS renovó su guía en dos mil catorce, y la resolución no la menciona. ¿La ignoramos? No. Es buena, y hay clientes que la piden. Pero aquí es una recomendación. Y la fecha que vale: los cuatro anexos se exigen desde el primero de septiembre de dos mil veintidós.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('Lo que el manual le pide a tu sistema cabe en tres preguntas. ¿Está todo escrito y repartido? ¿Sabes lo que pasó? Las desviaciones se reportan, se investigan y se registran. ¿Alguien decide antes de actuar? Un cambio se aprueba antes de aplicarlo, y ningún lote se vende sin que una persona autorizada lo certifique. Hay una frase que conviene leerle al gerente: el objetivo de calidad es responsabilidad de la alta dirección. La norma pide un resultado. Cómo llegar a él es diseño tuyo.', 0.9),
    ]],
    ['s4.0', [
      A('Volvamos a los tres apuntes. No se ordenan por instinto. En la guía de inspección, cada pregunta trae una letra, según el impacto. Crítico: impacto alto, y posible peligro para las personas. Mayor: impacto medio. Menor: impacto bajo. Busca los tres. El descanso de quien revisa viales es crítico. El examen de la vista es mayor. La suplencia en el perfil es menor. Si crees que en tu caso el riesgo es más alto, sube la letra y explica por qué. [firm] Bajarla porque aquí nunca ha pasado nada no es un argumento.', 0.9),
    ]],
    ['s4.3', [
      A('¿Por qué tanto por un descanso? Piensa en la tarea. Cada vial se revisa uno por uno, durante horas. Mira la imagen: es el mismo punto, con dos luces. A la izquierda, las escamas de vidrio brillan. A la derecha, casi no se ven. Unos ojos cansados dejan pasar lo que unos ojos frescos encuentran. Y lo que pasa termina en una vena.', 0.9),
    ]],
    ['s5.0', [
      A('La autoinspección se hace al menos una vez al año, y también después de un retiro o de rechazos repetidos. Son seis pasos. Uno: escoge un equipo que conozca el proceso y no dependa de quien lo dirige. Dos: arma la lista con la guía, con el número y la letra de cada pregunta. Tres: mira el trabajo, no solo la carpeta.', 0.4),
      danis('Muéstrame cómo lo haces.', 0.5),
      A('Cuatro: protege el producto. Si un lote pudo afectarse, se retiene antes de seguir. Cinco: escribe el informe, y di también qué no alcanzaste a revisar. Y seis: comprueba antes de cerrar. Un papel firmado no demuestra que el problema terminó. Un dato, sí.', 0.9),
    ], { pista: 'calida' }],
    ['i2', [
      A('Esa pregunta destapó algo más. Una operaria contó que ayer la línea de llenado se detuvo nueve minutos. Un tapón se atascó, lo sacó con una pinza estéril y siguió. En el registro del lote no aparece nada. ¿Cuál es el incumplimiento? Las máquinas se atascan. Lo que no puede pasar es salirse del procedimiento sin registro ni aprobación. ¿Por qué no se anotó? El formato no tenía espacio para paradas cortas. Ahí está la causa. Regañar a la operaria la dejaría intacta. El lote se retiene, y se decide con datos.', 0.9),
    ]],
    ['f5', [
      A('Este es el plan que recibe el gerente. Lee la fila del descanso. Letra: crítico. Qué se hace ya: turnos con descanso, y nueva revisión de dos lotes. Causa: el turno no tenía relevo. Con qué dato se cierra: descansos anotados en todos los turnos del mes. La causa nunca es una persona, y el cierre nunca es una promesa. El formato está en Excel, debajo de la clase. Calcula los plazos que tú definas y no deja cerrar sin el dato.', 0.9),
    ]],
    ['resumen', [
      A('Danis volvió donde el gerente con su frase:', 0.4),
      danis('Tenemos hallazgos críticos, y los empezamos a cerrar hoy.', 0.6),
      A('Al revisar de nuevo los dos lotes, en uno apareció un vial con un brillo pequeño, casi en el fondo. El lote quedó retenido. Quédate con esto: la letra la da el impacto, y una autoinspección termina cuando un dato demuestra que el problema dejó de ocurrir.', 0.6),
      A('Tu tarea: quédate veinte minutos en un puesto de trabajo y pide que te muestren cómo se hace. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy la clase empieza a las dos de la mañana.', 0.8),
      A('Planta de cápsulas, en Montería. Eider opera la encapsuladora del turno de noche. Cada media hora pesa veinte cápsulas y anota el promedio. El peso esperado es trescientos cincuenta miligramos. A las once y media salió trescientos cincuenta y uno. Después subió, y volvió a subir. A las dos, trescientos sesenta y cuatro. El límite es trescientos sesenta y siete y medio. Todas las casillas cumplen.', 0.4),
      eider('Esto está subiendo.', 0.5),
      A('La supervisora mira la hoja: está dentro, sigue, el lote sale a las seis. Eider se queda con la mano cerca del botón de parada. [thoughtful] ¿Tú qué harías?', 1),
    ]],
    ['s1.0', [
      A('Un medicamento tiene una rareza: quien lo usa no puede saber si está bien hecho. Y el laboratorio analiza unas cuantas unidades; las demás se van sin que nadie las abra. Por eso las buenas prácticas cuidan lo que pasa antes. Reducen dos riesgos. Contaminación cruzada: llega algo que no debía estar, como el polvo del producto anterior. Y confusión: todo está bien hecho, pero en el lugar equivocado. El blíster correcto, en la caja de al lado. La esclusa, el despeje de línea y la etiqueta en cada tambor le cierran la puerta a uno de los dos.', 0.9),
    ]],
    ['s2.0', [
      A('Busquemos los principios en la sala de Eider. El proceso está definido: hay una instrucción que dice a qué velocidad llenar. Está demostrado: alguien lo validó. Hay con qué hacerlo: balanza calibrada, área adecuada, gente entrenada. La instrucción se entiende. Si a las dos de la mañana hay que adivinar, está mal escrita. Lo que se hace se registra en el momento, y con el lote se reconstruye la historia. Y hay cómo devolverse: un sistema para retirar un lote. [firm] No son un control. Son una cadena.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('Ahora mira la gráfica. La supervisora tiene razón en algo: ese dato se acepta. Está mirando una foto. Eider mira la película. Son seis promedios, y cada uno es más alto que el anterior. Si fuera azar, unas veces subiría y otras bajaría. Aquí algo empuja siempre hacia el mismo lado, y cada vez más rápido. El manual colombiano pide registrar e investigar cualquier variación. La pregunta correcta no es si está dentro. Es qué está cambiando.', 0.9),
    ]],
    ['s4.0', [
      A('Eider tenía instrucción, balanza, registro y entrenamiento. Y el aviso casi se pierde. En dos mil catorce, la OMS puso las buenas prácticas dentro de un sistema de calidad farmacéutico. ¿Qué agrega? Gestión del riesgo. Conocimiento del producto. Búsqueda de la causa raíz. Cambios que se evalúan dos veces: antes y después. Y una dirección que revisa el sistema al menos una vez al año. En Colombia obliga la 1160, que ya pide investigar y aprobar cambios. Lo que agrega la OMS es una recomendación, y sirve para que lo obligatorio funcione.', 0.9),
    ]],
    ['s5.0', [
      A('Un sistema también reparte el poder. Quien opera ve primero: registra y avisa. En una buena planta, además, puede detener la máquina sin pedir permiso. Eso lo recomendamos nosotros; la norma no lo dice así. Producción decide cómo seguir según el procedimiento. Calidad investiga, y aquí sí hay una regla: las dos jefaturas son independientes. La persona autorizada libera el lote. No firma un certificado de análisis: firma una historia. Y la dirección responde por los recursos. Si se premia salir a las seis, nadie va a parar a las dos.', 0.9),
    ], { pista: 'calida' }],
    ['i2', [
      A('Eider paró. Separaron las cápsulas llenadas desde la una y abrieron la máquina. Una de las piezas que aprietan el polvo se estaba ajustando sola, poco a poco. Con más fuerza cabe más polvo en el mismo espacio. La cápsula se ve igual, y lleva más. Mantenimiento la había tocado esa tarde. Lo consideró rutina y no lo reportó.', 0.9),
    ]],
    ['f5', [
      A('Mira la misma noche, con una regla escrita de antemano. En este ejemplo, cuatro subidas seguidas obligan a avisar, y cinco, a parar. A la una de la mañana van tres: seguir. A la una y media van cuatro: avisar. Media hora antes de que Eider hablara. La regla de tu planta la define y la aprueba tu equipo. La hoja está en Excel, debajo de la clase: escribes el promedio, lo dibuja y te dice si toca seguir, avisar o parar.', 0.9),
    ]],
    ['s6.0', [
      A('Repasemos el procedimiento. Uno: fija el objetivo y los límites, que salen del proceso validado. Dos: escribe la regla antes de empezar. Tres: mide y dibuja el punto en el mismo momento. Cuatro: lee la serie, no solo el último dato. Cinco: avisa o para, y separa lo producido desde el último dato bueno. Y seis: busca la causa, corrige con autorización y pesa de nuevo. El formato de Eider pedía una marca de cumple. Por eso nadie veía la subida.', 0.9),
    ]],
    ['resumen', [
      A('El lote se liberó en parte, tres días después. Lo separado se rechazó. Y el formato nuevo tiene una línea donde cada peso es un punto. Quédate con esto: dentro del límite no es lo mismo que bajo control.', 0.6),
      A('Tu tarea: toma seis datos seguidos de un registro, dibújalos y mira si todos van hacia el mismo lado. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy salimos de la fábrica y llegamos al mostrador.', 0.8),
      A('Pasto, cinco de la tarde. Un niño sale del hospital, y su abuela lleva una fórmula: amoxicilina en suspensión, cinco mililitros cada ocho horas, por siete días. Cruza la calle y se la entrega a Wílder, que dirige una droguería pequeña. Wílder va al estante y se detiene. Tiene dos frascos. Uno trae el doble de medicamento por mililitro que el otro, y la fórmula no dice cuál. El último bus sale a las seis. [thoughtful] ¿Qué puede hacer Wílder, y qué no puede hacer por mucho que quiera ayudar?', 1),
    ]],
    ['s1.0', [
      A('El Decreto 780 define el servicio farmacéutico como un servicio de atención en salud. No es el sitio donde se guardan los medicamentos. Por eso no puede depender del área de suministros. Un almacén se mide por lo que entrega y lo que cuesta. Un servicio de salud, por lo que le pasa al paciente. Hay dos formas. El dependiente está dentro de una institución, y cumple además la habilitación. El independiente está en un establecimiento farmacéutico, como la droguería de Wílder. Los dos persiguen lo mismo: promover, prevenir, suministrar y ofrecer atención farmacéutica.', 0.9),
    ]],
    ['s2.0', [
      A('¿Quién dirige? Depende de lo que se hace adentro. Sigue la tabla. En alta y mediana complejidad, química farmacéutica. En baja, también regencia de farmacia. Una farmacia-droguería, que prepara fórmulas, exige química farmacéutica, salvo preparados para la piel no estériles. Una droguería admite más títulos, incluido el de expendedor. A mayor riesgo, mayor formación. Wílder tiene el de expendedor, y el decreto limita la información que puede dar. Puede enseñar a preparar la suspensión y a medir la dosis. Si le preguntan por interacciones, orienta hacia el médico o el hospital.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('Ahora, el papel. El decreto pide que la fórmula traiga la concentración, y aquí falta. Hagamos la cuenta. Con un frasco, cada toma lleva doscientos cincuenta miligramos. Con el otro, quinientos. La misma cucharada, el doble de medicamento. El decreto dice qué hacer: no se dispensa, y se consulta a quien formuló. También dice qué no se puede: cambiar la concentración, la forma, la dosis o la cantidad. [firm] Consultar no es cambiar. Puedes detener la entrega, preguntar y sugerir. La corrección la hace quien formuló.', 0.9),
    ]],
    ['s4.0', [
      A('En el hospital, Ruth, la química farmacéutica, hace algo que Wílder no puede: preparar. Mezclas para la vena, nutriciones, dosis para recién nacidos. Ahí nace un producto nuevo. Mira la foto: son cristales de calcio y fosfato, dos sales que solas están bien. Son pruebas de laboratorio, no bolsas usadas en pacientes. Por ese riesgo se exige un certificado de buenas prácticas de elaboración, que otorga el INVIMA, y dirección técnica exclusiva de química farmacéutica. Lo que se prepara no tiene registro sanitario. La última revisión la hace el propio servicio.', 0.9),
    ]],
    ['s5.0', [
      A('Muchas instituciones contratan a otra empresa para que maneje la farmacia. Es legal. Pero quien contrata y quien presta el servicio responden solidariamente, ante el Estado y ante los usuarios. En otras palabras: si algo sale mal, se le puede reclamar a cualquiera de los dos. El contrato reparte tareas. No reparte culpas. Y hay una mesa donde esto se conversa: el Comité de Farmacia y Terapéutica. La dirección del servicio farmacéutico tiene asiento propio.', 0.9),
    ], { pista: 'calida' }],
    ['f5', [
      A('Volvamos a la fórmula. Así se revisa, dato por dato. Nombre genérico: está. Forma farmacéutica: está. Concentración: falta. Dosis, duración y cantidad: están. Y la cantidad se comprueba. Cinco mililitros, tres veces al día, por siete días, son ciento cinco. Coincide. Cinco datos bien y uno que falta. El dictamen no se promedia: no se dispensa todavía, se consulta. En Excel tienes la lista completa de datos, la cuenta del tratamiento y el registro de llamadas.', 0.9),
    ]],
    ['s6.0', [
      A('Wílder llama al hospital. Contesta Ruth, busca a quien formuló y, en cuatro minutos, tienen el dato.', 0.4),
      ruth('Doscientos cincuenta miligramos por cinco mililitros. Ya te envío la fórmula corregida.', 0.5),
      A('La abuela alcanzó el bus. Después, Ruth buscó, y encontró otras tres llamadas parecidas en dos meses. El programa dejaba imprimir la fórmula con ese campo vacío. Lo llevó al comité, y el campo se volvió obligatorio. Wílder pegó junto a la caja una lista de cinco datos. Son dos sistemas de gestión de la calidad. Cada uno, del tamaño de lo que hace.', 0.9),
    ]],
    ['s6.2', [
      A('El procedimiento, en seis pasos. Uno: comprueba quién formula y para quién. Dos: lee el medicamento dato por dato. Un dato que supones es un dato que falta. Tres: haz la cuenta. Cuatro: si algo falta, para y consulta. Anota la hora, con quién hablaste y qué respondió. Cinco: espera la corrección. Tú no escribes encima. Y seis: entrega y pide que repitan. Muestra la medida en la jeringa y deja que te expliquen cómo la van a dar. Eso último es una práctica que recomendamos.', 0.9),
    ]],
    ['resumen', [
      A('Quédate con esto: ante una fórmula dudosa no se dispensa, se consulta y se registra. Nunca se modifica. Y si tu manual cita el Decreto 2200, actualízalo. Hoy ese contenido se lee en el 780.', 0.6),
      A('Tu tarea: anota durante una semana qué dato falta más en las fórmulas que recibes. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Cerramos la unidad con una nevera demasiado perfecta.', 0.8),
      { ...A('Emilse es regente y acaba de recibir la dirección de una droguería de Quibdó. Le entregan un manual de calidad de noventa páginas y la carpeta de la nevera. Lunes, cinco grados. Martes, cinco. Miércoles, cinco. Tres meses de cincos, con la misma letra. Entonces recuerda algo. El jueves pasado se fue la luz siete horas en todo el barrio. Busca ese jueves en la hoja. Dice cinco. [thoughtful] Y en la nevera hay insulina. ¿Qué te dice ese registro?', 1), toma: 2 },
    ]],
    ['s1.0', [
      A('Una nevera de verdad no marca siempre lo mismo. La abren, la llenan, hace calor. Noventa días iguales no describen una nevera buena. Describen una hoja que se llena sin mirar. El manual tampoco ayuda. Habla de un comité que aquí nunca existió, y en la página cuarenta trae el nombre de otra droguería. La Resolución 1403 pide otra cosa: un sistema construido desde los procesos propios, claro, completo y operativo. Operativo quiere decir que alguien puede seguirlo un martes a las tres de la tarde, con cinco personas esperando.', 0.9),
    ]],
    ['s2.0', [
      A('La norma pide identificar ocho cosas. Emilse las convierte en preguntas. Las tres primeras son sobre la gente. Uno: ¿quiénes somos, y qué hace cada quien? Pregunta quién registra la nevera, y los dos auxiliares se señalan entre sí. Ahí aparece la primera falla. Dos: ¿a quién le servimos, y cómo le va con nosotros? A muchas personas con diabetes, y varias llegan en lancha. Tres: ¿quién nos vende? Si la insulina llega tibia, la mejor nevera guarda un medicamento que ya venía dañado.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('Cuatro: ¿cuáles son nuestros procesos? En una droguería, recibir y almacenar, y dispensar. No se necesitan treinta procedimientos. Se necesitan los que se usan. Cinco: ¿cuáles son críticos? Marcar todo como crítico es no marcar nada. Emilse escoge dos: comparar con la fórmula antes de entregar, y conservar el frío. Una caja en el estante equivocado se ve, y se arregla en un minuto. Una insulina que se calentó puede verse igual. [firm] Lo más crítico suele ser lo que falla sin avisar.', 0.9),
    ]],
    ['s4.0', [
      A('Seis: ¿con qué criterio lo aseguro? El manual recomienda los biológicos entre dos y ocho grados. Pide un mecanismo que registre la temperatura y un plan de emergencia. Siete: ¿dónde pongo el punto de control? Se decide con quienes hacen el trabajo. Emilse preguntó, sin regañar, por qué siempre cinco. El termómetro no guardaba la máxima, y una vez a alguien le llamaron la atención por escribir nueve. Ahora mira la gráfica, con datos de ejemplo. El jueves a las ocho había cinco grados. Después vino el corte, y la máxima llegó a once coma cuatro. Con un solo dato al día, el daño no aparece.', 0.9),
    ]],
    ['s5.0', [
      A('Y ocho: ¿qué hago con lo que encontré? Primero, el producto. Emilse separó las insulinas, las marcó como no dispensar y buscó a quienes se habían llevado insulina desde el jueves. Llamó al fabricante y le dijo la verdad:', 0.4),
      emilse('Siete horas sin luz, y ninguna medición confiable.', 0.5),
      A('Después cambió el formato. Antes pedía una temperatura. Ahora pide mínima, máxima, un responsable con nombre y qué se hizo si se salió. La hoja vieja no se corrige hacia atrás. Se conserva, con una nota fechada.', 0.9),
    ], { pista: 'calida' }],
    ['s5.3', [
      A('El frío también se pierde en el camino. Llega un pedido de insulina con los geles líquidos, y el termómetro marca catorce grados. Quien la trae tiene prisa: métala rápido a la nevera y me firma. No firmes todavía. Pide cinco minutos. Toma la foto, anota la hora y escribe en el acta lo que viste. Las cajas se guardan en frío, aparte, con el aviso de no dispensar. Se avisa al proveedor, se pide el concepto del fabricante y se le comunica a la autoridad sanitaria.', 0.9),
    ]],
    ['f4', [
      A('Este es el procedimiento para poner bajo control un proceso crítico. Uno: escoge lo que falla sin avisar. Dos: escribe el criterio con números. Temperatura adecuada no se puede comprobar; de dos a ocho grados, sí. Tres: ubica el punto de control. Cuatro: diseña el registro, con espacio para escribir qué pasó. Cinco: define qué se hace si se sale, antes de que se vaya la luz. Y seis: mide y revisa cada mes cuántos días estuvo en rango.', 0.9),
    ]],
    ['f5', [
      A('Para escoger, usa esta matriz. Da de uno a tres puntos a la probabilidad y de uno a tres al daño, y multiplica. Se va la luz y la insulina se calienta: tres por tres, nueve. Es la primera de la lista. Una caja queda en otro estante: dos por uno, dos. Cada riesgo alto lleva un punto de control y un registro. La escala es de esta clase; la norma pide mirar donde el riesgo es más probable o de mayor impacto. En Excel tienes la matriz y el registro de temperatura.', 0.9),
    ]],
    ['resumen', [
      A('Seis semanas después llegó la secretaría de salud. En el registro había un lunes con nueve grados. Al lado decía: puerta mal cerrada, cuarenta minutos, producto separado, respuesta del fabricante. La visitadora leyó y pasó a otra cosa. Un nueve explicado muestra que hay sistema. Noventa cincos solo muestran tinta.', 0.6),
      A('Tu tarea: busca un registro que siempre diga lo mismo y pregunta por qué. Con esto terminas la unidad dos. Nos vemos en la próxima.', 0.6),
    ]],
  ],
];

/** Huella del texto escrito con el que se revisó cada guion. */
const LECTURAS = ['a294b983199b0524', 'cb083089e3d9feb3', '0582c2fedd328e93', '315ae5f724694dfb', 'bcc58ce2e0239397', '5409881309dca582', '46d4c214facc7d30'];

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
