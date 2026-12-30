/**
 * Láminas de las ocho clases: la clase en 8 o 9 hojas ilustradas de medio
 * minuto cada una. Se pasan como diapositivas, siguen el audio (`voz` es la
 * parte del podcast con la que entra cada una) y se imprimen en carta con
 * scripts/generar-laminas-pdf.mjs.
 *
 * Solo usan datos que ya están en la lectura. Los dibujos son de Edvanta,
 * hechos con IA, y no llevan texto: las etiquetas van aquí, con el punto que
 * señalan en % desde la esquina superior izquierda.
 */
const MEDIDAS = {
  'entrega-sin-palabras': [1200, 888],
  'recorrido-del-paciente': [1200, 581],
  'linea-de-visibilidad': [1196, 1000],
  'misma-medicina-otra-caja': [1200, 815],
  'dos-senoras-rodriguez': [1200, 799],
  'caja-contra-formula': [1200, 730],
  'barreras-de-seguridad': [1200, 758],
  'hablar-en-privado': [1200, 712],
  'tres-cucharas': [1074, 1000],
  'lo-que-se-olvida': [1200, 869],
  'ensenar-de-vuelta': [1200, 962],
  'tres-tomas-al-dia': [1200, 534],
  'jeringa-marcada': [1200, 779],
  'algo-para-la-fiebre': [1200, 875],
  'cinco-preguntas': [897, 1000],
  'tres-caminos': [1200, 930],
  'senales-de-alarma': [808, 1000],
  'tercera-vez-que-vengo': [1200, 942],
  'iceberg-de-la-queja': [1200, 845],
  'metodo-last': [1200, 659],
  'causa-raiz': [1080, 1000],
  'puno-en-el-vidrio': [1200, 860],
  'escalera-de-la-agresion': [1200, 982],
  'distancia-y-postura': [1200, 870],
  'plan-de-seguridad': [1200, 434],
  'foto-reenviada': [1200, 850],
  'llamada-en-seis-pasos': [1200, 829],
  'proteger-los-datos': [1200, 926],
  'tres-canales': [1200, 457],
  'encuesta-con-testigo': [1200, 808],
  'nps-tres-grupos': [1200, 525],
  'quejas-por-causa': [1200, 565],
  'ciclo-de-mejora': [1200, 966],
};
const dibujo = (nombre, alt) => ({ src: `/img/clases/laminas/${nombre}.webp`, ancho: MEDIDAS[nombre][0], alto: MEDIDAS[nombre][1], alt });
const foto = (nombre) => `/img/clases/servicio-${nombre}.webp`;
const e = (x, y, titulo, texto, lado, color) => ({ x, y, titulo, ...(texto ? { texto } : {}), ...(lado ? { lado } : {}), ...(color === undefined ? {} : { color }) });
const clase = (titulo, diapositivas) => [{
  tipo: 'clase', estilo: 'lamina', titulo, despuesDe: 0,
  descripcion: 'Pásalas a tu ritmo o escúchalas con la voz de la clase. También sirven impresas.',
  diapositivas,
}];

export const LAMINAS = [
  clase('El servicio en la droguería, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Nohemí **no volvió**',
      ilustracion: dibujo('entrega-sin-palabras', 'Una clienta mira con duda la bolsa que recibió mientras la auxiliar escribe en la calculadora sin levantar la vista.'),
      etiquetas: [e(38, 13, 'Veinte minutos', 'Nadie le dijo cuánto faltaba.', 'izq'), e(72, 27, 'Sin mirarla', 'Ni un saludo, ni una explicación.'), e(44, 57, 'Una caja distinta', 'Se fue con dos dudas y no preguntó.', 'izq')],
      nota: 'Ahora camina seis cuadras más y paga lo mismo. ¿En qué momento exacto se perdió?',
    },
    {
      voz: 's1.0', titulo: 'Vender no es **dispensar**', fuentes: [2],
      compara: [
        { titulo: 'Solo vender', puntos: ['Cobrar y entregar la bolsa', 'Suponer que quedó claro', 'Terminar en la caja'] },
        { titulo: 'Dispensar', puntos: ['Entregar el medicamento', 'Informar sobre su uso adecuado', 'Comprobar que quedó claro'] },
      ],
      nota: 'La norma pone el límite: quien dispensa no recomienda medicamentos ni induce a cambiar lo que la persona pidió.',
    },
    {
      voz: 's2.0', titulo: 'El buen trato **cuida la salud**', tono: 'bien', fuentes: [4],
      ilustracion: dibujo('misma-medicina-otra-caja', 'Dos cajas de distinto color con el mismo blíster de tabletas y una mano abierta entre las dos.'),
      dato: { valor: '55 estudios', texto: 'La mejor experiencia del paciente suele ir con más seguridad y mayor cumplimiento del tratamiento.' },
      frase: '«El losartán cambió de caja. Es el mismo medicamento y la misma dosis».',
      nota: 'Es una asociación, no una prueba de que el buen trato cure.',
    },
    {
      voz: 's3.0', titulo: 'El servicio en **cuatro filas**', fuentes: [3],
      imagen: foto('plano-del-servicio'),
      puntos: ['Lo que hace el cliente', 'Lo que ve de tu equipo', 'Lo que tu equipo hace y él no ve', 'Los apoyos que lo sostienen'],
      nota: 'Con el plano, el equipo señala la casilla exacta donde se rompe el servicio.',
    },
    {
      voz: 's3.1', titulo: 'La **línea de visibilidad**', fuentes: [3],
      ilustracion: dibujo('linea-de-visibilidad', 'Corte de una droguería: a un lado, el mostrador con una clienta y una auxiliar; al otro lado de un vidrio, otra persona habla por teléfono.'),
      etiquetas: [e(41, 52, 'Lo que él ve', 'El saludo, la mirada, la espera.', 'izq'), e(52, 30, 'La línea', 'Todo lo que cruza se vuelve experiencia.', 'izq'), e(66, 43, 'Lo que no ve', 'Tu compañero llama al proveedor. Si nadie lo dice, parece que nadie atiende.')],
    },
    {
      voz: 's3.3', titulo: 'El recorrido empieza **antes de la puerta**',
      ilustracion: dibujo('recorrido-del-paciente', 'Un camino con cinco estaciones: teléfono, puerta, reloj, bolsa resaltada en rojo con una lupa y una casa de noche.'),
      etiquetas: [e(8, 50, 'Llama', '¿Hay existencias?'), e(30, 32, 'Llega', 'Nadie saluda.'), e(50, 55, 'Espera', 'Sin plazo.'), e(68, 88, 'Recibe', 'Aquí se rompió.'), e(90, 65, 'En casa', '¿Cuántas eran?')],
    },
    {
      voz: 's4.0', titulo: '¿Qué arreglas **primero**?', fuentes: [2],
      figura: 3,
      puntos: ['¿Cuántas personas pasan por ahí al día?', '¿Qué tan grave es que salga mal?', '¿Puedes cambiarlo sin pedir permiso ni presupuesto?'],
      nota: 'Si hay empate, manda la seguridad: primero la dosis, después el saludo.',
    },
    {
      voz: 's5.0', titulo: 'Tu cambio, en **una sola línea**', fuentes: [6],
      puntos: ['Qué se hace', 'Quién lo hace', 'Desde cuándo', 'Cómo se comprueba'], pasos: true,
      frase: '«Saludar y dar el tiempo de espera en cuanto la persona llega al mostrador».',
      nota: 'Pruébalo una semana. Si funcionó, se vuelve regla del equipo. Si no, cambia una sola cosa y prueba otra vez.',
    },
    { voz: 'resumen', titulo: 'Todo en **un mapa**', mapa: true, nota: 'Tu reto: traza hoy las cuatro filas de una visita y marca en rojo un solo momento.' },
  ]),

  clase('El protocolo de ocho pasos, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Dos señoras **Rodríguez**', tono: 'alerta',
      ilustracion: dibujo('dos-senoras-rodriguez', 'Un auxiliar levanta una caja y dos señoras alzan la mano al mismo tiempo.'),
      etiquetas: [e(40, 24, 'Una caja', 'Amlodipino de 5 miligramos. Se la llevó quien no era.', 'izq'), e(61, 20, 'Un grito', 'Dijo el apellido y para qué era el medicamento.'), e(37, 46, 'Dos manos', 'Cualquiera de las dos podía ser.', 'izq'), e(80, 42, 'Llegó tarde', 'Era la suya. En el mostrador solo quedó la de 10.')],
    },
    { voz: 's1.0', titulo: 'Lo que se hace **siempre**', mapa: true, fuentes: [2], nota: 'La norma pide recibir, entregar, informar y registrar. El protocolo le suma el trato.' },
    {
      voz: 's2.0', titulo: '**Dos datos**, en la voz del cliente',
      compara: [
        { titulo: 'Se confunde', puntos: ['«¿Usted es María Rodríguez?»', 'Alguien distraído responde que sí', 'Todos oyen para qué es el medicamento'] },
        { titulo: 'Se separan solas', puntos: ['«¿Me dice su nombre completo y su número de documento?»', 'La persona da los dos datos', 'La enfermedad queda fuera de la conversación'] },
      ],
      nota: 'Antes, el saludo con plazo: «Buenas tardes, ya le atiendo, son unos diez minutos».',
    },
    {
      voz: 's3.0', titulo: 'La caja, **al lado de la fórmula**', fuentes: [2],
      ilustracion: dibujo('caja-contra-formula', 'Una mano señala una caja con una tableta dibujada, al lado de la fórmula; más lejos hay otra caja igual con dos tabletas.'),
      etiquetas: [e(20, 40, 'Lee toda la fórmula', 'Quién la firma, qué pide y por cuánto tiempo.', 'izq'), e(50, 45, 'Compara tres datos', 'Nombre, concentración y forma.', 'izq'), e(86, 45, 'La que confunde', 'El mismo nombre y otra concentración.')],
      frase: 'Si algo no cuadra, no se dispensa hasta aclararlo con quien la firmó.',
    },
    {
      voz: 's3.1', titulo: 'La mitad fue por **otra concentración**', tono: 'alerta', fuentes: [4],
      figura: 1,
      dato: { valor: '19.550', texto: 'errores de dispensación reportados por farmacias de Finlandia en seis años.' },
      nota: 'Separa en la estantería las cajas que se parecen y ponles una marca.',
    },
    {
      voz: 's4.0', titulo: 'Saca la caja y **muéstrala**', tono: 'bien', fuentes: [4],
      imagen: foto('quien-detecta-el-error'),
      dato: { valor: '1 de cada 2', texto: 'errores en Finlandia los descubrió el propio paciente.' },
      frase: '«Este es el amlodipino, de cinco miligramos, como dice su fórmula».',
      nota: 'En hora pico, explica mientras empacas: cada caja que entra a la bolsa lleva su frase.',
    },
    {
      voz: 's5.0', titulo: 'Cuida lo que **otros escuchan**', fuentes: [5, 6],
      ilustracion: dibujo('hablar-en-privado', 'Una auxiliar atiende a una señora en un extremo del mostrador mientras dos personas esperan detrás de una línea amarilla.'),
      etiquetas: [e(26, 22, 'Voz baja', 'Y sin nombrar la enfermedad.', 'izq'), e(43, 52, 'Bolsa cerrada', 'Lo delicado no queda a la vista.', 'izq'), e(76, 68, 'Línea de espera', 'La fila aguarda del otro lado.')],
      nota: 'En una encuesta en Arabia Saudita, más de la mitad calló alguna vez un problema de salud por miedo a que la oyeran.',
    },
    {
      voz: 's5.2', titulo: 'Cada paso **atrapa** lo que se escapó',
      ilustracion: dibujo('barreras-de-seguridad', 'Cuatro barreras de colores con agujeros. Una flecha roja atraviesa tres y la cuarta la detiene antes de una bolsa de farmacia.'),
      etiquetas: [e(3, 61, 'Un error empieza', 'Se saltó el paso dos.', 'izq'), e(40, 25, 'Los huecos', 'En un día largo, a todos se nos escapa algo.', 'izq'), e(75, 38, 'Aquí se detiene', 'Al mostrar la caja o al comprobar.'), e(91, 62, 'La persona, a salvo', 'Por eso no vale decir «ya lo revisé».')],
    },
    {
      voz: 'resumen', titulo: 'Los **ocho pasos**, para el mostrador', pasos: true,
      puntos: ['Saluda y da el tiempo', 'Identifica con dos datos', 'Lee toda la fórmula', 'Compara caja y fórmula', 'Muestra cada caja', 'Explica el uso', 'Comprueba y despide', 'Registra la salida'],
      nota: 'Tu reto: pégala donde la veas y cronometra cinco atenciones completas.',
    },
  ]),

  clase('Que la persona sepa qué hacer, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Dijo que **sí** con la cabeza',
      ilustracion: dibujo('tres-cucharas', 'Una mamá con su niño en brazos mira con duda un cajón con tres cucharas de distinto tamaño, junto a un frasco de jarabe.'),
      etiquetas: [e(33, 52, 'Lo que oyó', '«Cinco mililitros cada ocho horas, vía oral, agitar previamente».', 'izq'), e(42, 80, 'Lo que encontró', 'Tres cucharas distintas.', 'izq'), e(60, 20, 'Lo que calló', '¿Cuál es la de cinco? ¿Y qué era lo de agitar?'), e(82, 38, 'Thiago, dos años', 'Es quien recibe la dosis.')],
    },
    {
      voz: 's1.1', titulo: 'Hablar más **no arregla** el problema', tono: 'alerta', fuentes: [3, 4],
      ilustracion: dibujo('lo-que-se-olvida', 'Perfil de una cabeza con tres notas amarillas pegadas al cerebro y muchos papeles de colores que se van volando.'),
      dato: { valor: '40 a 80 %', texto: 'de lo que dice un profesional de la salud se olvida de inmediato.' },
      puntos: ['Mientras más datos das, más se pierde.', 'Quien no entendió suele ocultarlo: «eso lo leo en la casa».'],
    },
    {
      voz: 's2.0', titulo: 'Cambia **la palabra**',
      compara: [
        { titulo: 'Para un colega', puntos: ['Vía oral', 'Agitar previamente', 'Cada ocho horas'] },
        { titulo: 'Para una mamá', puntos: ['Por la boca', 'Muévalo bien antes de cada toma', 'A las 6 de la mañana, a las 2 de la tarde y a las 10 de la noche'] },
      ],
      nota: 'Una palabra común no le quita seriedad a lo que dices.',
    },
    {
      voz: 's2.1', titulo: 'Una **cucharadita** no es una medida', fuentes: [1, 5],
      ilustracion: dibujo('jeringa-marcada', 'Una mano sostiene una jeringa oral con jarabe rojo y una línea amarilla en la dosis. Al lado hay un frasco y tres cucharas de distinto tamaño.'),
      etiquetas: [e(9, 40, 'Muévelo bien', 'Antes de cada toma. En un estudio, la mayoría lo pasó por alto.', 'izq'), e(39, 21, 'Marca la línea', 'Con esfero, delante de la persona.', 'izq'), e(82, 50, 'No miden lo mismo', 'Las cucharitas de 50 hogares recibían desde menos de 3 hasta casi 8 mL.')],
      puntos: ['Muestra la jeringa de la caja', 'Marca la dosis de la fórmula', 'Enseña a mover el frasco', '«¿Me muestra cómo lo hará?»'], pasos: true,
    },
    {
      voz: 's3.0', titulo: 'Cuánto, cuándo y **hasta cuándo**',
      ilustracion: dibujo('tres-tomas-al-dia', 'Tres escenas unidas: amanecer, tarde en el parque con una maleta y una habitación de noche. Debajo de cada una hay una jeringa igual.'),
      etiquetas: [e(16, 92, 'Cuando se levante', 'A las 6 de la mañana.'), e(50, 92, 'Cuando llegue del jardín', 'A las 2 de la tarde.'), e(84, 92, 'Antes de dormir', 'A las 10 de la noche.')],
      frase: '«Llene la jeringa hasta esta raya. Déselo tres veces al día, durante siete días».',
      nota: 'Tres ideas, cada una con un verbo. Si los horarios de la casa no cuadran con la fórmula, consulta: no los acomodes por tu cuenta.',
    },
    {
      voz: 's3.3', titulo: 'Un dibujo **ayuda**, pero no reemplaza', tono: 'bien', fuentes: [6],
      imagen: foto('pictogramas-ordenes'),
      dato: { valor: '1.848', texto: 'personas en el Líbano: con pictogramas entendieron mejor las indicaciones.' },
      puntos: ['Señala el dibujo y di qué significa.', 'La ventaja cambió según la edad y los estudios: conversa igual.'],
    },
    {
      voz: 's4.0', titulo: 'Pide que **te lo cuente**', tono: 'bien', fuentes: [2],
      ilustracion: dibujo('ensenar-de-vuelta', 'La mamá muestra con la jeringa cómo dará el jarabe y el auxiliar la escucha. Dos flechas van de uno a otro.'),
      etiquetas: [e(48, 4, 'Tú explicas', 'Con tres ideas y las manos.', 'izq'), e(38, 42, 'Ella lo muestra', 'Con la jeringa, no solo con palabras.', 'izq'), e(68, 82, 'Lo cuenta de vuelta', 'Si algo falta, aclaras y pruebas otra vez.'), e(76, 18, 'Tú escuchas', 'Sin corregir de afán.')],
      frase: '«Quiero asegurarme de que se lo expliqué bien. ¿Me cuenta cómo se lo va a dar esta noche?».',
    },
    {
      voz: 's4.2', titulo: 'Si lo cuenta mal, **cambia el camino**',
      compara: [
        { titulo: 'Lo que falló', puntos: ['Olvidó un dato', 'Confundió dos datos', 'Hizo mal el movimiento'] },
        { titulo: 'Lo que cambias', puntos: ['Das menos información', 'Los dices separados', 'Lo muestras otra vez, con la jeringa'] },
      ],
      frase: 'En lugar de «¿tiene alguna pregunta?», prueba con «¿qué preguntas tiene?» y cuenta en silencio hasta cinco.',
    },
    { voz: 'resumen', titulo: 'Que sepa **qué hacer**', mapa: true, nota: 'Tu reto: hoy, en tres entregas, cambia «¿entendió?» por «¿me cuenta cómo lo va a tomar?».' },
  ]),

  clase('Qué decir y cuándo remitir, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Algo **fuerte** para la fiebre',
      ilustracion: dibujo('algo-para-la-fiebre', 'Un hombre con billetes en la mano habla de prisa con una auxiliar que lo detiene con un gesto amable.'),
      etiquetas: [e(28, 20, 'Lo que pide', '«Que sea ibuprofeno, es para mi esposa».', 'izq'), e(46, 60, 'El dinero, listo', 'Es una venta de un minuto.', 'izq'), e(72, 27, 'Lo que nadie preguntó', 'Cuatro días de fiebre, vómito y sangrado de encías.')],
      nota: '¿Qué haces tú antes de tomar la caja?',
    },
    {
      voz: 's1.0', titulo: 'Informar **sí**, recetar **no**', fuentes: [2],
      compara: [
        { titulo: 'Está prohibido', puntos: ['Recomendar un medicamento', 'Cambiar el principio activo, la concentración, la dosis o la cantidad', 'Inducir a llevar otro producto'] },
        { titulo: 'Es tu obligación', puntos: ['Informar sobre el uso adecuado', 'Dar pautas de uso en la venta libre', 'Exigir la fórmula cuando el producto la necesita'] },
      ],
      nota: 'De interacciones, contraindicaciones y efectos no deseados habla el químico farmacéutico o el tecnólogo en regencia.',
    },
    {
      voz: 's2.0', titulo: 'Cinco preguntas antes de **tomar la caja**', fuentes: [4],
      ilustracion: dibujo('cinco-preguntas', 'Una mano abierta con un símbolo sobre cada dedo: persona, termómetro, gota de sangre, frasco y cápsulas.'),
      etiquetas: [e(10, 41, '1. ¿Para quién es?', 'Bebé, embarazo o adulto mayor lo cambian todo.', 'izq'), e(26, 16, '2. ¿Qué siente y desde cuándo?', '', 'izq'), e(50, 9, '3. ¿Tiene algo más?', 'Fiebre, sangrado o dificultad para respirar.', 'izq'), e(73, 16, '4. ¿Toma algo o tiene alguna enfermedad?', ''), e(89, 31, '5. ¿Qué ha probado ya?', '')],
      nota: 'En Emiratos Árabes Unidos, solo una de cada cuatro farmacias preguntó qué otros medicamentos tomaba la persona.',
    },
    {
      voz: 's3.0', titulo: 'Entrega con **tres mensajes**', tono: 'bien', fuentes: [6],
      imagen: foto('pictogramas-advertencia'),
      puntos: ['Cómo se usa: cuánto, cuándo y por cuántos días.', 'Qué cuidado tiene: lo que diga el envase.', 'Cuándo parar: un plazo y una señal concreta.'],
      frase: '«Si no mejora» es vago. «Si pasa del viernes» se entiende.',
      nota: 'Señala el dibujo del empaque y di qué significa. Los pictogramas ayudan, pero hacen que menos gente lea el prospecto.',
    },
    {
      voz: 's4.0', titulo: 'Una opinión no es **una pregunta**', tono: 'alerta', fuentes: [2, 7],
      compara: [
        { titulo: 'Suena a ayuda y hace daño', puntos: ['«Eso no es nada»', '«A mi mamá le sirvió este»', '«Llévese el antibiótico por si acaso»'] },
        { titulo: 'Un no que también sirve', puntos: ['«Entiendo que le duele»', '«Este no se lo puedo entregar sin fórmula, porque puede hacerle daño»', '«A dos cuadras hay atención hasta las ocho»'] },
      ],
      nota: 'En una encuesta en Medellín durante la pandemia, casi la mitad había usado antibióticos sin fórmula.',
    },
    {
      voz: 's5.0', titulo: 'Señales que **terminan la venta**', tono: 'alerta',
      ilustracion: dibujo('senales-de-alarma', 'Silueta del cuerpo en turquesa con el cerebro, las encías, los pulmones, el corazón y el estómago resaltados.'),
      etiquetas: [e(50, 13, 'Cabeza', 'Confusión, desmayo o convulsión.', 'izq'), e(38, 55, 'Pulmones', 'Dificultad para respirar.', 'izq'), e(50, 25, 'Cara y boca', 'Sangrado. Cara o labios hinchados.', 'der'), e(53, 58, 'Pecho', 'Dolor en el pecho.', 'der')],
      nota: 'También la fiebre en un bebé pequeño y lo que empeora rápido en el embarazo. Acuerda esta guía con el profesional a cargo.',
    },
    {
      voz: 's5.1', titulo: 'Entrega, consulta o **remite**', fuentes: [3, 8],
      ilustracion: dibujo('tres-caminos', 'Un camino que se divide en tres: una bolsa de farmacia, un teléfono y una ambulancia.'),
      etiquetas: [e(14, 28, 'Entrega', 'Sin señales de alarma y dentro de tu límite.', 'izq'), e(47, 6, 'Consulta', 'Ante la duda, llama al profesional a cargo.', 'izq', 1), e(86, 28, 'Remite', 'Fiebre de varios días, vómito y sangrado hacen pensar en dengue. Ni ibuprofeno ni aspirina.')],
      frase: '«Me preocupa el sangrado. Llévela ahora a urgencias, no espere a mañana. Diga que lleva cuatro días con fiebre».',
    },
    { voz: 'resumen', titulo: 'El consejo, en **un mapa**', mapa: true, nota: 'Tu reto: haz las cinco preguntas a la próxima persona que pida un medicamento de venta libre.' },
  ]),

  clase('De la queja al cambio, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Es la **tercera vez** que vengo',
      ilustracion: dibujo('tercera-vez-que-vengo', 'Una señora preocupada señala un recibo sobre el mostrador y un auxiliar la mira con calma.'),
      etiquetas: [e(27, 27, 'Doña Amparo', 'Tres visitas por el mismo pendiente.', 'izq'), e(44, 72, 'El recibo', 'Nadie la llamó para avisarle.', 'izq'), e(74, 18, 'Wilmer', 'No trabajaba los otros dos días. Tiene lista la frase: «eso no es culpa mía».')],
      nota: '¿La dice o se la guarda?',
    },
    {
      voz: 's1.0', titulo: 'La queja es **la punta**', fuentes: [3],
      ilustracion: dibujo('iceberg-de-la-queja', 'Un iceberg con la punta roja fuera del agua. Debajo se ven un reloj, un bus, un oso de peluche con el brazo vendado y un monedero.'),
      etiquetas: [e(51, 12, 'Lo que oyes', 'El reclamo.', 'der'), e(40, 41, 'Tiempo', 'Un permiso del trabajo.', 'izq'), e(60, 48, 'Otro viaje', 'Hasta tu puerta y para nada.', 'der'), e(42, 67, 'Alguien enfermo', 'El dolor de un hijo.', 'izq'), e(57, 74, 'Dinero', 'El del bus.', 'der')],
      nota: 'En 59 estudios, dos de cada tres quejas hablaron de la organización o del trato, y no de la parte clínica.',
    },
    {
      voz: 's2.0', titulo: '**LAST**: cuatro pasos y en ese orden', fuentes: [2],
      ilustracion: dibujo('metodo-last', 'Cuatro plataformas que suben: un oído, unas manos con un corazón, una bolsa con un visto bueno y un apretón de manos.'),
      etiquetas: [e(13, 84, 'Escucha', 'Hasta que termine.', '', 4), e(37, 78, 'Discúlpate', 'Sin justificarte.', '', 3), e(61, 70, 'Soluciona', 'Qué, quién y a qué hora.', '', 0), e(83, 62, 'Agradece', 'Al final, no al comienzo.', '', 1)],
      nota: 'Las siglas vienen del inglés: «listen», «apologize», «solve» y «thank».',
    },
    {
      voz: 's2.2', titulo: 'Primero el resumen, **luego la respuesta**', tono: 'bien',
      imagen: foto('juego-de-roles'),
      puntos: ['Deja lo que tienes en las manos y mírala.', 'No interrumpas para aclarar: volvería a empezar.', 'Pregunta: «¿qué necesita que resolvamos hoy?».'],
      frase: '«A ver si entendí: vino el lunes y el miércoles, le dijeron que hoy estaba, y no está».',
    },
    {
      voz: 's3.0', titulo: 'Tres palabras **arruinan** una disculpa', tono: 'alerta', fuentes: [2, 5],
      compara: [
        { titulo: 'Pero, si, ellos', puntos: ['«Lo siento, **pero** hay mucha gente»', '«**Si** se sintió mal, disculpe»', '«Eso es que **los del otro turno** no avisan»'] },
        { titulo: 'La frase limpia', puntos: ['«Usted vino tres veces y no le cumplimos»', '«Lo siento mucho»', 'Y enseguida, la solución'] },
      ],
      nota: 'Si la queja incluye un posible daño a la salud, atiende primero a la persona y llama de inmediato al profesional a cargo.',
    },
    {
      voz: 's4.0', titulo: 'Qué, quién y **a qué hora**', fuentes: [2],
      puntos: ['Qué: «Ya llamo a la bodega»', 'Quién: «Yo mismo le aviso»', 'A qué hora: «Antes de las cuatro»'], pasos: true,
      frase: '«¿Prefiere que se lo mandemos esta tarde o que le consiga hoy dónde comprarlo?».',
      nota: 'Llama a la hora prometida aunque no tengas novedades. Una llamada sin noticias vale más que un silencio con buenas razones.',
    },
    {
      voz: 's5.0', titulo: 'Escríbela con **siete datos**', fuentes: [7, 8],
      figura: 4,
      puntos: ['Lo hablado también vale: deja constancia.', 'No escribas diagnósticos si no hacen falta.', 'La ley da quince días como plazo general para las peticiones.'],
    },
    {
      voz: 's5.3', titulo: 'Pregunta «¿por qué?» **hasta la raíz**', fuentes: [9],
      ilustracion: dibujo('causa-raiz', 'Una planta con una hoja marchita. Bajo tierra, una lupa muestra la punta de la raíz en rojo.'),
      etiquetas: [e(17, 13, 'Vino tres veces', 'Lo que se ve.', 'izq'), e(26, 42, 'Nadie le avisó', '', 'izq'), e(28, 60, 'Nadie revisa los pendientes', '', 'izq'), e(28, 80, 'La lista no tiene responsable', 'Esto sí lo puedes cambiar.', 'izq')],
      nota: 'Ya no buscas a quién regañar. Buscas a quién asignarle la lista.',
    },
    { voz: 'resumen', titulo: 'De la queja **al cambio**', mapa: true, nota: 'Tu reto: di tres veces frente al espejo «No le cumplimos. Lo siento mucho».' },
  ]),

  clase('Bajar la tensión con seguridad, en láminas', [
    {
      voz: 'bienvenida', titulo: 'El puño **sobre el vidrio**', tono: 'alerta',
      ilustracion: dibujo('puno-en-el-vidrio', 'Un hombre grita y golpea el vidrio del mostrador. Una auxiliar mantiene las manos abiertas y la mirada tranquila.'),
      etiquetas: [e(28, 28, 'Pide sin fórmula', 'Un medicamento de control especial.', 'izq'), e(45, 38, 'Golpea', '«¡A mí me lo vende porque me lo vende!».', 'izq'), e(81, 27, 'Yesenia', 'Está sola. Son las ocho de la noche.'), e(66, 52, 'Tres segundos', 'Para decidir qué hace con las manos, la voz y el cuerpo.')],
    },
    {
      voz: 's1.0', titulo: 'Aguantar insultos **no es tu oficio**', tono: 'alerta', fuentes: [3],
      figura: 0,
      dato: { valor: 'Más de 80 %', texto: 'de 732 trabajadores de farmacias de cuatro países europeos contó agresiones verbales en el último año.' },
      nota: 'No tenemos una cifra así para las droguerías de Colombia.',
    },
    {
      voz: 's1.2', titulo: 'La agresión sube **por escalones**',
      ilustracion: dibujo('escalera-de-la-agresion', 'Cuatro escalones de color turquesa, amarillo, naranja y rojo. En cada uno, el mismo hombre está más alterado.'),
      etiquetas: [e(17, 48, 'Se queja', 'Aquí se conversa.', 'izq', 0), e(38, 32, 'Repite más alto', 'Y no oye lo que respondes.', 'izq', 1), e(62, 24, 'Se acerca y señala', 'Invade tu espacio o golpea algo.', '', 1), e(80, 12, 'Amenaza', 'Aquí ya no se conversa.', '', 2)],
      nota: 'Voz que sube, puños apretados, cuerpo que invade, frase que se repite. Con dos señales, deja de explicar y empieza a bajar la tensión.',
    },
    {
      voz: 's2.0', titulo: 'A veces lo enciende **el lugar**', fuentes: [1],
      imagen: foto('sala-con-turnos'),
      puntos: ['Da un turno y un tiempo estimado.', 'Avisa si la espera se alarga.', 'Evita «cálmese» y «ya le dije que no».', 'Nunca corrijas a alguien frente a la fila.'],
      frase: 'Si tu boca dice «lo entiendo» y tus brazos dicen «váyase», les cree a los brazos.',
    },
    {
      voz: 's3.0', titulo: 'Primero, **el cuerpo**', tono: 'bien', fuentes: [2],
      ilustracion: dibujo('distancia-y-postura', 'Un hombre alterado y una auxiliar de lado, con las manos abiertas. Una flecha amarilla marca la distancia y hay una puerta abierta detrás de ella.'),
      etiquetas: [e(33, 93, 'Dos brazos de distancia', 'Si te pide espacio, dáselo.', 'izq'), e(50, 34, 'Manos a la vista', 'Abiertas, a la altura del pecho.', 'izq'), e(62, 22, 'Voz baja y lenta', 'Suelta el aire antes de cada frase.'), e(86, 50, 'La salida, libre', 'La tuya y la de la otra persona.')],
    },
    {
      voz: 's4.0', titulo: 'Después, **las palabras**', tono: 'bien', fuentes: [2, 5], pasos: true,
      puntos: ['Habla una sola persona. Otra aparta a los demás y pide ayuda', '«Lo veo muy molesto. Quiero ayudarle»', '«Para eso necesito que no golpee el vidrio»', '«Puedo llamar a una clínica esta noche, o le anoto qué necesita para mañana»'],
      frase: 'Emoción, límite y dos opciones. Frases cortas, en el mismo tono, las veces que haga falta.',
      nota: 'La evidencia mide sobre todo la confianza de quien se entrena, y mucho menos si bajan las agresiones. Practícalo, sin creer que siempre funciona.',
    },
    {
      voz: 's5.0', titulo: 'Con riesgo, **se activa el plan**', tono: 'alerta', fuentes: [2, 3],
      ilustracion: dibujo('plan-de-seguridad', 'Una carpeta azul, un teléfono rojo, una puerta con un escudo y un formato con un esfero.'),
      etiquetas: [e(10, 88, 'La frase clave', '«¿Me traes la carpeta azul?».', '', 4), e(37, 80, 'Emergencias', '123 en la mayoría de ciudades. Confirma el de tu municipio.', '', 2), e(63, 92, 'A salvo', 'Ninguna caja vale tu integridad.', '', 0), e(88, 85, 'El reporte', 'El mismo día: qué pasó, quién estaba y qué se necesita.', '', 3)],
      nota: 'Una amenaza directa, un arma, un intento de pasar al otro lado o un golpe terminan la conversación.',
    },
    { voz: 'resumen', titulo: 'Bajar la tensión, en **un mapa**', mapa: true, nota: 'Tu reto: acuerda hoy la frase clave con tu equipo y ensáyenla con la puerta cerrada.' },
  ]),

  clase('WhatsApp y teléfono sin riesgos, en láminas', [
    {
      voz: 'bienvenida', titulo: 'La foto que llegó **al grupo**', tono: 'alerta',
      ilustracion: dibujo('foto-reenviada', 'Un celular con un documento en pantalla y una flecha roja que lo reparte a once contactos. Uno de ellos está en gris.'),
      etiquetas: [e(22, 50, 'Una fórmula', 'Nombre, cédula y diagnóstico de don Rubén.', 'izq'), e(82, 40, 'Ya no trabaja allí', 'Y sigue en el grupo.'), e(91, 27, 'Es su vecina', 'Ahora sabe de qué está enfermo.')],
      nota: 'Leidy solo quería saber si había existencias. ¿En qué momento se volvió un problema?',
    },
    {
      voz: 's1.0', titulo: 'A distancia, **el horario** es tu cara', fuentes: [1],
      imagen: foto('chat-educativo'),
      dato: { valor: 'Más de 8.000', texto: 'personas se conectaron a un chat de WhatsApp sobre diabetes en Sudáfrica.' },
      puntos: ['Di cuándo respondes.', 'Di qué hacer si es urgente.', 'Escribe lo que antes decía tu gesto.'],
    },
    {
      voz: 's2.0', titulo: 'Seis pasos para **una llamada**', tono: 'bien', fuentes: [2],
      ilustracion: dibujo('llamada-en-seis-pasos', 'Una auxiliar sonríe mientras habla por teléfono y escribe en un cuaderno.'),
      puntos: ['Saluda: droguería, nombre y pregunta', 'Verifica con dos datos antes de confirmar nada', 'Escucha y repite: «cincuenta: cinco, cero»', 'Responde o remite', 'Confirma lo acordado en una frase', 'Registra antes de contestar la próxima'], pasos: true,
    },
    {
      voz: 's3.0', titulo: 'Cinco **plantillas** y ningún apuro',
      figura: 1,
      puntos: ['Un mensaje, una idea.', 'Promete un tiempo que puedas cumplir.', 'Tres mensajes sin entenderse: mejor llama.'],
    },
    {
      voz: 's4.0', titulo: '¿Chat, llamada **o mostrador**?', fuentes: [4],
      ilustracion: dibujo('tres-canales', 'Tres plataformas: un celular con mensajes, un teléfono que suena y un mostrador de farmacia.'),
      etiquetas: [e(16, 94, 'Chat', 'Horario, existencias y pendientes.'), e(50, 94, 'Llamada, ya', 'Le cuesta respirar, le duele el pecho, sangra o un niño tomó algo por error.'), e(84, 94, 'Mostrador', 'Los de control especial no se envían a domicilio en ningún caso.', '', 4)],
      nota: 'Un medicamento que exige fórmula solo se envía si antes la presentan y puedes garantizar el transporte.',
    },
    {
      voz: 's5.0', titulo: 'Datos de salud, **bajo llave**', fuentes: [2, 6],
      ilustracion: dibujo('proteger-los-datos', 'Un celular con un candado y un escudo. Alrededor hay un formato, una llave, una caneca con una foto y un archivador.'),
      etiquetas: [e(11, 28, 'Pide autorización', 'Qué datos, para qué y con qué derechos.', 'izq'), e(11, 78, 'Borra la foto', 'Del chat y de la galería.', 'izq'), e(82, 20, 'Usa clave', 'Y un teléfono de la droguería, no el personal.'), e(85, 78, 'Pasa al registro', 'Lo importante, el mismo día.')],
      nota: 'Para la ley son datos sensibles: por regla, no se tratan sin autorización explícita.',
    },
    {
      voz: 's5.2', titulo: 'Consulta el producto, **no al paciente**', fuentes: [7],
      compara: [
        { titulo: 'Once personas lo ven', puntos: ['Foto de la fórmula en el grupo', 'Con nombre, cédula y diagnóstico', '«¿Alguien tiene de esto?»'] },
        { titulo: 'Basta el nombre', puntos: ['«¿Hay losartán de 50 miligramos?»', 'Sin foto y sin paciente', 'En un grupo donde solo está el equipo'] },
      ],
      nota: 'Si ya pasó: pide que la borren, avisa a quien responde por los datos, cuéntale al paciente y anótalo.',
    },
    { voz: 'resumen', titulo: 'Atender a distancia, en **un mapa**', mapa: true, nota: 'Tu reto: revisa hoy quién está en el grupo de trabajo y saca a quien ya no está en el equipo.' },
  ]),

  clase('Medir para mejorar, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Un **nueve** que no cuadra',
      ilustracion: dibujo('encuesta-con-testigo', 'Una clienta incómoda llena una encuesta mientras la auxiliar la mira. A un lado hay un buzón azul.'),
      etiquetas: [e(30, 22, 'Responde con testigo', '¿Quién pone un cuatro así?', 'izq'), e(60, 20, 'Quien atendió', 'Entrega la hoja y se queda al frente.'), e(86, 72, 'Mejor un buzón', 'Y que la reciba otra persona.')],
      nota: 'Nueve sobre diez en la encuesta y catorce quejas por esperas en el cuaderno.',
    },
    {
      voz: 's1.0', titulo: 'Dos preguntas y **nada más**', fuentes: [1],
      imagen: foto('encuesta-y-buzon'),
      puntos: ['Una con número: te dice si algo cambió.', 'Una abierta, «¿por qué?»: te dice qué arreglar.', 'Dos días distintos: el lleno y el tranquilo.', 'Sin pedir el nombre si no lo necesitas.'],
    },
    {
      voz: 's2.0', titulo: '**NPS**: ¿nos recomendaría?', fuentes: [1, 3],
      ilustracion: dibujo('nps-tres-grupos', 'Tres grupos de figuras: rojas con cara triste, amarillas con cara seria y azules con cara sonriente.'),
      etiquetas: [e(16, 96, 'Detractores', 'Marcan de 0 a 6. En el ejemplo son 15.', '', 2), e(50, 96, 'Pasivos', 'Marcan 7 u 8. Son 30: ni suman ni restan.', '', 1), e(83, 96, 'Promotores', 'Marcan 9 o 10. Son 55.', '', 0)],
      frase: 'De 100 respuestas, 55 promotores menos 15 detractores: el NPS es más 40.',
      nota: 'Compárate contigo, mes a mes. Con veinte respuestas, una sola persona mueve el número cinco o diez puntos.',
    },
    {
      voz: 's3.0', titulo: '**CSAT**: qué tan bien salió este momento', tono: 'bien',
      figura: 1,
      dato: { valor: '72 %', texto: 'es el CSAT del ejemplo: 36 de 50 personas marcaron 4 o 5.' },
      nota: 'Pregunta por el momento que estás cambiando. Si solo puedes medir uno, empieza por este.',
    },
    {
      voz: 's4.0', titulo: 'Las quejas dicen **dónde duele**',
      ilustracion: dibujo('quejas-por-causa', 'Cuatro frascos con papeles: el rojo casi lleno, el amarillo a medias, el morado con pocos y el azul con dos.'),
      etiquetas: [e(12, 88, 'Esperas: 14', 'Más de la mitad. Aquí se empieza.', '', 2), e(37, 88, 'Pendientes: 5', '', '', 1), e(62, 88, 'Trato: 3', '', '', 3), e(86, 88, 'Cobros: 2', '', '', 4)],
      nota: 'Las 24 quejas de Marcela, agrupadas por causa y no por persona.',
    },
    {
      voz: 's4.1', titulo: 'Busca **la hora** del problema', fuentes: [4],
      imagen: foto('espera-por-mes'),
      dato: { valor: '9 a 11', texto: 'de la mañana: ahí se concentraba la espera en una farmacia de Arabia Saudita.' },
      puntos: ['Cruza las quejas con la hora y el día.', 'Cuenta cuántas respondiste a tiempo y cuántas volvieron.'],
      nota: 'Si bajan las quejas y también el CSAT, no celebres: la gente se cansó de avisar.',
    },
    {
      voz: 's5.0', titulo: 'Cuatro partes **y otra vuelta**', fuentes: [6],
      ilustracion: dibujo('ciclo-de-mejora', 'Un ciclo de cuatro flechas con un formato, unos engranajes, una lupa con barras y una medalla con un visto bueno.'),
      etiquetas: [e(30, 24, 'Planear', 'Una meta con número, un responsable y una fecha.', 'izq', 4), e(78, 28, 'Hacer', 'En pequeño: un turno, una semana.', '', 0), e(74, 74, 'Verificar', 'Compara con el dato de antes.', '', 1), e(26, 74, 'Actuar', 'Se queda, se ajusta o se descarta.', 'izq', 3)],
      frase: '«Bajar las esperas de más de quince minutos, de diez a cuatro por día, moviendo el descanso de caja».',
      nota: 'Menos de uno de cada cinco proyectos de salud documentó varios ciclos seguidos.',
    },
    { voz: 'resumen', titulo: 'Medir **para mejorar**', mapa: true, nota: 'Tu reto: pon un tablero con cuatro números y llénalo el mismo día de cada semana.' },
  ]),
];
