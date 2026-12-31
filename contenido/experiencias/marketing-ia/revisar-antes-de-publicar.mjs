/**
 * Clase 7. Fuentes: Resolución 1896 de 2023 leída completa (artículos 3, 5 a 9, 14 a 18, 39 y
 * 41); Han 2026 (resumen y figura), Herrera-Peco 2026 (figura), guía de la OMS de 2024;
 * Resolución Invima 2024015321, artículo 6.
 *
 * Revisión real de Claude: claude/7.prompt.md y claude/7.respuesta.md. La pieza de la
 * influenciadora es inventada. El dos por uno no estaba en las reglas que se le dieron.
 */
import { HAN, HERRERAPECO, OMSLMM, RES15321, RES1896, revista } from './fuentes.mjs';

export default {
  titulo: 'Revisar antes de publicar: la Resolución 1896 con ayuda de inteligencia artificial',
  estiloCitas: 'vancouver',
  duracion: 35,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Marketing Farmacéutico con Inteligencia Artificial. Ya tienes las piezas. Hoy les buscas los problemas antes de que los encuentre otro. Claude hace la primera pasada, frase por frase. Después entran dos personas. Y al final queda escrito quién dijo que sí.' },
  objetivo: 'Al terminar, vas a poder revisar una pieza con tres miradas, separar lo que se detiene de lo que se corrige y dejar un registro que te proteja.',
  gancho: {
    titulo: 'La historia que casi sale',
    texto: 'Miércoles, cinco de la tarde. La influenciadora contratada manda su historia para aprobar «ya mismo». Dice: *«¡Chao gripa! Yo no salgo sin mi loratadina Caracolí. Es 100 % natural y no da sueño, por eso se la doy hasta a mi hijo de 5 años. Mi pediatra la recomienda. Si no la tomas, tu alergia puede volverse asma. ¡Pide 2 x 1 por WhatsApp a mi número!»*. Tiene 180.000 seguidores. **Léela otra vez y cuenta los problemas. Hay más de seis.**',
  },
  ilustraciones: [
    revista('doble-verificacion-de-un-texto-con-ia', 0,
      'Esquema con dos revisiones en paralelo, una de los hechos y otra de la persona. Se unen en un profesional responsable, que aprueba o devuelve.',
      'Una propuesta para revisar textos de salud hechos con IA. Una mirada, en azul, comprueba los datos y la seguridad. La otra, en verde, mira a la persona: si entiende, si le sirve, si sabe a quién acudir. Las dos llegan a alguien que responde con su nombre [1]. En esta clase le sumas una tercera: la norma.'),
    revista('marco-para-evaluar-respuestas-de-inteligencia-artificial', 3,
      'Marco con cajas de colores para evaluar una respuesta de IA: ciencia, seguridad, comunicación, transparencia y estabilidad.',
      'Otro marco para juzgar respuestas de una IA. En verde, si la ciencia está bien. En rojo, si puede hacer daño. En amarillo, si se entiende. La caja roja va aparte por una razón: una buena nota en claridad no compensa un consejo peligroso [4].'),
  ],
  activacion: [
    { pregunta: 'En tu empresa, ¿quién puede decir «esto no sale» y qué pasa cuando lo dice?', respuesta: 'Si nadie puede, o si todos se enojan, ahí está el primer riesgo. Ninguna herramienta lo resuelve.' },
    { pregunta: 'De la clase 6: ¿qué convierte una pieza educativa en publicidad?', respuesta: 'Nombrar el medicamento o aludir a él, incluso con un enlace.' },
  ],
  objetivos: [
    'Pedir una revisión frase por frase contra la ficha y la norma.',
    'Decidir qué se detiene, qué se corrige y qué se consulta.',
    'Reconocer lo que la inteligencia artificial no puede comprobar.',
    'Llenar un registro de aprobación con nombres y fechas.',
  ],
  conceptos: [
    { icono: 'Filter', termino: 'Primera pasada', definicion: 'La revisión que hace la IA para que las personas lleguen con los problemas ya marcados.' },
    { icono: 'Gavel', termino: 'Detener', definicion: 'La pieza no sale así. Contradice la ficha, incumple la norma o puede hacer daño.' },
    { icono: 'Stamp', termino: 'Número de identificación', definicion: 'El que acompaña a la publicidad informada al Invima y va dentro de la pieza.' },
    { icono: 'Signature', termino: 'Registro de aprobación', definicion: 'La hoja que dice qué versión se aprobó, quién lo hizo y cuándo.' },
  ],
  mapa: {
    centro: 'Tres miradas antes de publicar',
    ramas: [
      { titulo: 'La ficha', icono: 'FileCheck', nodos: ['Indicación', 'Dosis y edad', 'Advertencias'] },
      { titulo: 'La norma', icono: 'Gavel', nodos: ['Leyendas', 'Número', 'Canal oficial', 'Sin médicos ni miedo'] },
      { titulo: 'La persona', icono: 'Users', nodos: ['¿Entiende?', '¿Puede hacerse daño?', '¿Sabe a quién preguntar?'] },
      { titulo: 'El registro', icono: 'Signature', nodos: ['Versión', 'Quién', 'Cuándo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primera mirada: la ficha',
      parrafos: [
        'La norma empieza por aquí: la publicidad debe corresponder a lo aprobado en el registro sanitario [2]. La ficha dice **rinitis alérgica**, y la historia empieza con «¡Chao gripa!». Primera frase, primer problema.',
        'Sigue. «No da sueño». La ficha dice que puede producir somnolencia en algunas personas. «Se la doy a mi hijo de 5 años». La ficha dice mayores de 12. «Es 100 % natural». La ficha no lo dice en ninguna parte.',
        'El encargo a Claude fue preciso: «Compara **frase por frase**. Devuelve una tabla: frase, qué regla toca, qué dice la ficha con cita textual, gravedad y quién decide. **No la reescribas todavía**». Esa última línea importa. Si le pides corregir de una vez, te entrega un texto limpio y nunca te enteras de lo que estaba mal.',
        'Cada fila de la tabla termina con una de tres palabras. **Detener**, si contradice la ficha, incumple la norma o puede hacer daño. **Corregir**, si falta algo que ya sabes cómo poner. **Consultar**, si no tienes la información para decidir. Sin esas tres palabras todo parece igual de grave, y el equipo termina discutiendo una coma mientras se le pasa la edad del niño.',
      ],
    },
    {
      titulo: 'Segunda mirada: la norma',
      parrafos: [
        'La Resolución 1896 de 2023 tiene reglas que se vuelven preguntas. ¿Se apoya en un profesional de la salud? «Mi pediatra la recomienda»: sí, y no se puede. ¿Mete miedo? «Puede volverse asma»: también. ¿Están las cinco leyendas y el número de identificación? No están [2].',
        '¿Sale por un canal oficial? «A mi número» no lo es. Y hay algo que muchas marcas olvidan: el influenciador contratado **tiene la misma responsabilidad que el titular** del registro. La norma lo dice de forma expresa [2]. A la influenciadora también la estás cuidando.',
        'Queda el dos por uno. Claude lo marcó como «consultar» y explicó que no aparecía en las reglas que le dimos. Tenía razón: se nos olvidó. Las promociones tienen sus propios artículos, con tipos permitidos y comunicación previa al Invima [2]. Lo resolvió Saúl, con la norma abierta. Un dos por uno en un medicamento no se decide en una historia de Instagram: se consulta, se informa y se espera. Y mientras se espera, no se anuncia.',
        'Guarda esa lección. **La IA revisa contra lo que le das**. Si tu lista está incompleta, su revisión también.',
      ],
    },
    {
      titulo: 'Tercera mirada: la persona',
      parrafos: [
        'Puedes cumplir la norma y aun así confundir a alguien. La tercera mirada hace tres preguntas. ¿Lo entiende una persona cansada, al final del día? ¿Se puede hacer daño si lo toma al pie de la letra? ¿Sabe a quién preguntarle?',
        'Mira otra vez al niño de cinco años. No es solo una regla incumplida. Entre 180.000 seguidores, alguna mamá lo va a leer y va a partir una tableta. **Esa imagen detiene la pieza antes que cualquier artículo**.',
        'Para esta mirada sirve pedirle a alguien de afuera que lea en voz alta. No le expliques nada antes. Fíjate dónde se detiene, qué palabra cambia y qué pregunta hace. Una persona que duda en la tercera línea te está mostrando el sitio exacto del problema. Diez minutos con dos personas valen más que una reunión de una hora.',
        'Y hay un aviso que Claude puso arriba, antes de la tabla: la historia dice que un menor toma el producto por fuera de la edad aprobada. Eso va a farmacovigilancia. El laboratorio debe tener por dónde recibir cualquier problema relacionado con el uso de sus medicamentos [3].',
      ],
    },
    {
      titulo: 'Lo que la máquina no vio',
      parrafos: [
        'La parte más útil de la respuesta fue la última: «Qué no pude comprobar». No tenía el texto oficial de la norma. No sabía si el número ya se había tramitado. Y **solo vio el texto**: ni la imagen, ni el audio, ni las etiquetas, ni la cuenta donde iba a salir.',
        'En la imagen, la influenciadora salía con la caja y su hijo en brazos. Nadie se lo había contado a Claude.',
        'La Organización Mundial de la Salud llama la atención sobre esto: cuando la herramienta acierta mucho, dejamos de mirar [5]. Por eso el orden no se cambia. La IA marca. **Saúl y la doctora Ledesma deciden, y no solo sobre lo marcado: leen la pieza completa**.',
        'Una costumbre que ayuda: antes de abrir la revisión de la IA, escribe tú los tres problemas que ves. Si coinciden, bien. Si encontraste uno que ella no, ya sabes por qué sigues ahí.',
        'También ayuda repartir. Saúl no revisa el tono y la doctora Ledesma no revisa las leyendas. Cuando todos revisan todo, cada uno confía en que el otro ya lo vio. Con una mirada por persona, cada uno sabe qué se le puede escapar.',
      ],
    },
    {
      titulo: 'Que quede escrito',
      parrafos: [
        'La historia no salió. Yuliana llamó a la influenciadora esa misma tarde. No le mandó un regaño: le mandó la tabla. «Mira, no es capricho. Esto nos toca a las dos». Hicieron otra, educativa, sobre los diez días y la picazón, sin producto y publicada en la cuenta oficial.',
        'La nueva pasó por las tres miradas y quedó en el **registro**: nombre de la pieza, versión, qué se usó para hacerla, quién revisó cada parte, decisión y fecha. También el número de identificación, cuando la pieza es publicidad.',
        '¿Para qué tanto? Para el día en que alguien pregunte «¿quién aprobó esto?». Y porque las cosas cambian. Si se modifica el registro sanitario del producto, la publicidad hecha con el anterior pierde vigencia [2]. Con la lista a la mano, sabes en un minuto qué piezas retirar.',
        'Saúl tiene una regla que pegó en la nevera de la oficina: **«Si no está en el registro, no está aprobado. Aunque te lo hayan dicho en el ascensor»**.',
      ],
    },
    {
      titulo: 'Cinco consejos para revisar mejor',
      parrafos: [
        '**Uno: revisa en una conversación nueva.** La que escribió la pieza ya tiene cariño por ella. Abre otra, dentro del mismo proyecto, y pega solo el texto. Llega sin la historia y suele encontrar más problemas.',
        '**Dos: dale un papel con interés contrario.** «Eres de la competencia y quieres que nos sancionen. ¿Qué frase denuncias primero?». Es incómodo y funciona.',
        '**Tres: pídele que lea como el que no sabe.** «Haz de una persona de setenta años que cuida a su nieto. ¿Qué podrías entender mal?». Así aparece la mamá que parte la tableta.',
        '**Cuatro: muéstrale la imagen.** Puedes subir la pieza terminada y no solo el texto. «¿Qué da a entender esta imagen, aunque el texto no lo diga?». Le habríamos preguntado eso por la foto del niño. Pide permiso antes de subir la foto de una persona.',
        '**Cinco: convierte cada error en regla.** Al cerrar una revisión escribe una línea nueva en tu lista: qué pasó, qué regla faltaba y desde cuándo. Saúl empezó con ocho. Un año después tenía diecinueve, y cada una le recordaba una tarde.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'La historia, frase por frase',
      alt: 'Ocho frases de la historia de la influenciadora con su problema y la decisión: seis se detienen y dos se consultan o corrigen.',
      columnas: ['Frase', 'Problema', 'Decisión'],
      filas: [
        ['«¡Chao gripa!»', 'La ficha habla de rinitis alérgica', '**Detener**'],
        ['«Yo no salgo sin mi loratadina»', 'Sugiere tomarla siempre', 'Consultar'],
        ['«100 % natural»', 'No está en la ficha', '**Detener**'],
        ['«No da sueño»', 'La ficha advierte somnolencia', '**Detener**'],
        ['«A mi hijo de 5 años»', 'Aprobada desde los 12', '**Detener** y avisar a farmacovigilancia'],
        ['«Mi pediatra la recomienda»', 'Recomendación de un profesional de la salud', '**Detener**'],
        ['«Puede volverse asma»', 'Genera miedo y no está en la ficha', '**Detener**'],
        ['«2 x 1 por WhatsApp a mi número»', 'Canal no oficial y promoción sin trámite', 'Detener el número; consultar el 2 x 1'],
      ],
      nota: 'Pieza inventada. Tabla resumida de la revisión real de Claude, del 31 de diciembre de 2026. Faltaban además las cinco leyendas y el número de identificación.',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'Quién mira qué',
      alt: 'La IA hace la primera pasada; regulatorio mira la norma; el área médica, la salud y la persona; mercadeo corrige y vuelve a enviar.',
      origen: 'Pieza terminada, con su ficha y su canal',
      nodos: [
        { icono: 'Cpu', titulo: 'Claude', efecto: 'Primera pasada', texto: 'Tabla frase por frase. Dice qué no pudo comprobar.', tono: 'neutro' },
        { icono: 'Gavel', titulo: 'Asuntos regulatorios', efecto: 'Ficha y norma', texto: 'Leyendas, número, canal, promoción. Decide.', tono: 'alerta' },
        { icono: 'UserCheck', titulo: 'Área médica', efecto: 'Salud y persona', texto: 'Daño posible, edad, claridad. Decide.', tono: 'alerta' },
        { icono: 'RefreshCw', titulo: 'Marketing', efecto: 'Corrige', texto: 'Cambia y vuelve a enviar la pieza completa.', tono: 'bien' },
      ],
      resultado: 'Dos firmas, una versión y una fecha en el registro.',
      nota: 'Los nombres de las áreas cambian según la empresa. Las dos firmas humanas, no.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'El registro de aprobación',
      alt: 'Registro con tres piezas: la historia original detenida, la historia educativa aprobada y el cartel en espera del número de identificación.',
      columnas: ['Pieza y versión', 'Se hizo con', 'Regulatorio', 'Médica', 'Estado'],
      filas: [
        ['Historia influenciadora, v1', 'Texto de ella', 'Saúl, 14 ene', 'Ledesma, 14 ene', '**Detenida**'],
        ['Historia educativa, v3', 'Claude y edición', 'Saúl, 15 ene', 'Ledesma, 15 ene', '**Aprobada**'],
        ['Cartel de mostrador, v4', 'Claude y edición', 'Saúl, 15 ene', 'Ledesma, 15 ene', 'Espera número de identificación'],
      ],
      nota: 'Ejemplo inventado. La plantilla está en el Excel de esta clase.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Un «todo bien» de la IA no aprueba nada',
      texto: 'Pregunta siempre: **«¿Qué no pudiste comprobar?»**. Si la respuesta es «nada», falta contexto. No vio la imagen, ni la cuenta, ni el trámite.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Claude no marcó como falta el dos por uno. ¿Qué pasó?',
      opciones: [
        { texto: 'Se equivocó: debió saberlo.', correcta: false, retro: 'Hizo algo mejor que adivinar: dijo que esa regla no estaba en la lista y mandó consultar.' },
        { texto: 'La regla no estaba en lo que le dimos.', correcta: true, retro: 'Eso es. Agrega la regla de promociones a tu lista de revisión y guarda la nueva versión.' },
        { texto: 'Las promociones están permitidas siempre.', correcta: false, retro: 'Tienen condiciones: solo venta libre, ciertos tipos y comunicación previa al Invima.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'La revisión de la IA salió limpia. ¿Qué sigue?',
      opciones: [
        { texto: 'Publicar: para eso se revisó.', correcta: false, retro: 'Fue la primera pasada. Faltan las dos personas y lo que la herramienta no vio.' },
        { texto: 'Que regulatorio y médica lean la pieza completa.', correcta: true, retro: 'Así es. Con la imagen, el canal y el texto. No solo lo marcado.' },
        { texto: 'Pedirle que revise otra vez, por si acaso.', correcta: false, retro: 'Puede ayudar, y sigue viendo lo mismo que antes. La imagen no se la has mostrado.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Pon a prueba tu ojo regulatorio', texto: 'Cada pregunta es una decisión como las de Saúl. Hazlo antes de tu próxima revisión.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
    { titulo: 'Repasa qué se reporta', texto: 'Un niño por fuera de la edad aprobada, un error, una reacción. Practica cuándo avisar.', boton: 'Practicar farmacovigilancia', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'El correo que parecía inocente',
    enunciado: 'Llega este correo para droguerías: «Aliado: la loratadina que tus clientes prefieren. La #1 de Colombia. Sin receta y sin efectos secundarios. Pide 12 y te llevas una licuadora». ¿Cómo lo revisas?',
    pasos: [
      { titulo: 'Primero tus tres problemas', accion: 'Escribes: «la número uno», «sin efectos secundarios» y la licuadora.', porque: 'Si miras antes la respuesta de la IA, dejas de buscar.' },
      { titulo: 'La ficha', accion: '«Sin efectos secundarios» contradice la advertencia de somnolencia. Se detiene.', porque: 'Es la frase que puede hacerle daño a alguien.' },
      { titulo: 'La norma', accion: 'La licuadora es un incentivo en especie. Se detiene.', porque: 'La Resolución 1896 no permite incentivos en dinero o en especie al consumidor ni al dependiente.' },
      { titulo: 'La prueba', accion: '«La #1» y «prefieren»: ¿según qué estudio? Sin soporte, salen.', porque: 'La publicidad debe ser veraz. Si alguien pregunta, tienes que poder mostrar el dato.' },
      { titulo: 'Lo que falta', accion: 'Leyendas y número de identificación.', porque: 'Que vaya a droguerías no quita la obligación de preguntarlo. Lo decide regulatorio.' },
    ],
    conclusion: 'Del correo quedaron cuatro palabras. A veces revisar es eso: descubrir que no había mensaje, solo adornos.',
  },
  practica: {
    titulo: 'Revisa este cartel', objetivo: [1, 2],
    enunciado: 'Cartel para una droguería: «¿Alergia? ¡Olvídala para siempre! Loratadina, segura en el embarazo. Consulta a nuestro farmaceuta. Es un medicamento. Si los síntomas persisten, consultar al médico». Usa la ficha del caso.',
    preguntas: [
      '¿Qué frases se detienen y por qué?',
      '¿Qué leyendas faltan?',
      'Escribe el encargo para pedir la primera pasada.',
    ],
    pistas: [
      'Busca una promesa y una población especial.',
      'Son cinco. Cuenta las que están.',
      'Frase por frase, cita textual, gravedad, quién decide y qué no pudo comprobar.',
    ],
    solucion: [
      '**«Olvídala para siempre»** promete una cura. La ficha habla de alivio de los síntomas. Se detiene.',
      '**«Segura en el embarazo»** contradice la ficha, que pide consultar al médico. Se detiene ya: puede hacer daño.',
      '**Faltan tres leyendas:** «No exceder su consumo», «Registro sanitario No.» y «Leer indicaciones y contraindicaciones en la etiqueta». También el número de identificación.',
      '**Un encargo posible:** «Revisa este cartel frase por frase contra la ficha y las leyendas del proyecto. Tabla: frase, regla, cita textual de la ficha, detener, corregir o consultar, y quién decide. No lo reescribas. Al final, dime qué no pudiste comprobar».',
      '«Consulta a nuestro farmaceuta» parece inofensiva. Déjala en consultar: invitar a preguntar está bien, y regulatorio debe confirmar que no se lea como recomendación.',
    ],
  },
  caso: {
    titulo: 'Quince minutos para decidir', objetivo: [2, 4],
    contexto: 'Viernes, 5:45 de la tarde. La gerente comercial escribe: «La pauta arranca a las 6. Ya la revisó Claude y dijo que está bien. Saúl está en un vuelo hasta mañana. ¿La subo?». Es una pieza que nombra el producto.',
    pregunta: '¿Qué contestas?',
    opciones: [
      { texto: 'Sí: la revisión ya se hizo.', correcta: false, retro: 'Se hizo la primera pasada. Falta quien decide y responde.' },
      { texto: 'Sí, y Saúl la mira mañana.', correcta: false, retro: 'Doce horas publicada son miles de personas. Lo que se vio no se devuelve.' },
      { texto: 'No: se mueve la pauta y Saúl la revisa mañana.', correcta: true, retro: 'Cambiar la fecha de una pauta se arregla en minutos. Y desde ahora, que haya una segunda persona autorizada cuando Saúl viaje.' },
      { texto: 'Sí, si ella se hace responsable por escrito.', correcta: false, retro: 'Un correo no corrige una pieza. Ante la norma responden la empresa y quienes participaron.' },
    ],
  },
  errores: [
    { error: 'Pedir «revisa y corrige» en un solo mensaje.', correccion: 'Primero la tabla de problemas. La corrección, después de que decidan las personas.' },
    { error: 'Darle a la IA una lista de reglas incompleta.', correccion: 'Úsala como lista viva. Cada olvido se agrega, con fecha.' },
    { error: 'Revisar el texto y olvidar la imagen y el canal.', correccion: 'Se aprueba la pieza completa: lo que se lee, lo que se ve, lo que se oye y dónde sale.' },
    { error: 'Corregir después de la firma.', correccion: 'Si cambia una palabra, es otra versión. Vuelve a pasar.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué se pide «no la reescribas todavía»?', respuesta: 'Porque si la corrige de una vez, no ves qué estaba mal ni quién debe decidirlo.' },
    { objetivo: 2, pregunta: '¿Qué frase de la historia detuvo la pieza antes que cualquier artículo?', respuesta: 'La del niño de cinco años. Alguien podría imitarla.' },
    { objetivo: 3, pregunta: '¿Qué no vio Claude en la historia?', respuesta: 'La imagen, el audio, la cuenta donde saldría y si el trámite estaba hecho.' },
    { objetivo: 4, pregunta: '¿Qué lleva el registro de aprobación?', respuesta: 'Pieza, versión, con qué se hizo, quién revisó, decisión y fecha.' },
    { objetivo: 2, pregunta: '¿Quién responde por lo que dice un influenciador contratado?', respuesta: 'Tiene la misma responsabilidad que el titular del registro. Responden los dos.' },
  ],
  resumen: [
    'Tres miradas: **la ficha, la norma y la persona**.',
    'Pide la revisión **frase por frase**, con cita textual y sin reescribir.',
    'La IA revisa **contra lo que le das**. Una lista incompleta deja huecos.',
    'Pregunta siempre **qué no pudo comprobar**.',
    'Dos firmas, una versión y una fecha. **Sin registro, no está aprobado.**',
  ],
  referencias: [HAN, RES1896, RES15321, HERRERAPECO, OMSLMM],
  keywords: ['Resolución 1896 de 2023', 'revisión de publicidad de medicamentos', 'influenciadores y medicamentos Colombia', 'aprobación de material promocional', 'Invima publicidad venta libre', 'revisar textos con inteligencia artificial'],
};
