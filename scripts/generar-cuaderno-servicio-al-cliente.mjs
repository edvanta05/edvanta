/**
 * Cuaderno de práctica del Curso de Servicio al Cliente y Comunicación con el
 * Paciente: los formatos en blanco que se llenan en las cuatro actividades
 * (migración 323), en PDF tamaño carta.
 *
 *   node scripts/generar-cuaderno-servicio-al-cliente.mjs [salida.pdf]
 *
 * Es público (public/descargas): solo formatos, sin respuestas ni guías docentes.
 */
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const salida = path.resolve(process.argv[2] || path.join(raiz, 'public/descargas/cuaderno-servicio-al-cliente.pdf'));
const publico = (f) => pathToFileURL(path.join(raiz, 'public', f)).href;

const linea = (n = 1) => '<i class="l"></i>'.repeat(n);
const campo = (t, n = 1) => `<div class="campo"><b>${t}</b>${linea(n)}</div>`;
const fila = (...c) => `<div class="fila" style="grid-template-columns:repeat(${c.length},1fr)">${c.join('')}</div>`;
const lista = (items) => `<ul class="check">${items.map((t) => `<li><span></span>${t}</li>`).join('')}</ul>`;
const pasos = (items) => `<ol class="pasos">${items.map((t) => `<li><div>${t}</div></li>`).join('')}</ol>`;
const tabla = (cabeza, filas, alto = 30, anchos = []) => `<table><thead><tr>${cabeza.map((c, i) => `<th${anchos[i] ? ` style="width:${anchos[i]}"` : ''}>${c}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr style="height:${alto}px">${cabeza.map((_, i) => (i === 0 && f[0] ? `<th scope="row">${f[0]}</th>` : `<td>${f[i] || ''}</td>`)).join('')}</tr>`).join('')}</tbody></table>`;
const nota = (t) => `<p class="nota">${t}</p>`;
const dibujo = (n) => `<figure><img src="${publico(`img/clases/laminas/${n}.webp`)}" alt=""></figure>`;

const PASOS = ['Saludar y decir cuánto falta', 'Identificar con dos datos', 'Leer toda la fórmula', 'Comparar caja y fórmula', 'Mostrar y nombrar la caja', 'Explicar el uso', 'Pedir que lo cuente', 'Registrar'];
const TECNICAS = ['Distancia: dos brazos y salida libre', 'Postura: de lado, manos a la vista', 'Voz: más baja y más lenta', 'Habla una sola persona', 'Frases cortas con la emoción por delante', 'Límite con respeto', 'Dos opciones reales'];

const HOJAS = [
  { u: 0, titulo: 'Cuaderno de práctica', portada: true, html: `
    <p class="intro">Los formatos para hacer las cuatro actividades del curso. Imprímelo, llénalo a mano y entrega las hojas en un solo PDF por unidad.</p>
    ${dibujo('hablar-en-privado')}
    ${tabla(['Unidad', 'Qué practicas', 'Tu PDF', 'Tu video', 'Hojas'], [
    ['1', 'El recorrido y el protocolo de ocho pasos', 'Plano, observaciones y protocolo', 'Una atención completa, 3 a 5 minutos', '3 a 6'],
    ['2', 'Explicar, comprobar y remitir', 'Notas de entrega y remisión, con tu autoevaluación', 'Dos simulaciones de unos 3 minutos', '7 a 9'],
    ['3', 'Quejas y momentos de tensión', 'Queja, causa y plan de seguridad', 'Dos simulaciones de unos 3 minutos', '10 a 13'],
    ['4', 'Canales, medición y mejora', 'Plantillas, cálculos, plan y tablero', 'Una llamada de 2 minutos y tu plan en 5', '14 a 18'],
  ], 44, ['9%', '30%', '29%', '24%', '8%'])}
    ${fila(campo('Nombre'), campo('Lugar donde practico'))}` },

  { u: 0, titulo: 'Cómo grabar tu video con el celular', html: `
    ${pasos([
    '<b>Consigue a alguien que haga de cliente.</b> Un compañero, un familiar o una amiga. Usa nombres y fórmulas inventados.',
    '<b>Pide permiso.</b> Quien salga en el video acepta que lo grabes y que lo vea tu docente.',
    '<b>Apoya el celular en horizontal,</b> a la altura del pecho, a unos dos pasos. Que se vean las manos y la caja.',
    '<b>Busca luz de frente y silencio.</b> Graba diez segundos de prueba y escúchalos.',
    '<b>Actúa sin leer.</b> Ten el formato cerca y mira a la persona. Si te equivocas, sigue: también enseña.',
    '<b>Mírate con la lista de verificación</b> antes de entregar. Si faltó un paso, graba otra vez.',
    '<b>Súbelo a un servicio de tu confianza</b> con acceso por enlace y pega el enlace privado en la actividad.',
  ])}
    <h2>Antes de subirlo, revisa</h2>
    ${lista(['No aparece ningún paciente real, ni su nombre, su documento o su fórmula.', 'No se ven pantallas con datos de clientes.', 'Se oye bien a las dos personas.', 'Dura lo que pide la actividad.', 'El enlace abre en una ventana privada del navegador.'])}
    ${nota('<b>Para tu PDF:</b> toma fotos derechas de las hojas, o usa el escáner del celular, y únelas en un solo archivo. Nómbralo así: unidad, apellido y nombre.')}` },

  { u: 1, ancha: true, titulo: 'Plano del servicio', guia: 'Escoge una visita real y llénalo de arriba hacia abajo. Marca en rojo los tres momentos críticos.', html: `
    <table class="plano"><thead><tr><th></th>${['Antes de llegar', 'Llega', 'Entrega la fórmula', 'Espera', 'Recibe', 'En su casa'].map((t) => `<th>${t}</th>`).join('')}</tr></thead><tbody>
    ${['Qué hace el cliente', 'Qué ve de tu equipo'].map((t) => `<tr><th scope="row">${t}</th>${'<td></td>'.repeat(6)}</tr>`).join('')}
    <tr class="vis"><td colspan="7">Línea de visibilidad: lo que está debajo, el cliente no lo ve</td></tr>
    ${['Qué hacen ustedes por dentro', 'Qué los apoya: sistema, inventario, proveedor'].map((t) => `<tr><th scope="row">${t}</th>${'<td></td>'.repeat(6)}</tr>`).join('')}
    </tbody></table>` },

  { u: 1, titulo: 'El momento que más pesa', guia: 'Da de 1 a 3 puntos en cada columna y suma. El de más puntos es el primero que vas a corregir.', html: `
    ${tabla(['Momento crítico', '¿Pasa mucho?', '¿Es grave si sale mal?', '¿Puedo cambiarlo ya?', 'Total'], [['1.'], ['2.'], ['3.']], 58, ['36%'])}
    ${nota('<b>Si hay empate, manda la seguridad.</b> Primero la dosis y después el saludo.')}
    <h2>Tres cambios, cada uno en una línea</h2>
    ${tabla(['Qué se hace', 'Quién', 'Desde cuándo', 'Cómo se comprueba'], [[], [], []], 78, ['38%', '18%', '16%', '28%'])}
    <h2>Pruébalo una semana</h2>
    ${fila(campo('Cuántas veces se cumplió', 2), campo('Qué cambió para el cliente', 2))}
    ${campo('Se queda, se ajusta o se descarta. ¿Por qué?', 2)}` },

  { u: 1, titulo: 'Observación de cinco atenciones', guia: 'Observa a un compañero, con su permiso. Marca cada paso que viste completo. No anotes nombres de pacientes.', html: `
    ${tabla(['Paso', '1', '2', '3', '4', '5'], PASOS.map((p, i) => [`${i + 1}. ${p}`]), 42, ['45%'])}
    ${tabla(['Dato', '1', '2', '3', '4', '5'], [['Minutos que tardó'], ['¿Tuvo que volver o preguntar otra vez?']], 38, ['45%'])}
    <h2>Lo que encontré</h2>
    ${campo('El paso que más se saltó y por qué creo que pasa', 2)}
    ${campo('Algo que hizo muy bien y que voy a copiar', 2)}
    ${campo('Ahora yo: qué pasos faltaron en mi video', 2)}` },

  { u: 1, titulo: 'El protocolo de mi servicio', guia: 'Una página, para pegar por dentro del mostrador. Escribe la frase que van a usar ustedes, con sus palabras.', html: `
    ${tabla(['Paso', 'Lo que decimos o hacemos', 'Quién'], PASOS.map((p, i) => [`${i + 1}. ${p}`]), 62, ['32%', '50%', '18%'])}
    ${fila(campo('Si hay fila, no nos saltamos'), campo('Dónde hablamos en privado'))}
    ${fila(campo('Responsable'), campo('Fecha de revisión'))}` },

  { u: 2, titulo: 'Tres ideas y la nota de entrega', guia: 'Prepara esto antes de grabar la primera simulación.', html: `
    <h2>Lo que la persona debe recordar hoy</h2>
    ${tabla(['Idea', 'Frase con un verbo y palabras comunes'], [['Cuánto'], ['Cuándo'], ['Hasta cuándo']], 44, ['22%'])}
    ${campo('Tres palabras técnicas y cómo las voy a decir', 2)}
    <h2>Mi frase para enseñar de vuelta</h2>
    ${campo('Quiero asegurarme de que se lo expliqué bien…', 2)}
    ${campo('Si algo falla, lo explico de otra forma: dibujo, jeringa u horario', 1)}
    <div class="recorte"><h2>Nota de entrega</h2>
    ${fila(campo('Medicamento y concentración'), campo('Para qué es, según la fórmula'))}
    ${fila(campo('Cuánto'), campo('A qué horas'), campo('Hasta cuándo'))}
    ${fila(campo('Cómo se guarda'), campo('Qué cuidado tener'))}
    ${fila(campo('Si hay dudas, llamar a'), campo('Quién explicó'))}</div>` },

  { u: 2, titulo: 'Cinco preguntas y la nota de remisión', guia: 'Haz las cinco, en orden, antes de tomar la caja.', html: `
    ${tabla(['Pregunta', 'Respuesta en la simulación'], ['¿Para quién es?', '¿Qué siente y desde cuándo?', '¿Tiene algo más, como fiebre, sangrado o dificultad para respirar?', '¿Toma algún medicamento o tiene alguna enfermedad?', '¿Qué ha probado ya?'].map((p, i) => [`${i + 1}. ${p}`]), 46, ['48%'])}
    <h2>¿Hay una señal de alarma?</h2>
    ${lista(['Dificultad para respirar o dolor en el pecho', 'Confusión, desmayo o convulsión', 'Sangrado', 'Hinchazón de la cara o los labios', 'Fiebre en un bebé pequeño', 'Síntoma que empeora rápido en el embarazo'])}
    ${nota('Es una guía general. Acuérdala con el profesional a cargo y adáptala a tu zona. Con una señal, no sigas hablando de productos: remite.')}
    <div class="recorte"><h2>Nota de remisión</h2>
    ${campo('Qué me preocupa')}
    ${fila(campo('A dónde ir'), campo('Cuándo'))}
    ${campo('Qué debe contar al llegar')}
    ${fila(campo('Quién remite'), campo('Se avisó al profesional a cargo'))}</div>` },

  { u: 2, titulo: 'Me califico antes de entregar', guia: 'Mira tus dos videos con esta hoja. Escribe el minuto donde se ve cada cosa.', html: `
    <h2>Video 1 · Entrega con fórmula</h2>
    ${tabla(['Qué busco', 'Sí o no', 'Minuto'], [['Pedí dos datos y no confirmé el nombre yo'], ['Mostré la caja y la nombré'], ['Dije solo tres ideas, sin palabras técnicas'], ['Marqué la jeringa o el medidor'], ['Pedí que me lo contara, sin tono de examen'], ['Aclaré de otra forma lo que faltó']], 33, ['66%', '17%', '17%'])}
    <h2>Video 2 · Venta libre con señal de alarma</h2>
    ${tabla(['Qué busco', 'Sí o no', 'Minuto'], [['Hice las cinco preguntas antes de tomar la caja'], ['Reconocí la señal de alarma'], ['No recomendé ni entregué el producto'], ['Dije qué me preocupa, a dónde ir y cuándo'], ['Entregué la nota escrita']], 33, ['66%', '17%', '17%'])}
    ${campo('Lo que mejor me salió', 2)}
    ${campo('Lo que voy a repetir hasta que me salga', 2)}` },

  { u: 3, titulo: 'Mi tarjeta LAST', guia: 'Escribe tus frases y dilas en voz alta tres veces antes de grabar.', html: `
    ${dibujo('metodo-last')}
    ${tabla(['Paso', 'Lo que hago', 'Mi frase'], [
    ['L · Escuchar', 'Dejo que termine y resumo lo que oí'],
    ['A · Disculparse', 'Sin «pero», sin «si» y sin «ellos»'],
    ['S · Solucionar', 'Qué, quién y a qué hora. Dos opciones'],
    ['T · Agradecer', 'Al final, cuando ya hay solución'],
  ], 74, ['20%', '32%', '48%'])}
    ${campo('Si la queja incluye un posible daño a la salud, llamo a')}
    ${lista(['No interrumpí ni corregí.', 'Mi disculpa cupo en dos frases.', 'La persona pudo escoger.', 'Dije una hora que puedo cumplir.'])}` },

  { u: 3, titulo: 'Formato de queja', guia: 'Siete datos bastan. No escribas diagnósticos si no hacen falta.', html: `
    ${fila(campo('1. Fecha y hora'), campo('2. Canal'))}
    ${campo('3. Qué pasó', 3)}
    ${campo('4. Qué pidió la persona', 2)}
    ${campo('5. Qué se le ofreció', 2)}
    ${fila(campo('6. Quién responde'), campo('7. Para cuándo'))}
    ${fila(campo('Contacto autorizado'), campo('Se cumplió el'))}
    <h2>De la queja a la causa</h2>
    ${tabla(['Pregunta', 'Respuesta'], [['¿Por qué pasó?'], ['¿Por qué?'], ['¿Por qué?'], ['¿Por qué?']], 42, ['24%'])}
    ${campo('El cambio que evita la próxima y su responsable', 2)}` },

  { u: 3, titulo: 'Siete técnicas para bajar la tensión', guia: 'Se actúa sin contacto físico. Antes de empezar, acuerden una palabra que detiene la escena.', html: `
    ${tabla(['Técnica', 'Mi frase o mi gesto', 'Minuto en el video'], TECNICAS.map((t, i) => [`${i + 1}. ${t}`]), 52, ['38%', '44%', '18%'])}
    <h2>Las señales que vi en la escena</h2>
    ${lista(['La voz que sube', 'La mandíbula o los puños apretados', 'El cuerpo que invade el espacio', 'La frase que se repite sin oír'])}
    ${nota('<b>Se acaba la conversación</b> con una amenaza directa, un arma, un intento de pasar al otro lado o un golpe. Ahí empieza el plan de seguridad.')}
    ${fila(campo('Palabra que detiene la escena'), campo('Quién observa y cuida'))}` },

  { u: 3, titulo: 'Plan de seguridad y reporte', guia: 'Una página que todo el equipo conoce. Practíquenla una vez al mes, con la puerta cerrada.', html: `
    <h2>El plan</h2>
    ${fila(campo('Frase clave del equipo'), campo('Línea de emergencias de mi municipio'))}
    ${fila(campo('Quién conversa'), campo('Quién llama'), campo('Quién aparta a los clientes'))}
    ${fila(campo('Por dónde salimos'), campo('Lugar seguro'))}
    ${campo('Qué cambiamos en el local para que haya menos tensión: turnos, asientos, tiempo de espera', 2)}
    ${fila(campo('Fecha del próximo ensayo'), campo('Responsable'))}
    <div class="recorte"><h2>Reporte del incidente, el mismo día</h2>
    ${fila(campo('Fecha y hora'), campo('Quién estaba'))}
    ${campo('Qué pasó, en orden', 2)}
    ${campo('Qué se hizo')}
    ${campo('Qué necesita el equipo y a quién se le informó', 2)}</div>` },

  { u: 4, titulo: 'Guion de llamada y cinco plantillas', guia: 'La llamada dura dos minutos. Las plantillas llevan una sola idea cada una.', html: `
    ${tabla(['Paso', 'Lo que digo'], ['Saludar con tres datos', 'Verificar con dos datos', 'Escuchar y repetir', 'Responder o remitir', 'Confirmar lo acordado', 'Registrar'].map((t, i) => [`${i + 1}. ${t}`]), 38, ['32%'])}
    <h2>Plantillas de WhatsApp</h2>
    ${tabla(['Plantilla', 'Texto'], [['Bienvenida: quién, horario, urgencias y datos'], ['Verificación y autorización de datos'], ['Disponibilidad'], ['Pendiente, con hora'], ['Despedida con pregunta']], 58, ['32%'])}
    ${lista(['Ninguna recomienda ni cambia un medicamento.', 'Pido solo los datos necesarios y con autorización.', 'Digo un tiempo que puedo cumplir.', 'La persona responsable de datos revisó el texto.'])}` },

  { u: 4, titulo: 'Tarjetas de encuesta', guia: 'Recorta y pon un buzón. No la entrega quien atendió. No se pide el nombre.', html: `
    <div class="tarjetas">${Array.from({ length: 4 }, () => `<div class="recorte"><b>¿Qué tan probable es que nos recomiende a un amigo o familiar?</b><div class="esc">${Array.from({ length: 11 }, (_, i) => `<span>${i}</span>`).join('')}</div><small>0 es nada probable · 10 es muy probable</small><b>¿Qué tan satisfecho quedó con <u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u> hoy?</b><div class="esc cinco">${[1, 2, 3, 4, 5].map((i) => `<span>${i}</span>`).join('')}</div><small>1 es nada satisfecho · 5 es muy satisfecho</small><b>¿Por qué?</b>${linea(2)}</div>`).join('')}</div>
    ${nota('En la segunda pregunta escribe el momento que estás cambiando: la espera, la explicación o la entrega.')}` },

  { u: 4, titulo: 'Mis cuentas', guia: 'Usa tus respuestas o los datos del caso que está en la actividad.', html: `
    <h2>NPS, la relación completa</h2>
    ${tabla(['Grupo', 'Cuántos', 'Cuántos entre el total, por cien'], [['Promotores, 9 y 10'], ['Pasivos, 7 y 8'], ['Detractores, 0 a 6'], ['Total']], 34, ['36%', '24%', '40%'])}
    <div class="cuenta">Promotores <i></i> menos detractores <i></i> es igual a <i></i></div>
    <h2>CSAT, un momento</h2>
    <div class="cuenta">Marcaron 4 o 5 <i></i> dividido entre el total <i></i> por 100 es <i></i> %</div>
    <h2>Quejas del mes por causa</h2>
    ${tabla(['Causa', 'Cuántas', 'Hora o día en que se repite'], [[], [], [], []], 34, ['44%', '16%', '40%'])}
    ${campo('Las dos causas que voy a trabajar y por qué', 2)}
    ${campo('Lo que las cuentas no me dicen: cuántas personas respondieron, cuándo y cómo', 2)}` },

  { u: 4, titulo: 'Plan de cuatro semanas y tablero', guia: 'Un cambio a la vez. Lo llena siempre la misma persona, el mismo día.', html: `
    ${tabla(['Mejora', 'Meta con número', 'Responsable', 'Fecha', 'Cómo se mide'], [['1.'], ['2.']], 66, ['30%', '20%', '16%', '13%', '21%'])}
    <h2>El ciclo</h2>
    ${tabla(['Planear', 'Hacer', 'Verificar', 'Actuar'], [[]], 92, ['25%', '25%', '25%', '25%'])}
    <h2>Tablero</h2>
    ${tabla(['Semana', 'CSAT del momento', 'Esperas largas', 'Quejas nuevas', 'Promesas cumplidas'], [['Antes'], ['1'], ['2'], ['3'], ['4']], 36, ['16%'])}
    ${campo('El letrero que le cuenta al cliente qué cambió', 2)}` },

  { u: 4, titulo: 'Tu plan en cinco minutos', guia: 'Cuéntaselo a la cámara como si hablaras con quien administra el servicio.', html: `
    ${tabla(['Minuto', 'Qué cuentas', 'Mi idea principal'], [['1', 'El recorrido y el momento que más pesa'], ['2', 'Qué dicen el NPS, el CSAT y las quejas'], ['3', 'Las dos causas y cómo llegaste a ellas'], ['4', 'Los dos cambios: quién, cuándo y con qué meta'], ['5', 'Qué necesitas y cuándo vuelves a medir']], 62, ['12%', '40%', '48%'])}
    ${dibujo('ciclo-de-mejora')}
    <h2>Lista de entrega de la unidad 4</h2>
    ${lista(['Cinco plantillas de WhatsApp', 'NPS y CSAT con la cuenta a la vista', 'Quejas agrupadas y dos causas', 'Plan con responsables, fechas y meta', 'Tablero listo para la semana 1', 'Enlace a la llamada de 2 minutos', 'Enlace a la presentación de 5 minutos'])}
    ${campo('La promesa que me hago para el próximo turno', 2)}` },
];

const COLOR = ['#1138a8', '#1138a8', '#0b7f87', '#b3261e', '#6a3fd0'];
const NOMBRE = ['', 'Unidad 1 · El recorrido y el protocolo', 'Unidad 2 · Comunicar y remitir', 'Unidad 3 · Quejas y desescalamiento', 'Unidad 4 · Canales y mejora'];
const letra = (f, nombre, peso) => `@font-face{font-family:${nombre};font-weight:${peso};src:url(${publico(`fuentes/${f}-latin.woff2`)})}`;
const html = `<!doctype html><html lang="es"><meta charset="utf-8"><title>Cuaderno de práctica · Servicio al cliente · Edvanta</title><style>
${letra('inter', 'Inter', '100 900')}${letra('manrope', 'Manrope', '200 800')}
@page{size:8.5in 11in;margin:0}@page ancha{size:11in 8.5in;margin:0}*{box-sizing:border-box}body{margin:0;font:12.5px/1.4 Inter,sans-serif;color:#14213d}
.h{--c:#1138a8;width:816px;height:1056px;padding:40px 52px 34px;break-after:page;display:flex;flex-direction:column;gap:12px;overflow:hidden}.h.ancha{page:ancha;width:1056px;height:816px}.h:last-child{break-after:auto}
header{display:flex;align-items:center;justify-content:space-between;border-bottom:3px solid var(--c);padding-bottom:9px}header img{height:40px}header span{font-weight:700;color:var(--c)}
h1{font:800 27px/1.15 Manrope,sans-serif;margin:2px 0 0}h2{font:800 15.5px/1.2 Manrope,sans-serif;color:var(--c);margin:4px 0 0}p{margin:0}.guia,.intro{font-size:14px;color:#3a4763}
.portada h1{font-size:44px;color:var(--c)}.portada .sub{font:700 19px/1.3 Manrope,sans-serif}.portada .intro{font-size:15.5px}
main{flex:1;display:flex;flex-direction:column;gap:12px;justify-content:space-between;min-height:0}footer{display:flex;justify-content:space-between;font-size:12px;color:#4a5672;border-top:1px solid #c9d2e3;padding-top:7px}
table{width:100%;border-collapse:separate;border-spacing:0;border:1.5px solid var(--c);border-radius:10px;overflow:hidden;table-layout:fixed}th,td{border-right:1px solid #b9c4da;border-bottom:1px solid #b9c4da;padding:6px 9px;text-align:left;vertical-align:middle}tr>:last-child{border-right:0}tbody tr:last-child>*{border-bottom:0}thead th{background:var(--c);color:#fff;font-weight:700}tbody th{background:color-mix(in srgb,var(--c) 7%,#fff);font-weight:600}
.junto{display:grid;gap:8px}.plano th:first-child{width:14%}.plano tbody tr:not(.vis){height:122px}.vis td{height:30px;background:#fff3d1;text-align:center;font-weight:700;padding:5px;border-top:2px dashed #b3261e;border-bottom:2px dashed #b3261e}
.campo b{display:block;font-weight:600}.l{display:block;height:25px;border-bottom:1.3px solid #8996b2}.fila{display:grid;gap:20px}
.check{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:7px 20px}.check li{display:flex;gap:9px;align-items:flex-start}.check span{flex:none;width:16px;height:16px;border:1.8px solid var(--c);border-radius:4px;margin-top:1px}
.pasos{list-style:none;counter-reset:n;margin:0;padding:0;display:grid;gap:14px;font-size:14.5px}.pasos li{counter-increment:n;display:flex;gap:14px;align-items:center}.pasos li::before{content:counter(n);flex:none;width:36px;height:36px;border-radius:50%;background:var(--c);color:#fff;font:800 17px/36px Manrope,sans-serif;text-align:center}
.nota{background:#fff3d1;border-left:5px solid #f0a400;border-radius:8px;padding:9px 13px}.recorte{border:2px dashed var(--c);border-radius:12px;padding:12px 16px;display:grid;gap:9px}
figure{margin:0;text-align:center}figure img{max-width:100%;height:230px;object-fit:contain}.h.portada figure img{height:330px}
.tarjetas{display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:1}.tarjetas .recorte{align-content:space-evenly;font-size:13px}.esc{display:flex;gap:4px}.esc span{flex:1;height:26px;border:1.5px solid var(--c);border-radius:7px;text-align:center;font-weight:700;line-height:23px}.esc.cinco span{border-radius:20px;height:32px;line-height:29px}small{font-size:12px;color:#4a5672}
.cuenta{font-size:15px;font-weight:600;display:flex;align-items:center;gap:9px;flex-wrap:wrap}.cuenta i{width:84px;height:38px;border:1.8px solid var(--c);border-radius:9px}
</style><body>${HOJAS.map((h, i) => `<section class="h${h.ancha ? ' ancha' : ''}${h.portada ? ' portada' : ''}" style="--c:${COLOR[h.u]}"><header><img src="${publico('img/logo-edvanta.svg')}" alt="Edvanta"><span>${NOMBRE[h.u]}</span></header><div><h1>${h.titulo}</h1>${h.portada ? '<p class="sub">Curso de Servicio al Cliente y Comunicación con el Paciente</p>' : ''}${h.guia ? `<p class="guia">${h.guia}</p>` : ''}</div><main>${h.html}</main><footer><span>${/<figure>/.test(h.html) ? 'Ilustración creada con IA para Edvanta · ' : ''}Material de práctica. No sustituye los protocolos de tu institución.</span><span>edvanta.co · ${i + 1}</span></footer></section>`).join('')}</body></html>`;

const archivo = path.join(mkdtempSync(path.join(tmpdir(), 'cuaderno-')), 'cuaderno.html');
writeFileSync(archivo, html);
const pedir = createRequire(import.meta.url);
let playwright;
try { playwright = pedir('playwright'); } catch { playwright = pedir(path.join(execFileSync('npm', ['root', '-g']).toString().trim(), 'playwright')); }
const navegador = await playwright.chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1056, height: 1056 } });
await pagina.goto(pathToFileURL(archivo).href, { waitUntil: 'networkidle' });
await pagina.evaluate(() => document.fonts.ready);
// Cada subtítulo va pegado a lo que titula.
await pagina.evaluate(() => document.querySelectorAll('main>h2').forEach((t) => { const d = document.createElement('div'); d.className = 'junto'; t.before(d); d.append(t, d.nextElementSibling); }));
const mal = await pagina.evaluate(() => [...document.querySelectorAll('.h')].flatMap((h, i) => (h.querySelector('footer').getBoundingClientRect().bottom > h.getBoundingClientRect().bottom || h.querySelector('main').scrollHeight > h.querySelector('main').clientHeight + 1 ? [i + 1] : [])));
await pagina.pdf({ path: salida, preferCSSPageSize: true, printBackground: true, tagged: true });
await navegador.close();
if (mal.length) { console.error(`No cabe el contenido de la hoja ${mal.join(', ')}.`); process.exit(1); }
console.log(`${HOJAS.length} hojas · ${salida}`);
