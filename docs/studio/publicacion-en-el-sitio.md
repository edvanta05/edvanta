# De Edvanta Studio al sitio público

El sitio es estático (AWS Amplify): su HTML se escribe al compilar. Lo que se publica en Studio vive en la base de datos y llega por la API pública, `/api/contenido`. Por eso hay dos momentos.

## Al publicar, sin esperar nada

Quien abre la página ve lo publicado. El navegador pinta primero lo que trae el sitio, consulta la API (límite de 1,5 segundos) y reemplaza el texto si hay algo nuevo. Si la API falla o tarda, queda lo del sitio. Una pestaña que ya estaba abierta guarda la respuesta un minuto.

Aplica a:

- artículos (`/articulos/…`), también los que nacen en Studio;
- monografías y grupos (`/vademecum/…`), también los nuevos;
- páginas nuevas en `/p/…` (guías, landings, recursos y casos);
- las páginas con diseño propio de la tabla de abajo;
- direcciones movidas: quien abre la antigua llega a la nueva.

## En el siguiente despliegue

- **El HTML que leen los buscadores y las vistas previas de WhatsApp, LinkedIn o Facebook.** Google puede ejecutar la página y ver el cambio antes; las redes no lo hacen.
- El sitemap y el feed.
- Las redirecciones para buscadores.
- Quitar una página: al archivar algo que nació en Studio, su HTML anterior sigue en el servidor hasta desplegar, aunque quien la abre ya ve «no encontrada».

Publicar en Studio **no** lanza un despliegue. Sale con el siguiente que se haga.

## Lo que Studio no cambia

- Las listas, buscadores y portadas del sitio (`/articulos`, `/vademecum`, `/comunidades`…) usan el índice del código. Un título cambiado se ve en su página, no en la lista. Un artículo o monografía nuevos se abren por su dirección y salen en el sitemap, pero no aparecen en esas listas hasta que se agreguen al código.
- El diseño, las imágenes y los datos técnicos de las páginas con diseño propio.
- Precios que se cobran: los fija el servidor (`api/lib/catalog.js`, `docs/PRECIOS.md`). Cambiar un texto con un precio no cambia el cobro.
- Lo que una página oculta a los buscadores por código sigue oculto. Studio puede cerrar una página al índice, no abrir una que el código cierra. En salud, los artículos y monografías solo se indexan con revisor y fecha de revisión.

## Páginas con diseño propio

| Sección de Studio | Páginas que se editan | Muestra «Relacionado» |
| --- | --- | --- |
| Comunidades | `/comunidades/…` | Sí |
| Herramientas | `/herramientas/…` (las 9 con página de presentación) | Sí |
| Guías y libros | `/guia/…`, `/ebooks/…` (subtítulo y descripción) | No |
| Casos clínicos | `/casos-clinicos/…` | Sí |
| Edvanta Contigo | `/enfermedades/…`, `/medicamentos/…`, `/salud/…` | Sí |
| Edvanta Contigo | `/mi-cuidado/ruta/…`, `/contigo/alto-costo` | No |
| Instituciones | `/instituciones/paquetes/…`, `/empresas/…`, `/instituciones/visitadores-medicos` | No |
| Escuelas | las 4 escuelas de `/escuelas/…` | No |
| Marketing | `/empresas/marketing/…`, la escuela de marketing y sus programas en desarrollo | No |
| Landings | política editorial, revisión clínica, equipo editorial, fuentes y metodología | No |
| Rutas de aprendizaje | `/rutas/…` | No |

En las rutas de aprendizaje el HTML lo escribe la API del catálogo: un cambio de Studio se ve en el navegador, no en el HTML que leen los buscadores.

No se editan aquí, y Studio no las ofrece: las portadas y listas, `/contigo`, webinars, temas y programas de curso, y las herramientas en sí (solo su presentación).

## Cómo entra en el build

`npm run build` termina con `postbuild`:

1. `scripts/traer-contenido-studio.mjs` descarga lo publicado desde `VITE_API_URL`. Si la API no responde o algo llega incompleto, avisa y el sitio se compila con el contenido del código.
2. `prerenderizar-articulos` y `prerenderizar-paginas` mezclan lo publicado con lo del código.
3. `scripts/publicar-studio.mjs` escribe los metadatos de cada página, las de `/p/`, las direcciones movidas y el contenido incrustado (`#edvanta-studio`) para que la página se pinte bien desde el primer momento.
4. `generar-sitemaps` recorre el HTML final.

## Redirecciones

No son un 301 del servidor. Amplify admite 100 reglas y casi no quedan libres. Cada dirección movida es una página con `canonical` y redirección inmediata a la nueva, que Google trata como permanente. Studio evita cadenas y círculos.

## Traer contenido a Studio

El catálogo del sitio está en el código. Al pulsar «Editar», el navegador convierte esa página y la guarda como borrador: el sitio no cambia. Si la conversión perdiera una palabra, un enlace o una imagen, no se trae y se dice por qué. La medición de todas las páginas está en `medicion-del-catalogo.md`.

Un grupo farmacológico nuevo no se crea desde cero: se duplica uno existente.
