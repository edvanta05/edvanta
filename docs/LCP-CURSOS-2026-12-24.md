# LCP móvil de los cursos: diagnóstico, cambios y medición (24–25 de diciembre de 2026)

Rama: `claude/admiring-volta-dlhifi`. **No se publicó nada en producción ni se pidió ninguna validación en Google.** Todo lo de abajo es laboratorio. Search Console se mide con visitas reales (percentil 75, 28 días) y no se puede dar por corregido con estos números.

## 1. Resumen

| | Antes | Después |
|---|---|---|
| BPM, LCP móvil (Lighthouse, mediana de 5) | 993 ms (975–1653) | 954 ms (951–963) |
| Diabetes, LCP móvil (Lighthouse, mediana de 5) | 1353 ms (1202–1655) | 955 ms (953–964) |
| BPM y diabetes, TBT móvil (Lighthouse, mediana) | 55 y 68 ms | 23 y 32 ms |
| Cuándo aparece la cabecera final del curso (celular lento) | ≈ 5,0 s (React reemplaza la página de la API) | ≈ 0,8 s (viene en el HTML) |
| Del catálogo a una ficha sin recargar (celular lento) | ≈ 2,8–3,2 s | 0,8–1,9 s |
| Controles: inicio, INVIMA y carrera, LCP móvil (Lighthouse) | 2252 · 1653 · 1652 ms | 1501 · 1356 · 1204 ms |
| Caché del navegador para `/assets/*.js` y `*.css` | 3 s (producción) | 1 año `immutable` en la regla propuesta, **pendiente de aplicar en AWS** |

- **Objetivo interno (cursos < 2,0 s en la mediana móvil): cumplido en laboratorio.** En Lighthouse da ≈ 0,95 s y en la medición directa 0,80–0,82 s, sin empeorar el LCP de los controles.
- **Lo que la primera versión empeoraba ya está corregido** (segunda ronda, sección 4):
  - el TBT de las fichas (había subido a 168 y 195 ms) queda ahora por debajo del de `main`;
  - el CLS de diabetes baja de 0,029 a 0,001 en Lighthouse móvil;
  - la navegación interna pasa de ≈ 3 s a 0,8–1,9 s.
- **Lo que sigue peor que en `main`** (sección 6):
  - Las fuentes web se aplican más tarde en las fichas: en el perfil lento, 2,0 s → 4,9 s.
  - El HTML de las fichas pesa ≈ 4 KB más comprimido.
  - Quien ve un enlace a un curso durante 3 s baja el código de la ficha aunque no entre.
- **Auditoría del resto del sitio** (sección 11): favicon (daba 404 en todas las páginas, también en producción), índice `/articulos` (Lighthouse móvil 58 → 87, TBT 1,92 → 0,15 s), foto del héroe de tres escuelas precargada, una sola consulta a «mis cursos» por ficha, Fraunces alojada en edvanta.co, contraste del inicio y pestañas de `/cuenta`. Buenas prácticas pasa de 96 a 100 en todas las plantillas menos las fichas.
- Los 2,3 s de PageSpeed no se reproducen igual en local, porque aquí la red y el servidor son distintos. La comparación vale entre «antes» y «después» medidos en el mismo entorno.

## 2. Método

- **Builds comparados:** `main` en `2ada325` (antes) y esta rama (después), los dos con el proceso de Amplify (`amplify.jsonc`): `npm run build`, `prerenderizar-desde-api.mjs`, `redirecciones-antiguas.mjs`, `plantilla-de-respaldo.mjs` y `amplify-urls-limpias.mjs`, con `VITE_API_URL=https://api.edvanta.co`.
- **Servidor de prueba:** HTTP/2 local que imita Amplify (reescrituras de `amplify.jsonc`, URL limpias, respaldo de la SPA, 404 sin caché y la cabecera por defecto de CloudFront). Reenvía a la API pública solo GET y HEAD; cualquier escritura responde 503. No se procesó ninguna compra.
- **Lighthouse 12** (modo navegación, simulación como PageSpeed): móvil (Moto G Power, 412 px, densidad 1,75, red y CPU simuladas) y escritorio. 5 rondas por página en móvil y 3 en escritorio. Las tablas de la sección 5 son de una sola sesión (25-dic-2026): `main` y el build final, uno tras otro página por página. Reemplazan las de la primera entrega, medidas en otra sesión.
- **Medición directa** (Chrome con la red y la CPU limitadas de verdad, mismo perfil móvil: 562,5 ms de RTT, 1,47 Mbps, CPU ×4; escritorio: 40 ms, 10 Mbps): pestaña nueva y caché vacía, 3 rondas. Registra cada candidato LCP con su elemento y su tamaño, FCP, CLS, bytes, montaje de React y capturas de la primera pantalla. La «visita con caché» es una segunda visita normal 6 s después de la primera.
- **Letras del equipo de prueba:** este entorno tiene Inter instalada en el sistema, así que antes de que lleguen las fuentes web el texto ya sale en Inter. Un Android no la tiene: allí la letra de respaldo es Roboto, sin el ajuste de `'Inter Fallback'`, que se apoya en Arial. Por eso el CLS, el cambio de fuente y las tareas largas («Perfil Android», sección 5) se midieron también con Roboto como letra del sistema y sin la Inter instalada («perfil Android»), y con una traza de Chrome para ver cada tarea larga.

## 3. Diagnóstico de los cursos

1. **El HTML de las fichas no era la ficha.** La API (`api/lib/html-de-ficha.js`) devolvía `#root > main > .ed-prose` con un H1 sencillo, y el CSS crítico era el de otra plantilla, sin las reglas del héroe. React (`src/pages/FichaDeCurso.jsx`) montaba con `createRoot` y reemplazaba todo por `main.pg.cu`, `.u-h` y `h1.h1.md`. En el celular lento ese reemplazo se veía a los ≈ 5,0 s (secuencia en `docs/lcp-2026-12-24/bpm-movil-secuencia.jpg`). En escritorio, el LCP era la foto que React pintaba a los ≈ 700 ms.
2. **¿Un segundo candidato LCP?** En la página de la API, el LCP móvil era su párrafo largo (88 218 px², a los 0,78 s), y la cabecera de React, más pequeña, no generaba un candidato nuevo en este perfil. La estructura distinta, por sí sola, no explicaba el LCP. Sí lo hizo al poner la cabecera de React en el HTML: el resumen (`p.ld`) se pintaba con la fuente de respaldo (43 920 px², 0,8 s) y React lo volvía a pintar con Inter y Manrope (44 516 px², 2,8 s). Era un nodo nuevo, más grande, y por tanto **un segundo candidato tardío**. Se corrigió con las fuentes después de la ficha (sección 4).
3. **Lighthouse cuenta lo que termina antes del LCP observado.** Con la carga sin limitar, `load` llegaba antes del primer pintado y el guion de carga pedía las hojas y la aplicación antes de que hubiera texto (empezaban a los 75–115 ms, con el primer pintado a los 107–163 ms). La foto del héroe, debajo de la primera pantalla en el celular, recibía prioridad media por ser de las primeras imágenes. Lighthouse sumaba todo eso a su estimación y el LCP de una misma página saltaba de 1,2 a 1,9 s.
4. **CSS crítico a 360, 390 y 430 px:** la plantilla nueva `curso` se genera con las cuatro hojas que usa la ficha. Con solo el CSS crítico, con las hojas completas y con React, las cajas de la primera pantalla coinciden a 360, 390, 412, 430 y 1350 px en BPM, hipertensión y asistente administrativo. Solo se mueven dos cosas que ya se movían: la nota del precio cuando llega el precio del certificado, y en diabetes la fila de la valoración cuando llegan las opiniones (CLS 0,030, igual antes y después; corregido en la segunda ronda, sección 4).

**Hipótesis descartadas:**

- **Hidratación** (`hydrateRoot`): el primer render depende de datos que llegan después (oferta, nota del precio), así que el HTML no coincidiría siempre.
- **`font-display: block` u `optional`:** la tarea pide conservar `swap`.
- **Precargar las fuentes:** no llegan antes del primer pintado y competían con el HTML.
- **Precargar los trozos de la ficha en su propia carga:** son unos 130 KB comprimidos en 34 archivos que competirían con la página. Para la navegación interna sí se precargan, pero cuando la página de origen ya cargó (sección 4).
- **Aplicar juntas las cuatro hojas para bajar el TBT:** probado, el TBT no cambió (BPM 177 ms, diabetes 201 ms). Lo bajó el montaje con `startTransition` (sección 4).

## 4. Cambios

**Fichas de curso (cabecera final en el HTML)**

- `src/ssr/cabeceraDeCurso.jsx` (nuevo): dibuja el primer render de `FichaDeCurso` con el mismo componente (`renderToStaticMarkup`, `MemoryRouter` y los mismos proveedores) y corta hasta antes de la barra de secciones. Exige un solo H1.
- `scripts/lib/cabecera-de-curso.mjs` (nuevo): monta esa cabecera en la página que guarda la API. Quita la miga y el H1 sencillos de la API (queda un solo H1), conserva el texto académico debajo, el canonical, los metadatos y los datos estructurados, y pone el CSS crítico `curso` y las cuatro hojas de la ficha. Si algo no coincide con lo esperado, la página se guarda como la dio la API.
- Fuentes después de la ficha: el `@font-face` de Inter y Manrope se aplica cuando React ya pintó la ficha (o a los 8 s; sin JavaScript, desde el principio). Siguen siendo locales y con `font-display: swap`.
- La foto del héroe va con `fetchpriority="low"` solo si la API ya escribió su precarga para escritorio (242 fichas; la restante no tiene esa precarga). En escritorio la sube esa precarga; en el celular queda fuera de la primera pantalla.
- `scripts/prerenderizar-desde-api.mjs`: aplica lo anterior a las 244 fichas del build. `scripts/css-critico.mjs`: plantilla `curso` y opción `--solo`. `src/styles/critico/curso.css`: generado.

**Guion de carga** (`scripts/lib/js-despues-de-pintar.mjs`)

- Pide las hojas y la aplicación después del primer pintado con contenido. Puede pedir varias hojas, en su orden.
- `load` ya no se adelanta al pintado si la pestaña está a la vista. En segundo plano o en una precarga sí pide la aplicación, y los 4 s quedan de respaldo.
- Las páginas sin contenido (respaldo de la SPA: `/cuenta`, `/carrito`, `/aula`) piden la aplicación en `DOMContentLoaded`. La validación funcional detectó que, sin esto, esas páginas esperaban los 4 s.

**Caché**

- `customHttp.yml`: un año `immutable` solo para `/assets/*.js`, `*.mjs` y `*.css`. `no-store` en `/api`, `/carrito`, `/cuenta` y `/aula`. Se quitaron `/assets/**`, `/fuentes/**`, `/img/**`, el favicon y el HTML.
- `scripts/verificar-cache.mjs` (nuevo, solo GET) y `docs/CACHE-AMPLIFY.md` (detalle en la sección 7).

**Imágenes**

- Copia de 768 px para todas las carpetas responsivas, y copias de 480/640/768/960 para las ocho fotos de 1440×811 de `/img/fotos` (184 archivos nuevos, ≈ 3,5 MB; ningún archivo existente cambió).
- `srcset` y `sizes` en la imagen principal de los artículos (HTML estático, React y su `preload`), con el mismo valor en los tres para que se baje un solo archivo, y con el ancho y alto reales del archivo.

**Segunda ronda (25-dic-2026): lo que la primera había empeorado**

- **Fila de la calificación** (`src/pages/FichaDeCurso.jsx`): mientras llegan las opiniones, la ficha usa las valoraciones que la API ya dejó en la página (`ficha.valoraciones`, las mismas de las estrellas de Google). La fila «★ · N opiniones» sale desde el primer pintado, también en el HTML, y ya no empuja los botones 77 px hacia abajo. `src/styles/critico/curso.css` se volvió a generar con esa fila.
- **Navegación interna** (`src/lib/precargaDeFichas.js`, nuevo; `src/main.jsx`, `src/App.jsx`):
  - Al ver un enlace a una ficha se precarga el código de la ficha, que es el mismo para todas. Espera a que la página pinte su contenido (`App` lo avisa) y 3 s más, con el navegador libre. Sin esa espera, en `/cursos`, cuyo HTML ya trae enlaces a fichas, retrasaba ≈ 0,7 s los datos del propio catálogo.
  - Al pasar el puntero, tocar o enfocar el enlace se piden también, en ese momento, los datos de ese curso. `FichaDeCurso` usa esa respuesta en vez de pedirla otra vez; vale un minuto y se usa una sola vez.
  - Nada de esto se hace con «ahorro de datos» ni en 2G. Tampoco para el curso en vivo, que tiene dirección `/curso-…` pero no es una ficha.
- **Fuentes** (`scripts/lib/cabecera-de-curso.mjs`):
  - Los dos archivos (`inter-es.woff2` y `manrope-es.woff2`, 57 KB) se bajan con prioridad baja en cuanto llega el código de la aplicación, que el guion de carga pide ya pintada la página. Al pintar React la ficha se aplican los dos juntos con `FontFace`, con un solo recálculo de la página. Si algo falla al bajarlos, se aplican como antes, con la hoja.
  - Dos variantes que se descartaron al medirlas:
    - Bajarlas justo después del primer pintado retrasaba ≈ 260 ms el código de la aplicación en el celular lento.
    - Bajarlas con el evento `load` las hacía entrar en la estimación de Lighthouse, porque en la carga sin limitar `load` llega antes del primer pintado: BPM subía de 0,95 a 1,43 s. `load` queda solo para los navegadores sin Resource Timing.
- **Montaje de React** (`src/main.jsx`): el primer render va dentro de `startTransition`, así que React lo hace por partes y no en una tarea de ~90 ms.

**Pruebas:**

- `src/__tests__/cabecera-de-curso.test.jsx` (nuevo) compara la cabecera estática con el render de React en cuatro fichas, una con calificaciones, y revisa la página guardada y el guion de las fuentes.
- `src/__tests__/precarga-de-fichas.test.js` (nuevo) cubre qué enlaces cuentan, cuándo se precarga (también la espera después de pintar) y el uso único de los datos.
- También se actualizaron `js-despues-de-pintar`, `imagenes-responsivas` y `velocidad`.

## 5. Resultados

### Lighthouse móvil (simulación como PageSpeed), 5 rondas

| Página | Dispositivo | Estado | LCP mediana (rango) ms | FCP ms | TBT ms | CLS | KiB imágenes | Avisos |
|---|---|---|---|---|---|---|---|---|
| BPM | móvil | antes | 993 (975–1653) | 993 | 55 | 0.000 | 34 | 1/1/1/1/1 |
| BPM | móvil | después | 954 (951–963) | 925 | 23 | 0.000 | 34 | 1/1/1/1/1 |
| Diabetes | móvil | antes | 1353 (1202–1655) | 1353 | 68 | 0.029 | 34 | 1/1/1/1/1 |
| Diabetes | móvil | después | 955 (953–964) | 925 | 32 | 0.001 | 34 | 1/1/1/1/1 |
| Inicio | móvil | antes | 2252 (1801–2297) | 1727 | 59 | 0.001 | 202 | 0/0/0/0/0 |
| Inicio | móvil | después | 1501 (1500–1530) | 1351 | 0 | 0.001 | 151 | 0/0/0/0/0 |
| INVIMA | móvil | antes | 1653 (1530–2251) | 1503 | 258 | 0.000 | 52 | 0/0/0/0/0 |
| INVIMA | móvil | después | 1356 (1351–1409) | 1356 | 129 | 0.000 | 46 | 0/0/0/0/0 |
| Carrera | móvil | antes | 1652 (1501–4583) | 1054 | 333 | 0.000 | 70 | 0/0/0/0/0 |
| Carrera | móvil | después | 1204 (1202–1206) | 1054 | 219 | 0.000 | 32 | 0/0/0/0/0 |

- La primera versión de esta rama daba en las fichas TBT de 168 ms (BPM) y 195 ms (diabetes) y CLS de 0,030 en diabetes.
- Comprobación en el build final, con la espera de la precarga, 2 rondas: BPM 973 ms (967–979) y inicio 1503 ms.
- Lighthouse no devolvió el selector del elemento LCP en estas corridas; el elemento sale de la medición directa, abajo.
- El aviso «The page loaded too slowly…» de las fichas sale igual antes y después: la ficha sigue pidiendo las opiniones.

### Lighthouse escritorio, 3 rondas

| Página | Dispositivo | Estado | LCP mediana (rango) ms | FCP ms | TBT ms | CLS | KiB imágenes | Avisos |
|---|---|---|---|---|---|---|---|---|
| BPM | escritorio | antes | 999 (972–1002) | 350 | 0 | 0.000 | 80 | 1/1/1 |
| BPM | escritorio | después | 321 (321–322) | 267 | 0 | 0.000 | 80 | 1/1/1 |
| Diabetes | escritorio | antes | 1043 (1004–1046) | 361 | 0 | 0.016 | 74 | 1/1/1 |
| Diabetes | escritorio | después | 321 (320–322) | 250 | 0 | 0.001 | 74 | 1/1/1 |
| Inicio | escritorio | antes | 605 (599–624) | 381 | 0 | 0.046 | 519 | 0/0/0 |
| Inicio | escritorio | después | 362 (361–363) | 322 | 0 | 0.046 | 709 | 0/0/0 |
| INVIMA | escritorio | antes | 482 (401–483) | 383 | 15 | 0.027 | 52 | 0/0/0 |
| INVIMA | escritorio | después | 362 (361–390) | 322 | 19 | 0.027 | 46 | 0/0/0 |
| Carrera | escritorio | antes | 444 (365–472) | 344 | 10 | 0.047 | 70 | 0/0/0 |
| Carrera | escritorio | después | 350 (323–350) | 310 | 2 | 0.047 | 32 | 0/0/0 |

En el inicio, los 709 KiB frente a 519 KiB no son imágenes nuevas. Son las mismas cinco portadas del carrusel, que la página pide 2,5 s después de cargar, igual en los dos builds. Con `main`, Lighthouse terminó antes de que llegaran y no las contó; con el build nuevo sí llegaron y las contó.

### Medición directa (red y CPU limitadas de verdad), 3 rondas

| Página | Visita | Estado | LCP mediana (rango) ms | Elemento LCP | FCP ms | CLS mediana | KiB imágenes | /assets: red · caché | LCP por ronda |
|---|---|---|---|---|---|---|---|---|---|
| BPM | 1.ª visita móvil | antes | 784 (776–792) | p 88218px² | 784 | 0.000 (máx 0.000) | 34 |  | 792/784/776 |
| BPM | 1.ª visita móvil | después | 800 (796–940) | p.ld 44516px² | 712 | 0.000 (máx 0.000) | 34 |  | 940/800/796 |
| Diabetes | 1.ª visita móvil | antes | 816 (780–888) | p 134232px² | 816 | 0.030 (máx 0.030) | 38 |  | 888/780/816 |
| Diabetes | 1.ª visita móvil | después | 816 (812–836) | h1.h1.md 27900px² | 728 | 0.001 (máx 0.001) | 38 |  | 836/816/812 |
| Inicio | 1.ª visita móvil | antes | 2000 (1996–2060) | img.ph 37904px² | 768 | 0.001 (máx 0.001) | 323 |  | 2000/2060/1996 |
| Inicio | 1.ª visita móvil | después | 1856 (1784–1968) | img.ph 37904px² | 800 | 0.001 (máx 0.001) | 284 |  | 1784/1856/1968 |
| INVIMA | 1.ª visita móvil | antes | 1512 (1364–1548) | img 72200px² | 756 | 0.000 (máx 0.000) | 52 |  | 1512/1548/1364 |
| INVIMA | 1.ª visita móvil | después | 1284 (1272–1296) | img 72200px² | 724 | 0.000 (máx 0.000) | 46 |  | 1272/1284/1296 |
| Carrera | 1.ª visita móvil | antes | 2692 (2672–2740) | img 81320px² | 744 | 0.000 (máx 0.000) | 70 |  | 2740/2672/2692 |
| Carrera | 1.ª visita móvil | después | 2016 (1964–2036) | img 81320px² | 736 | 0.000 (máx 0.000) | 32 |  | 2036/1964/2016 |
| BPM | 1.ª visita escritorio | antes | 700 (672–720) | img.ph 585189px² | 104 | 0.000 (máx 0.000) | 30 |  | 672/700/720 |
| BPM | 1.ª visita escritorio | después | 180 (168–180) | img.ph 585189px² | 80 | 0.002 (máx 0.002) | 34 |  | 180/180/168 |
| Diabetes | 1.ª visita escritorio | antes | 696 (688–700) | img.ph 542351px² | 108 | 0.016 (máx 0.016) | 38 |  | 700/688/696 |
| Diabetes | 1.ª visita escritorio | después | 172 (160–184) | img.ph 601193px² | 84 | 0.001 (máx 0.001) | 34 |  | 184/172/160 |
| Inicio | 1.ª visita escritorio | antes | 236 (228–236) | img.ph 887900px² | 112 | 0.039 (máx 0.039) | 314 |  | 236/228/236 |
| Inicio | 1.ª visita escritorio | después | 260 (224–272) | img.ph 887900px² | 80 | 0.039 (máx 0.046) | 314 |  | 224/260/272 |
| INVIMA | 1.ª visita escritorio | antes | 164 (136–176) | img 270848px² | 92 | 0.038 (máx 0.038) | 52 |  | 176/164/136 |
| INVIMA | 1.ª visita escritorio | después | 132 (124–132) | img 270848px² | 100 | 0.038 (máx 0.038) | 46 |  | 132/132/124 |
| Carrera | 1.ª visita escritorio | antes | 392 (368–396) | img 305440px² | 112 | 0.047 (máx 0.047) | 70 |  | 368/396/392 |
| Carrera | 1.ª visita escritorio | después | 200 (196–200) | img 305440px² | 112 | 0.043 (máx 0.043) | 32 |  | 196/200/200 |
| BPM | con caché, móvil | antes | 816 (716–884) | p 88218px² / (sin selector) 88218px² | 716 | 0.000 (máx 0.000) | 338 | 47 red · 47 caché | 884/716/816 |
| BPM | con caché, móvil | después | 724 (720–784) | p.ld 44516px² | 724 | 0.000 (máx 0.000) | 338 | 47 red · 47 caché | 724/720/784 |
| BPM | con caché, móvil | después + regla de caché | 724 (716–740) | p.ld 44516px² | 724 | 0.000 (máx 0.000) | 338 | 0 red · 47 caché | 740/724/716 |
| Diabetes | con caché, móvil | antes | 840 (832–876) | p 134232px² | 728 | 0.030 (máx 0.030) | 207 | 47 red · 47 caché | 840/832/876 |
| Diabetes | con caché, móvil | después | 732 (712–764) | h1.h1.md 27900px² | 732 | 0.001 (máx 0.001) | 207 | 47 red · 47 caché | 732/712/764 |
| Diabetes | con caché, móvil | después + regla de caché | 716 (700–724) | h1.h1.md 27900px² | 716 | 0.001 (máx 0.001) | 207 | 0 red · 47 caché | 700/724/716 |
| Inicio | con caché, móvil | antes | 736 (728–916) | img.ph 37904px² | 736 | 0.000 (máx 0.000) | 1251 | 32 red · 32 caché | 916/736/728 |
| Inicio | con caché, móvil | después | 732 (720–820) | img.ph 37904px² | 732 | 0.000 (máx 0.000) | 1153 | 32 red · 32 caché | 732/720/820 |
| Inicio | con caché, móvil | después + regla de caché | 736 (716–812) | img.ph 37904px² | 736 | 0.000 (máx 0.000) | 1153 | 0 red · 32 caché | 736/812/716 |
| INVIMA | con caché, móvil | antes | 696 (696–708) | img 72200px² | 696 | 0.000 (máx 0.000) | 0 | 57 red · 57 caché | 696/708/696 |
| INVIMA | con caché, móvil | después | 772 (704–792) | img 72200px² | 772 | 0.000 (máx 0.000) | 0 | 57 red · 57 caché | 704/772/792 |
| INVIMA | con caché, móvil | después + regla de caché | 688 (652–700) | img 72200px² | 688 | 0.000 (máx 0.000) | 0 | 0 red · 57 caché | 688/700/652 |
| Carrera | con caché, móvil | antes | 872 (728–896) | img 81320px² / (sin selector) 81320px² | 728 | 0.000 (máx 0.000) | 0 | 57 red · 57 caché | 896/728/872 |
| Carrera | con caché, móvil | después | 728 (688–744) | img 81320px² | 728 | 0.000 (máx 0.000) | 0 | 57 red · 57 caché | 688/728/744 |
| Carrera | con caché, móvil | después + regla de caché | 688 (672–716) | img 81320px² | 688 | 0.000 (máx 0.000) | 0 | 0 red · 57 caché | 688/716/672 |

- «/assets: red · caché» es la segunda visita: con la cabecera actual (`max-age=3`), cada archivo sale de la memoria y además vuelve a preguntar al servidor. Con la regla propuesta ninguno va a la red.
- BPM en el celular: antes 776–792 ms, después 796–940 ms (el máximo es la primera ronda). El HTML pesa 4,2 KB más comprimido (19,9 → 24,1 KB con gzip) y el resumen se pinta un cuadro después del encabezado. Sigue por debajo de 2,0 s y ahora es el contenido final, no una página que se reemplaza a los 5 s.
- Esta tabla se midió con Inter instalada en el sistema, así que su CLS no incluye el cambio de fuente. Las cifras con letras de Android están en la tabla siguiente.
- En la primera entrega, en 2 de 25 rondas con capturas del build nuevo (BPM a los 826 ms y carrera a los 769 ms, las dos en la primera ronda de su serie) apareció un cuadro en blanco después del primer pintado. No se repitió en las demás, incluidas cuatro primeras rondas adicionales de BPM, ni en el build anterior. Parece un artefacto de la captura, pero conviene mirarlo en el entorno de vista previa.

### Perfil Android: cambio de fuente, CLS y tareas largas

Mismo perfil móvil lento, con Roboto como letra del sistema y sin la Inter instalada (sección 2).

| | `main` | Primera versión | Ahora |
|---|---|---|---|
| CLS, BPM en el celular | 0,020 | 0,0027 | 0,0089 |
| CLS, diabetes en el celular | 0,044 | 0,033 | 0,0074 |
| CLS, BPM en escritorio | 0,0001 | 0,0029 | 0,0048 |
| CLS, diabetes en escritorio | 0,007 | 0,020 | 0,0027 |
| Fuentes aplicadas en la ficha (celular lento) | ≈ 2,0 s | ≈ 6,2 s | ≈ 4,9 s |
| Ficha pintada por React (celular lento) | ≈ 5,0 s | 4,68–4,76 s | 4,80–4,89 s |

- **Fuentes:** ahora se bajan de 2,37 a 3,3 s, en paralelo con los trozos de la ficha, y se aplican al pintarse la ficha.
- **CLS:** en BPM, en el celular, todo el CLS es un solo salto al cambiar la fuente: el H1 baja 4 px y se mueve el aviso de cookies.
- **Tareas largas** (traza de Chrome de BPM, suma del bloqueo de las tareas de más de 50 ms durante toda la carga):
  - 3 rondas alternadas: con `main` 164–342 ms (mediana 301); ahora 104–122 ms (mediana 110).
  - Una cuarta ronda suelta del build nuevo dio 211 ms.
  - La primera versión daba 159–370 ms en otra sesión.
  - Ya no está la tarea de ≈ 90–145 ms del montaje de React. Quedan la evaluación del código de la ficha (60–110 ms) y el diseño de la ficha (≈ 120 ms).

### Navegación interna (catálogo → BPM, sin recargar)

Perfil móvil lento, 3 rondas; se mide del clic a la cabecera de la ficha. En todas hay un solo H1 y no se recarga la página.

| | Antes | Ahora |
|---|---|---|
| Tocar el enlace nada más hacerlo visible | 2953–3201 ms | 1931–1993 ms |
| Tocarlo después de 2 s a la vista | 2762–2772 ms | 828–872 ms |
| Datos del propio catálogo al cargar `/cursos` | llegan a 4,69–4,74 s | llegan a 4,74–4,80 s |

Con la precarga sin la espera de 3 s, el clic tardaba 1,15–1,22 s en los dos casos, pero los datos del catálogo llegaban a 5,35–5,37 s. Por eso la espera.

## 6. Lo que empeora o queda pendiente

- **Fuentes:** en las fichas, Inter y Manrope se aplican cuando React ya pintó la ficha. En el perfil lento eso pasa a los ≈ 4,9 s; con `main` era a los ≈ 2,0 s. Hasta entonces el texto se ve con la fuente de respaldo. En un 4G normal pasa mucho antes.
- **Peso de las fichas:** el HTML pesa ≈ 4 KB más comprimido (BPM 19,9 → 24,1 KB y diabetes 21,6 → 25,7 KB), sobre todo por el CSS crítico `curso` incluido en la página (63,5 KB sin comprimir, 8 KB más que en la primera versión por la fila de la calificación).
- **La ficha de React tarda ≈ 60 ms más** en el celular lento, porque las fuentes se bajan al mismo tiempo que sus trozos.
- **Precarga del código de la ficha:** quien tiene un enlace a un curso a la vista durante 3 s, después de que pinte la página, baja ≈ 130 KB comprimidos de código aunque no entre. No se hace con «ahorro de datos» ni en 2G. Si alguien toca el enlace apenas lo ve, todavía tarda ≈ 1,9 s en el celular lento.
- **CLS de BPM en el celular, con letras de Android:** 0,0089 (con `main` era 0,020; en la primera versión, 0,0027). Lejos de 0,1.
- **Botón «Crear cuenta gratis»:** en este entorno la ventana muestra «El registro no está disponible en este momento», igual antes y después, porque el servicio de acceso no es alcanzable desde aquí.

## 7. Caché: evidencia y dónde aplicarla

En producción (24-dic-2026, solo GET; también con `node scripts/verificar-cache.mjs`):

```
/assets/index-JPJeY1OW.css   200  public, max-age=3, s-maxage=31536000, stale-while-revalidate=31536000  (server: CloudFront, x-amplify-cache: Hit)
/assets/index-D6grzImV.js    200  public, max-age=3, s-maxage=31536000, stale-while-revalidate=31536000
/assets/no-existe-…          200  text/html, no-cache        ← respaldo de la SPA
/assets/no-existe-…00000000.js 404 text/plain, no-store
/fuentes/*, /img/*, /        200  la cabecera por defecto (max-age=3)
seguridad                    x-content-type-options: nosniff · strict-transport-security: max-age=47304000
```

- **Quién pone los 3 s:** el CloudFront administrado de Amplify Gen 3 (`.github/workflows/deploy-amplify.yml`, `aws amplifygen3 deploy`). Producción no lee `customHttp.yml`: el archivo ya estaba en `main` y la cabecera sigue en 3 s. nginx y Coolify no sirven producción.
- **Validado en el entorno de prueba** (servidor local con `customHttp.yml`):
  - Los archivos con hash responden 200 con `public, max-age=31536000, immutable`.
  - `/assets/no-existe…` (HTML 200) queda en `no-cache` y un 404 en `no-store`.
  - Fuentes, imágenes, HTML, API y cabeceras de seguridad quedan sin cambio.
  - En la segunda visita, pasados más de 3 s, los 47 archivos de `/assets` salen de la memoria sin ir a la red.
  - Un archivo cambiado tiene otra dirección: el mismo código con otra `VITE_API_URL` dio `index-BiSxBMxC.js`, frente a `index-D6grzImV.js` en producción, mientras `index-JPJeY1OW.css`, sin cambios, conserva el nombre.
  - Con la regla anterior (`/assets/**`, `/fuentes/**`), el mismo guion marca el respaldo de la SPA y las fuentes sin hash guardados un año.
- **Pendiente en producción:** aplicar la regla en AWS (opción A de `docs/CACHE-AMPLIFY.md`, primero en `preview`) o en Cloudflare (opción B: Transform Rule de cabecera de respuesta, solo `/assets/` con extensión js/mjs/css y `http.response.code eq 200`). Después, `node scripts/verificar-cache.mjs https://<preview>` debe salir con 0. Hoy, en producción, sale con 2 («la regla de /assets aún no está»).

## 8. Imágenes

| Imagen | Antes (412 px, densidad 1,75) | Después | Otras pantallas |
|---|---|---|---|
| Portada «Servicio al cliente y paciente» (inicio) | `-960.webp`, 36 KB, para 646 px | `-768.webp`, 24 KB | 1366@1: 480 (13 KB); 1440@2: 960 (36 KB); 3×: original (86 KB) |
| «Profesionales estudiando» (artículo de la carrera) | original 1440×811, 71 KB, para 628 px | `-768.webp`, 31 KB | 1366@1: 768 (31 KB); 1536@1,25: 960 (41 KB); 2× y 3×: original (71 KB) |

- En todos los casos se baja un solo archivo por pantalla, sin repetir entre el HTML estático y React.
- Ninguna copia se muestra estirada: el archivo elegido siempre tiene al menos los píxeles que necesita la pantalla.
- La proporción se conserva y el espacio se reserva con el ancho y alto reales (1440×811). Con la etiqueta en 1200×600 y la copia más liviana, la foto movía la página al cargar (CLS 0,009 en el celular); con las medidas reales queda en 0, como antes.
- Ninguna imagen de la primera pantalla se volvió diferida.

## 9. Validación funcional (entorno de prueba, sin compras)

En celular (412 px) y escritorio (1366 px), antes y después, con los mismos resultados:

- Inicio con un H1.
- `/cursos` con 67 enlaces a fichas.
- Clic a BPM (navegación interna, un H1).
- «Crear cuenta gratis» abre la ventana de acceso.
- «Estudiar con certificado» lleva a `/carrito` con el curso y el total que da la API. El 25-dic eran $199.000 COP, igual con `main`; el 24-dic eran $60.000.
- `/cuenta` muestra su formulario con Google.

Ninguna petición de escritura salió del navegador. Las 2.202 pruebas del proyecto pasan (`npm test`: 97 + 63 archivos).

## 10. Publicación, reversión y seguimiento

**Requisitos para publicar** (con autorización):

1. Revisar y fusionar la rama en `main`. El flujo `deploy-amplify.yml` despliega solo.
2. El build de Amplify debe poder leer la API pública (`VITE_API_URL=https://api.edvanta.co`). Si `prerenderizar-desde-api.mjs` no puede preparar las cabeceras, avisa «Fichas sin cabecera» y deja las fichas como antes.
3. Aplicar la regla de caché en AWS o Cloudflare (sección 7) y comprobarla con `scripts/verificar-cache.mjs`.
4. Después de publicar:
   - registrar la fecha;
   - comprobar en el sitio público una ficha (un H1, cabecera final sin JavaScript, canonical igual), el carrito y `/cuenta`;
   - comprobar que `/favicon.ico`, `/favicon.svg` y `/apple-touch-icon.png` responden 200;
   - seguir el período móvil de 28 días en Search Console y CrUX antes de dar nada por corregido.

**Reversión:**

- Código: `git revert` de los commits de esta rama (o volver a desplegar `2ada325`). Las imágenes nuevas pueden quedarse: ningún archivo existente cambió.
- Caché: quitar la regla en AWS o Cloudflare. Como los nombres llevan hash, revertirla no deja a nadie con archivos viejos.

**Archivos modificados:** `customHttp.yml`, `docs/CACHE-AMPLIFY.md`, `scripts/css-critico.mjs`, `scripts/lib/cabecera-de-curso.mjs` (nuevo), `scripts/lib/js-despues-de-pintar.mjs`, `scripts/prerenderizar-articulos.mjs`, `scripts/prerenderizar-desde-api.mjs`, `scripts/variantes-de-imagenes.mjs`, `scripts/verificar-cache.mjs` (nuevo), `src/App.jsx`, `src/data/imagenesResponsivas.js`, `src/lib/precargaDeFichas.js` (nuevo), `src/main.jsx`, `src/pages/ArticuloPage.jsx`, `src/pages/FichaDeCurso.jsx`, `src/ssr/cabeceraDeCurso.jsx` (nuevo), `src/styles/critico/curso.css` (nuevo), pruebas en `src/__tests__/`, este informe con su secuencia de capturas y 184 imágenes nuevas en `public/img/`. De la auditoría (sección 11): `index.html`, `public/favicon.svg`, `public/favicon.ico` y `public/apple-touch-icon.png` (nuevos), `public/fuentes/fraunces-latin.woff2` y `fraunces-latin-ext.woff2` (nuevos), `public/fuentes/LICENCIAS.txt`, `scripts/lib/enlaces-del-inicio.mjs`, `scripts/prerenderizar-articulos.mjs`, `src/components/edvanta/Diploma.jsx`, `src/lib/misCursos.js`, `src/pages/FichaDeCurso.jsx`, `src/pages/ProfessionalAccount.jsx` y `src/styles/edvanta-inicio.css`.

## 11. Auditoría del resto del sitio (25 de diciembre)

Lighthouse con sus cuatro categorías (rendimiento, accesibilidad, buenas prácticas y SEO) en 15 plantillas, en celular y escritorio: las cinco páginas de arriba más `/cursos`, `/articulos`, un medicamento, una página de salud, una escuela, Feliz Sin Tiroides, AtenFarmaClinic, `/contigo`, `/guias` y `/cuenta`. Mismo entorno y mismos builds que en las secciones anteriores: «antes» es esta rama sin la auditoría (`753b8d8`).

**Hallazgos y lo que se hizo:**

| Hallazgo | Cambio |
|---|---|
| `/favicon.svg` daba 404 en todas las páginas, también en edvanta.co hoy: error en la consola, pestaña sin icono e icono genérico junto al resultado en Google. Nunca hubo un favicon en el repositorio. | `favicon.svg` con el emblema del logo, `favicon.ico` (16, 32 y 48 px; Google pide 48 px o múltiplos) y `apple-touch-icon.png` (180 px). |
| `/articulos`: el mapa estático (3.131 enlaces en 38 temas) se recalculaba con cada hoja de estilo; 2,5 s de estilo y diseño, TBT 1,9 s. | Cada tema del mapa va con `content-visibility:auto`: el navegador no lo dibuja hasta que está cerca de la pantalla. No se quitó ningún enlace y el HTML que lee Google es el mismo. |
| Escuelas: en tres de las cinco, el LCP es la foto del héroe, que React pinta tarde. | Precarga de esa foto desde el HTML (`FOTOS_QUE_LLEGAN_TARDE`). En calidad y en marketing el LCP es un párrafo del HTML y no se precarga. |
| Fichas, sin sesión: tres respuestas 401 seguidas de `/api/aula/me/courses`. La ficha volvía a preguntar cada vez que cambiaban sus datos. | La pregunta depende del curso y de si se puede inscribir, no del objeto de la ficha. Las preguntas que coinciden en el tiempo comparten la misma respuesta. Ya respondida, no se guarda: quien entra a su cuenta o se inscribe se ve así en la siguiente. |
| Fichas: el diploma pedía Fraunces a fonts.googleapis.com y fonts.gstatic.com. | Los mismos archivos variables (latino y latino extendido, licencia OFL) salen de `/fuentes`, como Inter y Manrope. El latino extendido solo se baja si un nombre lo necesita. |
| Inicio: el enlace de la tercera tarjeta tenía contraste 4,3:1. | Mismo tono, más oscuro: 4,6:1. |
| `/cuenta`: las pestañas «Ingresar» y «Crear cuenta» no tenían `role="tab"` dentro de su `tablist`. | `role="tab"` y `aria-selected`. |

**Resultados, Lighthouse móvil** (mediana de 3 cuando dice «3 rondas»; si no, 1 ronda):

| Página | Antes: rend. · LCP · TBT | Después: rend. · LCP · TBT |
|---|---|---|
| `/articulos` (3 rondas) | 58 · 4085 ms · 1920 ms | 87 · 3753 ms · 148 ms |
| Escuela de asuntos regulatorios (3 rondas) | 96 · 2701 ms · 40 ms | 97 · 2588 ms · 41 ms |
| `/contigo` (3 rondas) | 96 · 2702 ms | 96 · 2703 ms |
| INVIMA (3 rondas) | 90 · 1353 ms · 402 ms | 92 · 1353 ms · 353 ms |
| Diabetes (3 rondas) | 98 · 967 ms · 164 ms | 97 · 970 ms · 201 ms |
| Inicio · `/cursos` · `/guias` | 100 · 1504 · 1203 · 1203 ms | 100 · 1503 · 1204 · 1203 ms |

- **Buenas prácticas:** 96 → 100 en todas las plantillas menos las fichas, que siguen en 96 por la respuesta 401 que queda (ver abajo) y, solo en este entorno, por la miniatura de YouTube que no se puede resolver.
- **Accesibilidad:** inicio 96 → 100 y `/cuenta` 94 → 100. Las 15 plantillas quedan en 100, en celular y escritorio.
- **SEO:** 100, salvo el medicamento, la página de salud y `/cuenta` (69), que llevan `noindex` a propósito (100 de 101 medicamentos y 200 de 201 páginas de salud de la muestra). No se tocaron.

**Medición directa (celular lento):**

- `/articulos`: el LCP, un enlace del mapa que crecía al llegar Inter, pasa de 4,64 s a 2,80 s (perfil Android: 5,10 s → 2,82 s). El primer pintado no cambia (0,72–0,76 s).
- Foto del héroe de las escuelas: regulatorios 4,77 → 3,98 s, salud 4,67 → 4,10 s, habilidades blandas 4,96 → 4,10 s.
- Diploma de una ficha: Fraunces llega de `/fuentes/fraunces-latin.woff2` y se aplica. Las respuestas 401 por ficha bajan de 3 a 1.

**Probado y descartado: caras de respaldo sobre Roboto.** Las caras `Inter Fallback` y `Manrope Fallback` usan `local('Arial')`, y Android no trae Arial: allí no valen y el texto sale en Roboto sin ajustar. Se probaron caras calibradas sobre Roboto (con fontTools, igual que las de Arial) y se quitaron (commit `1f806ef`). Con ellas, el subtítulo del inicio ocupaba una línea más antes de llegar Inter (104 px en lugar de 78). Eso bajaba 26 px la foto del héroe, y el LCP pasaba de 1,40–1,85 s a 2,82–2,95 s en el celular lento. En Lighthouse móvil, el LCP del inicio, `/cursos`, `/guias`, FST y AFC subía de 1,2–1,5 s a 2,3–2,6 s. Sin ellas, esas páginas vuelven a su valor, y la mejora de `/articulos` se mantiene con `content-visibility`. Calibrarlas bien requiere medir con teléfonos Android reales, plantilla por plantilla.

**Queda pendiente:**

- **Una respuesta 401 por ficha sin sesión:** es la manera en que el aula dice «no hay sesión». Quitarla exige que la API responda 200 sin sesión, o una señal de sesión legible desde el navegador. Las dos cambian el contrato con el aula y no se hicieron.
- **Medicamentos:** LCP 4,1 s en Lighthouse móvil; el texto principal lo pinta React. La página de la muestra lleva `noindex`, como casi todas las de medicamentos.
- **`/contigo` y escuelas:** LCP de 2,6–2,7 s en Lighthouse móvil, algo por encima del umbral de «bueno» (2,5 s) en la simulación.
