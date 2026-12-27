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
