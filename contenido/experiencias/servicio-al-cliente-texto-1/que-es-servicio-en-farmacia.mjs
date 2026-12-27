/**
 * Fuentes abiertas el 27-dic-2026 (y reutilizadas del paquete de Marketing en Droguerías,
 * donde ya se habían verificado los créditos de las imágenes).
 *
 * Textos en PubMed Central: Nguyen 2026 (modelo de calidad de servicio, satisfacción, lealtad
 * y recomendación boca a boca en farmacias comunitarias; de ahí la imagen de portada),
 * Policarpo 2019 (qué servicios de farmacia considera importantes el público) y Hindi 2018
 * (revisión sistemática de la perspectiva de pacientes y público sobre la farmacia comunitaria).
 *
 * NO se abrieron: datos colombianos de satisfacción en droguerías ni normativa de servicio
 * al cliente. La clase no da cifras de Colombia.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Qué es el servicio al cliente en farmacia: de la venta a la experiencia del paciente',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Servicio al Cliente y Comunicación con el Paciente. Este curso trata de algo que decide si una droguería sobrevive: que la gente vuelva. Hoy vas a ver qué significa servicio en un mostrador de salud, qué partes de la experiencia pesan más y por qué atender bien no es lo mismo que vender más.' },
  objetivo: 'El objetivo de esta clase es que identifiques las dimensiones del servicio en farmacia y cómo se conectan con la lealtad del cliente.',
  gancho: {
    titulo: 'Dos droguerías en la misma cuadra',
    texto: 'En la misma cuadra hay dos droguerías. En la primera atienden rápido, cobran y entregan. En la segunda, la auxiliar pregunta para quién es el medicamento, verifica si ya lo ha tomado antes y anota a mano la hora de cada toma en la caja. Los precios son casi iguales. Doña Elvira camina media cuadra más para ir a la segunda, y cuando alguien le pregunta dónde comprar, da esa dirección. Esta clase explica qué pasó en esa media cuadra de diferencia.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/modelo-de-calidad-de-servicio-y-lealtad-en-farmacias.webp', ancho: 1400, alto: 348,
      alt: 'Esquema con seis cajas a la izquierda que apuntan a una caja central y esta, a su vez, a dos cajas de la derecha.',
      pie: 'El modelo de calidad de servicio en farmacias comunitarias, en inglés. A la izquierda, seis dimensiones: ambiente físico, acceso, consejo farmacéutico, comunicación con el cliente, disponibilidad de medicamentos y precio justo. En el centro, la satisfacción. A la derecha, la lealtad y la recomendación de boca en boca.',
      credito: { fuente: 'Nguyen TTX, Ho TM, Doan DA, et al. BMC Health Serv Res. 2026;26:1744, figura 1', url: 'https://doi.org/10.1186/s12913-026-15546-3', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/importancia-de-los-servicios-de-farmacia-para-el-publico.webp', ancho: 709, alto: 490,
      alt: 'Barras horizontales con dos tonos de gris, ordenadas de mayor a menor, cada una con un servicio distinto.',
      pie: 'Qué servicios de farmacia considera importantes el público, en un estudio portugués, en inglés. Cada barra es un servicio y el tono oscuro marca a quienes lo consideran importante o muy importante. Arriba quedan las pruebas rápidas en la farmacia y el apoyo para controlar una enfermedad crónica.',
      credito: { fuente: 'Policarpo V, Romano S, António JHC, et al. BMC Health Serv Res. 2019;19:186, figura 3', url: 'https://doi.org/10.1186/s12913-019-3987-3', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: '¿Por qué alguien camina más para comprar lo mismo a un precio parecido?', respuesta: 'Porque la experiencia incluye mucho más que el producto: trato, consejo, confianza y disponibilidad.' },
    { pregunta: '¿El servicio al cliente en una droguería es igual que en una tienda de ropa?', respuesta: 'No. Aquí se entrega un medicamento, y una entrega sin información puede hacer daño.' },
  ],
  objetivos: [
    'Definir el servicio al cliente en el contexto de una farmacia.',
    'Nombrar las dimensiones que componen la calidad percibida del servicio.',
    'Explicar cómo la satisfacción se traduce en lealtad y recomendación.',
    'Distinguir entre vender y atender.',
  ],
  conceptos: [
    { icono: 'Sparkles', termino: 'Experiencia', definicion: 'Todo lo que vive la persona desde que entra hasta que se va, no solo la compra.' },
    { icono: 'Layers', termino: 'Dimensiones del servicio', definicion: 'Ambiente, acceso, consejo, comunicación, disponibilidad y precio justo [1].' },
    { icono: 'Heart', termino: 'Lealtad', definicion: 'Que la persona vuelva por decisión y no por cercanía [1].' },
    { icono: 'Megaphone', termino: 'Recomendación', definicion: 'Que hable bien del servicio a otros; es el resultado final del modelo [1].' },
  ],
  mapa: {
    centro: 'Servicio en farmacia',
    ramas: [
      { titulo: 'Qué percibe el cliente', icono: 'Eye', nodos: ['Ambiente físico', 'Acceso', 'Consejo', 'Disponibilidad'] },
      { titulo: 'Qué siente', icono: 'Heart', nodos: ['Confianza', 'Satisfacción', 'Seguridad'] },
      { titulo: 'Qué hace después', icono: 'Repeat', nodos: ['Vuelve', 'Recomienda', 'Consulta antes de comprar'] },
      { titulo: 'Qué lo rompe', icono: 'XCircle', nodos: ['Entregar en silencio', 'Prometer lo que no hay', 'Apurar al paciente'] },
    ],
  },
  secciones: [
    {
      titulo: 'Servicio no es amabilidad',
      parrafos: [
        'La primera confusión que conviene deshacer es creer que servicio al cliente significa ser amable. Ayuda, pero no alcanza.',
        'El modelo de la imagen que abre la clase lo ordena bien. La calidad del servicio en una farmacia se percibe por **seis dimensiones**: ambiente físico, acceso, consejo farmacéutico, comunicación con el cliente, disponibilidad de medicamentos y precio justo [1].',
        'Fíjate en que solo una de las seis es el precio. Las otras cinco dependen de cómo trabaja el equipo, no de cuánto cuesta el producto.',
        'Esas dimensiones alimentan la **satisfacción**, y la satisfacción lleva a dos resultados que a la dueña de la droguería le interesan mucho: la **lealtad** y la **recomendación de boca en boca** [1].',
        'Ese es el circuito completo: lo que haces en el mostrador se convierte en que la persona vuelva y en que traiga a otras.',
        'Conviene mirar la figura completa. No es una lista de cualidades deseables: es un modelo en el que cada dimensión alimenta la satisfacción, y la satisfacción produce comportamientos medibles [1].',
        'Y hay un rasgo propio de este negocio: aquí no se vende cualquier cosa. Se entrega un medicamento, y una entrega sin información puede terminar en daño. Por eso el servicio tiene un componente técnico que ninguna otra tienda tiene.',
      ],
    },
    {
      titulo: 'Lo que la gente espera de una farmacia',
      parrafos: [
        'Una revisión sistemática de estudios con pacientes y público agrupó sus percepciones sobre la farmacia comunitaria en dos grandes bloques: **lo que saben de ella** y **su actitud hacia sus servicios** [2].',
        'Esa distinción es más útil de lo que parece. Mucha gente no usa servicios que su droguería ofrece porque sencillamente no sabe que existen.',
        'La segunda imagen muestra qué tan importantes considera el público distintos servicios de farmacia en un estudio portugués [3]. Los más valorados son los que acercan la farmacia a la salud y no solo a la venta.',
        'Dos de los servicios mejor valorados en ese estudio son pruebas rápidas en la farmacia y apoyo para controlar una enfermedad crónica [3]. Ambos van bastante más allá de despachar una fórmula.',
        'No son datos colombianos y conviene decirlo. Pero el patrón de fondo se repite: la gente valora que alguien la oriente, que haya existencias y que la atiendan con tiempo.',
        'Hay evidencia de que esa expectativa no siempre se cumple. Un estudio con pacientes simulados que llegaron a farmacias con dolor de cabeza y con insomnio encontró que, en muchos casos, el personal entregaba un producto sin dar consejo ni preguntar lo suficiente [4].',
        'Hay además una expectativa silenciosa que casi nunca se nombra: que la persona que atiende **sepa**. Cuando alguien percibe que quien le entrega el medicamento no sabe para qué sirve, pierde confianza en todo lo demás.',
        'Conviene recordar quién llega a una droguería. Muchas veces es alguien con dolor, con miedo o con el diagnóstico de otra persona en la mano. Nadie entra a una farmacia por placer, y ese estado de ánimo condiciona todo el encuentro.',
        'Esa confianza es frágil y se construye en interacciones cortas, de uno o dos minutos.',
      ],
    },
    {
      titulo: 'Vender y atender no son lo mismo',
      parrafos: [
        'Aquí está la tensión real del mostrador, y conviene nombrarla sin rodeos.',
        'Hay una presión por vender: la droguería es un negocio, paga arriendo y nómina, y necesita ingresos. Y hay una obligación profesional: entregar lo que la persona necesita, con la información correcta y sin empujar lo que no le sirve.',
        'Ese mismo estudio con pacientes simulados muestra el borde de la tensión: la respuesta cambiaba según si la persona contaba un síntoma, pedía un medicamento concreto o insistía en uno que necesita fórmula [4].',
        'La mayoría de las veces no hay conflicto. Atender bien **vende más**, porque la gente vuelve y recomienda, que es justo lo que muestra el modelo del comienzo [1].',
        'Pero a veces sí lo hay: cuando lo que más deja no es lo que más conviene, o cuando alguien pide algo que no debería llevarse.',
        'La regla que sostiene todo el curso es simple: **la recomendación se hace por la necesidad de la persona, no por el margen del producto**. Si eso se rompe, se pierde lo único que no se puede comprar, que es la confianza.',
        'Hay un matiz que vale la pena para el equipo: vender un producto adecuado y explicarlo bien no es «vender menos». Es la forma más sostenible de vender, porque la persona vuelve con las compras siguientes.',
        'Y hay un cálculo práctico: un cliente que se siente engañado no deja de comprar una vez. Deja de comprar siempre, y lo cuenta.',
      ],
    },
    {
      titulo: 'Los momentos que deciden',
      parrafos: [
        'No todos los segundos de una visita pesan igual. Hay unos pocos momentos que deciden cómo se recuerda todo.',
        'La investigación sobre experiencia del cliente los llama momentos de verdad: puntos en los que la persona se forma una opinión que después cuesta mucho cambiar.',
        'El **primer contacto**: si alguien saluda y mira a la cara en los primeros segundos, o si la persona queda esperando sin que nadie la reconozca.',
        'El momento de la **pregunta**: si se le pregunta para quién es y qué le pasa, o si solo se despacha lo que trae escrito.',
        'El momento de la **entrega**: si se explica cómo tomarlo y qué vigilar, o si se entrega la bolsa en silencio.',
        'Y el momento del **problema**: cuando no hay existencias, cuando el precio sorprende o cuando algo salió mal. Ahí se decide la lealtad más que en cualquier venta exitosa, porque es donde se pone a prueba la comunicación, que es una de las seis dimensiones del modelo [1].',
        'La droguería de doña Elvira ganó en dos de esos momentos: preguntó y explicó. No hizo nada extraordinario. Hizo lo que la otra no hizo.',
      ],
    },
    {
      titulo: 'Qué haces tú desde mañana',
      parrafos: [
        'Cinco conductas concretas, todas sin costo.',
        'Antes de la lista, una advertencia: ninguna funciona si el equipo está solo y con fila. El servicio también depende de cuánta gente hay atendiendo, y esa es una decisión de quien dirige la droguería, no del mostrador.',
        '**Saluda y mira a la cara.** Es el momento más barato de ganar y el más fácil de perder.',
        '**Pregunta antes de entregar.** Para quién es, si lo ha tomado antes, qué más está tomando. Tres preguntas cambian toda la entrega.',
        '**Explica siempre algo.** Aunque sea una frase: cómo se toma, con o sin comida, qué vigilar.',
        '**Sé honesto con lo que no hay.** Decir cuándo llega y dónde puede conseguirlo vale más que improvisar un reemplazo.',
        '**Cierra con una puerta abierta.** «Si algo le pasa o tiene dudas, vuelva» es la frase que convierte una venta en una relación. Y de paso cuenta qué más hace la farmacia, porque buena parte del público no lo sabe [2].',
        'Nada de esto exige presupuesto, software ni remodelación. Exige decidir que la entrega no termina cuando el cliente paga.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Las seis dimensiones del servicio',
      alt: 'Ambiente, acceso, consejo, comunicación, disponibilidad y precio justo alimentan la satisfacción.',
      columnas: ['Dimensión', 'Cómo se nota en el mostrador'],
      filas: [
        ['Ambiente físico', 'Orden, limpieza, privacidad para hablar'],
        ['Acceso', 'Horarios, filas, facilidad para llegar'],
        ['**Consejo farmacéutico**', 'Que alguien explique y responda dudas'],
        ['**Comunicación**', 'Lenguaje claro, trato, tiempo dedicado'],
        ['Disponibilidad', 'Que esté el medicamento que necesita'],
        ['Precio justo', 'Que el precio corresponda a lo que recibe'],
      ],
      fuente: 'modelo de calidad de servicio en farmacias comunitarias [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'consejo',
      titulo: 'La recomendación se hace por la necesidad',
      texto: 'Atender bien suele vender más, porque la gente vuelve y recomienda. Pero cuando el margen y la necesidad apuntan a productos distintos, manda la necesidad. La confianza es el único activo de una droguería que no se puede reponer con un pedido.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Una persona entra a la droguería',
      alt: 'Se saluda, se pregunta para quién es, se explica la entrega y se deja la puerta abierta.',
      preguntas: [
        { pregunta: '¿La saludaste y la miraste en los primeros segundos?', respuestas: [
          { cuando: 'No', hacer: 'Hacerlo ahora: es el momento que marca todo lo demás.', tono: 'alerta', sigue: true },
          { cuando: 'Sí', hacer: 'Preguntar para quién es y qué necesita.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Sabes para quién es y qué más está tomando?', respuestas: [
          { cuando: 'No', hacer: 'Preguntarlo antes de entregar: puede cambiar la recomendación.', tono: 'alerta', sigue: true },
          { cuando: 'Sí', hacer: 'Entregar explicando cómo se toma y qué vigilar.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay existencias de lo que necesita?', respuestas: [
          { cuando: 'No', hacer: 'Decir cuándo llega y dónde conseguirlo; no improvisar un reemplazo.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Cerrar invitando a volver si tiene dudas.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con el modelo de calidad de servicio [1] y la revisión de perspectivas del público [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 2,
      pregunta: 'Según el modelo de calidad de servicio, ¿cuál de estas NO es una de sus seis dimensiones?',
      opciones: [
        { texto: 'El consejo farmacéutico.', correcta: false, retro: 'Sí lo es, y pesa mucho en la satisfacción [1].' },
        { texto: 'La publicidad de la droguería.', correcta: true, retro: 'Las seis son ambiente, acceso, consejo, comunicación, disponibilidad y precio justo [1].' },
        { texto: 'La disponibilidad de medicamentos.', correcta: false, retro: 'Es una de las seis: no tener lo que la persona necesita rompe la experiencia [1].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 4,
      pregunta: 'Un cliente pide un producto que deja poco margen, pero es el que corresponde a su caso. ¿Qué haces?',
      opciones: [
        { texto: 'Ofrecer otro de mayor margen y presentarlo como mejor.', correcta: false, retro: 'Eso rompe la confianza, que es lo que sostiene la lealtad y la recomendación [1].' },
        { texto: 'Entregar el que corresponde a su necesidad.', correcta: true, retro: 'La recomendación se hace por la necesidad; la lealtad viene después.' },
        { texto: 'Decirle que no hay, para no vender un producto de bajo margen.', correcta: false, retro: 'Mentir sobre existencias es la forma más rápida de perder un cliente para siempre.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira cómo se explica un medicamento', texto: 'Qué decir al entregar tramadol y qué vigilar con la familia.', boton: 'Consultar la ficha', ruta: '/vademecum/tramadol' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Una venta de dos minutos, bien hecha',
    enunciado: 'Un hombre pide «algo para la gripa» para su mamá de 80 años. Está de afán y señala la vitrina.',
    pasos: [
      { titulo: 'Pregunta para quién es', accion: 'Confirmas que es para su mamá y su edad.', porque: 'La edad cambia lo que se puede recomendar.' },
      { titulo: 'Pregunta qué más toma', accion: 'Averiguas si tiene presión alta, diabetes u otros medicamentos.', porque: 'Muchos antigripales están contraindicados con hipertensión.' },
      { titulo: 'Explica la elección', accion: 'Le dices por qué recomiendas uno y no otro, en una frase.', porque: 'El consejo farmacéutico es una de las dimensiones que más pesa en la satisfacción [1].' },
      { titulo: 'Da la instrucción concreta', accion: 'Le dices cada cuánto, por cuántos días y cuándo consultar.', porque: 'Una entrega sin información es media entrega.' },
      { titulo: 'Deja la puerta abierta', accion: 'Le pides que vuelva si no mejora en tres días.', porque: 'Convierte una venta puntual en una relación.' },
    ],
    conclusion: 'Tomó dos minutos. La diferencia no es el producto: es que esa señora recibió lo que le servía y su hijo sabe a dónde volver.',
  },
  practica: {
    titulo: 'Lo que no hay', objetivo: [3, 4],
    enunciado: 'Una mujer llega con la fórmula de un medicamento que no tienes y que necesita hoy. Está cansada, viene de otra droguería donde tampoco había y pregunta qué hace.',
    preguntas: ['¿Qué NO haces?', '¿Qué haces?', '¿Por qué importa este momento?'],
    pistas: ['Hay una tentación comercial.', 'La información también es servicio.', 'Piensa en lealtad.'],
    solucion: [
      '**No improvisas un reemplazo** solo para no perder la venta, y no le dices que vuelva mañana sin más.',
      '**Le das información útil**: si lo puedes pedir y cuándo llega, qué droguerías cercanas suelen tenerlo y si existe una presentación equivalente que su médico deba autorizar.',
      '**Porque los momentos de problema deciden la lealtad.** Resolverle el camino cuando no tienes el producto es lo que hace que vuelva cuando sí lo tengas.',
    ],
  },
  caso: {
    titulo: 'La droguería de al lado', objetivo: [1, 3],
    contexto: 'El dueño de una droguería ve que la del frente, con precios iguales, vende más. Cree que es por la ubicación y piensa bajar precios para competir.',
    pregunta: '¿Qué le planteas?',
    opciones: [
      { texto: 'Que baje precios: es la única variable que mueve al cliente.', correcta: false, retro: 'El precio es solo una de las seis dimensiones de la calidad percibida [1].' },
      { texto: 'Que revise las otras cinco dimensiones antes de tocar el precio.', correcta: true, retro: 'Ambiente, acceso, consejo, comunicación y disponibilidad también construyen satisfacción y lealtad [1].' },
      { texto: 'Que invierta en publicidad y promociones.', correcta: false, retro: 'Puede traer visitas, pero no sostiene la recomendación si la experiencia no cambia.' },
      { texto: 'Que cambie de ubicación.', correcta: false, retro: 'Es la respuesta más costosa y no resuelve lo que ocurre dentro del mostrador.' },
    ],
  },
  errores: [
    { error: 'Creer que servicio es solo amabilidad.', correccion: 'Son seis dimensiones, y el consejo y la comunicación pesan mucho [1].' },
    { error: 'Entregar el medicamento en silencio.', correccion: 'Una entrega sin información es media entrega.' },
    { error: 'Recomendar por margen y no por necesidad.', correccion: 'Rompe la confianza, que sostiene la lealtad y la recomendación [1].' },
    { error: 'Descuidar el momento en que algo sale mal.', correccion: 'Ahí se decide la lealtad más que en una venta exitosa.' },
    { error: 'Suponer que la gente conoce los servicios que ofreces.', correccion: 'Buena parte del público no sabe qué hace la farmacia más allá de vender [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué distingue al servicio en una farmacia del de otra tienda?', respuesta: 'Que se entrega un medicamento, y una entrega sin información puede hacer daño.' },
    { objetivo: 2, pregunta: 'Nombra tres de las seis dimensiones del servicio.', respuesta: 'Ambiente físico, acceso y consejo farmacéutico; también comunicación, disponibilidad y precio justo.' },
    { objetivo: 3, pregunta: '¿A qué conduce la satisfacción en ese modelo?', respuesta: 'A la lealtad y a la recomendación de boca en boca.' },
    { objetivo: 3, pregunta: '¿Por qué importa el momento en que algo sale mal?', respuesta: 'Porque decide la lealtad más que una venta sin problemas.' },
    { objetivo: 4, pregunta: '¿Qué manda cuando el margen y la necesidad no coinciden?', respuesta: 'La necesidad de la persona.' },
    { objetivo: 4, pregunta: 'Menciona tres preguntas antes de entregar.', respuesta: 'Para quién es, si lo ha tomado antes y qué más está tomando.' },
  ],
  resumen: [
    'La calidad del servicio se percibe por **seis dimensiones**, y solo una es el precio [1].',
    'La satisfacción lleva a **lealtad y recomendación** [1].',
    'Buena parte del público **no sabe** todo lo que puede hacer una farmacia [2,3].',
    'Hay **cuatro momentos** que deciden: saludo, pregunta, entrega y problema.',
    'La recomendación se hace por la **necesidad**, no por el margen.',
  ],
  referencias: [
    { cita: 'Nguyen TTX, Ho TM, Doan DA, Dinh DX. Multidimensional service quality and its associations with customer satisfaction, loyalty, and word-of-mouth intention in community pharmacies: a structural equation modeling study. BMC Health Serv Res. 2026;26(1):1744.', url: 'https://doi.org/10.1186/s12913-026-15546-3' },
    { cita: 'Hindi AMK, Schafheutle EI, Jacobs S. Patient and public perspectives of community pharmacies in the United Kingdom: A systematic review. Health Expect. 2018;21(2):409-28.', url: 'https://doi.org/10.1111/hex.12639' },
    { cita: 'Policarpo V, Romano S, António JHC, Correia TS, Costa S. A new model for pharmacies? Insights from a quantitative study regarding the public’s perceptions. BMC Health Serv Res. 2019;19(1):186.', url: 'https://doi.org/10.1186/s12913-019-3987-3' },
    { cita: 'Mohammadi M, Torshizi A, Heidari M, Ebrahimpour S. Pharmacist-led responses to headache and insomnia symptoms: A simulated patient study. Explor Res Clin Soc Pharm. 2026;22:100724.', url: 'https://doi.org/10.1016/j.rcsop.2026.100724' },
  ],
  keywords: ['servicio al cliente en farmacia', 'experiencia del paciente', 'calidad de servicio', 'lealtad del cliente', 'droguería', 'atención en el mostrador', 'consejo farmacéutico', 'satisfacción'],
};
