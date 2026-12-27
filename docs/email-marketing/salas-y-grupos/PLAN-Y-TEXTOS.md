# Correos de salas, grupos y Edvanta en territorio

Plan, reglas y textos del sistema de correos para quienes se unen a una sala de estudio o al equipo de un proyecto, y de **Edvanta en territorio**: las iniciativas sociales y de campo de la comunidad.

- Código: `api/lib/aula/correos-salas.js` (correos y envío), `api/lib/aula/iniciativas.js` (líneas, interés, iniciativas).
- Migración: `api/migrations/302_aula_iniciativas.sql`.
- Página «Quiero participar»: `api/routes/correos-iniciativas.js` (`/api/correos/iniciativas`).
- Administración: `/aula/admin/comunidad` › **En territorio** (`src/aula/pages/admin/Iniciativas.jsx`).
- Pruebas: `api/tests/correos-salas.test.js`.
- Vista previa: `node scripts/generar-correos-salas.mjs` → `docs/email-marketing/salas-y-grupos/index.html`.
- Quién lo opera: el agente `agente-comunidad-impacto` (`.claude/agents/agente-comunidad-impacto.md`).

## Objetivo

Dos crecimientos a la vez:

1. **Social.** Que la comunidad de Edvanta salga del aula a trabajar con quienes más lo necesitan: salidas de campo de atención farmacéutica, revisión de medicamentos, apoyo a instituciones de difícil acceso, educación en salud, reducción de riesgos y daños, y encuentros.
2. **Empresarial.** Que quien entra a una sala se quede, participe y avance: más personas activas, más proyectos publicados, más certificados, más aliados institucionales.

El correo no reemplaza a la sala: la hace volver. Por eso cada correo tiene **un solo botón principal** y lleva a un lugar concreto (la sala, un canal, el proyecto, la página de interés).

## Cómo se enciende

Todo nace **apagado**. Hay dos envíos, cada uno con su interruptor en el panel (**Correos › Automáticos y campañas**). Una variable de entorno manda sobre el panel:

| Envío | Variable | Valores |
|---|---|---|
| Salas de estudio y grupos de proyecto (`ciclo-salas`) | `CORREOS_SALAS` | `simular` cuenta y no envía · `enviar` · `apagado` |
| Convocatorias de Edvanta en territorio (`convocatorias-iniciativas`) | `CORREO_CONVOCATORIAS` | igual |

Orden recomendado:

1. Confirmar que `API_URL` está definida en producción (los enlaces de baja y de interés van a la API; en `edvanta.co` la ruta `/api` responde 404).
2. Enviarse la prueba desde el panel y recorrer «Quiero participar» y «Dejar de recibir»: en la prueba no se registra nada.
3. Encender `ciclo-salas` en **simular** una semana y mirar en el panel a cuántas personas les llegaría.
4. Encender `ciclo-salas` en **enviar**.
5. Encender `convocatorias-iniciativas` cuando exista la primera iniciativa real lista para convocar.

## A quién le llega y por qué

| Correo | Responde a | Lleva baja | Lleva «Quiero participar» |
|---|---|---|---|
| Ciclo de la sala y del grupo | algo que la persona hizo (unirse, entrar a un equipo) | sí | sí |
| Recordatorio de sesión | una sesión que confirmó | no (es un recordatorio) | no |
| Convocatoria | haber pedido las convocatorias de esa línea | sí | no |

Reglas de envío:

- Nunca al equipo de Edvanta (administradores), ni a quien se dio de baja, rebotó o se quejó (`correos_bajas`). El recordatorio de una sesión confirmada sí llega a quien se dio de baja de lo comercial, pero no a un correo que rebota o que se quejó.
- Solo cuenta lo reciente (7 días para la bienvenida): encender el envío no le escribe a quien se unió hace meses.
- Un correo del ciclo por persona cada 24 horas (el recordatorio de sesión no espera), de 8:00 a 20:00 en Bogotá, con tope de 40 por vuelta.
- Cada envío se reserva en `embudo_correos`: nunca dos veces el mismo. Si el servicio de correo rechaza uno, la vuelta se detiene.
- **Las convocatorias llegan solo a quien levantó la mano en esa línea** (`aula_iniciativas_interes`), con la evidencia de lo que aceptó (Ley 1581 de 2012, art. 9; Decreto 1377 de 2013). La baja de un clic la detiene.

## Los correos

Vista previa con diseño: `index.html` de esta carpeta. Los textos viven en el código; cambiar aquí no cambia el correo.

### 1. Bienvenida a la sala · `sala-bienvenida`

- **Cuándo:** 1 hora después de unirse.
- **Asunto:** «Laura, ya eres parte de la sala {sala}».
- **Contenido:** la descripción y la meta de la sala, cuántos colegas hay, cómo se trabaja (ruta si es de Edvanta, canales General, Casos y Dudas), el reto de 6 aportes por semana, la próxima sesión si existe, y la invitación a Edvanta en territorio.
- **Botón:** «Entrar a la sala».
- **Mide:** primer aporte en 7 días.

### 2. Bienvenida a quien abre una sala · `sala-bienvenida` (anfitrión)

- **Asunto:** «Laura, tu sala {sala} ya está abierta».
- **Contenido:** tres pasos para que la sala se llene: escribir la meta, programar la primera sesión, abrir con una pregunta. Invita a compartir el enlace con colegas.
- **Botón:** «Organizar mi sala».
- **Mide:** salas con meta y con sesión en su primera semana; integrantes a los 14 días.

### 3. Primer aporte · `sala-primer-aporte`

- **Cuándo:** a los 3 días, solo si recibió la bienvenida y no ha escrito en esa sala.
- **Asunto:** «Laura, tu primer aporte en {sala} toma dos minutos».
- **Contenido:** tres caminos con enlace directo al canal: presentarse (General), responder una duda (Dudas), traer un caso sin datos de pacientes (Casos).
- **Botón:** «Responder una duda» (abre `?ver=conversacion&canal=dudas`).

### 4. Recordatorio de la sesión · `sala-sesion`

- **Cuándo:** entre 26 y 2 horas antes de una sesión confirmada.
- **Asunto:** «Recordatorio: {título de la sesión}».
- **Contenido:** fecha y hora de Colombia, duración, el enlace está en la sala; si no puede ir, que quite su confirmación.
- **Mide:** asistencia confirmada frente a la real (cuando se registre).

### 5. Lo que pasó en la sala · `sala-semana`

- **Cuándo:** a quien lleva 14 días sin escribir en una sala que tuvo 5 mensajes o más de otras personas en 7 días. Una vez al mes por sala.
- **Asunto:** «Laura, en {sala} hubo {n} mensajes esta semana».
- **Contenido:** solo cifras (mensajes, colegas, recién llegados) y la próxima sesión. **Nunca lo que escribió otra persona.** Recuerda que puede salir de la sala.
- **Botón:** «Volver a la sala».

### 6. Bienvenida al equipo de un proyecto · `grupo-bienvenida`

- **Cuándo:** 1 hora después de entrar al equipo.
- **Asunto:** «Laura, ya estás en el equipo de «{proyecto}»».
- **Contenido según el rol:**
  - líder: plan y fechas, fuentes verificadas por otra persona, quién firma (ICMJE);
  - autor: acuerdo de autoría, su sección, los cuatro criterios del ICMJE;
  - par: leer completo, lista de revisión, aprobar o pedir cambios;
  - revisión clínica: seguridad para la práctica, sin dosis individuales, firma.
- **Botón:** «Abrir el proyecto».

### 7. Proyecto publicado · `grupo-publicado`

- **Cuándo:** hasta 14 días después de publicarse.
- **Asunto:** «Laura, «{proyecto}» ya está publicado».
- **Contenido:** la constancia con su código, cómo mostrarlo (hoja de vida, LinkedIn) y la invitación a proponer el siguiente proyecto.
- **Mide:** constancias puestas en el perfil, nuevas propuestas de proyecto.

### 8. Convocatoria · `iniciativa-convocatoria`

- **Cuándo:** al pasar una iniciativa a «convocatoria»; una por iniciativa y persona.
- **Asunto:** «Laura, convocatoria: {título}».
- **Contenido:** qué se hará, cuándo, dónde, cupos, responsable, aliado, requisitos y la regla de cuidado de su línea.
- **Botón:** «Quiero un cupo» (WhatsApp con el título y la fecha). Karla confirma cada cupo.
- **Mide:** clics, cupos pedidos, asistentes.

### Bloque «Edvanta en territorio»

Va al final de los correos 1, 2, 3, 5, 6 y 7. Presenta las seis líneas **sin fechas, cupos ni lugares** y un botón «Quiero participar». La página muestra las líneas con casillas y el texto de la autorización; solo el botón registra (los filtros de seguridad del correo abren los enlaces solos).

Texto de la autorización (versión `iniciativas-edvanta-2026-12-v1`, en `AUTORIZACION_INICIATIVAS`): si cambia, cambia la versión.

## Las líneas de Edvanta en territorio

| Línea | Qué es | Para quién | Regla de cuidado |
|---|---|---|---|
| Salidas de campo de atención farmacéutica | Jornadas presenciales con comunidades: uso de medicamentos, adherencia, orientación | QF, regentes, estudiantes de últimos semestres | QF responsable en cada salida; estudiantes acompañados |
| Jornadas de revisión de medicamentos | Revisión de medicamentos de personas mayores y polimedicadas en hogares, fundaciones y asociaciones | QF con tarjeta profesional; estudiantes supervisados | No se cambian tratamientos; se orienta al médico; consentimiento firmado |
| Apoyo a instituciones de difícil acceso | Capacitación, almacenamiento, cadena de frío, farmacovigilancia y procedimientos en servicios rurales | Calidad, servicio farmacéutico, farmacovigilancia, regulatorio (mucho en línea) | Lo que la institución pide y autoriza; sin datos de sus pacientes |
| Educación en salud en la comunidad | Charlas en colegios, juntas y empresas: antibióticos, automedicación, vencidos, botiquín | Toda la comunidad | Materiales revisados por un QF |
| Reducción de riesgos y daños | Formación y jornadas para que farmacias atiendan sin estigma a personas que usan sustancias psicoactivas: riesgos, interacciones, señales de alarma y rutas de atención | QF, regentes, auxiliares y estudiantes, con organizaciones aliadas | Sin juicios ni datos; no se entregan ni se analizan sustancias ni se reparten medicamentos |
| Encuentros de la comunidad | Encuentros presenciales y virtuales para conocerse y armar equipos | Toda la comunidad | Sin costo para quien participa |

Cada línea es un proyecto del portafolio EET, con su acta, plan de gestión, jornada piloto, estrategia de marketing y referencias en norma Vancouver: `docs/proyectos/edvanta-en-territorio/` (se generan desde `api/lib/aula/territorio/`). En el aula: Comunidad › En territorio › Proyectos.

## Una iniciativa, de la idea al informe

1. **Preparación.** Se crea en la administración con su línea, título y descripción. Nadie la ve.
2. **Convocatoria.** Para convocar, el servidor exige fecha futura, cupos, químico farmacéutico responsable y municipio (o que sea virtual). Al convocar, el envío avisa a la lista de su línea.
3. **Cupos cerrados.** Deja de avisarse a quien aún no la recibió. Se puede reabrir.
4. **Realizada.** Se guardan dos cifras: personas de la comunidad que participaron y personas beneficiadas. Con las horas de la jornada se calculan las horas de voluntariado.
5. **Cancelada.** No se reabre. Si ya hay cupos confirmados, se avisa por WhatsApp.

Antes de convocar una jornada presencial, el agente revisa la lista de verificación de `.claude/agents/agente-comunidad-impacto.md` (aliado por escrito, responsable con tarjeta profesional, consentimientos, seguro, transporte, materiales revisados, sin datos de pacientes en el aula).

## Indicadores

| Indicador | De dónde sale |
|---|---|
| Personas activas en salas (7 y 28 días) | `/aula/admin/comunidad` › Actividad y retención |
| Primer aporte en 7 días tras la bienvenida | `aula_sala_mensajes` frente a `embudo_correos` (`sala-bienvenida`) |
| Clics por correo | Panel de correos (eventos de Brevo/Resend) |
| Personas en la lista por línea | Administración › En territorio |
| Iniciativas realizadas, participantes, beneficiados, horas de voluntariado | Administración › En territorio |
| Proyectos publicados y constancias | `aula_proyectos`, `aula_constancias` |

## Lo que todavía no hace

- No hay inscripción a una iniciativa dentro del aula: el cupo se pide por WhatsApp.
- No hay constancia de voluntariado (las constancias existentes son de proyectos).
- La lista de interés solo se llena desde los correos; falta una entrada desde el aula (página de salas).
- La convocatoria no filtra por ciudad: dice el lugar y cada quien decide.
- No hay página pública del programa.

Estas piezas están en el plan del agente.
