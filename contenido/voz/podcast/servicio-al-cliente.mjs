/**
 * Guion de podcast del Curso de Servicio al Cliente y Comunicación con el
 * Paciente. Es la clase contada, de tres a siete minutos, y va lámina por
 * lámina: cada parte empieza con la `voz` de una lámina
 * (contenido/experiencias/servicio-al-cliente/laminas.mjs) y resume todo lo
 * que la lectura dice hasta la siguiente. Por eso `cubre` se calcula.
 *
 * Solo usa datos que ya están en la lectura. Formato de las líneas, en
 * contenido/voz/podcast/liraglutida-visita-1.mjs. `quien` es el personaje que
 * habla con la voz de Laura: así sale en la transcripción.
 */
import { leerExperiencia } from '../../../api/lib/experiencia.js';
import { partesDeClase } from '../../../api/lib/partes-de-clase.js';
import { CLASES } from '../../experiencias/servicio-al-cliente/index.mjs';

export const VOCES = {
  andrea: { nombre: 'Andrea', id: 'qHkrJuifPpn95wK3rm2A', estabilidad: 0.4 },
  personaje: { nombre: 'Laura', id: 'Pl8gaBI339vz0ZMPYu2b', estabilidad: 0.45, consultorio: true },
};

const A = (texto, pausa) => ({ voz: 'andrea', texto, ...(pausa ? { pausa } : {}) });
/** Otra interpretación de la misma línea, cuando la primera no quedó clara. */
const otra = (l, toma = 2) => ({ ...l, toma });
const voz = (quien) => (texto, pausa) => ({ voz: 'personaje', quien, texto, ...(pausa ? { pausa } : {}) });

const nohemi = voz('Nohemí');
const senora = voz('Señora Rodríguez');
const yurani = voz('Yurani');
const auxiliar = voz('Auxiliar');
const amparo = voz('Doña Amparo');
const yesenia = voz('Yesenia');
const leidy = voz('Leidy');
const marcela = voz('Marcela');

/** Por clase, en orden: [id de la parte, líneas, música que entra]. */
const GUIONES = [
  [
    ['bienvenida', [
      nohemi('[hesitant] Señorita… [short pause] ¿esta sí es la misma caja?', 1.4),
      A('[softly] Eso quería preguntar Nohemí. Y no lo preguntó. [warm] Hola, soy Andrea, y esta es la primera clase del curso de servicio al cliente, de Edvanta.', 2.8),
      A('[storytelling] Nohemí compró cuatro años el losartán de su papá en la misma droguería. Un martes esperó veinte minutos. Nadie la saludó. Le entregaron la bolsa sin una palabra, y con una caja distinta. [sad] Hoy camina seis cuadras más… y paga lo mismo. [curious] ¿En qué momento exacto la perdieron?', 1.2),
    ]],
    ['s1.0', [
      A('[confident] Empecemos por una diferencia. Vender es cobrar y entregar la bolsa. Dispensar es otra cosa: es entregar el medicamento y explicar cómo se usa bien. Eso no lo digo yo, lo dice la norma colombiana. [firm] Si faltó la información, hubo entrega, pero no hubo dispensación. [warm] Y hay un límite: vos no recomendás medicamentos, ni inducís a cambiar lo que la persona pidió. Entonces, ¿con qué te destacás? Con el saludo, la escucha y una explicación clara. Es bastante.', 0.9),
    ]],
    ['s2.0', [
      A('[curious] ¿Y eso de verdad cambia algo? Una revisión juntó 55 estudios de hospitales y centros de atención primaria. La mejor experiencia del paciente suele ir de la mano con más seguridad y mayor cumplimiento del tratamiento. [thoughtful] Ojo: es una asociación. No quiere decir que el buen trato cure. [warm] Ahora pensá en Nohemí con otro final. La auxiliar levanta la vista y le dice:', 0.3),
      auxiliar('[friendly] El losartán cambió de caja. Es el mismo medicamento y la misma dosis.', 0.4),
      A('[gently] Una frase. Y una duda menos en esa casa.', 0.9),
    ]],
    ['s3.0', [
      A('[engaged] Para arreglar un servicio, primero hay que verlo completo. Coge una hoja y hacé cuatro filas. [slowly] Arriba, lo que hace el cliente: llega, espera, recibe, sale. En la segunda, lo que él ve de tu equipo. En la tercera, lo que ustedes hacen y él no ve, como buscar en la estantería. Y abajo, los apoyos: el sistema, el inventario, el proveedor. Eso se llama plano del servicio. [playful] Y sirve para no discutir de memoria: ya nadie dice «aquí atendemos mal». Señalan la casilla.', 0.8),
    ], { pista: 'curiosa' }],
    ['s3.1', [
      A('[intrigued] Entre la segunda y la tercera fila hay una línea imaginaria: la línea de visibilidad. Imaginate la escena. Una clienta espera. Atrás, dos personas conversan. Una de ellas está llamando al proveedor, precisamente por ella. [short pause] ¿Pero la clienta lo sabe? No. Ella solo ve que nadie la atiende. [warm] Contáselo. Lo que cruza esa línea se vuelve experiencia.', 0.8),
    ]],
    ['s3.3', [
      A('[curious] Y el recorrido no empieza en la puerta. Empieza cuando alguien llama a preguntar si hay. Después llega, espera, recibe la bolsa… y termina de noche, en la casa, con la caja en la mano y una pregunta: ¿cuántas eran? [thoughtful] Agregale esos dos extremos a tu plano. Ahí se esconden los problemas que el mostrador nunca ve.', 0.8),
    ]],
    ['s4.0', [
      A('[engaged] Ya tenés el plano. ¿Qué arreglás primero? Hacete tres preguntas por casilla. ¿Cuántas personas pasan por ahí al día? ¿Qué tan grave es que salga mal? ¿Y puedo cambiarlo sin pedir permiso? [slowly] En la droguería de Nohemí, la llegada sin saludo pasa siempre, pero es menos grave. La entrega sin explicación pasa siempre y puede hacer daño. [firm] Esa gana. Si dudás, primero la dosis y después el saludo. Un mal saludo no intoxica a nadie.', 0.8),
    ]],
    ['s5.0', [
      A('[determined] Ahora escribí el cambio en una sola línea, con cuatro datos: qué se hace, quién lo hace, desde cuándo y cómo se comprueba. «Atender mejor» no sirve, porque nadie sabe si se cumplió. Esto sí: «Saludar y dar el tiempo de espera en cuanto la persona llega». [warm] Probalo una semana. Si funcionó, se vuelve regla del equipo. Y si no, cambiás una sola cosa y probás otra vez.', 0.8),
    ], { pista: 'calida' }],
    ['resumen', [
      A('[warm] Entonces, ¿cuándo perdieron a Nohemí? En la entrega muda: una caja de otro color y ninguna explicación. Corregirlo costaba tres frases: qué es, cómo se toma y si cambió la caja. [encouraging] Tu reto de hoy: trazá las cuatro filas de una visita y marcá en rojo un solo momento. Uno. [cheerful] Nos oímos en la próxima, con dos señoras que se apellidan igual.', 0.6),
    ]],
  ],

  [
    ['bienvenida', [
      senora('[confused] Perdón… yo también soy Rodríguez. [worried] ¿Y mi amlodipino?', 1.3),
      A('[exhales] Ya se lo llevó otra. [warm] Bienvenida, bienvenido a la segunda clase: el protocolo de atención, paso a paso.', 2.8),
      A('[storytelling] Lunes, seis de la tarde, once personas en la fila. Edilberto grita: «¡Rodríguez, su medicina para la presión!». Una señora levanta la mano, paga y sale. Diez minutos después aparece la otra. El suyo era de 5 miligramos… y en el mostrador solo queda el de 10. [curious] ¿En cuál paso se rompió la atención?', 1),
    ]],
    ['s1.0', [
      A('[confident] Un protocolo no es un cartel en la pared. Es la respuesta a una pregunta: ¿qué hacemos siempre, aunque haya once personas esperando? [playful] Si depende de quién esté de turno, no hay protocolo. Hay suerte. [warm] Y no hay que inventarlo: la norma ya pide recibir, entregar, informar y registrar. Nosotros le sumamos el trato. ¿Se demora? Una fórmula de una caja cabe en tres o cuatro minutos. Lo que alarga la fila son las vueltas.', 0.8),
    ]],
    ['s2.0', [
      A('[engaged] Paso uno: levantá la vista, saludá y decí cuánto falta. Cinco segundos. Paso dos: saber a quién atendés. Pedí dos datos, y que los diga la persona:', 0.3),
      auxiliar('[friendly] ¿Me dice su nombre completo y su número de documento?', 0.3),
      A('[firm] Nunca preguntés «¿usted es María Rodríguez?», porque alguien distraído te dice que sí. [thoughtful] Y fijate en lo otro que hizo Edilberto: gritó para qué era el medicamento. Eso no se cuenta en la fila.', 0.8),
    ]],
    ['s3.0', [
      A('[focused] Paso tres: leé toda la fórmula antes de caminar a la estantería. Quién la firma, qué medicamento, qué concentración, qué dosis y por cuánto tiempo. Paso cuatro: poné la caja al lado de la fórmula y leé en voz baja tres datos. Nombre… concentración… y forma. [firm] Si algo no cuadra, no se dispensa hasta aclararlo con quien la formuló. Y si falta algo, decilo ya, antes de cobrar.', 0.8),
    ], { pista: 'curiosa' }],
    ['s3.1', [
      A('[curious] ¿Exagerado? Mirá este dato. En Finlandia, las farmacias reportaron 19.550 errores de dispensación en seis años. [impressed] La mitad fue por entregar otra concentración. Igualito que el amlodipino de Edilberto. Y no es gente descuidada: los envases parecidos aparecieron en uno de cada cuatro errores. [warm] Dos cajas casi iguales, una al lado de la otra, invitan a equivocarse. Separalas y poneles una marca.', 0.8),
    ]],
    ['s4.0', [
      A('[engaged] Paso cinco, mi favorito: sacá la caja y mostrala.', 0.2),
      auxiliar('[clear] Este es el amlodipino, de cinco miligramos, como dice su fórmula.', 0.3),
      A('[impressed] En ese mismo registro, uno de cada dos errores lo descubrió el propio paciente. Dale la oportunidad de verlo ahí, delante de vos, y no en su casa. [warm] Paso seis: explicá el uso. Paso siete: pedile que te cuente cómo lo va a tomar. ¿Hora pico? Explicá mientras empacás. Cada caja que entra a la bolsa lleva su frase.', 0.8),
    ]],
    ['s5.0', [
      A('[softly] Y bajá la voz. En una encuesta a 511 personas en Arabia Saudita, más de la mitad evitó alguna vez contar un problema de salud porque en la farmacia todo se oye. [thoughtful] Quien calla por vergüenza deja de recibir ayuda. No hace falta remodelar: un rincón más tranquilo, la bolsa cerrada, una línea de espera en el piso. Y la oferta: «¿Prefiere que lo hablemos allí?».', 0.8),
    ]],
    ['s5.2', [
      A('[confident] Paso ocho: registrá. Qué salió, cuánto y cuándo. Si algo quedó pendiente, el teléfono y la hora prometida. [intrigued] Ahora imaginate los pasos como barreras, una detrás de otra. A todas se les escapa algo. Pero si el error pasa el paso dos, el cinco todavía lo puede atrapar. Y si no, el siete. [firm] Por eso no vale decir «ya lo revisé antes».', 0.8),
    ], { pista: 'calida' }],
    ['resumen', [
      A('[warm] ¿Dónde se rompió la atención de Edilberto? En el paso dos. Y nadie la detuvo en el cinco. Repasemos, rapidito: saludar, identificar, leer, comparar, mostrar, explicar, comprobar y registrar. [encouraging] Tu reto: pegá la lista por dentro del mostrador y cronometrá cinco atenciones completas. [cheerful] En la próxima clase, una mamá, un jarabe… y tres cucharas.', 0.6),
    ]],
  ],

  [
    ['bienvenida', [
      yurani('[worried] ¿Cuál de estas es la de cinco?', 1.3),
      A('[softly] Yurani está en la cocina, con tres cucharas en el cajón. [warm] Hola otra vez. Esta es la clase de comunicación con el paciente.', 2.8),
      A('[storytelling] Su hijo Thiago tiene dos años. En la droguería le dijeron: «Cinco mililitros cada ocho horas, vía oral, agitar previamente». Ella dijo que sí con la cabeza. [thoughtful] Y el auxiliar está seguro de que explicó bien. [curious] ¿Vos qué creés?', 1),
    ]],
    ['s1.1', [
      A('[confident] Explicar es algo que hacés vos. Comunicar es algo que pasa en la otra persona. Y la memoria juega en contra: una revisión clásica calcula que entre el 40 y el 80 por ciento de lo que dice un profesional de la salud se olvida de inmediato. [firm] Mientras más datos das, más se pierde. Hablar más lo empeora. [gently] Además, quien no entiende suele ocultarlo: «eso lo leo en la casa», «se me quedaron las gafas». Por eso, hablale claro a todo el mundo.', 0.8),
    ]],
    ['s2.0', [
      A('[playful] Primer paso: traducir. «Vía oral» es… por la boca. «Agitar previamente» es: muévalo bien antes de cada toma. Y «cada ocho horas» se entiende mejor con el reloj de esa familia: a las seis de la mañana, a las dos de la tarde y a las diez de la noche. [warm] Una palabra común no le quita seriedad a lo que decís.', 0.8),
    ]],
    ['s2.1', [
      A('[intrigued] Segundo: la medida. En Sri Lanka midieron las cucharitas de cincuenta hogares. Unas recibían menos de tres mililitros. Otras, casi ocho. [dramatic] La misma instrucción, y dos dosis distintas. [firm] Así que no hablés de cucharas. Hacelo así: mostrá la jeringa de la caja. Marcá la dosis de la fórmula con esfero, delante de la persona. Enseñale a mover el frasco. Y pedile: «¿me muestra cómo lo hará?».', 0.8),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('[engaged] Tercero: recortá. De todo lo que sabés del jarabe, ¿qué tiene que recordar Yurani esta noche? Tres cosas. Cuánto, cuándo y hasta cuándo.', 0.3),
      auxiliar('[clear] Llene la jeringa hasta esta raya. Déselo tres veces al día, durante siete días.', 0.3),
      A('[warm] Cada frase empieza con un verbo. Y ponelo en su vida: cuando se levante, cuando llegue del jardín y antes de dormir. [firm] Si esos horarios no cuadran con la fórmula, no los acomodés por tu cuenta. Consultá.', 0.8),
    ]],
    ['s3.3', [
      A('[curious] ¿Un dibujo ayuda? Sí. En el Líbano compararon cómo entendían 1.848 personas las indicaciones, con dibujos y sin ellos. Con pictogramas acertaron más, aunque la ventaja cambió según la edad y los estudios. [thoughtful] O sea: el dibujo suma, pero no reemplaza la conversación. Señalalo y decí qué significa. La norma colombiana también lo pide.', 0.8),
    ]],
    ['s4.0', [
      A('[excited] Y ahora, la parte que cambia todo. En vez de preguntar si entendió, pedile que te lo cuente. Se llama enseñar de vuelta.', 0.3),
      auxiliar('[warm] Quiero asegurarme de que se lo expliqué bien. ¿Me cuenta cómo se lo va a dar esta noche?', 0.3),
      A('[gently] ¿Viste? La responsabilidad queda en vos, no en ella. No es un examen. Vos explicás, ella te lo muestra, vos escuchás sin corregir de afán, y si falta algo, aclarás y probás otra vez. [impressed] En una revisión de veinte estudios, diecinueve encontraron buenos resultados.', 0.8),
    ]],
    ['s4.2', [
      A('[curious] ¿Y si lo cuenta mal? No repitás lo mismo más despacio ni más duro. Cambiá el camino. Si olvidó un dato, diste demasiados. Si confundió dos, los dijiste muy juntos. Si hizo mal el movimiento, no lo vio bien: mostrale otra vez. [playful] Y un truco para el final. No digás «¿tiene alguna pregunta?». Decí «¿qué preguntas tiene?»… y contá en silencio hasta cinco.', 0.8),
    ], { pista: 'calida' }],
    ['resumen', [
      A('[storytelling] ¿Y Yurani? Llenó la jeringa hasta la raya… pero no agitó. Entonces el auxiliar puso el frasco a contraluz y le mostró lo blanco en el fondo.', 0.3),
      yurani('[relieved] Ah… ahí está el remedio.', 0.4),
      A('[warm] Noventa segundos. Faltaban una raya y una pregunta distinta. [encouraging] Tu reto: hoy, en tres entregas, cambiá «¿entendió?» por «¿me cuenta cómo lo va a tomar?». [cheerful] Y en la próxima, un señor con mucho afán y una fiebre de cuatro días.', 0.6),
    ]],
  ],

  [
    ['bienvenida', [
      auxiliar('[calm] Claro que sí. Antes, le hago unas preguntas cortas. ¿Para quién es?', 1.3),
      A('[impressed] Esa pregunta puede cambiarlo todo. [warm] Bienvenida, bienvenido a la clase de información en el mostrador: qué decir, qué no decir y cuándo remitir.', 2.8),
      A('[storytelling] Ferney entra de prisa, con el dinero en la mano. «Deme algo fuerte para la fiebre, que sea ibuprofeno. Es para mi esposa». Una venta de un minuto. [tense] Lo que Ferney no dice, porque nadie le preguntó, es que la fiebre lleva cuatro días, que ella vomita, y que esta mañana le sangraron las encías.', 1),
    ]],
    ['s1.0', [
      A('[confident] Empecemos por lo que te protege. Informar sobre el uso adecuado es tu obligación. Recomendar un medicamento está prohibido. Tampoco podés cambiar lo formulado: ni la concentración, ni la dosis, ni la cantidad. [slowly] O sea: podés explicar cómo se toma lo que la persona lleva. No podés decirle qué tomar. [warm] ¿Y las interacciones o los efectos no deseados? De eso habla el químico farmacéutico, o el tecnólogo en regencia. Si no sos vos, llamalos.', 0.8),
    ]],
    ['s2.0', [
      A('[engaged] Ahora, la mano. Cinco dedos, cinco preguntas, siempre en el mismo orden. ¿Lista? ¿Listo?', 0.3),
      auxiliar('[calm] Uno: ¿para quién es? [short pause] Dos: ¿qué siente y desde cuándo? [short pause] Tres: ¿tiene algo más, como fiebre, sangrado o dificultad para respirar? [short pause] Cuatro: ¿toma algún medicamento o tiene alguna enfermedad? [short pause] Cinco: ¿qué ha probado ya?', 0.4),
      A('[thoughtful] Parece obvio, pero no lo es. Enviaron pacientes simulados a 195 farmacias de Emiratos Árabes Unidos, y solo una de cada cuatro preguntó qué otros medicamentos tomaba la persona.', 0.8),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      otra(A('[warm] Si no hay alarma, entregá con tres mensajes. Uno, cómo se usa: cuánto, cuándo y por cuántos días, según la etiqueta. Dos, qué cuidado tiene: con comida, sin alcohol, sin manejar, lo que diga el envase. Y tres, el que casi todos olvidan: cuándo parar. [playful] «Si no mejora» es vago. «Si pasa del viernes», eso sí se entiende. [firm] Y si dudás, «déjeme confirmarlo» da más confianza que una respuesta rápida y equivocada.', 0.8)),
    ]],
    ['s4.0', [
      A('[serious] Hay frases que suenan a ayuda y hacen daño. «Eso no es nada». «A mi mamá le sirvió este». «Llévese el antibiótico por si acaso». [thoughtful] Todas ponen una opinión donde debía ir una pregunta. ¿Y cómo se dice que no? Reconocés, explicás el motivo y ofrecés una salida.', 0.3),
      auxiliar('[kind] Entiendo que le duele. Este no se lo puedo entregar sin fórmula, porque puede hacerle daño. A dos cuadras hay atención hasta las ocho.', 0.8),
    ]],
    ['s5.0', [
      A('[urgent] Y hay señales que terminan la conversación sobre productos. Dificultad para respirar. Dolor en el pecho. Confusión, desmayo o convulsión. Sangrado. Hinchazón de la cara o los labios. [firm] Todo eso va a urgencias. También la fiebre en un bebé pequeño, y cualquier síntoma que empeora rápido en el embarazo. [calm] Es una guía general: acordala con el profesional a cargo y adaptala a tu zona.', 0.8),
    ]],
    ['s5.1', [
      A('[storytelling] Volvamos a Ferney. Fiebre de varios días, vómito y sangrado de encías hacen pensar en dengue. Y ahí la Organización Mundial de la Salud pide evitar el ibuprofeno y la aspirina, porque aumentan el riesgo de sangrado. [dramatic] Justo lo que él venía a comprar. Para remitir, decí qué te preocupa, a dónde ir y cuándo:', 0.3),
      auxiliar('[firm] Me preocupa el sangrado. Llévela ahora a urgencias, no espere a mañana. Diga que lleva cuatro días con fiebre.', 0.3),
      A('[warm] Y escribilo en un papel. Una persona asustada olvida lo que oye.', 0.8),
    ], { pista: 'calida' }],
    ['resumen', [
      A('[warm] Se perdió una venta de un minuto… y una mujer llegó a tiempo a urgencias. [confident] Informar, sí. Recetar, no. Cinco preguntas antes de tomar la caja. Tres mensajes al entregar. Y si alguien vuelve y te dice «con esto me brotó todo el cuerpo», anotalo y llamá al profesional a cargo: toda sospecha se reporta. [encouraging] Tu reto: hacele las cinco preguntas a la próxima persona que pida un medicamento de venta libre. [cheerful] Nos vemos con doña Amparo, que viene por tercera vez.', 0.6),
    ]],
  ],

  [
    ['bienvenida', [
      amparo('[angry] Es la tercera vez que vengo por lo mismo. ¡La tercera!', 1.3),
      A('[exhales] Uy. [warm] Respirá, que para esto es esta clase: cómo atender una queja con el método LAST.', 2.8),
      otra(A('[storytelling] Doña Amparo pone el recibo en el mostrador con un golpe seco. A Wilmer, el auxiliar, le arden las orejas. Él ni siquiera trabajaba los otros dos días. Y tiene la frase lista: «Señora, eso no es culpa mía». [mischievously] ¿La dice… o se la guarda?', 1)),
    ]],
    ['s1.0', [
      A('[thoughtful] Una queja es como un iceberg: lo que oís es la punta. Debajo está el permiso que pidió en el trabajo, el otro viaje para nada, el dolor de un hijo, el dinero del bus. [curious] ¿Y de qué se queja la gente? Una revisión analizó más de ochenta y ocho mil quejas, en 59 estudios. Dos de cada tres no hablaban de la parte clínica. Hablaban de esperas, de trámites y de trato. [warm] Por eso, cambiá una palabra: no es un cliente difícil. Es un momento difícil.', 0.8),
    ]],
    ['s2.0', [
      A('[engaged] LAST son cuatro pasos, y el orden importa. Las letras vienen del inglés. [slowly] Escuchar. Disculparse. Solucionar. Y agradecer. [firm] Arrancamos por el más corto de explicar y el más difícil de hacer: escuchar hasta que la persona termine. Sin interrumpir y sin corregir. ¿Por qué? Porque si interrumpís para aclarar, ella vuelve a empezar. Y más fuerte.', 0.8),
    ], { pista: 'curiosa' }],
    ['s2.2', [
      A('[warm] Dejá lo que tenés en las manos y mirala. Cuando termine, demostrale que oíste. Así: «A ver si entendí: vino el lunes y el miércoles, le dijeron que hoy estaba, y no está».', 0.3),
      amparo('[calmer] Sí, señor. Eso fue lo que pasó.', 0.4),
      A('[softly] ¿Sentiste cómo bajó el tono? Ya no tiene que convencerte. Y cerrá con una pregunta: ¿qué necesita que resolvamos hoy? A veces esperás un pleito… y te piden una llamada.', 0.8),
    ]],
    ['s3.0', [
      A('[confident] Segundo paso, la disculpa. Vos no hablás por vos: hablás por la droguería. Y cabe en dos frases. «Usted vino tres veces y no le cumplimos. Lo siento mucho». [playful] Punto. Porque hay tres palabras que la arruinan. «Pero»: lo siento, pero hay mucha gente. «Si»: si se sintió mal, disculpe. Y «ellos»: eso es que los del otro turno no avisan. Quitalas. [serious] Una precaución: si hay un posible daño a la salud, primero la persona, y llamá de inmediato al profesional a cargo.', 0.8),
    ]],
    ['s4.0', [
      A('[engaged] Tercero, la solución. Completa dice qué, quién y a qué hora. «Ya llamo a la bodega. Yo mismo le aviso, antes de las cuatro». Compará eso con «vamos a mirar». [warm] Si podés, da dos opciones:', 0.3),
      auxiliar('[friendly] ¿Prefiere que se lo mandemos esta tarde, o que le consiga hoy dónde comprarlo?', 0.3),
      A('[firm] Y cumplí la hora, aunque no tengas novedades. [gently] Cuarto paso: agradecer. Pero al final. Si lo decís de primero, suena a que querés salir del paso.', 0.8),
    ]],
    ['s5.0', [
      A('[thoughtful] Resolverle a doña Amparo es la mitad del trabajo. La otra mitad es que no le pase a nadie más. Entonces, escribila. Siete datos: fecha, canal, qué pasó, qué pidió, qué se le ofreció, quién responde y cuándo. Lo hablado también vale. [clear] La ley fija un plazo general de quince días para las peticiones; revisá con tu asesor legal cuál es tu caso. [warm] Pero, por servicio, no esperés quince días para llamar.', 0.8),
    ], { pista: 'calida' }],
    ['s5.3', [
      A('[curious] Y una vez al mes, buscá la raíz. ¿Por qué vino tres veces? Porque nadie le avisó. ¿Por qué nadie le avisó? Porque nadie revisa la lista de pendientes. ¿Y por qué? [short pause] Porque la lista no tiene responsable. [impressed] Ahí está. Ya no buscás a quién regañar. Buscás a quién asignarle la lista.', 0.8),
    ]],
    ['resumen', [
      A('[warm] ¿Y qué hizo Wilmer con su frase? Se la guardó. «No es culpa mía» era cierto… y aun así habría perdido a la clienta. Llamó a otra sede, encontró el producto y se lo mandó esa tarde.', 0.3),
      amparo('[relieved] Gracias, mijo. Así sí.', 0.4),
      A('[encouraging] Tu reto: tres veces frente al espejo. «No le cumplimos. Lo siento mucho». [playful] Suena raro, ya sé. El día que alguien golpee el mostrador, va a salir sin temblar. [serious] Y de eso, precisamente, hablamos en la próxima.', 0.6),
    ]],
  ],

  [
    ['bienvenida', [
      yesenia('[whispering] Son las ocho de la noche… y estoy sola en el turno.', 1.4),
      A('[tense] Al otro lado del vidrio, un hombre acaba de golpear el mostrador. [calm] Esta es la clase de desescalamiento: cómo bajar la tensión, y cuándo dejar de intentarlo.', 2.8),
      A('[storytelling] Él pide un medicamento de control especial, sin fórmula. Yesenia dice que no. Él sube la voz: «¡A mí me lo vende porque me lo vende!». Junto a la puerta hay una señora con un niño. [dramatic] Yesenia tiene tres segundos para decidir qué hace con las manos, con la voz y con el cuerpo.', 1),
    ]],
    ['s1.0', [
      A('[firm] Empecemos con algo que quizá nadie te ha dicho: aguantar insultos no hace parte de tu oficio. [thoughtful] Pasa mucho, eso sí. En una encuesta a 732 trabajadores de farmacias de cuatro países del sureste de Europa, más del 80 por ciento contó agresiones verbales en el último año. Cerca del 20 por ciento, agresiones físicas. [gently] No tenemos una cifra así para las droguerías de Colombia. Pero si trabajás en un mostrador, seguro ya tenés tu propia historia.', 0.8),
    ]],
    ['s1.2', [
      A('[slowly] La agresión casi nunca llega de golpe. Sube por escalones. Primero la persona se queja. Luego repite lo mismo, más alto. Después se acerca, señala, golpea algo. Y al final, amenaza. En los primeros escalones se conversa. En el último, ya no. [focused] Mirá cuatro señales: la voz que sube, los puños apretados, el cuerpo que invade tu espacio y la frase que se repite sin oírte. [firm] Con dos de ellas, dejá de explicar y empezá a bajar la tensión.', 0.8),
    ], { pista: 'curiosa' }],
    ['s2.0', [
      A('[curious] A veces el fuego lo prende el lugar. Un equipo estudió la farmacia de dos hospitales: sala incómoda, sin turnos y con un recorrido confuso. Ahí, cualquier respuesta corta suena a desprecio. [warm] Dar un turno y un tiempo estimado es la técnica más barata que existe, porque actúa antes del grito. Y también encendemos con frases: «cálmese», «ya le dije que no». [thoughtful] Si tu boca dice «lo entiendo» y tus brazos dicen «váyase», la persona les cree a los brazos.', 0.8),
    ]],
    ['s3.0', [
      A('[calm] Entonces, primero el cuerpo. Uno, distancia: al menos dos brazos entre los dos, y la salida libre. La tuya y la de la otra persona. Dos, postura: un poco de lado, las manos abiertas y a la vista, a la altura del pecho. Tres, la voz: más baja y más lenta que la suya. [softly] Soltá el aire antes de cada frase. Probalo ahora. [exhales] ¿Sentís cómo cambia?', 1),
    ]],
    ['s4.0', [
      A('[focused] Después, las palabras. Cuatro: que hable una sola persona. La otra aparta a los demás y pide ayuda. Cinco, seis y siete: emoción, límite y dos opciones. Oí a Yesenia.', 0.3),
      yesenia('[softly] Lo veo muy molesto. Quiero ayudarle. [pause] Para eso necesito que no golpee el vidrio. [pause] Puedo llamar a una clínica esta noche, o le anoto qué necesita para mañana.', 0.4),
      A('[thoughtful] Seamos honestos: lo que más se ha medido es la confianza del personal que se entrena, y mucho menos si bajan las agresiones. Vale la pena practicarlo. Y vale la pena no creer que siempre funciona.', 0.8),
    ]],
    ['s5.0', [
      A('[serious] Porque hay señales que terminan el diálogo: una amenaza directa, un arma, un intento de pasar al otro lado o un golpe. Ahí no convencés a nadie. Ninguna caja vale tu integridad. Decí la frase clave que acordó el equipo:', 0.3),
      yesenia('[firm] ¿Me traes la carpeta azul?', 0.3),
      A('[firm] Quien la oye, llama a emergencias. En la mayoría de las ciudades es el 123; confirmá el de tu municipio. Vos, a un lugar seguro. [gently] Y después pará, tomá agua, llamá a alguien. El mismo día se conversa con el equipo y se escribe el reporte.', 0.8),
    ], { pista: 'calida' }],
    ['resumen', [
      A('[warm] ¿Qué hizo Yesenia con sus tres segundos? Un paso atrás y a un lado. Las manos abiertas. La voz abajo. El hombre se pasó la mano por la cara: era para su hermano, y no sabía qué hacer. [firm] Y si hubiera intentado pasar, la conversación terminaba ahí. Desde esa semana, nadie cierra el turno solo. [encouraging] Tu reto: acordá hoy la frase clave con tu equipo, y ensáyenla con la puerta cerrada.', 0.6),
    ]],
  ],

  [
    ['bienvenida', [
      leidy('[casual] Voy a mandar esto al grupo, a ver si alguien tiene…', 1.3),
      A('[tense] No, Leidy. Esperá. [exhales] Ya lo mandó. [warm] Hola. Hoy hablamos de WhatsApp y teléfono: cómo atender bien sin poner en riesgo a nadie.', 2.8),
      A('[storytelling] Era la foto de la fórmula de don Rubén. Con su nombre, su cédula y su diagnóstico. En el grupo hay once personas. Una ya no trabaja allí. Y otra… [whispering] es vecina de don Rubén. [curious] ¿En qué momento dejó de ser una consulta y se volvió un problema?', 1),
    ]],
    ['s1.0', [
      A('[thoughtful] En el mostrador leés gestos. Por teléfono solo tenés la voz. Y en el chat, ni eso. Un «ya le reviso», escrito así no más, parece un portazo. Entonces, tu cara es el horario: decí cuándo respondés y qué hacer si es urgente. [impressed] Bien usado, el canal sirve mucho. En Sudáfrica, un chat de WhatsApp sobre diabetes conectó a más de ocho mil personas.', 0.8),
    ]],
    ['s2.0', [
      A('[engaged] Para una llamada, seis pasos. El primero, saludar con tres datos. Y sonreí, que se oye.', 0.2),
      otra(leidy('[cheerful] Droguería La Esquina, habla Leidy, ¿en qué le ayudo?', 0.3)),
      A('[clear] Dos: verificá con dos datos antes de confirmar nada. Ni siquiera «sí, él compra aquí». Tres: escuchá y repetí. Cincuenta: cinco, cero. Cuatro: respondé, o remitís. Cinco: confirmá lo acordado en una frase. Y seis: registrá, antes de contestar la próxima.', 0.8),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('[warm] En el chat son los mismos seis pasos, con una ventaja: podés tener las frases listas. Cinco plantillas resuelven casi todo: bienvenida, verificación, disponibilidad, pendiente y despedida. [clear] Un mensaje, una idea. Y no prometás lo que no podés cumplir: decir cinco minutos y tardar cuarenta es peor que prometer una hora. [playful] ¿Tres mensajes y no se entienden? Llamá.', 0.8),
    ]],
    ['s4.0', [
      A('[confident] ¿Qué va por cada canal? Por chat, el horario, las existencias y los pendientes. [urgent] Llamada inmediata si alguien no puede respirar, le duele el pecho, sangra, o si un niño tomó algo por error. Llamá, decí a dónde ir y quedate en la línea. [firm] Y los domicilios tienen reglas: con fórmula, primero la presentan y garantizás el transporte. Los de control especial no se envían en ningún caso.', 0.8),
    ]],
    ['s5.0', [
      A('[serious] Volvamos a la foto. Una fórmula dice quién sos, dónde te atienden y qué tenés. Para la ley son datos sensibles: como regla, no se tratan sin una autorización explícita. [clear] Entonces, pedila antes: qué datos, para qué y qué derechos tiene la persona. Usá un teléfono de la droguería, con clave. Pasá lo importante al registro. Y borrá la foto, del chat y de la galería.', 0.8),
    ], { pista: 'calida' }],
    ['s5.2', [
      A('[thoughtful] ¿Y qué necesitaba escribir Leidy? Cinco palabras.', 0.3),
      leidy('[calm] ¿Hay losartán de 50 miligramos?', 0.3),
      A('[warm] Ya. Sin foto y sin paciente. Se consulta el producto, no a la persona. [gently] ¿Y si el error ya pasó? No lo escondás. Pedí que la borren, avisale a quien responde por los datos, contale al paciente y anotalo. Un descuido reparado a tiempo duele menos que uno descubierto.', 0.8),
    ]],
    ['resumen', [
      A('[storytelling] Leidy llamó a don Rubén, le contó la verdad y le pidió disculpas. Desde ese día sacan del grupo a quien ya no trabaja allí, y revisan la galería cada noche. [warm] El horario es tu cara, los seis pasos sirven en los dos canales, y los datos de salud no se reenvían. [encouraging] Tu reto, ya mismo: abrí el grupo del trabajo y mirá quién sigue ahí. [cheerful] En la última clase, un nueve de diez… que no cuadra.', 0.6),
    ]],
  ],

  [
    ['bienvenida', [
      marcela('[proud] ¡Nueve sobre diez! Nos fue de maravilla.', 1.3),
      A('[skeptical] Mmm… ¿y entonces por qué faltan clientes de siempre? [warm] Bienvenida, bienvenido a la última clase: medir para mejorar.', 2.8),
      A('[storytelling] Marcela administra una droguería. Su encuesta dio nueve. Pero en el cuaderno hay catorce quejas por esperas. [curious] ¿Mienten los números? Mirá un detalle: la encuesta la entregaba la misma persona que atendía. Y se quedaba al frente mientras respondían. [playful] ¿Quién va a poner un cuatro así?', 1),
    ]],
    ['s1.0', [
      A('[confident] Antes de las fórmulas, cuidemos la pregunta. Una tarjeta y un buzón, o un mensaje al otro día. Pero que no la reciba quien atendió. Y hacé dos preguntas, nada más. Una con número, que te dice si algo cambió. Y una abierta: «¿por qué?», que te dice qué arreglar. [warm] Elegí dos días distintos, el lleno y el tranquilo. Y no pidás el nombre si no lo necesitás: así responden con más libertad.', 0.8),
    ]],
    ['s2.0', [
      A('[engaged] Primera cuenta: el NPS. La pregunta es qué tan probable es que nos recomiende, de cero a diez. Nueve y diez, promotores. Siete y ocho, pasivos. De cero a seis, detractores. [slowly] Hagámosla con un ejemplo inventado, de cien respuestas. Cincuenta y cinco promotoras, menos quince detractoras… [short pause] más cuarenta. Ya está. [thoughtful] Eso sí: comparate con vos, mes a mes. Si contestan veinte personas, una sola puede mover el número cinco o diez puntos.', 0.8),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('[curious] El NPS mira la relación completa. El CSAT mira un instante: «¿Qué tan satisfecho quedó con la explicación que recibió hoy?», del uno al cinco. Contás quiénes marcaron cuatro o cinco, dividís entre el total y multiplicás por cien. [slowly] Treinta y seis de cincuenta personas… setenta y dos por ciento. [warm] Preguntá por el momento que estás cambiando. Y si solo podés medir uno, empezá por este.', 0.8),
    ]],
    ['s4.0', [
      A('[thoughtful] Las encuestas te dicen cómo vas. Las quejas te dicen dónde duele. Agrupalas por causa, no por persona. Marcela lo hizo. Veinticuatro en total.', 0.3),
      marcela('[thoughtful] Catorce por esperas. Cinco por pendientes. Tres por trato. Y dos por cobros.', 0.3),
      A('[firm] Las esperas solas pasan de la mitad. Entonces trabajá esa. No intentés las cuatro.', 0.8),
    ]],
    ['s4.1', [
      A('[intrigued] Ahora cruzalas con la hora. En una farmacia de Arabia Saudita midieron la espera de cada turno durante más de un año, y el problema se concentraba en la mañana, entre las nueve y las once. Con ese dato movieron los descansos y reforzaron esa franja. [serious] Y cuidado con una trampa: si las quejas bajan y el CSAT también, no celebrés. A lo mejor la gente se cansó de avisar.', 0.8),
    ]],
    ['s5.0', [
      A('[determined] Medir no mejora nada por sí solo. Mejora el cambio que probás después. Planear: una meta con número, un cambio, un responsable y una fecha. Hacer: en pequeño, un turno, una semana. Verificar: comparás con el dato de antes. Y actuar: se queda, se ajusta o se descarta. [firm] Y empezás otra vuelta. Casi nadie lo hace: en una revisión, menos de uno de cada cinco proyectos documentó varios ciclos seguidos.', 0.8),
    ], { pista: 'calida' }],
    ['resumen', [
      A('[storytelling] ¿Y Marcela? Preguntó bien, y el nueve se convirtió en 45 por ciento de satisfacción con la espera. Once de las catorce quejas pasaban entre las cinco y las siete, cuando una caja cerraba por descanso. Movió el descanso a las cuatro… y las esperas largas bajaron de diez a cinco por día.', 0.3),
      marcela('[warm] Usted nos dijo que esperaba mucho. Cambiamos el horario de caja.', 0.4),
      A('[encouraging] Tu último reto: un tablero con cuatro números, y llenalo el mismo día de cada semana. [warm] Gracias por llegar hasta acá. Ahora, andá y saludá a la próxima persona… mirándola a los ojos.', 0.6),
    ]],
  ],
];

/** Huella del texto escrito con el que se revisó cada guion. */
const LECTURAS = ['844212dcd8235dec', 'bbbd3d619905ad9a', 'dd028fe789852bf8', '162a58c3236dd1d3', 'aa426f5a6cabb58b', 'cd87ea1aafd66685', '8060727ddfbbe6bc', '2064cfbd37eb78fe'];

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
