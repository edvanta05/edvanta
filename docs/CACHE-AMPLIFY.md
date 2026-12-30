# Caché del navegador en edvanta.co (Amplify Gen 3)

Revisado el 21 de diciembre de 2026. Actualizado el 24 de diciembre de 2026 (ver «Revisión del 24-dic-2026» al final).

## Situación actual

edvanta.co se sirve desde Amplify Gen 3, a través de su CloudFront administrado. Las cabeceras que aparecen en producción no vienen del repositorio ni de Cloudflare: Cloudflare solo da el DNS y no pasa tráfico.

Todos los archivos estáticos salen con la misma cabecera, incluidos el JavaScript y el CSS con hash, las imágenes y el HTML:

```
Cache-Control: public, max-age=3, s-maxage=31536000, stale-while-revalidate=31536000
```

- **CDN** (`s-maxage`): CloudFront guarda cada archivo un año. Está bien así, porque Amplify invalida la caché en cada despliegue.
- **Navegador** (`max-age=3`): el navegador solo guarda cada archivo 3 segundos. En cada visita nueva, la persona descarga otra vez entre 1,6 y 1,7 MB que no cambiaron. PageSpeed lo calcula en 1.723 KiB («Usar tiempos de vida de caché eficientes»).

### Qué dice la documentación

La documentación de Amplify Gen 3 recoge estas claves de `amplify.jsonc`:
- `routes`, con `to` y `status`;
- `spa_fallback`;
- `cache_key`, que solo define qué cookies entran en la clave de la caché.

No recoge ninguna clave de cabeceras ni de `Cache-Control` para un sitio estático. La tabla «Amplify Hosting vs. Amplify Gen 3» dice que las cabeceras se ponen «en la configuración o el middleware del framework». La opción `customHttp.yml` de Amplify Hosting no aparece en Gen 3.

Por eso este cambio no se puede hacer desde el repositorio sin probarlo antes en un entorno que no sea producción.

## Política propuesta

| Ruta | Cache-Control | Por qué |
|---|---|---|
| `/assets/*.js`, `/assets/*.mjs`, `/assets/*.css` (solo respuestas 200) | `public, max-age=31536000, immutable` | Vite les pone un hash en el nombre: un archivo distinto tiene otro nombre. No `/assets/*` a secas: ver la revisión del 24-dic-2026. |
| `/img/*`, `/fuentes/*` | Sin cambio por ahora (la cabecera por defecto). | No llevan hash. Una caché larga solo después de versionar los nombres (ver abajo). |
| HTML (`/`, `/*.html`, rutas limpias) | `public, max-age=0, must-revalidate` (CloudFront puede conservar su `s-maxage`) | El HTML apunta a los `/assets` del despliegue vigente: el navegador debe revalidarlo siempre. |
| `/sitemap*.xml`, `/robots.txt`, `/llms*.txt`, `/feed.xml` | `public, max-age=3600` | Cambian con cada despliegue. |
| `/api/*` | No aplica. | La API vive en api.edvanta.co (EC2) y fija sus propias cabeceras. Las respuestas con sesión deben seguir con `private` o `no-store`, y nunca deben pasar por una caché compartida. |

### Versionado de imágenes antes de usar una caché larga

- **Una imagen que cambia lleva un nombre nuevo.** No se sobrescribe. El sitio ya lo hace con la imagen del inicio («Archivo nuevo para no servir la versión vieja desde la caché», en `src/components/Hero.jsx`) y con las portadas versionadas de la migración 118.
- **Las copias de 480, 640 y 960 px de las portadas** las genera `scripts/variantes-de-imagenes.mjs` con el mismo nombre de su original. Si un original se reemplaza, también se renombra, y se vuelven a generar sus copias.
- **Si una imagen se tiene que reemplazar con el mismo nombre,** el cambio tarda hasta siete días en llegar a quien ya la tenía en caché. Para evitarlo, se cambia el nombre o se agrega `?v=<fecha>` en la referencia.

## Cómo aplicarlo (Diego, con acceso a la cuenta de AWS)

### Opción A (preferida): configuración de Amplify Gen 3, probada en `preview`

1. Pregunta a soporte de AWS, o revisa la referencia de `aws amplifygen3 deploy`, si `amplify.jsonc` acepta cabeceras o `cache_control` por ruta para archivos estáticos. El esquema del manifiesto de despliegue (`deployment-specification.json`, en el repositorio `aws-amplifygen3/amplifygen3`) tiene rutas de tipo `static` con un campo `cacheControl`. Hay que confirmar si `amplify.jsonc` lo expone.
2. Si lo acepta, agrégalo y despliega primero en el entorno `preview`, que ya está declarado en `amplify.jsonc`:
   ```
   aws amplifygen3 deploy --env preview --app edvanta
   ```
3. Comprueba en la URL de `preview`:
   ```
   curl -sI https://<preview>/assets/<un-archivo>.js | grep -i cache-control
   curl -sI https://<preview>/img/logo-edvanta.webp | grep -i cache-control
   curl -sI https://<preview>/ | grep -i cache-control
   ```
4. Si las tres respuestas coinciden con la tabla, haz el cambio en `main`. Cada push despliega producción.

### Opción B: Cloudflare delante de CloudFront

Esta opción cambia el recorrido del tráfico, así que conviene decidirla entre Diego y Karla.

1. En Cloudflare, cambia el registro `edvanta.co` (y `www`) a **Proxied** y deja SSL en **Full (strict)**. CloudFront ya tiene el certificado de edvanta.co.
2. Crea una regla en **Rules → Transform Rules → Modify Response Header** (no una Cache Rule sobre todo `/assets/`):
   - Expresión:
     ```
     (starts_with(http.request.uri.path, "/assets/") and http.request.uri.path.extension in {"js" "mjs" "css"} and http.response.code eq 200)
     ```
   - Acción: *Set static* · `Cache-Control` · `public, max-age=31536000, immutable`.
3. Comprueba con `node scripts/verificar-cache.mjs` (ver abajo) que los archivos de `/assets` salen con un año y que nada más cambió, y que una ficha de curso y `/aula` siguen funcionando.

## Cómo comprobar que la actualización entre versiones sigue bien

1. Después de un despliegue, `/` debe traer el `index-<hash>.js` nuevo (está en el HTML).
2. Un navegador que ya tenía el sitio en caché debe cargar el HTML nuevo, porque lo revalida, y pedir el `/assets` nuevo, que tiene otro nombre.
3. `src/components/ErrorBoundary.jsx` recarga con `?v=<hora>` si falla un chunk viejo. Con `immutable` en `/assets` eso no cambia: los chunks viejos siguen en CloudFront mientras Amplify los conserva.

## Revisión del 24-dic-2026

PageSpeed (24-dic-2026) seguía marcando «duración de la caché 3 segundos» en `/assets/index-JPJeY1OW.css` y `/assets/index-D6grzImV.js`.

### Qué se midió en producción (solo GET)

```
/assets/index-JPJeY1OW.css   200  cache-control: public, max-age=3, s-maxage=31536000, stale-while-revalidate=31536000  (server: CloudFront, x-amplify-cache: Hit)
/assets/index-D6grzImV.js    200  cache-control: public, max-age=3, s-maxage=31536000, stale-while-revalidate=31536000
/ (inicio)                   200  la misma cabecera por defecto
fichas y artículos           200  cache-control: no-cache
/assets/abc, /assets/sub/abc 200  text/html, no-cache  ← el respaldo de la SPA
/assets/no-existe-XYZ.js     404  text/plain, no-store
/fuentes/*, /img/*           200  la cabecera por defecto (max-age=3)
seguridad                    x-content-type-options: nosniff · strict-transport-security: max-age=47304000
```

- **Quién pone los 3 s:** el CloudFront que administra Amplify Gen 3 (cabeceras `server: CloudFront` y `x-amplify-cache`). El despliegue lo hace `.github/workflows/deploy-amplify.yml` (`aws amplifygen3 deploy --env production`). nginx.conf y Coolify no sirven producción.
- **`customHttp.yml` no se aplica:** está en `main` desde el 23-dic-2026 y producción sigue con `max-age=3`. Es el formato de Amplify Hosting; Gen 3 no lo lee.
- **La regla del 23-dic-2026 tenía tres problemas**, que se habrían visto el día que se aplicara (comprobado con un servidor local que aplica las reglas como Amplify, por dirección y solo a respuestas 200):
  1. `/assets/**` también alcanza `/assets/abc`, que responde 200 con el HTML de la aplicación: ese HTML se habría guardado un año en el navegador.
  2. `/fuentes/**` con `immutable`: `inter-es.woff2` y `manrope-es.woff2` se regeneran con el mismo nombre (`scripts/fuentes-subconjunto.mjs`). Quien ya las tuviera se quedaría un año con la versión vieja, sin las letras nuevas.
  3. `/img/**` 30 días e HTML con `max-age=60`: recursos sin versión y HTML, fuera de lo que se quería cambiar.

### Política vigente (customHttp.yml)

Solo `/assets/*.js`, `/assets/*.mjs` y `/assets/*.css` llevan `public, max-age=31536000, immutable`. Todo `dist/assets` son archivos `<nombre>-<hash de 8>.(js|mjs|css)` (24 css, 363 js y 1 mjs en el build del 24-dic-2026). `/api`, `/carrito`, `/cuenta` y `/aula` siguen con `no-store`. El resto queda con la cabecera por defecto.

### Qué se validó en local y qué queda pendiente

Validado con el build completo de esta rama, servido por un servidor HTTP/2 que imita Amplify (rutas de `amplify.jsonc`, URL limpias, respaldo de la SPA, 404 sin caché) y aplica `customHttp.yml`:

- `node scripts/verificar-cache.mjs https://<servidor local>`: los archivos con hash responden 200 con un año; `/assets/no-existe…` (respaldo, 200 HTML) queda en `no-cache`; `/assets/…00000000.js` da 404 `no-store`; fuentes e imágenes sin cambio; las cabeceras de seguridad, iguales. Con las reglas anteriores, el mismo guion marca las cuatro fallas descritas arriba.
- Segunda visita con caché tibia, 6 s después (ficha de BPM, celular simulado): con la cabecera actual, los 47 archivos de `/assets` salen de la memoria pero el navegador lanza además 47 peticiones de revalidación; con la regla, los 47 salen de la memoria y ninguno va a la red.
- Cambiar un archivo cambia su dirección: el mismo código compilado con otra `VITE_API_URL` dio `index-BiSxBMxC.js` en local y `index-D6grzImV.js` en producción, mientras que `index-JPJeY1OW.css`, que no cambió, conserva el nombre en los dos.

**Pendiente en producción:** aplicar la regla (opción A u opción B de arriba, con acceso a la cuenta de AWS o a Cloudflare) y comprobarla con:

```
node scripts/verificar-cache.mjs https://<url de preview>
node scripts/verificar-cache.mjs                      # producción, después de publicar
```

Sale con 0 si todo está según la política, con 2 si la regla de `/assets` todavía no está y con 1 si algo que no debe guardarse quedó con una caché larga. El 24-dic-2026, en producción, sale con 2.
