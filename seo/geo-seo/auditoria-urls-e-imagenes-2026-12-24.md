# Auditoría de direcciones, imágenes y Search Console — 24 de diciembre de 2026

Barrido propio de las 2.076 direcciones de los 8 mapas del sitio en producción, con el
User-Agent de Googlebot, más las 6.037 direcciones a las que enlazan y las 1.040 imágenes
que usan. No hubo acceso a Search Console en esta sesión: lo que dice Google sale del
diagnóstico del 21-dic (`diagnostico-gsc-2026-12-21.md`), comprobado hoy en vivo.

## 1. Estado técnico del sitio

| Comprobación | Resultado |
|---|---|
| Direcciones del mapa del sitio que no responden 200 | 0 de 2.076 |
| Con `noindex` o con canonical distinto de su dirección | 0 |
| Títulos repetidos | 0 |
| Enlaces internos rotos o que pasan por una redirección | 0 de 6.037 |
| Imágenes que dan 404 | 6 (portadas de cursos propios, en 23 páginas) |
| Imágenes sin texto alternativo | 0 de 1.634 |
| Imágenes sin ancho y alto | 3 (artículo del INVIMA) |
| Imágenes del contenido de más de 200 KB | 3 (figuras de clases) |

## 2. Direcciones de los cursos

### Fichas de curso (244)

Las 244 están bien escritas para buscadores:

- todas en minúsculas, sin tildes ni eñes, con guiones;
- todas empiezan por `curso-de-` o `curso-para-`;
- ninguna tiene números de base de datos ni parámetros;
- todas son únicas, coinciden con su canonical y las antiguas redirigen con 301.

Observaciones, de mayor a menor peso:

1. **Unas 45 de cursos externos en inglés** (Udemy, Coursera): `/curso-de-antibiotic-stewardship`,
   `/curso-de-drug-discovery`. La dirección repite el nombre original del curso, y su título de
   página ya está en español («Curso de optimización de antibióticos (stewardship)»). Solo **8
   H1** estaban mal: decían «curso» dos veces («Curso de Certificate Course in Pharmacovigilance»,
   «Curso de Basic Course in…», «Curso de Claude Code Bootcamp»). **Corregido** (`b42e4f3`).
2. **Cinco con un error real en la dirección:**
   - `/curso-de-ai-coding-mastery-2026-claude-code-and-multi-model-stack` tiene el año y 70 caracteres;
   - `/curso-de-escuela-de-salud` no dice de qué trata;
   - `/curso-de-certificate-course-in-pharmacovigilance` y `…-practical-icsr` dicen «curso de certificate course»;
   - `/curso-de-basic-course-in-drug-regulatory-affairs` dice «curso de basic course».
3. **Series con números romanos** de Edutin (`gestion-de-calidad-ii` a `-vi`, `auditoria-ii`,
   `facebook-ads-ii`). Están bien escritas, pero no dicen en qué se diferencia cada parte.
4. Las dos `-en-edutin` son intencionales: separan el curso de Edutin del propio con el mismo nombre.

**Datos de Search Console (3 meses al 12-dic):** la ficha con más impresiones tiene 23. Cambiar
direcciones casi no arriesga tráfico, pero tampoco lo trae: Google le da poco peso a la URL.
Pesan más el título, el H1 y el contenido.

**Decisión (24-dic, Karla delegó la decisión):** las cinco direcciones con error cambiaron con
la migración 273 (`0f3be64`), sin renombrar en bloque:

| Antes | Ahora |
|---|---|
| `/curso-de-basic-course-in-drug-regulatory-affairs` | `/curso-de-drug-regulatory-affairs-basico` |
| `/curso-de-certificate-course-in-pharmacovigilance` | `/curso-de-pharmacovigilance` |
| `/curso-de-certificate-course-in-pharmacovigilance-practical-icsr` | `/curso-de-pharmacovigilance-practical-icsr` |
| `/curso-de-ai-coding-mastery-2026-claude-code-and-multi-model-stack` | `/curso-de-ai-coding-mastery-claude-code-multi-model-stack` |
| `/curso-de-escuela-de-salud` | `/curso-de-fundamentos-de-salud-en-edutin` |

La anterior queda en el historial: la API responde 301 y Amplify redirige (meta refresh con
canonical, `scripts/redirecciones-antiguas.mjs`). Los tres enlaces internos ya van a la nueva.

### Clases abiertas (696)

Todas en minúsculas, sin tildes y únicas. Son el título de la clase recortado a unos 60
caracteres por un límite de palabra. 401 salen recortadas, y 19 quedan cortadas a mitad de
frase. Por ejemplo:

- `…/introduccion-demostrar-que-el-proceso-y-los-datos-son`
- `…/poderes-y-cartas-de-autorizacion-para-tramites-ante`

Los números (`decreto-677-de-1995`) son correctos: es como se busca la norma.

**Recomendación:** no cambiarlas. La regla del proyecto es no tocar los slugs de las clases.
Son las páginas que Google está indexando ahora, y una dirección nueva reinicia su historia.
Si Karla quiere corregir las 19 cortadas a mitad de frase, se hace con 301, una por una.

## 3. Imágenes: lo que se corrigió

| Problema | Páginas | Corrección | Commit |
|---|---|---|---|
| La portada de la guía nutricional («antinflamatoria», «para curar problemas de la tiroides») era la cabecera y la imagen para compartir de artículos de salud | 11 | Llevan la foto de la marca; la guía conserva su portada en su página | `7789671` |
| Seis portadas de cursos propios daban 404: el archivo subido no llegó tras la mudanza del 14-dic | 23 | Migración 272. Cinco recuperan la portada editorial de la migración 118; la de «BPM en la Industria Farmacéutica» queda con la imagen general hasta que tenga la suya | `1f83ad2`, `6b09992` |
| Los cinco cursos de marketing mostraban la foto general del sitio | 5 | La foto de la escuela de marketing (con versión de 640 px) | `ffba836` |
| El texto alternativo describía otra foto en 70 artículos de Feliz Sin Tiroides; en uno decía que la mujer de la foto era Karla | 70 | El alt describe la imagen que se ve | `9933305` |
| Capturas del artículo del INVIMA sin ancho ni alto: la página saltaba al cargarlas (CLS) | 1 (la de más impresiones) | El prerender lee las medidas de cada archivo | `624fff8` |
| Dos figuras de clase de más de 200 KB | 2 | Recomprimidas a 181 KB, mismas medidas. La del ECG (391 KB) se deja igual: comprimirla más borra el trazo | `1d9ba40` |

## 4. Páginas delgadas: lo que se corrigió

| Página | Antes | Después | Commit |
|---|---|---|---|
| `/curso-de-operacion-segura-del-servicio-farmaceutico` (el producto destacado) | 44 palabras | 219, con público, temario, formato y aclaraciones de su ficha, y su propia imagen para compartir | `af4f850` |
| `/feliz-sin-tiroides` | 38 palabras | 1.233, con las 21 guías y los 70 artículos de la marca enlazados | `af4f850` |
| `/contigo/tiroides` | 73 | 303, con los 20 artículos más recientes | `af4f850` |
| `/contigo/tiroides/guias` | 40 | 558, con las 21 guías | `af4f850` |

Solo se usaron títulos y textos que ya estaban en los datos del sitio.

## 5. Lo que queda pendiente

| # | Qué | Páginas | Quién |
|---|---|---|---|
| 1 | Portadas de los siete cursos propios que no tienen una (prompt en `prompts-portadas-y-landing-pages.md`) | 7 fichas y sus clases | Karla crea las imágenes; Claude las publica |
| 1b | Corregir la portada de la guía nutricional en Hotmart («antinflamatoria», «curar»): ya no sale en los artículos, pero sí en la guía | 1 | Karla |
| 2 | 182 fichas de cursos externos sin imagen propia: usan la imagen general del sitio para compartir | 182 | Karla decide; propuesta: una portada por escuela |
| 3 | ~~Títulos de los cursos externos que repetían «curso»~~ | 8 | Hecho (`b42e4f3`) |
| 4 | ~~Las cinco direcciones con error~~ | 5 | Hecho (`0f3be64`) |
| 5 | ~~La misma molécula en dos páginas (102 pares)~~ | 204 | Resuelto sin fusionar: ver P3 abajo (`8dcd3fc`) |
| 6 | Otras páginas cortas: `/atenfarmaclinic` (43 palabras), `/contacto` (101), 6 categorías de artículos con menos de 150 | 8 | contenido |
| 7 | Validar en Search Console: 404, alternativa, duplicada, redirección y Core Web Vitals | — | Karla, después del despliegue |

## 6. Search Console: estado de los problemas del 21-dic

| Problema | Estado hoy |
|---|---|
| P1. Fichas, clases y URL antiguas como copia del inicio | Resuelto el 21-dic (0 casos en el barrido). Falta «Validar corrección» |
| P2. 300 fichas de salud delgadas | Fuera del índice desde el 21-dic, mientras se reescriben |
| P3. Canibalización artículo/vademécum | **Decidido el 24-dic: se conservan las dos.** No son copias: el artículo «para qué sirve» es para pacientes y la monografía para profesionales, con títulos distintos y las dos revisadas. Fusionarlas quitaba una de las dos audiencias y eran 102 redirecciones, contra la regla de no borrar en bloque. Ahora la monografía enlaza arriba su artículo para pacientes (alopurinol no lo hacía), y el JSON-LD declara el público de cada una (`8dcd3fc`). Si en 3 meses una sigue sin impresiones propias, se revisa par por par |
| P4. 1.075 «Descubierta» | Baja con P2 y P3. Hoy se añadieron enlaces internos a 70 artículos de Feliz Sin Tiroides |
| P5. Portadas 404 | Corregido: la migración 272 ya corrió en la API (24-dic, 16:51 UTC) |
| P6. LCP del inicio | La imagen principal ya se precarga en el HTML. La caché de `/assets` sigue pendiente de Diego |
| P7. CTR de las 4 páginas del top 10 | Títulos nuevos en producción |
| P9. `?v=` en direcciones | Resuelto: la recarga lo pone para pedir HTML fresco y `src/main.jsx` lo quita de la barra al cargar |
