# Edvanta Docs

El estudio donde se escriben, suben y publican las clases del Aula de Edvanta.
Sirve para dos cosas:

1. **Que Karla suba y edite sus propias clases** (cuenta `admin`): entra, busca
   cualquier curso del Aula, abre cualquier clase en el editor, sube clases desde
   Word y publica en vivo.
2. **Producir cursos en volumen con un equipo de asistentes** (cuentas
   `redactor`): importar cientos de cursos por CSV, repartirlos, escribir,
   revisar y publicar, con el avance a la vista.

Dirección propia: **https://docs.edvanta.co**. La misma aplicación funciona
también en **https://edvanta.co/docs** (y en desarrollo, en `/docs`).

Contrato entre las tres partes (servidor, editor y estudio): [`CONTRATO.md`](./CONTRATO.md).

## Roles

| Cuenta | Qué ve | Qué puede hacer |
|---|---|---|
| `admin` (administración del Aula) | Todos los cursos del Aula, el equipo, la importación, las plantillas | Todo: crear cursos, importar, asignar, editar cualquier clase, aprobar o devolver, **publicar en vivo** |
| `redactor` (asistente) | Solo los cursos que tiene asignados, como redacción o como revisión | Escribir y subir clases de sus cursos, armar unidades y clases, enviar a revisión; si revisa un curso, aprobar o devolver sus clases |

Un `redactor` no tiene aula: si entra a `/aula`, lo lleva a Edvanta Docs
(`homeFor`, `safeReturn` y `RequireAula` en `src/aula/session.jsx`).

## Pantallas

Todas las direcciones van relativas a la base: `docs.edvanta.co/cursos` o `edvanta.co/docs/cursos`.

| Dirección | Pantalla |
|---|---|
| `/` | Tablero. Para la administración, arriba: **Mis cursos**, **Subir clases desde Word** y **Crear un curso**; luego «Continuar donde quedaste», la meta de 1.000 cursos publicados, palabras del día y la semana, cursos y clases por estado, fechas límite, actividad y rendimiento del equipo. Para quien redacta: dónde quedó y su cola por fecha límite. |
| `/entrar`, `/recuperar`, `/acceso#token=…` | Entrar con la cuenta del Aula, pedir un enlace nuevo y crear la contraseña desde la invitación. |
| `/cursos` | Todos los cursos (la administración ve todos los del Aula, aunque no hayan pasado por Docs). Búsqueda por título, filtros (estado, redactor, lote, escuela, nivel, vencidos), orden, paginación en el servidor (25, 50 o 100 por página), selección múltiple con «elegir los N del filtro» y asignación en lote con reparto equitativo, fecha límite y prioridad. `?crear=1` abre «Crear curso». |
| `/cursos/:id` | El curso: estado de producción, **unidades y clases** (arrastrar y soltar, subir y bajar, mover a otra unidad, duplicar, borrar, crear en blanco o con plantilla y abrir de inmediato, **Subir clases desde Word**), **información** (título, descripciones, escuela, nivel, objetivos, público, etiquetas, portada), **equipo y plazos**, y **publicación** (qué cambia, qué impide publicar, a quién le llega, resumen y actualización obligatoria, «Ver en el Aula»). `?ver=informacion\|equipo\|publicar`, `?subir=word`. |
| `/cursos/:id/clases/:lessonId` | El editor de la clase, a pantalla completa (lo hace el agente del editor: `src/docs/editor/`). |
| `/revision` | Cola de clases enviadas a revisión: leer, aprobar o devolver con nota. |
| `/equipo` | Cuentas del equipo: crear una o muchas por CSV (con simulación previa), reenviar la invitación, suspender o reactivar, carga y ritmo de cada persona. |
| `/importar` | Importación masiva de cursos por CSV, con revisión fila por fila, envío por partes de 50 y reanudación. Historial de lotes. |
| `/plantillas` | Plantillas de clase (integradas y del equipo). |
| `/guia` | Guía de redacción. |
| `/cuenta` | Datos de la cuenta y cambio de contraseña. |

## Flujo para Karla: subir y editar tus clases

1. Entra en `docs.edvanta.co` con tu cuenta del Aula (o desde Edvanta Design,
   botón **Edvanta Docs**; o desde el menú de administración del Aula,
   **Formación → Edvanta Docs**).
2. **Mis cursos** → busca el curso por título → ábrelo. Cada clase tiene
   «Escribir»: abre el editor. El buscador de arriba (tecla `/`) encuentra
   clases por su texto.
3. Para subir clases desde Word: en el curso, **Subir clases desde Word** (o en
   la unidad, el enlace del mismo nombre), elige la unidad o crea una nueva y
   selecciona uno o varios `.docx`. Cada documento queda como una clase al
   final de la unidad, con su texto, tablas e imágenes. Si subes uno solo y
   salió sin avisos, se abre en el editor; si no, ves qué pasó con cada uno.
4. Para una clase nueva: «Agregar clase» → título → «En blanco» o una plantilla
   → **Crear y escribir** (abre el editor).
5. Publica: **Publicar cambios** (arriba en el curso o en la pestaña
   Publicación). Ves qué cambia, qué falta y a cuántas personas inscritas les
   llega; escribe el resumen de la versión y confirma. Al terminar,
   **Ver en el Aula**.

## Producción con asistentes

1. **Crear las cuentas** (`/equipo`): «Crear una cuenta» o «Crear muchas por CSV».
   El CSV lleva `nombre, apellido, correo` (hasta 500 por archivo):

   ```csv
   nombre,apellido,correo
   Ana,Ruiz,ana.ruiz@ejemplo.com
   Juan Pablo,Gómez,juan.gomez@ejemplo.com
   ```

   Primero se simula (qué cuentas se crean, cuáles ya existen, cuáles se
   omiten y por qué) y después se crean. Cada persona recibe un correo con el
   enlace `https://docs.edvanta.co/acceso#token=…` para crear su contraseña.
2. **Importar los cursos** (`/importar`): descarga la plantilla, llénala con una
   fila por clase y súbela (detalle abajo).
3. **Repartir**: en `/cursos`, filtra por el lote, «Elegir los N del filtro» →
   «Asignar, fecha y prioridad» → elige redactores y revisores, reparto
   equitativo (cada curso a una persona, por turnos) o todos a todos.
4. **Escribir y revisar**: cada asistente ve su cola en el tablero; envía las
   clases a revisión; quien revisa aprueba o devuelve con nota (`/revision`).
5. **Publicar**: con las clases aprobadas, la administración publica el curso.

## Formato del CSV de cursos

Una fila por clase. Columnas, en este orden (son las de la plantilla que se
descarga en `/importar`):

`curso, escuela, nivel, descripcion_corta, unidad, clase, subtitulo, minutos, redactor, revisor, fecha_limite, prioridad`

- `curso`, `unidad` y `clase` son obligatorias. Las filas del mismo curso
  forman un curso, y las de la misma unidad, una unidad, en el orden del archivo.
- Los datos del curso (escuela, nivel, descripción, fecha límite, prioridad)
  basta con ponerlos en su primera fila; si dos filas del mismo curso dicen cosas
  distintas, se avisa y vale la primera.
- `nivel`: `basico`, `intermedio` o `avanzado` (se aceptan con tilde y mayúsculas).
- `prioridad`: `alta`, `media` o `baja`.
- `fecha_limite`: `AAAA-MM-DD` (también se acepta `DD/MM/AAAA`).
- `redactor` y `revisor`: el correo de una cuenta que ya exista en el equipo.
- `minutos`: número entero entre 1 y 600.
- Guardado como CSV UTF-8 (Excel: «CSV UTF-8 (delimitado por comas)»); se
  acepta coma o punto y coma. Hasta 25.000 filas por archivo.

Ejemplo:

```csv
curso,escuela,nivel,descripcion_corta,unidad,clase,subtitulo,minutos,redactor,revisor,fecha_limite,prioridad
Curso de ejemplo: almacenamiento de medicamentos,Servicio farmacéutico,basico,"Qué se revisa al recibir, guardar y despachar medicamentos.",Unidad 1. Recepción técnica,Qué se revisa al recibir un pedido,Documentos y condiciones del producto,20,redactora@ejemplo.com,revisora@ejemplo.com,2027-03-15,alta
Curso de ejemplo: almacenamiento de medicamentos,,,,Unidad 1. Recepción técnica,Registro de la recepción,,15,redactora@ejemplo.com,revisora@ejemplo.com,,
Curso de ejemplo: almacenamiento de medicamentos,,,,Unidad 2. Condiciones de almacenamiento,Temperatura y humedad,,20,redactora@ejemplo.com,revisora@ejemplo.com,,
Curso de ejemplo: comunicación con el paciente,Comunicación interpersonal,intermedio,Cómo explicar un tratamiento con palabras sencillas.,Unidad 1. Escuchar,La primera conversación,,25,redactor@ejemplo.com,,2027-04-30,media
```

Cómo se procesa:

1. El navegador lee el archivo (papaparse), valida cada fila y agrupa cursos,
   unidades y clases. Los errores se muestran con su número de línea.
2. El servidor revisa por partes de 50 cursos (`POST /importar/revisar`): qué
   se crea, qué curso ya existe (no se duplica) y qué tiene errores.
3. Con el nombre del lote y la plantilla de las clases, se importa por partes
   de 50 (`POST /importar`), con barra de avance. La primera parte crea el lote;
   las siguientes lo reusan. Cada curso se crea completo o no se crea.
4. Si la importación se corta (red, cierre de la pestaña) o se pausa, el avance
   queda guardado en el navegador: al volver a elegir **el mismo archivo**,
   ofrece «Seguir donde iba».

## Publicación en vivo

Publicar crea una versión nueva del curso en el Aula (`publishCheck` y
`publishCourse` de `api/lib/aula/courses.js`). Antes de confirmar, el estudio muestra:

- **Qué cambia** desde la versión publicada (clases y unidades nuevas,
  cambiadas o retiradas; cambios de reglas).
- **Qué impide publicar** (con enlace a la clase) y **qué conviene revisar**.
- **A quién le llega**: inscritos que reciben la versión nueva al entrar, los
  que van a mitad y los que ya terminaron.
- El **resumen** de la versión (obligatorio si ya había una) y, si hay personas a
  mitad del curso, si la actualización es **obligatoria** para ellas.

La versión anterior queda en el historial. Mientras no se publique, lo que se
escribe en Docs no cambia lo que ve un participante.

## Despliegue del subdominio `docs.edvanta.co`

El frontend es el mismo build de Amplify; no hay un segundo proyecto. `main.jsx`
detecta el host (`esHostDeDocs`, `src/docs/base.js`): en `docs.*` monta Edvanta
Docs en la raíz (descargado aparte, sin el sitio), quita el texto estático de la
página, pone `noindex,nofollow` y retira el canonical.

1. **Amplify → la app de edvanta.co → Hosting → Custom domains → `edvanta.co` →
   Manage subdomains → Add**: subdominio `docs`, rama la misma de producción
   (la que sirve `edvanta.co`, hoy `main`). Guardar.
2. **DNS**: si el dominio está en Route 53 en la misma cuenta, Amplify crea el
   registro solo. Si no, crea el `CNAME` `docs` → el destino que muestra Amplify
   (`xxxx.cloudfront.net`) en el proveedor de DNS (en Cloudflare, en modo «DNS
   only», nube gris, para que Amplify pueda emitir el certificado). Espera a que
   Amplify marque el dominio como «Available» con SSL.
3. **API** (EC2): en AWS Secrets Manager, secreto `edvanta/api/produccion`:
   - `CORS_ORIGINS`: agrega `https://docs.edvanta.co` a la lista separada por
     comas (quedaría `https://edvanta.co,https://www.edvanta.co,https://docs.edvanta.co`
     más los orígenes que ya tenga). Sin esto el navegador bloquea las llamadas
     desde el subdominio.
   - `DOCS_URL`: `https://docs.edvanta.co` (los correos de invitación de los
     redactores llevan `DOCS_URL/acceso#token=…`).

   Desde la raíz del repo: `AWS_PROFILE=pharmarket bash deploy/aws-ec2/cargar-secretos.sh CORS_ORIGINS DOCS_URL`
   (pide los valores sin mostrarlos; Enter deja el actual). `edvanta-actualizar.timer`
   (`deploy/aws-ec2/actualizar.sh`) reescribe `api.env` y reinicia la API en
   menos de 2 minutos.
4. **Opcional**: variable de build `VITE_DOCS_URL=https://docs.edvanta.co` en
   Amplify (es el valor por defecto) para enlaces absolutos al estudio.
5. **Verificar**: abrir `https://docs.edvanta.co/entrar`, entrar con una cuenta
   `admin`, ver el tablero y abrir un curso. En la consola del navegador no debe
   haber errores de CORS hacia `api.edvanta.co`.

Notas de compatibilidad revisadas:

- `amplify.jsonc`: ninguna regla toca `/docs` ni las rutas del estudio.
  `"/" → /inicio.html` también responde en el subdominio, pero `main.jsx`
  reemplaza ese contenido por el estudio. Las 301 (`/cursos-gratis`,
  `/cursos/en-vivo/operacion-segura-servicio-farmaceutico`…) no coinciden con
  `/cursos/<número>`. Las direcciones del estudio que no son archivos caen en
  `spa_fallback` (`__aplicacion__.html`, ya con `noindex`).
- Una página estática del sitio con el mismo nombre que una del estudio (por
  ejemplo `/cursos`) se descarga en el subdominio, pero se reemplaza al cargar.
  Si algún día `scripts/redirecciones-antiguas.mjs` escribiera una redirección
  para una ruta del estudio (`/entrar`, `/equipo`, `/importar`, `/revision`,
  `/plantillas`, `/guia`, `/acceso`, `/recuperar`), también se aplicaría en el
  subdominio: no dar de alta direcciones antiguas con esos nombres.
- `customHttp.yml`: `/docs/**` sin caché (`no-store`), como `/aula/**`.
  `public/robots.txt`: `Disallow: /docs`.
- La sesión es la cookie `aula_session` de `api.edvanta.co`: `docs.edvanta.co`
  es del mismo sitio (`edvanta.co`), así que viaja con `credentials: 'include'`
  igual que desde `edvanta.co`.
- Quien entra a Edvanta con Google lo hace en `edvanta.co` (la sesión de Google
  no cruza subdominios); desde ahí, `edvanta.co/docs` abre el estudio con esa
  cuenta.

## Código

- `src/docs/DocsApp.jsx`: rutas y proveedores. `src/main.jsx` la monta en el
  subdominio; `src/App.jsx`, en `/docs/*`.
- `src/docs/base.js`, `api.js`, `session.jsx`: base de rutas, cliente de la API y sesión.
- `src/docs/marco/`: marco (menú lateral según permisos, buscador global, menú
  de cuenta) y guardia de sesión.
- `src/docs/pages/`: tablero, acceso, cursos, revisión, equipo, importar,
  plantillas, guía, cuenta.
- `src/docs/curso/`: página del curso (estructura, información, equipo y
  plazos, publicación, subir desde Word, elegir curso).
- `src/docs/lib/`: funciones puras (estados, CSV, esquema de unidades, reparto).
- `src/docs/editor/`: el editor de clases (otro agente).

## Pruebas

```bash
npx vitest run src/__tests__/docs-
npx vite build --outDir /tmp/build-docs   # sin pisar dist/
```
