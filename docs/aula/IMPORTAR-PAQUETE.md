# Importar un curso desde un paquete

Un **paquete** es un archivo JSON con un curso completo (unidades, clases,
bloques, quizzes, foros, actividades y calificación) más la lista de los
archivos que usa. Sirve para cargar en el aula un curso escrito fuera del
panel **sin que su contenido pase por este repositorio**, que es público.
Es la vía para los cursos privados de empresa cuyo material es de la
empresa (fichas, cartillas, guiones de visita).

## Cómo se usa

1. En `/aula/admin/cursos`, botón **Importar paquete**.
2. Elegir el `.json`. El panel lo revisa (`POST /api/aula/admin/courses/importar/revisar`)
   y muestra el título, el tipo y la lista de archivos.
3. Si es una capacitación privada, elegir la empresa. El panel propone la
   del paquete (`empresa.nombre`): la existente con ese nombre, o crearla.
4. Elegir los archivos desde el computador, todos a la vez: se emparejan
   por nombre con `archivos[].nombre`, sin distinguir mayúsculas ni la forma
   Unicode, y aceptando los sufijos de copia que añade el navegador
   («Ficha (1).pdf»). Un archivo con otro nombre se elige en su fila
   («Elegir»), siempre con la misma extensión. Se suben con propósito
   «contenido».
5. **Importar curso** (`POST /api/aula/admin/courses/importar`). El curso
   queda en **borrador**; se revisa con la vista previa y se publica desde
   el editor, como cualquier otro.

Todo ocurre en una transacción: si una clase, un quiz o un archivo no
cumple, no se crea nada y el error dice dónde está («Unidad 2, clase 3,
bloque 1: …»). Solo lo usa quien administra el aula. Queda en la
auditoría como `curso.importar`.

## Volver a importar un paquete actualizado

Un curso publicado no se actualiza desde un paquete: se importa uno nuevo.
Al **publicar** un curso de empresa que salió de un paquete, los cursos
publicados antes en la misma empresa y con el **mismo título** le pasan
sus asignaciones vigentes (con su fecha límite, y con eso las personas
quedan inscritas) y se archivan (`reemplazarAnterioresAlPublicar` en
`api/lib/aula/capacitaciones-reimportadas.js`). El enlace del curso
archivado abre el nuevo. El avance hecho en el curso anterior no pasa:
cada persona empieza el nuevo.

Un curso duplicado desde el panel, o uno que no salió de un paquete, no
reemplaza a nadie aunque tenga el mismo título. El curso sembrado desde el
repositorio que se volvió a importar con sus archivos se ordena igual al
arrancar la API (`ordenarCapacitacionesReimportadas`).

## Formato (versión 1)

```json
{
  "formato": "edvanta-paquete-curso",
  "version": 1,
  "empresa": { "nombre": "Laboratorio S.A.S." },
  "curso": { "title": "…", "kind": "empresa", "shortDescription": "…", "passingScore": 70, "maxAttempts": 2 },
  "archivos": [
    { "clave": "ficha-tecnica", "nombre": "Ficha técnica.pdf" }
  ],
  "unidades": [
    {
      "title": "Unidad 1",
      "description": "…",
      "clases": [
        {
          "title": "Clase 1",
          "subtitle": "…",
          "durationMinutes": 30,
          "isRequired": true,
          "bloques": [
            { "type": "destacado", "data": { "tone": "advertencia", "title": "…", "html": "<p>…</p>" } },
            { "type": "experiencia", "data": { "…": "…" } },
            { "type": "pdf", "archivo": "ficha-tecnica", "data": { "title": "…" }, "allowDownload": false }
          ]
        }
      ],
      "quiz": { "title": "…", "weight": 30, "questions": [ … ] },
      "foros": [ { "title": "…", "centralQuestion": "…", "gradingMethod": "directa", "weight": 10 } ],
      "actividades": [ { "title": "…", "instructionsHtml": "<p>…</p>", "weight": 60, "gradingMethod": "rubrica", "rubric": { … } } ]
    }
  ],
  "calificacion": { "components": { "activities": 60, "quizzes": 30, "forums": 10 }, "passingScore": 70, "maxAttempts": 2 }
}
```

- `curso`: los mismos campos que «Nuevo curso» e «Información»
  (`readCourse` en `api/lib/aula/courses.js`). `companyId` lo pone el panel.
- `archivos`: `clave` en minúsculas, números y guiones; `nombre` es el
  nombre del archivo en el computador de quien importa. Un archivo
  declarado y no usado es opcional. Con `"opcional": true`, uno usado
  tampoco frena la importación: si no se sube, los bloques que lo usan no
  se crean (`resumen.omitidos`). Sirve para piezas que todavía se están
  haciendo; se agregan después en el editor o con una reimportación.
- `bloques`: `type` y `data` como en el editor (`api/lib/aula/blocks.js`).
  Los que llevan archivo (`pdf`, `presentacion`, `imagen`, `infografia`,
  `video`, `audio`) lo nombran en `archivo` con su clave; el importador
  pone `data.fileId`. Video y presentación con `data.source: "enlace"` no
  llevan archivo. `archivos` (varios archivos para descargar, con el botón
  «Descargar todo») nombra cada uno en `data.items[].archivo`, con su
  `label` y su `description`; un archivo `opcional` que falta se quita de
  la lista, y si no queda ninguno el bloque se omite. `galeria` no se
  importa en esta versión. `allowDownload` es `false` si no se indica.
- `experiencia`: el esquema de `api/lib/experiencia.js`, igual que en
  `contenido/experiencias/`. Incluye `dialogos`: diálogos de visita que se
  leen turno a turno, con el paso de la visita, los códigos de respuesta
  autorizada, la pieza que se muestra y momentos de decisión en los que
  quien estudia elige qué diría (exactamente una opción correcta).
- `quiz` (uno por unidad), `foros` (hasta 4) y `actividades` (hasta 5):
  los mismos campos que el panel de autoría (`readQuiz`, `readForum`,
  `readActivity` en `api/lib/aula/authoring.js`). Se crean **publicados**:
  aparecen en cuanto se publique el curso.
- `calificacion` (opcional): como «Configuración académica»; los pesos de
  los componentes deben coincidir con los de los recursos publicados.

Límites: 30 unidades, 40 clases por unidad, 40 bloques por clase y 120
archivos. El cuerpo del pedido admite hasta 4 MB de JSON.

## Dónde viven los paquetes

Por defecto, fuera del repositorio. Un paquete con material de una
empresa (o con afirmaciones de su marca que aún no tienen registro
sanitario) no se guarda en ninguna carpeta versionada: se entrega a quien
administra y se importa con su sesión.

La excepción son los paquetes que la dueña de Edvanta decide publicar en
el repositorio, sabiendo que el repositorio es público: van en
`api/data/cursos-empresa/` (sin archivos; los documentos los entrega la
empresa por sus canales).

## Cursos sembrados desde el repositorio

Al arrancar, la API crea cada paquete de `api/data/cursos-empresa/*.json`
una sola vez (`api/lib/aula/paquetes-sembrados.js`), en una transacción:
importa el paquete, guarda los dominios de la empresa, **publica** el
curso y lo **asigna a la empresa**. Queda una fila en
`aula_paquetes_sembrados` con la `clave` del paquete. Después el curso se
administra en el panel: cambiar el JSON no cambia el curso, y borrarlo en
el panel no lo vuelve a crear. Si algo falla, no queda nada a medias; el
error queda en la fila y en el log, y se reintenta en el siguiente
arranque.

Campos extra del paquete sembrado:

```json
{
  "clave": "liratida-pharmarket",
  "empresa": { "nombre": "Pharmarket AI S.A.S.", "dominios": ["pharmarket.co"] },
  "archivos": []
}
```

Hoy hay uno: `liratida-pharmarket.json`, el entrenamiento LIRATIDA® de la
fuerza comercial de Pharmarket (6 unidades, 22 clases, con la unidad del Plan de Marketing 2027,
más una clase opcional de introducción en podcast, tomada del Curso de liraglutida de Edvanta).

### Publicar un contenido nuevo de un paquete ya sembrado

Editar el JSON no cambia un curso que ya se sembró. Para que la API publique
la versión nueva sola, sube `"revision"` en el paquete (2, 3…) y fusiona a
`main`. En el siguiente arranque la API aplica la revisión **en el curso
vigente** (el publicado más reciente con el mismo título en la misma
empresa), sin crear otro (`api/lib/aula/revision-en-el-lugar.js`):

- cada clase del paquete se busca por su título y recibe su contenido
  nuevo: la experiencia y el destacado se actualizan, el PDF o el kit de
  descarga que falta se agrega y el que ya está se deja;
- lo que se agregó a mano en el panel se conserva, al final de la clase;
- se publica una versión nueva y quien estaba inscrito pasa a ella. Las
  clases conservan su id, así que **nadie pierde su avance**.

Si una clase del paquete no está en el curso (se cambió la estructura: una
clase nueva, otro título), la revisión no se aplica y queda con su error.
Una clase nueva se agrega con una migración, como
`315_liratida_clase_podcast.sql`, y después el paquete la lleva. Con
`"revisionCursoNuevo": true` la revisión se importa como curso nuevo, el
anterior le pasa sus asignaciones y queda archivado; el avance no pasa.
Cada revisión se aplica una sola vez (fila `<clave>@revision-N` en
`aula_paquetes_sembrados`, con el error si falló). El estado se consulta en
`https://api.edvanta.co/api/health/cursos-empresa`.

Los PDF de la empresa no van en el repositorio. El paquete los declara en
`"archivos"` con `"opcional": true`, y `"buscar"` puede listar otros nombres
con que se subieron. Al sembrar o al aplicar una revisión, la API busca esos
archivos entre los que ya se subieron con «Importar paquete» para un curso de
empresa con el mismo título, aunque ese curso ya esté archivado
(`archivosYaSubidos` en `api/lib/aula/paquetes-sembrados.js`). Compara el
nombre sin mayúsculas ni el « (1)» que agrega Drive, y si hay varias copias
toma la última subida. Si no encuentra un archivo, deja por fuera el bloque
que lo usa. Al aplicar una revisión, si un archivo no está en las clases, la
API lo busca también en **Materiales de campo** de la empresa: cualquier
pieza que no se haya borrado (publicada, en borrador, retirada o vencida, con
o sin registro sanitario; la publicada primero), con ese nombre de archivo, con el código
del archivo (`"codigo": "PM-CO-000016"`) o, si el archivo se llama distinto,
con las palabras clave del paquete en el título de la pieza o el nombre de su
archivo (`"palabras": [["ficha", "tecnica"], ["smpc"]]`: basta un grupo
completo; sin tildes ni mayúsculas). Cada pieza sirve a un solo archivo, y
solo si es del mismo tipo (un PDF para un PDF). Una pieza que es un enlace
(Drive u otro sitio, sin archivo subido al aula) entra como bloque «enlace»
en el lugar de su PDF, y después del kit si la clase no tiene ese PDF; el
enlace abre donde esté guardado, así que quien lo abra necesita permiso allí.
Con `"piezasSinClave": { "clase": "<título de la clase>", "descripcion": "…" }`,
toda pieza de la empresa que no es ninguno de los archivos del paquete (las
láminas, por ejemplo) entra al final de esa clase con su propio título
(«Material de campo · <título>») y su resumen, o esa descripción si no tiene:
como enlace, o como PDF copiado si la pieza tiene su PDF en el aula. La copia como
contenido de clase (otro objeto en el almacenamiento, bajo `paquetes/`, para
que retirar la pieza no rompa la clase). Una pieza publicada sigue su sello:
si solo se muestra, queda en la clase sin descarga y no entra al kit de
salida de campo. Una sin publicar se descarga como diga el paquete. No hace
falta otra revisión cuando se sube una pieza: cada 15 minutos la API revisa
Materiales de campo y la pieza entra sola a las clases que la usan y al kit
(`sincronizarArchivosDePaquetes`). Esa puesta al día solo agrega o actualiza
bloques con archivo, deja el texto de la clase como esté y publica una
versión solo si algo entró (`ARCHIVOS_PAQUETES=apagado` la detiene). En
`/api/health/cursos-empresa` cada archivo dice si ya está en las clases y el
estado de su pieza (`publicado`, `borrador`, `retirado`, `vencida`, o `false`
si ninguna pieza tiene ese archivo). En LIRATIDA® son los 9 PDF del material de campo: ficha técnica,
fichas comerciales, ficha resumida, tríptico, diálogo de visita y las tres
cartillas, cada uno dentro de las clases que lo usan.

## Empresas por dominio de correo

Una empresa puede declarar los dominios de su correo corporativo (ficha
de la empresa → «Dominios de correo», columna `aula_companies.email_domains`).
Quien entra al aula con un correo **confirmado** de ese dominio queda en la
empresa y recibe los cursos asignados a la empresa
(`api/lib/aula/dominios-empresa.js`):

- Correo confirmado quiere decir `aula_users.email_verified_at` (306): lo
  marca entrar con la cuenta de Edvanta cuyo correo ya se confirmó
  (`email_confirmed_at` de Supabase, o Google) o canjear un enlace del aula
  enviado al correo. Con eso se aplica en cualquier entrada: contraseña,
  sesión que ya estaba abierta o al abrir el enlace del curso.
- Para dar acceso de una vez a una lista de personas: Participantes →
  Importar, con la empresa en la columna «empresa». Quedan inscritas al
  curso de la empresa y reciben la invitación por correo. Los correos no
  se guardan en el repositorio.
- Solo aplica a participantes sin empresa; nunca mueve a nadie de una
  empresa a otra.
- No se aceptan dominios de correo gratuito (gmail.com, hotmail.com…).

Quien abre el enlace de un curso de empresa sin ser de ella recibe 403
`curso_institucional` y el aula le muestra «Este curso es de uso
institucional», la invitación a preguntar por los paquetes por WhatsApp
y, si la empresa tiene dominios, con qué correo debe entrar su equipo.
