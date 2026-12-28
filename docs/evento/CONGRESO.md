# Congreso Edvanta de Evidencia Farmacéutica

Evento virtual de investigación farmacéutica para América Latina. **Es el lanzamiento de la plataforma**: el congreso no habla del Aula, la usa en vivo con trabajos reales.

Agente responsable: `.claude/agents/agente-evento-cientifico.md`.
Banco de temas con fuentes: `docs/evento/LINEAS-DE-INVESTIGACION.md`.

Estado al 28 de diciembre de 2026: `GET https://api.edvanta.co/api/concurso` responde `preparacion`. La fecha de apertura está **decidida internamente** (abajo) pero **no se anuncia en público** hasta que pase la revisión de puerta de entrada. El premio sigue pendiente y es requisito para abrir.

## 0. Calendario

Fecha de apertura confirmada por Karla Hernández el 28 de diciembre de 2026: **lunes 8 de febrero de 2027**. El cierre no se elige: lo calcula el servidor a los tres meses exactos (`sumarMeses` en `api/lib/aula/concurso.js`).

| Momento | Fecha | Quién |
|---|---|---|
| Decidir el monto del premio y confirmar el dinero | antes del **lunes 1 de febrero** | Karla |
| Revisión de puerta de entrada en producción (sección 8) | semana del **lunes 25 de enero** | Equipo |
| Anuncio público de la convocatoria | solo después de que la revisión pase | — |
| **Apertura** desde `/aula/admin/comunidad?ver=concurso` | **lunes 8 de febrero de 2027** | Karla |
| Fin del plan de 12 semanas | domingo 2 de mayo | Equipos |
| **Cierre automático de entregas** | **sábado 8 de mayo de 2027** | Servidor |
| Tope para publicar el resultado (30 días) | lunes 7 de junio | Jurado |
| **Congreso en vivo** | **jueves 10 y viernes 11 de junio de 2027** | Todos |

**Por qué el premio tiene que estar antes del 8 de febrero.** La página pública dice «Ese día anunciamos el premio» y la API devuelve `premio: null` mientras el estado sea `preparacion`. Abrir sin monto decidido deja esa promesa rota el primer día.

**Dos semanas de margen que conviene conservar.** El plan de 12 semanas termina el 2 de mayo y el cierre es el 8: seis días de colchón para quien se atrasó. Quien entre tarde recibe el plan ajustado al tiempo que queda.

**Semana 7: del 22 al 28 de marzo, y cae Semana Santa** (Jueves Santo 25, Viernes Santo 26, Pascua el domingo 28). Es la semana de escribir «Cómo buscamos» y «Qué encontramos», así que el feriado juega a favor para escribir, pero es el punto clásico de abandono en un proceso largo. Ahí va un correo de reenganche, no uno de recordatorio.

**Si la revisión de puerta de entrada falla**, la fecha se mueve: no se abre con algo roto. La alternativa ya calculada es el lunes 22 de febrero, con cierre el sábado 22 de mayo.

## 1. Qué es, en una frase

Tres meses para escribir un artículo científico dentro del Aula, y dos días en vivo para defenderlo, discutirlo y encontrar a quien lo pueda aplicar.

## 2. Por qué este evento y no un webinar

Un webinar deja asistentes. Este deja **trabajos entregados**, que es lo único que sostiene la promesa de la plataforma: aquí no se ven clases, se produce evidencia. Y como es el lanzamiento, el producto se estrena con la gente adentro, no con un video de producto.

## 3. A quién le hablamos

| Público | Su problema de esta semana | Qué le ofrece el congreso | Qué hace |
|---|---|---|---|
| Estudiante de últimos semestres | No tiene tema de trabajo de grado y el tiempo corre | Banco de preguntas con su primer paso y las fuentes para empezar | Se inscribe y elige una pregunta |
| Profesional de droguería | Decide solo, sin con quién contrastar | Sala de su área y un equipo de hasta cuatro personas | Entra a una sala y abre su espacio |
| Profesional de hospital o clínica | Ve un problema real y no sabe cómo volverlo publicable | Plan de 12 semanas y rúbrica publicada | Escribe su pregunta en una frase |
| Industria y asuntos regulatorios | Experiencia que no está escrita en ninguna parte | Tracks de calidad, regulatorio y manufactura | Entrega o modera una sesión de método |
| Docente | Quiere que sus estudiantes produzcan, no solo entreguen | Rúbrica, plantillas y acompañamiento por equipos | Inscribe a su grupo |
| Comprador institucional | Necesita formar a su equipo con algo demostrable | Ver el aula de instituciones funcionando con trabajos reales | Pide la propuesta institucional |

Las reglas de qué se le vende a quién están en `docs/aula/PROFESIONALES-E-INSTITUCIONES.md` y no cambian por el evento.

## 4. Los cuatro momentos

1. **Convocatoria — 3 meses.** Abre la administración; desde ese día corren tres meses (`api/lib/aula/concurso.js`). Cada equipo (1 a 4 personas) escribe en un proyecto privado con el plan de 12 semanas cargado como tareas.
2. **Revisión — hasta 30 días desde el cierre.** Jurado ciego por código (`ART-XXXXXX`), rúbrica de 100 puntos. **Todo trabajo recibe devolución escrita**, gane o no: esa es la parte que la gente recuerda.
3. **Congreso en vivo — 2 días, virtual.** Tracks en paralelo, defensas de tres minutos, sesiones de método, mesa de aplicación y anuncio del resultado.
4. **Después — 90 días.** Memorias publicadas, acompañamiento a quien quiera someter a revista y medición de qué siguió vivo.

## 5. Tracks

Seis, tomados de las salas que ya existen en el Aula (`src/aula/salas/contenido/`), para que cada track tenga desde el primer día sus preguntas, sus papers y su gente:

| Track | Sala de origen | Qué se presenta |
|---|---|---|
| Farmacia clínica y seguimiento | hipertensión, diabetes, asma y EPOC, insuficiencia cardiaca | Revisiones sobre intervención farmacéutica y resultados en salud |
| Uso prudente de antimicrobianos | antimicrobianos | Dispensación sin fórmula, PROA, resistencia |
| Farmacovigilancia y seguridad | farmacovigilancia | Subnotificación, señales, intervenciones que aumentan el reporte |
| Calidad, manufactura y analítica | BPM en planta, control de calidad | QbD, fuera de especificación, química analítica verde |
| Regulatorio y acceso | requerimientos del INVIMA, dossiers | Precios, biosimilares, trámite, acceso |
| Oncología y productos especiales | oncología | Manejo, soporte y evidencia en alto costo |

Cada track necesita, antes de abrir: dos moderadores (por confirmar), cinco preguntas con primer paso, y mínimo cinco fuentes verificadas. El banco está en `LINEAS-DE-INVESTIGACION.md`.

## 6. Formatos de sesión

| Formato | Duración | Qué se lleva el asistente |
|---|---|---|
| **Tres minutos de evidencia** | 3 min + 2 de preguntas | Ve cómo se cuenta una investigación sin jerga. Una lámina fija, sin animación; se juzga comprensión, contenido, interés y comunicación con el mismo peso (formato adaptado del Three Minute Thesis, Universidad de Queensland, 2008) |
| **Sesión de método** | 45 min | Repite en su pantalla una búsqueda, una extracción o una figura, con el ponente guiando |
| **Revisión abierta** | 30 min | Ve una devolución real, con reglas de trato dichas antes de empezar y el autor presente |
| **Mesa de aplicación** | 60 min | Un equipo con hallazgo frente a quien decide. Resultado esperable: una siguiente reunión |
| **Taller de escritura** | 90 min | Sale con pregunta, estrategia de búsqueda y tabla de extracción |
| **Conferencia de apertura** | 40 min | Una historia de investigación que se volvió producto, política o empresa (casos en el banco) |

Nada de sesiones de venta de cursos dentro del programa. La oferta va en el correo posterior y en la ficha de cada track.

## 7. Cómo se califica

La rúbrica publicada, sin cambios (`src/data/edvanta/concurso.js`):

| Criterio | Puntos |
|---|---|
| Pregunta clara y útil para la práctica | 20 |
| Búsqueda y método que otra persona puede repetir | 25 |
| Análisis de la evidencia y sus límites | 25 |
| Aplicación al trabajo farmacéutico en Colombia | 15 |
| Redacción y citas en norma Vancouver | 15 |

Mínimos de entrega: artículo inédito en español, 1.500 palabras o más, 10 referencias con DOI, equipo de hasta 4 personas.

**Ética, sin excepción.** Se aceptan revisiones de literatura y análisis de datos o documentos públicos. No se aceptan trabajos que recojan información de pacientes o de otras personas: necesitan aprobación previa de comité de ética (Resolución 8430 de 1993). El uso de IA se declara y no figura como autoría.

**El premio se decide por mérito**, con jurado y rúbrica. Nunca por sorteo, rifa ni votación del público: eso cambiaría el marco legal del evento (juego promocional) y no es lo que queremos premiar.

## 8. Lo que hay que probar antes de poner fecha

Esta es la lista de puerta de entrada del lanzamiento. Se corre en producción, desde celular y desde computador, y se deja el resultado escrito:

- [ ] Registro y confirmación de correo
- [ ] Inscripción al concurso desde `/concurso-de-articulos-cientificos` con una pregunta del banco
- [ ] Creación del espacio con el plan de 12 semanas y sus fechas
- [ ] Invitación a un colega con el código `ART-…` y entrada del segundo miembro
- [ ] Carga de fuentes con DOI y conteo de requisitos
- [ ] Entrega y reentrega antes del cierre
- [ ] Correos del flujo, con enlaces que abren (`API_URL`, no `SITE_URL`)
- [ ] La página pública con el estado `abierto`: premio y fecha de cierre correctos

Si uno falla, no se anuncia la fecha. Esta lista es la diferencia entre un lanzamiento y una disculpa pública.

**Primera corrida: 28 de diciembre de 2026.** Resultado completo en `docs/evento/PUERTA-DE-ENTRADA.md`. La superficie pública y la cadena del servidor pasaron; quedaron tres cosas por resolver antes del 8 de febrero, y una de ellas (guardar la elección de publicación del autor) es consecuencia de la política aprobada esta semana.

## 9. Lo que falta decidir (de Karla)

| Decisión | Por qué bloquea | Estado |
|---|---|---|
| Fecha de apertura de la convocatoria | De ahí salen las 12 semanas y las fechas del evento | **Resuelta: lunes 8 de febrero de 2027** (ver sección 0) |
| Monto del premio y de dónde sale | No se anuncia premio sin dinero y sin regla de entrega | Pendiente, **con plazo: 1 de febrero**. Bloquea la apertura |
| Si el congreso en vivo es gratuito o pago | Cambia toda la campaña | Pendiente |
| Jurado y comité científico | Ningún nombre sale sin acuerdo escrito | Pendiente |
| Aliados: universidades, agremiaciones, laboratorios | Igual que el anterior | Pendiente |
| Memorias: con o sin ISSN | El trámite toma tiempo; no se promete antes | Pendiente |

## 10. Cómo medimos

| Número | Qué cuenta | Cuándo se lee |
|---|---|---|
| Cuentas que abren su espacio con la pregunta escrita | El cruce de «me registré» a «estoy trabajando» | Semanal durante la convocatoria |
| Trabajos entregados que cumplen las bases | Entregas válidas, no resúmenes recibidos | Al cierre |
| Asistentes únicos en vivo y minutos por sesión | Asistencia real, no registros | Durante el evento |
| Inscripciones a cursos con certificado atribuidas al evento | Venta con origen | 30 días después |
| Trabajos vivos a los 90 días | Publicados, presentados o convertidos en proyecto | A los 90 días |
| Costo por asistente y neto | Con `api/lib/finanzas.js` | Al cerrar el mes |

Ninguna meta se publica hasta tener la primera medición. Lo que no se midió, se dice que no se midió.
