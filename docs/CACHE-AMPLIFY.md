# Caché del navegador en edvanta.co (Amplify Gen 3)

Revisado el 21 de diciembre de 2026.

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
| `/assets/*` | `public, max-age=31536000, immutable` | Vite les pone un hash en el nombre: un archivo distinto tiene otro nombre. |
| `/img/*` | `public, max-age=604800, stale-while-revalidate=86400` | No llevan hash. Siete días es un tope seguro, y la convención del sitio ya es usar un nombre nuevo cuando una imagen cambia (ver abajo). |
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
2. Crea dos reglas en **Caching → Cache Rules**:
   - URI path empieza con `/assets/`: Browser TTL → *Override origin* → 1 año.
   - URI path empieza con `/img/`: Browser TTL → *Override origin* → 7 días.
3. Comprueba que `curl -sI https://edvanta.co/assets/<archivo>.js` devuelve `max-age=31536000`, y que una ficha de curso y `/aula` siguen funcionando.

## Cómo comprobar que la actualización entre versiones sigue bien

1. Después de un despliegue, `/` debe traer el `index-<hash>.js` nuevo (está en el HTML).
2. Un navegador que ya tenía el sitio en caché debe cargar el HTML nuevo, porque lo revalida, y pedir el `/assets` nuevo, que tiene otro nombre.
3. `src/components/ErrorBoundary.jsx` recarga con `?v=<hora>` si falla un chunk viejo. Con `immutable` en `/assets` eso no cambia: los chunks viejos siguen en CloudFront mientras Amplify los conserva.
