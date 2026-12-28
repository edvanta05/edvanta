# Edvanta Docs · contrato técnico

Edvanta Docs es el estudio de redacción de Edvanta Design: un editor de clases
al nivel de Word para que un equipo de asistentes escriba, en serie, los cursos
del Aula (meta: 1.000 cursos). Vive en su propio subdominio,
**`https://docs.edvanta.co`**, y escribe directamente sobre los cursos del Aula:
lo que se aprueba y se publica queda en vivo en `edvanta.co/aula`.

Este documento es el acuerdo entre las tres partes del trabajo. Si una parte
necesita cambiarlo, lo cambia aquí primero y avisa a las otras dos.

| Parte | Agente | Es dueño de |
|---|---|---|
| Servidor, datos y permisos | `.claude/agents/agente-docs-servidor.md` | `api/**`, migración `315_aula_docs_estudio.sql`, pruebas `api/tests/docs-*.test.js` |
| Editor de clases (Word) y su vista en el aula | `.claude/agents/agente-docs-editor.md` | `src/docs/editor/**`, `src/aula/blocks/**`, `src/aula/ui/RichText.jsx`, estilos de lectura de los bloques nuevos, dependencias de TipTap en `package.json` |
| Estudio, producción masiva y subdominio | `.claude/agents/agente-docs-produccion.md` | `src/docs/**` (salvo `editor/`), `src/main.jsx`, `src/App.jsx`, `src/aula/session.jsx` (`homeFor`), `src/pages/AdminDesign.jsx`, `docs/docs-edvanta/**` (salvo este contrato) |

Archivos compartidos ya escritos (no cambiar su forma sin actualizar este contrato):
`src/docs/base.js`, `src/docs/api.js`, `src/docs/session.jsx`.

---

## 1. Dirección y subdominio

- Producción: `https://docs.edvanta.co` (Amplify, misma rama y mismo build que
  `edvanta.co`). `src/main.jsx` mira el host: si empieza por `docs.` monta
  `DocsApp` en la raíz.
- En cualquier otro host (desarrollo, vista previa, `edvanta.co`) la misma
  aplicación vive en `/docs/*`. `src/docs/base.js` da `DOCS_BASE` (`''` o `/docs`)
  y `ruta(p)` para armar enlaces. **Nunca** escribir `/docs/...` a mano.
- La API es la del Aula: `https://api.edvanta.co/api/aula/docs/*`. La cookie
  `aula_session` ya viaja entre subdominios de `edvanta.co` (mismo sitio,
  `SameSite=Lax`, `credentials: 'include'`). Falta solo el origen en CORS:
  `CORS_ORIGINS` debe incluir `https://docs.edvanta.co` y el valor por defecto
  de `api/server.js` también.
- `DOCS_URL` (servidor, por defecto `https://docs.edvanta.co`) arma los enlaces
  de invitación y de contraseña de las cuentas `redactor`. En el navegador,
  `VITE_DOCS_URL` (por defecto el mismo).
- Todo Edvanta Docs es `noindex,nofollow`.

## 2. Roles

| Quién | `aula_users.role` | Puede |
|---|---|---|
| Karla y administración | `admin` | Todo: todos los cursos del Aula (los 63+ ya publicados incluidos), equipo, importación masiva, plantillas, revisión, publicar en vivo |
| Asistente redactor | `redactor` (nuevo) | Solo los cursos que tiene asignados: escribir clases, editar la información descriptiva del curso, armar unidades y clases, comentar y enviar a revisión. No publica, no borra cursos, no ve equipo, ventas ni personas |
| Revisor | `redactor` con asignación `revisor` en un curso | Lo del redactor en ese curso, más aprobar o devolver clases. No publica |

- Un `redactor` que abre `edvanta.co/aula` va a Edvanta Docs (`homeFor` → `ruta('/')`).
- Ningún otro rol entra a `/api/aula/docs` (403 `solo_estudio`).

## 3. Contenido de una clase: bloques, no un formato nuevo

La fuente de verdad sigue siendo la lista de bloques de la clase
(`aula_lesson_blocks`), la misma que ya leen el reproductor del Aula, la vista
previa, la publicación por versiones, las páginas públicas de clases y los
generadores. El editor convierte **en el navegador** los bloques en un documento
continuo de TipTap y, al guardar, el documento de vuelta en bloques.

### 3.1 Correspondencia documento ↔ bloques

| Nodo del documento (TipTap) | Bloque |
|---|---|
| `heading` de nivel 2 o 3 en el primer nivel | `encabezado` `{ text, level, align? }` |
| Tramo seguido de `paragraph`, `heading` 4, listas (viñetas, numeradas, de tareas), `blockquote`, `table`, `horizontalRule`, `codeBlock`, `details` | un bloque `texto` `{ html }` |
| `imagenDeClase` | `imagen` `{ fileId, alt, decorative, caption, size, align? }` |
| `galeriaDeClase` | `galeria` `{ items: [{ fileId, alt, decorative, caption }], layout }` |
| `videoDeClase` | `video` (archivo o enlace de YouTube/Vimeo) |
| `audioDeClase` | `audio` |
| `pdfDeClase` | `pdf` |
| `presentacionDeClase` | `presentacion` |
| `archivosDeClase` | `archivos` |
| `infografiaDeClase` | `infografia` |
| `enlaceDeClase` | `enlace` |
| `recuadro` (contenido editable dentro) | `destacado` `{ tone, title, html }` |
| `htmlDeClase` | **nuevo** `html` |
| `insercion` | **nuevo** `embed` |
| `bloqueConservado` (átomo que no se edita en Docs) | cualquier otro tipo (`experiencia`…): se guarda tal cual llegó |

Cada nodo que viene de un bloque lleva `attrs.blockId` (número o `null` si es
nuevo) para que el servidor actualice el mismo bloque en vez de crear otro.
Un tramo de texto conserva el `blockId` del primer bloque `texto` del que salió.

### 3.2 Formato que el texto conserva (sanitizador del servidor y del navegador)

El HTML de `texto` y `destacado` lo produce TipTap. Además de lo que ya se
admite (`api/lib/aula/richtext.js`), el sanitizador debe conservar, y
`src/aula/ui/RichText.jsx` también, **exactamente** esto:

- `style="text-align: left|center|right|justify"` en `p`, `h2`, `h3`, `h4`, `li`, `th`, `td`.
- `<span style="…">` con solo estas propiedades:
  `color` y `background-color` (`#rgb`, `#rrggbb`, `rgb(…)`, `rgba(…)`),
  `font-size` (`10px`–`72px`, entero) y
  `font-family` de esta lista: `Manrope`, `Source Serif 4`, `Georgia`, `Arial`,
  `Verdana`, `Times New Roman`, `Courier New`, `monospace`, `serif`, `sans-serif`
  (con o sin comillas; el resto se descarta).
- `<mark>` con `data-color` y `style="background-color: …; color: inherit"`.
- Tablas de TipTap: `colgroup`, `col` (`style="width|min-width: Npx"`),
  `th`/`td` con `colspan`, `rowspan`, `colwidth` y `style` de `background-color`
  y `text-align`; `table` con `style="min-width: Npx|width: Npx"`.
- Lista de tareas: `ul[data-type="taskList"]`, `li[data-type="taskItem"][data-checked="true|false"]`,
  `label`, `input[type="checkbox"]` (con `checked`/`disabled`), `div`, `span`.
  En el Aula se muestran sin poder marcarse.
- `details`/`summary` (ya admitidos) y `div[data-type="details-content"]`.
- `code`, `pre`, `sub`, `sup`, `u`, `s`, `mark`, `hr`, `br`.

Nada de `class`, `id`, eventos, `url(...)`, `expression(...)` ni otras propiedades CSS.

### 3.3 Bloques nuevos

**`html`** — HTML propio (una actividad, un widget, una tabla con diseño):
```json
{ "html": "<div>…</div>", "title": "Simulador de dosis", "height": 480 }
```
- `html` obligatorio, máximo 200.000 caracteres. No se sanitiza: se muestra
  aislado en `<iframe sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms" srcdoc="…">`
  **sin** `allow-same-origin` (no ve la sesión ni el sitio).
- `height`: entero 80–4000 o `null` (alto automático: el `srcdoc` lleva un
  script que avisa su alto con `postMessage({ tipo: 'edvanta-html-alto', alto })`).
- `title` obligatorio para accesibilidad (máx. 200).
- Lo crean `admin` y `redactor`. No usa archivos.

**`embed`** — página de un servicio conocido dentro de la clase:
```json
{ "url": "https://view.genial.ly/…", "provider": "genially", "embedUrl": "https://view.genial.ly/…", "title": "Mapa", "aspect": "16:9", "height": null }
```
- El servidor (`parseEmbedUrl` en `api/lib/aula/blocks.js`) acepta solo una
  lista cerrada y arma `embedUrl`: Google Docs, Hojas, Formularios, Drive y
  Presentaciones (`docs.google.com`, `drive.google.com`), Canva, Genially,
  H5P (`h5p.org`, `*.h5p.com`), Padlet, Miro, Figma, Loom, Wordwall, Quizlet,
  Mentimeter, GeoGebra, Desmos, Educaplay, LearningApps, Prezi, Spotify,
  SoundCloud, Microsoft Forms y Office (`forms.office.com`, `onedrive.live.com`),
  Typeform, Vimeo y YouTube.
- `aspect`: `16:9`, `4:3`, `1:1`, `9:16` o `libre` (entonces `height` 120–4000).
- En el Aula: `<iframe src={embedUrl} loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="fullscreen; clipboard-write; encrypted-media; picture-in-picture" allowfullscreen>`.

**Cambios menores a bloques existentes** (opcionales, compatibles hacia atrás):
- `encabezado.align`: `left` | `center` | `right` (omitido = izquierda).
- `imagen.size`: `pequena` | `normal` | `ancho` | `completa`; `imagen.align`: `centro` | `izquierda` | `derecha`.

### 3.4 Archivos

- Subidas con `uploadFile(file, { purpose: 'contenido', context: { accept } })`
  de `src/aula/api.js` (por partes, se reanuda). El servidor permite el propósito
  `contenido` al rol `redactor`.
- Un `redactor` puede ver (`GET /api/aula/files/:id`) los archivos que subió y
  los que usan los bloques de sus cursos asignados.

---

## 4. API `/api/aula/docs`

Todo bajo `requireUser` + rol `admin` o `redactor`. Errores con la forma del
Aula: `{ error: { code, message, field?, ... } }`. Las listas paginadas:
`{ items, total, page, pageSize }` (`pageSize` máx. 100).

### 4.1 Sesión y tablero
| Método y ruta | Cuerpo / consulta | Respuesta |
|---|---|---|
| `GET /yo` | — | `{ user, permisos: { admin, publicar, equipo, importar, plantillas }, docsUrl }` |
| `GET /tablero` | — | `{ cursos: { total, por_asignar, en_redaccion, en_revision, cambios, aprobado, publicado }, clases: { total, pendiente, borrador, en_revision, cambios, aprobada }, palabras: { hoy, semana, total }, vencidos: n, proximos: [{ courseId, title, fechaLimite }], equipo?: [{ id, nombre, cursos, clasesSemana, palabrasSemana, ultimoAcceso }], actividad: [{ tipo, quien: { id, nombre }, courseId, courseTitle, lessonId, lessonTitle, en }], continuar: [{ courseId, courseTitle, lessonId, lessonTitle, estado, actualizadoEn }] }` (`equipo` solo admin; el redactor ve lo suyo) |

### 4.2 Cursos
Estado de producción de un curso (calculado, no se guarda):
`publicado` (el curso del Aula está publicado) › `cambios` (alguna clase devuelta)
› `aprobado` (todas aprobadas) › `en_revision` (todas enviadas o aprobadas, al
menos una en revisión) › `en_redaccion` (tiene redactor) › `por_asignar`.
`cambiosSinPublicar: true` si un curso publicado tiene clases guardadas después
de su última versión.

| Método y ruta | Cuerpo / consulta | Respuesta |
|---|---|---|
| `GET /cursos` | `q, estado, redactor (id), lote (id), categoria, nivel, vencidos (1), orden (actualizado\|titulo\|fecha_limite\|prioridad\|avance), page, pageSize` | página de `{ id, title, category, level, status, estado, prioridad, fechaLimite, lote: { id, nombre } \| null, redactores: [{ id, nombre }], revisores: [...], clases: { total, pendiente, borrador, en_revision, cambios, aprobada }, avance (0–100), palabras, actualizadoEn, publicado, cambiosSinPublicar }` |
| `POST /cursos` (admin) | `{ title, category?, level?, shortDescription?, plantillaId?, unidades?: [{ title, clases: [{ title }] }] }` | curso (como `GET /cursos/:id`) |
| `GET /cursos/:id` | — | `{ curso: { id, title, shortDescription, descriptionHtml, category, level, tags, objective, learningOutcomes, audience, prerequisites, durationMinutes, authorName, coverFileId, status, publicado, cambiosSinPublicar, versionPublicada, urlAula }, produccion: { estado, prioridad (1 alta–3 baja), fechaLimite, notas, lote }, asignaciones: { redactores: [{ id, nombre, email }], revisores: [...] }, unidades: [{ id, title, description, clases: [{ id, title, subtitle, durationMinutes, estado, palabras, revision, bloques, actualizadoEn, actualizadoPor: { id, nombre } \| null, editando: [{ id, nombre }] }] }], permisos: { editar, estructura, asignar, aprobar, publicar } }` |
| `PATCH /cursos/:id` | campos de información (los de `readCourse`) y, solo admin, `prioridad`, `fechaLimite`, `notas`, `loteId` | igual que `GET /cursos/:id` |
| `PUT /cursos/:id/asignaciones` (admin) | `{ redactores: [userId], revisores: [userId] }` | `{ asignaciones }` |
| `POST /asignaciones/lote` (admin) | `{ cursoIds: [id], redactorIds: [id], revisorIds?: [id], reparto: 'todos'\|'equitativo', fechaLimite?, prioridad? }` | `{ asignados: n, porRedactor: [{ id, nombre, cursos }] }` |
| `POST /cursos/:id/enviar` | `{ nota? }` | envía a revisión todas sus clases en `borrador`/`cambios` con contenido: `{ enviadas: n, omitidas: [{ lessonId, motivo }] }` |
| `GET /cursos/:id/publicar` (admin) | — | lo de `publishCheck` (`api/lib/aula/courses.js`) |
| `POST /cursos/:id/publicar` (admin) | `{ resumen, obligatoria?: bool }` | `{ version: { id, number, publishedAt } }` — en vivo en el Aula |

### 4.3 Estructura (unidades y clases)
Redactor solo en sus cursos; borrar algo que ya está en una versión publicada
solo lo puede la administración.

| Método y ruta | Cuerpo | Respuesta |
|---|---|---|
| `POST /cursos/:id/unidades` | `{ title, description?, despuesDe? }` | unidad |
| `PATCH /unidades/:id` | `{ title?, description? }` | unidad |
| `DELETE /unidades/:id` | — | `{ ok: true }` |
| `PUT /cursos/:id/unidades/orden` | `{ ids }` | `{ ok: true }` |
| `POST /unidades/:id/clases` | `{ title, subtitle?, plantillaId?, despuesDe? }` | clase (fila de `GET /cursos/:id`) |
| `PATCH /clases/:id` | `{ title?, subtitle?, durationMinutes? }` | clase |
| `DELETE /clases/:id` | — | `{ ok: true }` |
| `PUT /unidades/:id/clases/orden` | `{ ids }` | `{ ok: true }` |
| `POST /clases/:id/mover` | `{ moduleId, position }` | `{ ok: true }` |
| `POST /clases/:id/duplicar` | — | clase |

### 4.4 Una clase en el editor
| Método y ruta | Cuerpo | Respuesta |
|---|---|---|
| `GET /clases/:id` | — | ver abajo |
| `PUT /clases/:id/contenido` | ver abajo | ver abajo |
| `POST /clases/:id/presencia` | `{ editando: bool }` (cada 20 s) | `{ presentes: [{ id, nombre, editando, desde }] }` (otros, vistos en los últimos 60 s) |
| `DELETE /clases/:id/presencia` | — | `{ ok: true }` |
| `GET /clases/:id/historial` | — | `[{ id, revision, autor: { id, nombre }, creadoEn, palabras, etiqueta, motivo }]` |
| `GET /historial/:id` | — | `{ id, revision, documento, bloques, creadoEn, autor, etiqueta }` |
| `POST /clases/:id/estado` | `{ estado: 'en_revision'\|'aprobada'\|'cambios'\|'borrador', nota? }` | `{ estado, curso: { estado } }` |
| `GET /clases/:id/comentarios` | — | `[{ id, autor: { id, nombre }, texto, cita, ancla, tipo ('comentario'\|'revision'), resuelto, padreId, creadoEn }]` |
| `POST /clases/:id/comentarios` | `{ texto, cita?, ancla?, padreId? }` | comentario |
| `PATCH /comentarios/:id` | `{ resuelto?, texto? }` | comentario |
| `DELETE /comentarios/:id` | — | `{ ok: true }` |

`GET /clases/:id`:
```json
{
  "clase": { "id": 1, "title": "", "subtitle": "", "durationMinutes": 20, "courseId": 1, "courseTitle": "",
             "moduleId": 1, "moduleTitle": "", "estado": "borrador", "revision": 7, "palabras": 1240,
             "actualizadoEn": "…", "actualizadoPor": { "id": 3, "nombre": "Ana Ruiz" } },
  "bloques": [{ "id": 10, "type": "texto", "data": { "html": "<p>…</p>" }, "allowDownload": false }],
  "archivos": { "55": { "name": "foto.jpg", "size": 120394, "extension": "jpg", "mime": "image/jpeg" } },
  "documento": null,
  "documentoSincronizado": true,
  "bloquesCambiaronFuera": false,
  "navegacion": { "anterior": { "id": 0, "title": "" }, "siguiente": null },
  "permisos": { "editar": true, "enviar": true, "aprobar": false, "publicar": false, "html": true },
  "presentes": []
}
```
- `documento` es el JSON de TipTap guardado en el último guardado de Docs.
- `bloquesCambiaronFuera: true` si los bloques cambiaron desde ese guardado
  (por ejemplo en el editor clásico de `/aula/admin`). El editor entonces arma
  el documento desde `bloques`; si además `documentoSincronizado` es `false`,
  pregunta qué versión conservar.

`PUT /clases/:id/contenido`:
```json
{ "revision": 7, "documento": { "type": "doc", "content": [] },
  "bloques": [{ "id": 10, "type": "texto", "data": { "html": "…" }, "allowDownload": false }],
  "title": "opcional", "subtitle": "opcional", "guardarVersion": false, "etiqueta": null, "forzar": false }
```
- Guardado automático: el editor guarda 2 s después de dejar de escribir y
  cada 30 s como máximo; nunca dos a la vez.
- El servidor **siempre** guarda `documento` (borrador del editor, máx. 2 MB).
- Valida cada bloque con los lectores de siempre (`readBlockInput`,
  `assertBlockFiles`). Si todos son válidos, reemplaza los bloques de la clase
  en una transacción (mismo `id` = se actualiza, sin `id` = se crea, ausente =
  se borra, orden = el del arreglo) y responde `sincronizado: true`. Si alguno
  falla, **no toca los bloques** y responde `sincronizado: false` con
  `problemas: [{ indice, field, message }]` (`indice` = posición en `bloques`).
- Respuesta: `{ revision, actualizadoEn, palabras, sincronizado, problemas, bloques: [{ id, type, data, allowDownload }], estado }`
  (`bloques` con los `id` definitivos, para que el editor los anote en sus nodos).
- `revision` distinta de la actual → `409` `{ error: { code: 'revision_desactualizada', revision, actualizadoPor, actualizadoEn } }`,
  salvo `forzar: true`.
- Un `redactor` que guarda una clase `aprobada` o `en_revision` la devuelve a `borrador`.
- Historial: se anota una versión al primer guardado tras 10 minutos sin
  anotar del mismo autor, con `guardarVersion: true`, al cambiar de estado y
  antes de restaurar. Se conservan las 60 más recientes por clase más todas las
  que tienen `etiqueta`.

Estados de una clase: `pendiente` (sin contenido) → `borrador` → `en_revision`
→ `aprobada`, o `cambios` (devuelta, con nota obligatoria). El redactor envía
(`borrador|cambios → en_revision`, exige `sincronizado` y al menos un bloque);
revisor y admin aprueban o devuelven; admin puede volver cualquiera a `borrador`.
La nota de una devolución se guarda como comentario de `tipo: 'revision'`.

### 4.5 Revisión
| Método y ruta | Consulta | Respuesta |
|---|---|---|
| `GET /revision` (admin y revisores) | `page, pageSize, courseId?` | página de `{ lessonId, lessonTitle, courseId, courseTitle, moduleTitle, autor: { id, nombre }, enviadaEn, palabras }` |

### 4.6 Equipo (admin)
| Método y ruta | Cuerpo | Respuesta |
|---|---|---|
| `GET /equipo` | `q, estado` | `[{ id, firstName, lastName, nombre, email, status ('invited'\|'active'\|'suspended'), cursos, revisa, clasesSemana, palabrasSemana, ultimoAcceso, creadoEn }]` |
| `POST /equipo` | `{ firstName, lastName, email }` | persona (crea `redactor` y envía la invitación a `DOCS_URL/acceso`) |
| `POST /equipo/importar` | `{ filas: [{ firstName, lastName, email }], simular: bool }` | `{ filas: [{ email, estado: 'nuevo'\|'existente'\|'omitida', errores: [] }], creadas, invitaciones }` (máx. 500 filas) |
| `POST /equipo/:id/invitar` | — | `{ sent: true }` |
| `PATCH /equipo/:id` | `{ status?: 'active'\|'suspended', firstName?, lastName? }` | persona |

### 4.7 Importación masiva de cursos (admin)
Una fila por clase. Columnas del CSV (encabezado en español, en este orden en la plantilla):
`curso, escuela, nivel, descripcion_corta, unidad, clase, subtitulo, minutos, redactor, revisor, fecha_limite, prioridad`
- `curso`, `unidad` y `clase` obligatorios; las filas del mismo `curso` forman
  un curso y las de la misma `unidad`, una unidad, en el orden del archivo.
- `nivel`: `basico|intermedio|avanzado`. `redactor`/`revisor`: correo de una
  cuenta `redactor` o `admin` existente. `fecha_limite`: `AAAA-MM-DD`.
  `prioridad`: `alta|media|baja`.
- El navegador lee el CSV (papaparse) y lo manda por partes de hasta 50 cursos.

| Método y ruta | Cuerpo | Respuesta |
|---|---|---|
| `POST /importar/revisar` | `{ filas: [...] }` | `{ cursos: [{ curso, unidades, clases, estado: 'nuevo'\|'existente'\|'con_errores', errores: [{ fila, campo, mensaje }] }], totales: { cursos, unidades, clases, conErrores } }` |
| `POST /importar` | `{ filas: [...], loteId?, nombreLote?, plantillaId? }` | `{ lote: { id, nombre }, creados: [{ curso, courseId }], existentes: [...], errores: [...] }` (cada curso en su transacción; la primera llamada crea el lote y las siguientes mandan `loteId`) |
| `GET /lotes` | — | `[{ id, nombre, cursos, clases, creadoEn, creadoPor }]` |

### 4.8 Plantillas de clase
| Método y ruta | Cuerpo | Respuesta |
|---|---|---|
| `GET /plantillas` | — | `[{ id, nombre, descripcion, bloques, integrada }]` (las integradas vienen del código: `clase-edvanta`, `clase-practica`, `clase-caso`) |
| `POST /plantillas` (admin) | `{ nombre, descripcion?, bloques }` | plantilla |
| `PATCH /plantillas/:id` (admin) | `{ nombre?, descripcion?, bloques? }` | plantilla |
| `DELETE /plantillas/:id` (admin) | — | `{ ok: true }` |

Las plantillas solo llevan bloques de texto (`encabezado`, `texto`,
`destacado`). En sus textos, `{{clase}}` y `{{curso}}` se reemplazan al crear la clase.

### 4.9 Búsqueda
`GET /buscar?q=` → `[{ lessonId, lessonTitle, courseId, courseTitle, fragmento }]` (máx. 30; solo lo que cada quien puede abrir).

---

## 5. Datos (migración `api/migrations/315_aula_docs_estudio.sql`)

Idempotente (`IF NOT EXISTS`), nombre con `_aula_` para que la carguen las pruebas.
- Rol `redactor` en `aula_users_role_check`; tipos `html` y `embed` en `aula_lesson_blocks_type_check`.
- `aula_docs_cursos` (curso: prioridad, fecha límite, notas, lote).
- `aula_docs_asignaciones` (curso, persona, `rol` `redactor|revisor`, quién y cuándo).
- `aula_docs_clases` (clase: estado, `revision`, `documento` JSONB, `sincronizado`, `huella_bloques`, palabras, último autor, enviada/aprobada por y cuándo).
- `aula_docs_historial`, `aula_docs_comentarios`, `aula_docs_presencia`, `aula_docs_lotes`, `aula_docs_plantillas`.

## 6. Experiencia y calidad (para los dos frontends)

- Mismo diseño de Edvanta: tokens de `src/aula/aula.css` y
  `src/styles/edvanta-ds.css`, componentes de `src/aula/ui/*` (Button, Dialog,
  Form, Table, Tabs, Toast, States, Badge, Menu, Sortable). Manrope en la
  interfaz, Source Serif 4 en la hoja del editor. Sin emojis. Textos en español
  de Colombia, de tú.
- Todo con teclado y lector de pantalla: etiquetas, foco visible, `aria-*`.
- Celular: el estudio se puede consultar; el editor es para escritorio y tableta
  (en celular abre en modo lectura con aviso).
- Nada de cifras inventadas en el tablero: solo lo que viene de la API.

## 7. Pruebas y verificación

- Servidor: `npx vitest run --config vitest.api.config.js api/tests/docs-` y `node --check` de cada archivo tocado.
- Navegador: `npx vitest run src/__tests__/docs-`.
- Compilar sin pisar a los otros: `npx vite build --outDir /tmp/claude-0/s/186798020327/scratchpad/build-<parte>`.
  El `npm run build` final lo corre quien integra.
