/**
 * Cómo abre y cierra cada video del curso de inglés (pedido por Karla Hernández).
 *
 * Abre: saludo + título en la voz de Megan + «Hoy aprenderás a…» + «¡Empecemos!».
 * Cierra: una actividad para los comentarios, un ejemplo en inglés y una
 * invitación a conversar con un compañero. Lo general rota para que dos clases
 * seguidas no suenen igual; lo propio de cada clase está en CLASES.
 *
 * Por clase: [qué aprende (sigue a «aprenderás a»), actividad, ejemplo en inglés].
 * Las actividades no piden datos reales de pacientes, de la empresa ni de contacto.
 */
const UNIDAD = ['uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
const SALUDOS = [
  '¡Hola! Te doy la bienvenida a la clase:',
  'Qué alegría verte de nuevo. Te doy la bienvenida a la clase:',
  'Te doy la bienvenida a una nueva clase. Se llama:',
  '¡Hola otra vez! Te doy la bienvenida a la clase de hoy:',
  'Gracias por volver. Te doy la bienvenida a la clase:',
  '¿Cómo vas? Te doy la bienvenida a la clase:',
  '¡Sigamos avanzando! Te doy la bienvenida a la clase:',
];
const APRENDES = ['Hoy aprenderás a', 'En esta clase aprenderás a', 'Hoy vas a aprender a'];
const EMPECEMOS = [
  '¡Empecemos!', '¿Todo listo? ¡Empecemos!', 'Busca tu cuaderno y… ¡empecemos!', '¡Vamos, empecemos!',
  'Prepara tu voz. ¡Empecemos!', 'Ponte los audífonos y… ¡empecemos!', '¡Manos a la obra! ¡Empecemos!', 'Respira, sonríe y… ¡empecemos!',
];
const TE_TOCA = [
  '¡Ahora te toca a ti!', 'Antes de irte, quiero leerte.', '¡Llegó tu turno!', 'Es hora de participar.', 'Cerremos conversando.',
  'Esta parte la haces tú.', 'Ahora, a practicar en comunidad.',
];
const CONVERSA = [
  'Después, lee a un compañero y respóndele en inglés.',
  'Luego, hazle una pregunta a alguien del curso.',
  'Cuando termines, saluda a un compañero y comenta su respuesta.',
  'Si alguien ya respondió, cuéntale en qué se parecen.',
  'No importa si te equivocas: aquí aprendemos entre todos.',
  'Después, ayuda a un compañero que tenga una duda.',
  'Léelo en voz alta antes de publicarlo y responde a otra persona.',
  'Elige la respuesta que más te guste y dile por qué.',
];
const DESPEDIDAS = ['See you in the next class!', 'Great work today!', 'Well done! See you soon!', "I can't wait to read your comments!", 'Good job! Keep practicing!'];

const CLASES = {
  1.1: ['presentarte en tu trabajo y a decir tu nombre, tu profesión y tu país', 'Preséntate con el grupo. Escribe en los comentarios tu nombre, tu profesión y de dónde eres, en inglés.', "Hi, I'm Laura. I'm a pharmacist. I'm from Colombia. Nice to meet you!"],
  1.2: ['deletrear tu nombre y a pedir que repitan cuando no entiendes', 'Escribe en los comentarios un apellido inventado, letra por letra, para que un compañero lo arme.', "My last name is G-O-M-E-Z. Can you repeat that, please?"],
  1.3: ['presentar a otra persona y a contar qué hace', 'Presenta en los comentarios a un colega con un nombre inventado. Di qué hace y en qué área trabaja.', 'This is my colleague, Andrés. He works in the lab.'],
  1.4: ['decir números y a confirmarlos cifra por cifra', 'Escribe en los comentarios un pedido inventado con una cantidad. Escríbela en palabras y luego cifra por cifra.', 'Fifteen boxes, please. One, five.'],
  1.5: ['recibir a una visita y a guiarla con cortesía', '¿Cómo recibirías a una visita en tu trabajo? Escribe tres frases de bienvenida en los comentarios.', 'Welcome to our lab. Please sign here. This way, please.'],
  1.6: ['recibir a tres visitas seguidas con todo lo de esta unidad', 'Vuelve a presentarte en los comentarios, ahora sin mirar. ¿Qué puedes decir hoy que no podías decir en la primera clase?', "Hi! I'm Laura, and this is my colleague. Welcome!"],
  2.1: ['decir a qué hora empiezas, almuerzas y terminas', 'Cuenta en los comentarios a qué hora empiezas y a qué hora terminas. Busca a alguien con tu mismo horario.', 'I start at seven and I finish at four fifteen.'],
  2.2: ['contar qué haces en la mañana y en la tarde', 'Escribe en los comentarios dos tareas de tu día: una de la mañana y una de la tarde.', 'I check my email in the morning. I write reports in the afternoon.'],
  2.3: ['decir con qué frecuencia haces algo', 'Cuenta en los comentarios algo que siempre haces en el trabajo y algo que nunca haces.', 'I always check the balance. I never work on Sunday.'],
  2.4: ['preguntar por los horarios y a responder que sí o que no', 'Escribe en los comentarios una pregunta sobre horarios y responde la de otra persona con una frase completa.', "Do you work on Saturdays? No, I don't."],
  2.5: ['contar qué hace cada persona de tu equipo', 'Presenta a tu equipo en los comentarios, con nombres inventados: cuántos son y qué hace una persona.', 'There are four of us. Marta checks the results.'],
  2.6: ['contar un día completo de trabajo, de la mañana a la noche', 'Cuenta tu día en los comentarios en tres frases. Un compañero debe adivinar en qué área trabajas.', 'I start at seven. I test samples. I finish at four.'],
  3.1: ['preguntar qué es una cosa y a nombrar los equipos', 'Mira a tu alrededor y escribe en los comentarios el nombre de tres objetos en inglés.', "This is a balance. These are test tubes. That's the fridge."],
  3.2: ['preguntar dónde está algo y a responder con precisión', 'Elige un objeto de tu escritorio y escribe en los comentarios dónde está.', "It's on the table, next to the window."],
  3.3: ['decir qué hay en un lugar y cuántas cosas hay', 'Describe en los comentarios el lugar donde estás ahora: qué hay y cuántas cosas ves.', 'There is a big table. There are two computers.'],
  3.4: ['preguntar si hay algo que necesitas', 'Escribe en los comentarios una pregunta que haría una visita en tu trabajo. Responde la de otra persona.', 'Excuse me, is there a printer here?'],
  3.5: ['guiar un recorrido y a dar indicaciones', 'Explica en los comentarios cómo llegar de la entrada a tu escritorio, en dos pasos.', "Go straight and turn left. It's on the right."],
  3.6: ['mostrar un lugar completo y a responder preguntas de una visita', 'Haz un recorrido corto en los comentarios: un lugar, qué hay allí y cómo se llega.', "Let's start here. This is the lab. There are two balances."],
  4.1: ['decir qué equipo de protección hay que usar', 'Escribe en los comentarios dos instrucciones para entrar a tu área de trabajo.', 'Wash your hands first. Put on your gloves, please.'],
  4.2: ['decir con amabilidad qué no se debe hacer', 'Inventa un aviso para tu lugar de trabajo y publícalo en los comentarios, en inglés.', "Please don't eat in the lab."],
  4.3: ['pedir permiso y a decir qué se puede y qué no', 'Cuenta en los comentarios una cosa que una visita puede hacer en tu trabajo y una que no.', "You can take notes. You can't take pictures."],
  4.4: ['pedir lo que te falta, con talla y cantidad', 'Haz en los comentarios un pedido de protección con cantidad y talla. Un compañero te responde.', 'I need a box of gloves, please. Size small.'],
  4.5: ['pedir ayuda y avisar de una emergencia en inglés', 'Averigua dónde está la salida de emergencia de tu trabajo y escríbelo en los comentarios, en inglés.', "The emergency exit is next to the elevator."],
  4.6: ['preparar a una visita para entrar de forma segura', 'Escribe en los comentarios tres reglas de ingreso: una que se debe cumplir, un permiso y una prohibición.', "Wear a mask. You can take notes. Don't touch the machines."],
  5.1: ['encontrar los datos de una etiqueta y a decir dónde están', 'Inventa una etiqueta y cuenta en los comentarios qué dato tiene y dónde está.', "The lot number is at the top. It says Lot B407."],
  5.2: ['decir fechas y a saber si un producto está vencido', 'Escribe en los comentarios una fecha de vencimiento inventada, con el mes en letras.', 'It expires on May 6.'],
  5.3: ['decir la concentración y el contenido de un producto', 'Inventa un producto y escribe en los comentarios su concentración y cuántas unidades trae.', 'Five hundred milligrams per tablet. Thirty tablets in the box.'],
  5.4: ['decir cómo se guarda un producto', 'Escribe en los comentarios una instrucción de almacenamiento que hayas visto en una etiqueta.', 'Store in a dry place. Do not freeze.'],
  5.5: ['comparar una etiqueta con un documento y a avisar si algo no coincide', 'Escribe en los comentarios dos datos inventados de un mismo producto. Un compañero dice si son iguales o distintos.', "The lot number is the same. The date is different."],
  5.6: ['revisar una etiqueta completa y a comunicar un error', 'Inventa una etiqueta con un error y publícala en los comentarios. ¿Quién lo encuentra primero?', "I think there's a mistake. Can you check it, please?"],
  6.1: ['saludar y a averiguar qué necesita una persona', 'Escribe en los comentarios cómo saludarías a un turista que entra a tu farmacia.', 'Hello! How can I help you?'],
  6.2: ['pedir la fórmula médica y a revisarla con cortesía', '¿Cómo le explicarías a un turista que necesita fórmula médica? Escríbelo en los comentarios.', 'I am sorry. You need a prescription for this medicine.'],
  6.3: ['hacer las preguntas de seguridad antes de entregar un medicamento', '¿Qué pregunta de seguridad harías primero, y por qué? Escribe la pregunta en inglés en los comentarios.', 'Do you have any allergies?'],
  6.4: ['decir un precio y a recibir el pago', 'Escribe en los comentarios un producto con un precio inventado, en letras. Un compañero pregunta cómo puede pagar.', "It's forty-five thousand pesos. Card or cash?"],
  6.5: ['decir que no tienes un producto y a recomendar que consulten al médico', 'Escribe en los comentarios una frase amable para decir que hoy no tienes un producto.', "I'm sorry, we don't have it today."],
  6.6: ['atender una mañana completa en la farmacia', 'Escribe en los comentarios una conversación corta: una pregunta del cliente y tu respuesta. Usa personajes inventados.', "I'm looking for sunscreen. Of course. Here you are."],
  7.1: ['leer en voz alta la cantidad que indica la fórmula', 'Inventa una etiqueta de práctica y escribe en los comentarios su instrucción, en inglés.', 'Take one tablet with water.'],
  7.2: ['decir cada cuánto y por cuántos días se toma un medicamento', 'Escribe en los comentarios una frecuencia inventada, en español. Un compañero la pasa al inglés.', 'Every eight hours, for seven days.'],
  7.3: ['explicar si un medicamento se toma antes o después de comer', '¿Qué haces antes del desayuno y qué haces después? Cuéntalo en los comentarios, en inglés.', 'I drink water before breakfast. I check my email after breakfast.'],
  7.4: ['explicar con palabras sencillas las advertencias de la etiqueta', 'Escribe en los comentarios una advertencia común de las etiquetas y dila con palabras fáciles.', "It can make you sleepy. Don't drive."],
  7.5: ['comprobar que la persona entendió, sin hacerla sentir mal', '¿Qué frase usarías para saber si una persona entendió? Escríbela en los comentarios, con tu toque personal.', 'I want to be sure I was clear. Can you tell me how you take it?'],
  7.6: ['explicar una etiqueta de práctica de principio a fin', 'Escribe en los comentarios la frase de esta unidad que más vas a usar y cuéntanos en qué momento.', 'Do you have any questions?'],
  8.1: ['decir qué estás haciendo en este momento', '¿Qué estás haciendo ahora mismo? Escríbelo en los comentarios y mira qué hacen los demás.', "I'm studying English. What are you doing?"],
  8.2: ['contar qué está pasando en la línea de producción', 'Escribe en los comentarios un reporte corto de una línea inventada: qué hace el equipo y cuántas cajas van.', 'We are packing tablets. Two hundred boxes are ready.'],
  8.3: ['avisar qué no está funcionando', 'Piensa en un aparato que te haya fallado y cuéntalo en los comentarios. Un compañero te hace una pregunta para ayudarte.', "The printer isn't working. Is it on?"],
  8.4: ['decir qué estás esperando y cuándo estará listo', '¿Qué estás esperando esta semana? Escríbelo en los comentarios y di para cuándo.', "I'm waiting for a package. It will be here tomorrow."],
  8.5: ['distinguir lo que haces siempre de lo que haces hoy', 'Escribe en los comentarios algo que haces todos los días y algo distinto que estás haciendo hoy.', "I usually work in the lab. Today I'm working at home."],
  8.6: ['dar un reporte completo de la mañana', 'Publica en los comentarios tu reporte de hoy, con datos inventados: qué funciona, qué no y qué esperas.', "The line is running. The printer isn't working. We're waiting for the labels."],
  9.1: ['avisar de un problema con un pedido', 'Inventa un problema con un pedido y avísalo en los comentarios. Un compañero pregunta qué pasó.', "There's a problem with the order. One box is wet."],
  9.2: ['describir un daño y a decir cuántas unidades tienen el problema', 'Describe en los comentarios un empaque dañado, real o inventado, sin nombrar la marca.', 'The box is damaged. Two bottles are broken.'],
  9.3: ['decir cómo estaba algo y cuándo fue', '¿Dónde estabas ayer a las ocho de la mañana? Cuéntalo en los comentarios, en inglés.', 'I was at work yesterday. It was a busy day.'],
  9.4: ['contar qué hiciste, paso por paso', 'Cuenta en los comentarios dos cosas que hiciste hoy, en orden.', 'First, I checked my email. Then I called Marta.'],
  9.5: ['acordar qué sigue y quién lo hace', 'Ofrece en los comentarios hacer una tarea y di a más tardar a qué hora. Un compañero dice si está de acuerdo.', "I can call the supplier. I'll do it by four."],
  9.6: ['reportar una entrega dañada de principio a fin', 'Cuenta en los comentarios un problema inventado en tres frases: qué pasó, qué hiciste y qué sigue.', "The box was open. We called the supplier. I'll send the pictures today."],
  '10.1': ['abrir y a cerrar un correo según quien lo lee', '¿Cómo empezarías un correo para alguien que no conoces? Escribe el saludo y el cierre en los comentarios.', 'Dear Ms. Carter, I hope you are well. Best regards, Laura.'],
  '10.2': ['enviar un documento por correo', 'Escribe en los comentarios la frase con la que enviarías un informe inventado.', 'Please find attached the report. This is the final version.'],
  '10.3': ['pedir algo por escrito, con cortesía y con una fecha', 'Pide algo en los comentarios, con una fecha. Un compañero te responde si puede.', 'Could you send me the certificate, please? I need it by Thursday.'],
  '10.4': ['llenar un formulario en inglés', 'Inventa un personaje y escribe en los comentarios su nombre, su apellido y su cargo, como en un formulario. No uses tus datos.', 'First name: Nina. Last name: Vargas. Job title: pharmacist.'],
  '10.5': ['responder un correo atrasado y a disculparte', 'Escribe en los comentarios una disculpa corta por un correo atrasado y da una fecha nueva.', 'I am sorry for the delay. You will have it by Monday.'],
  '10.6': ['responder una bandeja de entrada completa', 'Escribe en los comentarios un correo de tres frases para un compañero del curso. Responde el que te llegue.', 'Hi, Daniel. Thank you for your message. I will send the report by Friday.'],
  '11.1': ['proponer un día para una reunión', 'Invita a tus compañeros a estudiar en grupo y di qué día puedes. Escríbelo en los comentarios y responde a otra persona.', "Are you free on Monday? Tuesday is good for me."],
  '11.2': ['acordar la hora y el lugar de una cita', 'Escribe en los comentarios una cita inventada con hora y lugar. Un compañero la confirma.', 'How about ten thirty? Online or in person?'],
  '11.3': ['atender una llamada y a dejar un mensaje', 'Deja en los comentarios un mensaje como si llamaras a un compañero y no contestara. No escribas tu número.', 'Hi, this is Laura. Can you call me back, please?'],
  '11.4': ['cambiar o cancelar una cita con cortesía', 'Escribe en los comentarios un aviso para cambiar una cita. Da una razón corta y propón otro día.', "I'm sorry, I can't make it on Tuesday. How about Friday?"],
  '11.5': ['participar en una videollamada sin perderte', '¿Qué problema te pasa más en las videollamadas? Escríbelo en los comentarios, en inglés.', "I can't hear you. You are on mute."],
  '11.6': ['organizar y abrir una reunión completa', 'Invita en los comentarios a tus compañeros a una reunión inventada: el tema, el día y la hora.', 'Can we meet on Wednesday at nine? It is about the new label.'],
  '12.1': ['presentar la agenda del día', 'Escribe en los comentarios tu plan para mañana en dos frases.', "First, I'm going to visit the lab. Then I'm going to write a report."],
  '12.2': ['mostrar un registro y a decir quién lo firmó', 'Inventa un registro y cuenta en los comentarios quién lo firmó y cuándo.', 'Here it is. Marta signed it on May 12.'],
  '12.3': ['explicar un proceso en cuatro pasos', 'Explica en los comentarios cómo haces algo sencillo, como un café, en tres pasos.', 'First, I boil the water. Then I add the coffee. Finally, I drink it.'],
  '12.4': ['responder con honestidad cuando no sabes algo', '¿Qué palabra en inglés todavía no entiendes? Pregúntala en los comentarios y ayuda a otra persona con la suya.', "I'm sorry, I don't understand. What does «batch» mean?"],
  '12.5': ['recibir los hallazgos y a cerrar la visita', 'Inventa un hallazgo de auditoría y cuenta en los comentarios cómo lo va a corregir tu equipo.', "A signature is missing. We're going to review the record this week."],
  '12.6': ['recibir una auditoría completa, de la bienvenida a la despedida', 'Llegaste al final del curso. Preséntate otra vez en los comentarios y cuéntanos qué puedes hacer ahora en inglés.', "I'm a pharmacist. Now I can show a visitor our lab in English."],
};

const toma = (lista, n) => lista[n % lista.length];
const ULTIMA = 'Well done! It was a pleasure.';

/** La apertura y el cierre de una clase: unidad y clase, desde 1. */
export function aperturaDe(u, n) {
  const fila = CLASES[`${u}.${n}`];
  if (!fila) throw new Error(`Falta la apertura de la clase ${u}.${n}.`);
  const i = (u - 1) * 6 + n - 1;
  const [aprende, actividad, ejemplo] = fila;
  let saludo = toma(SALUDOS, i);
  if (n === 1) saludo = u === 1 ? '¡Hola! Te doy la bienvenida al curso y a tu primera clase:' : `¡Nueva unidad! Te doy la bienvenida a la unidad ${UNIDAD[u - 1]}. La primera clase se llama:`;
  if (n === 6) saludo = u === 12 ? 'Te doy la bienvenida a la última clase del curso:' : `Te doy la bienvenida al repaso de la unidad ${UNIDAD[u - 1]}:`;
  return {
    saludo,
    aprende: `${toma(APRENDES, i)} ${aprende}.`,
    empecemos: toma(EMPECEMOS, i),
    teToca: toma(TE_TOCA, i),
    actividad,
    ejemplo,
    conversa: toma(CONVERSA, i),
    despedida: u === 12 && n === 6 ? ULTIMA : toma(DESPEDIDAS, i),
  };
}
