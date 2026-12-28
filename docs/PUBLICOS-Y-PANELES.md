# Los tres públicos de Edvanta y sus direcciones

Edvanta le habla a tres personas distintas y cada una tiene su entrada, su
espacio privado y su manera de registrarse. La tabla vive en el código, en
`src/config/publicos.js`, y de ahí la leen la barra de arriba, la página de
acceso y las pruebas.

| | Profesionales | Pacientes | Instituciones |
|---|---|---|---|
| Entrada pública | `/escuelas`, `/cursos` | `/contigo` | `/instituciones` |
| Su espacio | **`/aula`** | **`/mi-cuidado`** (puerta) → **`/mi-espacio`** (herramientas) | **`/campus`** |
| Panel de quien gestiona | `/aula/admin` (Edvanta) | `/admin` (Feliz Sin Tiroides) | `/campus/equipo` (la institución) y `/aula/admin/empresarial` (Edvanta) |
| Cómo se registra | Solo, gratis, en `/cuenta` | Solo, gratis, en su espacio | No se registra: su empresa lo inscribe |
| Botón de la barra | «Aula virtual» / «Mi aula» | «Mi cuidado» / «Mi espacio» | «Campus» / «Mi campus» |
| Botón de registro | «Crear cuenta gratis» | «Crear cuenta gratis» | «Solicitar propuesta» |

## Por qué cada quien se registra donde se registra

- **El profesional** firma en `/cuenta` un consentimiento de datos
  profesionales (`consentScope: 'professional'`).
- **El paciente** firma uno de **datos de salud** (`consentScope: 'health'`),
  y eso solo pasa en su propio espacio. Por eso su botón «Crear cuenta
  gratis» no lleva a `/cuenta`: llevarlo allí le haría firmar el
  consentimiento equivocado. Las reglas de datos sensibles están en
  `docs/PRIVACY_MODEL.md` y en la migración `192_contigo_alto_costo.sql`.
- **La institución** no tiene registro abierto: contrata la formación de su
  equipo y Edvanta inscribe a su gente. Su botón pide una propuesta.

## Qué hace la barra de arriba

`contextoDe(pathname)` dice en qué sección está la persona y la barra ofrece
lo de esa sección: el botón grande lleva a su espacio y el de registro, al
suyo. Antes todos los botones llevaban al aula de los profesionales, así que
un paciente que tocaba «Crear cuenta» terminaba creando un perfil
profesional.

Las dos aulas con dirección propia (`/aula` y `/campus`) están en
[PROFESIONALES-E-INSTITUCIONES.md](aula/PROFESIONALES-E-INSTITUCIONES.md).

## Lo que falta (27 de diciembre de 2026)

- El espacio del paciente vive en `/mi-espacio` y `/fst-app`, fuera de la
  marca `/contigo`. Pasarlo a `/contigo/mi-espacio`, con redirección de las
  direcciones viejas, queda pendiente.
- El programa Contigo Alto Costo no tiene panel: hoy se consulta su API con
  un token a mano (`api/routes/contigo-alto-costo.js`). Un panel propio sería
  el equivalente de `/campus/equipo` para pacientes.
- Antes de abrir el programa hay que cerrar la lista de `docs/pacientes/README.md`
  (revisión legal, RNBD, procedimiento de consultas y reclamos).

## El aula de herramientas de cada ruta (pacientes)

El espacio del paciente no es un panel de datos: es un **aula de
herramientas por ruta de condición**, en `/mi-cuidado/ruta/<ruta>`. Cada
herramienta está puesta donde se pierde la adherencia, no donde es fácil
programarla, y van agrupadas con el enfoque biopsicosocial de la atención
farmacéutica:

| Dimensión | Qué atiende | Ejemplos en salud tiroidea |
|---|---|---|
| **Bio** | El medicamento y el cuerpo | La toma diaria, las separaciones de hierro y calcio, la curva de TSH, las señales de que algo cambió |
| **Psico** | Lo que la persona piensa y siente | Lo que le preocupa del medicamento, sus preguntas, preparar la consulta, el mapa de sus olvidos |
| **Social** | Lo que la rodea | Citas y controles, su historia en una línea, la autorización y la entrega, quién la acompaña |

Hay dos rutas abiertas:

- **Salud tiroidea**: seis herramientas ya existen en `/fst-app` y aquí se
  enlazan, dos están a medias y cuatro en preparación.
- **Diabetes tipo 2**: las doce están definidas con su contenido clínico
  verificado, pero once en preparación. El espacio que existe hoy
  (`/fst-app`) es de Feliz Sin Tiroides y no le sirve a una persona con
  diabetes: sus herramientas hay que construirlas.

La única que ya funciona en **cualquier** ruta es «Preparar mi consulta»
(`/mi-cuidado/ruta/<ruta>/consulta`): lo que la persona escribe se queda en
su navegador, no viaja a ningún servidor y por eso no pide autorización de
datos de salud. Es el modelo de las que siguen.

Las otras cuatro rutas declaran su aula vacía, para no prometer de más.

**El modelo que se le vende a una institución** no son los datos de nadie:
son cinco indicadores del grupo —cobertura de tomas, continuidad del
suministro, seguimiento de laboratorio, mapa de barreras y uso— con su
denominador, su periodo y un mínimo de personas para que nadie quede
identificado. Lo que **no** se promete está escrito en el código
(`LO_QUE_NO_PROMETEMOS`): ningún porcentaje de mejora, porque el efecto de
estas herramientas todavía no se ha medido.

**Antes de publicar esta ruta** hace falta: la revisión clínica de Karla,
verificar con la norma colombiana todo lo que la herramienta de entrega le
diga a la persona sobre trámites ante su EPS, y una autorización propia y
revocable para cada herramienta nueva que recoja un dato de salud.
