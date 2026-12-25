# LCP móvil de los cursos: diagnóstico, cambios y medición (24–25 de diciembre de 2026)

Rama: `claude/admiring-volta-dlhifi`. **No se publicó nada en producción ni se pidió ninguna validación en Google.** Todo lo de abajo es laboratorio. Search Console se mide con visitas reales (percentil 75, 28 días) y no se puede dar por corregido con estos números.

## 1. Resumen

| | Antes | Después |
|---|---|---|
| BPM, LCP móvil (Lighthouse, mediana de 5) | 1106 ms (944–1654) | 967 ms (954–1032) |
| Diabetes, LCP móvil (Lighthouse, mediana de 5) | 1356 ms (1351–1802) | 955 ms (953–957) |
| Cuándo aparece la cabecera final del curso (celular lento) | ≈ 5,0 s (React reemplaza la página de la API) | ≈ 0,8 s (viene en el HTML) |
| Controles: inicio, INVIMA y carrera, LCP móvil (Lighthouse) | 2429 · 1803 · 1803 ms | 1502 · 1362 · 1204 ms |
| Caché del navegador para `/assets/*.js` y `*.css` | 3 s (producción) | 1 año `immutable` en la regla propuesta, **pendiente de aplicar en AWS** |

- **Objetivo interno (cursos < 2,0 s en la mediana móvil): cumplido en laboratorio**, en Lighthouse (≈ 0,96 s) y en la medición directa (0,78–0,84 s), sin empeorar el LCP de los controles.
- **Lo que empeora** (sección 6): el tiempo de bloqueo (TBT) de las fichas en Lighthouse móvil (100 → 168 ms en BPM y 92 → 195 ms en diabetes, todavía en el rango «bueno», por debajo de 200 ms en la mediana, con rondas sueltas por encima); las fuentes web llegan más tarde en las fichas (en el perfil lento, 2,0 s → 6,2 s); el CLS de escritorio de las fichas sube un poco (0,016 → 0,028 en diabetes).
- Los 2,3 s de PageSpeed no se reproducen igual en local: aquí la red y el servidor son distintos. La comparación vale entre «antes» y «después» del mismo entorno.

## 2. Método

- **Builds comparados:** `main` en `2ada325` (antes) y esta rama (después), los dos con el proceso de Amplify (`amplify.jsonc`): `npm run build`, `prerenderizar-desde-api.mjs`, `redirecciones-antiguas.mjs`, `plantilla-de-respaldo.mjs` y `amplify-urls-limpias.mjs`, con `VITE_API_URL=https://api.edvanta.co`.
- **Servidor de prueba:** HTTP/2 local que imita Amplify (reescrituras de `amplify.jsonc`, URL limpias, respaldo de la SPA, 404 sin caché y la cabecera por defecto de CloudFront). Reenvía a la API pública solo GET y HEAD; cualquier escritura responde 503. No se procesó ninguna compra.
- **Lighthouse 12** (modo navegación, simulación como PageSpeed): móvil (Moto G Power, 412 px, densidad 1,75, red y CPU simuladas) y escritorio. 5 rondas por página en móvil y 3 en escritorio.
- **Medición directa** (Chrome con la red y la CPU limitadas de verdad, mismo perfil móvil: 562,5 ms de RTT, 1,47 Mbps, CPU ×4; escritorio: 40 ms, 10 Mbps): pestaña nueva y caché vacía, 3 rondas. Registra cada candidato LCP con su elemento y su tamaño, FCP, CLS, bytes, montaje de React y capturas de la primera pantalla. La «visita con caché» es una segunda visita normal 6 s después de la primera.

## 3. Diagnóstico de los cursos

1. **El HTML de las fichas no era la ficha.** La API (`api/lib/html-de-ficha.js`) devolvía `#root > main > .ed-prose` con un H1 sencillo, y el CSS crítico era el de otra plantilla, sin las reglas del héroe. React (`src/pages/FichaDeCurso.jsx`) montaba con `createRoot` y reemplazaba todo por `main.pg.cu`, `.u-h` y `h1.h1.md`. En el celular lento ese reemplazo se veía a los ≈ 5,0 s (secuencia en `docs/lcp-2026-12-24/bpm-movil-secuencia.jpg`). En escritorio, el LCP era la foto que React pintaba a los ≈ 700 ms.
2. **¿Un segundo candidato LCP?** En la página de la API, el LCP móvil era su párrafo largo (88 218 px², a los 0,78 s), y la cabecera de React, más pequeña, no generaba un candidato nuevo en este perfil. La estructura distinta, por sí sola, no explicaba el LCP. Sí lo hizo al poner la cabecera de React en el HTML: el resumen (`p.ld`) se pintaba con la fuente de respaldo (43 920 px², 0,8 s) y React lo volvía a pintar con Inter y Manrope (44 516 px², 2,8 s). Era un nodo nuevo, más grande, y por tanto **un segundo candidato tardío**. Se corrigió con las fuentes después de la ficha (sección 4).
3. **Lighthouse cuenta lo que termina antes del LCP observado.** Con la carga sin limitar, `load` llegaba antes del primer pintado y el guion de carga pedía las hojas y la aplicación antes de que hubiera texto (empezaban a los 75–115 ms, con el primer pintado a los 107–163 ms). La foto del héroe, debajo de la primera pantalla en el celular, recibía prioridad media por ser de las primeras imágenes. Lighthouse sumaba todo eso a su estimación y el LCP de una misma página saltaba de 1,2 a 1,9 s.
4. **CSS crítico a 360, 390 y 430 px:** la plantilla nueva `curso` se genera con las cuatro hojas que usa la ficha. Con solo el CSS crítico, con las hojas completas y con React, las cajas de la primera pantalla coinciden a 360, 390, 412, 430 y 1350 px en BPM, hipertensión y asistente administrativo. Solo se mueven dos cosas que ya se movían: la nota del precio cuando llega el precio del certificado, y en diabetes la fila de la valoración cuando llegan las opiniones (CLS 0,030, igual antes y después).

**Hipótesis descartadas:**

- **Hidratación** (`hydrateRoot`): el primer render depende de datos que llegan después (oferta, nota del precio), así que el HTML no coincidiría siempre.
- **`font-display: block` u `optional`:** la tarea pide conservar `swap`.
- **Precargar las fuentes:** no llegan antes del primer pintado y competían con el HTML.
- **Precargar los trozos de la ficha:** son unos 130 KB comprimidos en 34 archivos.
- **Aplicar juntas las cuatro hojas para bajar el TBT:** probado, el TBT no cambió (BPM 177 ms, diabetes 201 ms).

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

**Pruebas:** `src/__tests__/cabecera-de-curso.test.jsx` (nuevo) compara la cabecera estática con el render de React en tres fichas y revisa la página guardada. También se actualizaron `js-despues-de-pintar`, `imagenes-responsivas` y `velocidad`.

## 5. Resultados

### Lighthouse móvil (simulación como PageSpeed), 5 rondas

| Página | Dispositivo | Estado | LCP mediana (rango) ms | FCP ms | TBT ms | CLS | KiB imágenes | Avisos |
|---|---|---|---|---|---|---|---|---|
| BPM | móvil | antes | 1106 (944–1654) | 1106 | 100 | 0.000 | 34 | 1/1/1/1/1 |
| BPM | móvil | después | 967 (954–1032) | 937 | 168 | 0.001 | 34 | 1/1/1/1/1 |
| Diabetes | móvil | antes | 1356 (1351–1802) | 1356 | 92 | 0.030 | 34 | 1/1/1/1/1 |
| Diabetes | móvil | después | 955 (953–957) | 925 | 195 | 0.030 | 34 | 1/1/1/1/1 |
| Inicio | móvil | antes | 2429 (2252–3042) | 1727 | 91 | 0.001 | 294 | 0/0/0/0/0 |
| Inicio | móvil | después | 1502 (1502–1530) | 1352 | 47 | 0.001 | 151 | 0/0/0/0/0 |
| INVIMA | móvil | antes | 1803 (1089–1806) | 1578 | 475 | 0.000 | 52 | 0/0/0/0/0 |
| INVIMA | móvil | después | 1362 (1353–1433) | 1362 | 265 | 0.000 | 46 | 0/0/0/0/0 |
| Carrera | móvil | antes | 1803 (1504–2259) | 1080 | 380 | 0.000 | 70 | 0/0/0/0/0 |
| Carrera | móvil | después | 1204 (1202–1230) | 1054 | 376 | 0.000 | 32 | 0/0/0/0/0 |

Comprobación en el build final, 3 rondas: BPM 964 ms (951–972), diabetes 964 ms (959–998), inicio 1500 ms (1500–1501). Lighthouse no devolvió el selector del elemento LCP en estas corridas; el elemento sale de la medición directa, abajo. El aviso «The page loaded too slowly…» de las fichas aparece igual antes y después (la ficha sigue pidiendo opiniones).

### Lighthouse escritorio, 3 rondas

| Página | Dispositivo | Estado | LCP mediana (rango) ms | FCP ms | TBT ms | CLS | KiB imágenes | Avisos |
|---|---|---|---|---|---|---|---|---|
| BPM | escritorio | antes | 971 (958–972) | 341 | 0 | 0.000 | 80 | 1/1/1 |
| BPM | escritorio | después | 323 (286–350) | 271 | 0 | 0.010 | 80 | 1/1/1 |
| Diabetes | escritorio | antes | 1039 (1017–1041) | 370 | 0 | 0.016 | 74 | 1/1/1 |
| Diabetes | escritorio | después | 325 (325–326) | 255 | 0 | 0.029 | 83 | 1/1/1 |
| Inicio | escritorio | antes | 482 (482–483) | 382 | 0 | 0.046 | 709 | 0/0/0 |
| Inicio | escritorio | después | 363 (363–363) | 323 | 0 | 0.046 | 709 | 0/0/0 |
| INVIMA | escritorio | antes | 483 (431–483) | 403 | 37 | 0.027 | 52 | 0/0/0 |
| INVIMA | escritorio | después | 372 (367–390) | 332 | 45 | 0.027 | 46 | 0/0/0 |
| Carrera | escritorio | antes | 442 (361–444) | 342 | 11 | 0.047 | 70 | 0/0/0 |
| Carrera | escritorio | después | 322 (322–323) | 282 | 9 | 0.047 | 32 | 0/0/0 |

### Medición directa (red y CPU limitadas de verdad), 3 rondas

| Página | Visita | Estado | LCP mediana (rango) ms | Elemento LCP | FCP ms | CLS mediana | KiB imágenes | /assets: red · caché | LCP por ronda |
|---|---|---|---|---|---|---|---|---|---|
| BPM | 1.ª visita móvil | antes | 784 (776–792) | p 88218px² | 784 | 0.000 (máx 0.000) | 34 |  | 792/784/776 |
| BPM | 1.ª visita móvil | después | 780 (776–884) | p.ld 44516px² | 692 | 0.001 (máx 0.001) | 34 |  | 780/776/884 |
| Diabetes | 1.ª visita móvil | antes | 816 (780–888) | p 134232px² | 816 | 0.030 (máx 0.030) | 38 |  | 888/780/816 |
| Diabetes | 1.ª visita móvil | después | 836 (820–852) | h1.h1.md 27900px² | 712 | 0.031 (máx 0.031) | 38 |  | 820/852/836 |
| Inicio | 1.ª visita móvil | antes | 2000 (1996–2060) | img.ph 37904px² | 768 | 0.001 (máx 0.001) | 323 |  | 2000/2060/1996 |
| Inicio | 1.ª visita móvil | después | 2008 (2000–2028) | img.ph 37904px² | 688 | 0.001 (máx 0.001) | 284 |  | 2000/2008/2028 |
| INVIMA | 1.ª visita móvil | antes | 1512 (1364–1548) | img 72200px² | 756 | 0.000 (máx 0.000) | 52 |  | 1512/1548/1364 |
| INVIMA | 1.ª visita móvil | después | 1280 (1268–1296) | img 72200px² | 728 | 0.000 (máx 0.000) | 46 |  | 1268/1280/1296 |
| Carrera | 1.ª visita móvil | antes | 2692 (2672–2740) | img 81320px² | 744 | 0.000 (máx 0.000) | 70 |  | 2740/2672/2692 |
| Carrera | 1.ª visita móvil | después | 2004 (1980–2064) | img 81320px² | 688 | 0.000 (máx 0.000) | 32 |  | 2004/2064/1980 |
| BPM | 1.ª visita escritorio | antes | 700 (672–720) | img.ph 585189px² | 104 | 0.000 (máx 0.000) | 30 |  | 672/700/720 |
| BPM | 1.ª visita escritorio | después | 172 (152–184) | img.ph 585189px² | 72 | 0.008 (máx 0.009) | 30 |  | 184/172/152 |
| Diabetes | 1.ª visita escritorio | antes | 696 (688–700) | img.ph 542351px² | 108 | 0.016 (máx 0.016) | 38 |  | 700/688/696 |
| Diabetes | 1.ª visita escritorio | después | 172 (172–184) | img.ph 542351px² | 76 | 0.028 (máx 0.028) | 34 |  | 184/172/172 |
| Inicio | 1.ª visita escritorio | antes | 236 (228–236) | img.ph 887900px² | 112 | 0.039 (máx 0.039) | 314 |  | 236/228/236 |
| Inicio | 1.ª visita escritorio | después | 224 (212–244) | img.ph 887900px² | 104 | 0.039 (máx 0.046) | 314 |  | 212/244/224 |
| INVIMA | 1.ª visita escritorio | antes | 164 (136–176) | img 270848px² | 92 | 0.038 (máx 0.038) | 52 |  | 176/164/136 |
| INVIMA | 1.ª visita escritorio | después | 116 (112–144) | img 270848px² | 88 | 0.038 (máx 0.038) | 46 |  | 144/112/116 |
| Carrera | 1.ª visita escritorio | antes | 392 (368–396) | img 305440px² | 112 | 0.047 (máx 0.047) | 70 |  | 368/396/392 |
| Carrera | 1.ª visita escritorio | después | 208 (188–220) | img 305440px² | 92 | 0.043 (máx 0.043) | 32 |  | 188/220/208 |
| BPM | con caché, móvil | antes | 816 (716–884) | p 88218px² / (sin selector) 88218px² | 716 | 0.000 (máx 0.000) | 338 | 47 red · 47 caché | 884/716/816 |
| BPM | con caché, móvil | después | 744 (704–752) | p.ld 44516px² | 744 | 0.000 (máx 0.000) | 338 | 47 red · 47 caché | 704/752/744 |
| BPM | con caché, móvil | después + regla de caché | 756 (728–784) | p.ld 44516px² | 756 | 0.000 (máx 0.000) | 338 | 0 red · 47 caché | 784/728/756 |
| Diabetes | con caché, móvil | antes | 840 (832–876) | p 134232px² | 728 | 0.030 (máx 0.030) | 207 | 47 red · 47 caché | 840/832/876 |
| Diabetes | con caché, móvil | después | 732 (724–796) | h1.h1.md 27900px² | 732 | 0.030 (máx 0.030) | 207 | 47 red · 47 caché | 796/732/724 |
| Diabetes | con caché, móvil | después + regla de caché | 736 (724–740) | h1.h1.md 27900px² | 736 | 0.030 (máx 0.030) | 207 | 0 red · 47 caché | 736/724/740 |
| Inicio | con caché, móvil | antes | 736 (728–916) | img.ph 37904px² | 736 | 0.000 (máx 0.000) | 1251 | 32 red · 32 caché | 916/736/728 |
| Inicio | con caché, móvil | después | 756 (732–772) | img.ph 37904px² | 756 | 0.000 (máx 0.000) | 1153 | 32 red · 32 caché | 772/732/756 |
| Inicio | con caché, móvil | después + regla de caché | 772 (724–788) | img.ph 37904px² | 772 | 0.000 (máx 0.000) | 1153 | 0 red · 32 caché | 724/772/788 |
| INVIMA | con caché, móvil | antes | 696 (696–708) | img 72200px² | 696 | 0.000 (máx 0.000) | 0 | 57 red · 57 caché | 696/708/696 |
| INVIMA | con caché, móvil | después | 716 (688–768) | img 72200px² | 716 | 0.000 (máx 0.000) | 0 | 57 red · 57 caché | 768/716/688 |
| INVIMA | con caché, móvil | después + regla de caché | 732 (700–752) | img 72200px² | 732 | 0.000 (máx 0.000) | 0 | 0 red · 57 caché | 732/700/752 |
| Carrera | con caché, móvil | antes | 872 (728–896) | img 81320px² / (sin selector) 81320px² | 728 | 0.000 (máx 0.000) | 0 | 57 red · 57 caché | 896/728/872 |
| Carrera | con caché, móvil | después | 708 (704–728) | img 81320px² | 708 | 0.000 (máx 0.000) | 0 | 57 red · 57 caché | 708/704/728 |
| Carrera | con caché, móvil | después + regla de caché | 696 (684–712) | img 81320px² | 696 | 0.000 (máx 0.000) | 0 | 0 red · 57 caché | 684/712/696 |

- «/assets: red · caché» es la segunda visita: con la cabecera actual (`max-age=3`), cada archivo sale de la memoria y además vuelve a preguntar al servidor. Con la regla propuesta ninguno va a la red.
- BPM en el celular: comparadas una tras otra, antes 756–792 ms y después 764–820 ms. El HTML pesa 3,5 KB más comprimido (19,9 → 23,4 KB con gzip) y el resumen se pinta un cuadro después del encabezado. Sigue por debajo de 2,0 s y ahora es el contenido final, no una página que se reemplaza a los 5 s.
- En 2 de 25 rondas con capturas del build nuevo (BPM a los 826 ms y carrera a los 769 ms, las dos en la primera ronda de su serie) apareció un cuadro en blanco después del primer pintado. No se repitió en las demás, incluidas cuatro primeras rondas adicionales de BPM, ni en el build anterior. Parece un artefacto de la captura, pero conviene mirarlo en el entorno de vista previa.

### Navegación interna (catálogo → BPM, sin recargar)

Del clic a la cabecera de la ficha: antes 2964–3014 ms, después 3018–3036 ms (perfil móvil lento, 3 rondas). Un solo H1. No cambia: depende de bajar el trozo de la ficha y sus datos, una mejora aparte (anticipar ese trozo al ver el enlace).

## 6. Lo que empeora o queda pendiente

- **TBT de las fichas en Lighthouse móvil:** 100 → 168 ms (BPM) y 92 → 195 ms (diabetes), con rondas sueltas entre 216 y 293 ms. El trabajo total del hilo principal baja, pero el de estilo y diseño sube (665 → 832 ms en la simulación): la página estática ahora es la ficha completa, más grande. Probé aplicar las hojas juntas y no cambió. Queda como seguimiento.
- **Fuentes:** en las fichas, Inter y Manrope se aplican cuando React ya pintó la ficha. En el perfil lento eso pasa a los ≈ 6,2 s (antes ≈ 2,0 s). Hasta entonces el texto se ve con la fuente de respaldo. En un 4G normal es mucho antes.
- **CLS de escritorio de las fichas:** BPM 0 → 0,008 y diabetes 0,016 → 0,028, por el cambio de fuente después de montar. Lejos de 0,1. En el celular el CLS queda en 0,001 (BPM) y 0,030 (diabetes, como antes).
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
- «Estudiar con certificado» lleva a `/carrito` con el curso y el total de $60.000 COP.
- `/cuenta` muestra su formulario con Google.

Ninguna petición de escritura salió del navegador. Las 2.173 pruebas del proyecto pasan (`npm test`: 95 + 63 archivos).

## 10. Publicación, reversión y seguimiento

**Requisitos para publicar** (con autorización):

1. Revisar y fusionar la rama en `main`. El flujo `deploy-amplify.yml` despliega solo.
2. El build de Amplify debe poder leer la API pública (`VITE_API_URL=https://api.edvanta.co`). Si `prerenderizar-desde-api.mjs` no puede preparar las cabeceras, avisa «Fichas sin cabecera» y deja las fichas como antes.
3. Aplicar la regla de caché en AWS o Cloudflare (sección 7) y comprobarla con `scripts/verificar-cache.mjs`.
4. Después de publicar:
   - registrar la fecha;
   - comprobar en el sitio público una ficha (un H1, cabecera final sin JavaScript, canonical igual), el carrito y `/cuenta`;
   - seguir el período móvil de 28 días en Search Console y CrUX antes de dar nada por corregido.

**Reversión:**

- Código: `git revert` de los commits de esta rama (o volver a desplegar `2ada325`). Las imágenes nuevas pueden quedarse: ningún archivo existente cambió.
- Caché: quitar la regla en AWS o Cloudflare. Como los nombres llevan hash, revertirla no deja a nadie con archivos viejos.

**Archivos modificados:** `customHttp.yml`, `docs/CACHE-AMPLIFY.md`, `scripts/css-critico.mjs`, `scripts/lib/cabecera-de-curso.mjs` (nuevo), `scripts/lib/js-despues-de-pintar.mjs`, `scripts/prerenderizar-articulos.mjs`, `scripts/prerenderizar-desde-api.mjs`, `scripts/variantes-de-imagenes.mjs`, `scripts/verificar-cache.mjs` (nuevo), `src/data/imagenesResponsivas.js`, `src/pages/ArticuloPage.jsx`, `src/ssr/cabeceraDeCurso.jsx` (nuevo), `src/styles/critico/curso.css` (nuevo), pruebas en `src/__tests__/` y 184 imágenes nuevas en `public/img/`.
