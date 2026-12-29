# Edvanta Studio: arquitectura

Studio (`/studio`) es el gestor de contenidos de Edvanta. No reemplaza al aula ni al sitio: les pone encima un motor editorial (borrador, versiones, revisión, publicación, referencias, IA) y publica en los lugares donde el contenido ya vivía.

## Las cuatro formas de contenido

| Formato | Qué es | Dónde se publica |
| --- | --- | --- |
| `clase` | Una clase del aula. **Sigue siendo la fila de `aula_lessons`**, con sus mismos ids | Versión nueva del curso con solo esa clase cambiada; el avance queda intacto |
| `documento` | Artículo, guía, landing, recurso o caso por bloques | `/articulos/:slug` o `/p/:slug` |
| `monografia` | Ficha estructurada del vademécum | `/vademecum/:slug` |
| `ficha` | Textos de una página que tiene su diseño en el código (comunidad, herramienta, ruta…) | Solo cambios de texto sobre el objeto original |

## Reglas que el código hace cumplir

1. Guardar nunca toca lo público. Solo `publicar` lo hace, en una transacción.
2. Publicar exige una aprobación cuya huella sea la del contenido actual: editar después de aprobar pide aprobar otra vez.
3. Cada guardado lleva `revision`; si otra persona guardó antes, la API responde 409 `revision_vieja` y no pisa nada.
4. Si una clase cambió en el aula desde que se abrió, publicar responde 409 `aula_cambio`.
5. Ninguna cita se escribe a mano: el texto lleva `[@id]` (id de la biblioteca) y el número sale al mostrar, por orden de aparición.
6. Una referencia retirada o inexistente impide publicar; una pendiente de verificar obliga a confirmarlo (`con_avisos`).
7. La IA solo produce propuestas. Aplicarlas cambia el borrador; nunca publica ni aprueba.
8. Todo permiso se comprueba en el servidor (`api/lib/aula/studio/permisos.js`). La pantalla solo esconde lo que no aplica.

## Dónde está cada cosa

- `api/lib/estudio/`: módulos sin dependencias que usan el servidor **y** el navegador. `bloques.js` (esquema de los 26 bloques; los formularios salen de aquí), `documento.js`, `citas.js`, `vancouver.js`, `html.js` (render a HTML), `monografia.js`, `ficha.js`, `rutas.js`, `formula.js`.
- `api/lib/aula/studio/`: `contenidos.js` (el motor), `clases.js`, `cursos.js`, `estados.js`, `formatos.js`, `tipos.js`, `permisos.js`, `citar.js`, `medios.js`, `publico.js`, `tablero.js`, y `referencias/`, `ia/`, `seo/`, `preguntas.js`.
- `api/routes/aula/studio/`: rutas bajo `/api/aula/studio`, con la sesión del aula.
- `api/routes/contenido-publico.js`: `/api/contenido`, solo lectura, un minuto de caché.
- `api/migrations/317_aula_studio.sql`: tablas `aula_studio_*`. Solo agrega.
- `src/studio/`: la aplicación. Se descarga solo al abrir `/studio`.
- `scripts/studio-local.mjs`: entorno de pruebas con el catálogo completo en memoria.

## Contrato entre módulos (API)

Base `/api/aula/studio`. Errores: `{ error: { code, message, field?, … } }`.

- `GET /yo`, `GET /tablero`
- `GET /contenidos?tipo&estado&q&curso&filtro&page&pageSize`, `POST /contenidos {tipo,titulo,slug?,plantillaId?,datos?}` → `{id}`
- `POST /contenidos/importar {tipo,formato?,slug,ruta?,titulo,datos,fuentes?:[{cita,url}],seo?,categoria?,etiquetas?}` → `{id,nuevo}`
- `POST /clases/:id/abrir` → `{id}`
- `GET /contenidos/:id` → `{…,revision,datos,seo,problemas,avisos,siguientes,aprobacion,cambiosSinPublicar,aula,archivos}`
- `PUT /contenidos/:id {revision,datos?,titulo?,seo?,categoria?,etiquetas?,audiencia?,proximaRevision?,auto?,motivo?}`
- `POST /contenidos/:id/{estado {a,comentario},publicar {motivo,aceptarAvisos,forzar},programar {programadoPara},duplicar,direccion {slug},restaurar {numero},comentarios {comentario},traer-del-aula}`
- `GET /contenidos/:id/{versiones,versiones/:n,comparar?a&b,historial}`
- `GET /cursos`, `GET /cursos/:id`, `POST /cursos/:id/estructura {accion,…}`
- `/medios`, `/plantillas`, `/redirecciones`, `/permisos`, `/auditoria`
- `/referencias`, `/ia`, `/preguntas`, `/seo`: cada una en su archivo de `api/routes/aula/studio/`.
