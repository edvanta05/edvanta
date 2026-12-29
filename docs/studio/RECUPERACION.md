# Recuperación de Edvanta Studio

Empieza por el caso más pequeño que resuelva el problema.

## 1. Un contenido quedó mal

En Studio, abre el contenido → **Versiones** → compara → **Restaurar**. La versión vuelve como borrador; al aprobarla y publicarla reemplaza a la actual. Nada se borra: la versión mala también queda guardada.

- **Página que ya existía en el sitio** (vademécum, artículo, comunidad…): al **archivarla** en Studio, el sitio vuelve a mostrar el texto original del código.
- **Clase**: restaurar no cambia inscripciones, avance ni notas.

## 2. Hay que detener algo ya

Variables del servidor de la API. Al cambiarlas hay que reiniciarla.

| Variable | Qué detiene |
| --- | --- |
| `STUDIO_IA=apagado` | La cola de los agentes de IA. No se pierde: sigue al quitarla |
| `STUDIO_PROGRAMADOS=apagado` | Las publicaciones programadas |

Para quitarle el acceso a una persona: **Usuarios y permisos** → guardar sin roles. Vale desde su siguiente clic.

## 3. La API de Studio falla

El sitio sigue mostrando su contenido original, porque Studio solo agrega cambios encima. Lo que deja de verse es lo publicado desde Studio después del último build. El aula no depende de Studio: sus clases publicadas viven en las versiones del curso.

## 4. Volver al código anterior

Despliega el commit anterior. **No hay que tocar la base**: las migraciones 317, 318 y 319 solo agregan. Antes de hacerlo, ten en cuenta que el código anterior no sabe mostrar:

- los bloques de Studio (`documento`) que ya estén en clases publicadas;
- las preguntas abiertas, numéricas o de caso ramificado.

Restaura primero esas clases a una versión sin esos bloques. Para saber si hay:

```sql
SELECT DISTINCT lesson_id FROM aula_lesson_blocks WHERE type = 'documento' AND deleted_at IS NULL;
SELECT id, assessment_id FROM aula_questions WHERE type IN ('abierta', 'numerica', 'caso_ramificado');
```

## 5. Quitar Studio de la base

Solo si se decide abandonar Studio. **Borra borradores, versiones, referencias y permisos.**

1. Respaldo. En el servidor, con la dirección de la base en `DATABASE_URL`:

   ```bash
   pg_dump "$DATABASE_URL" --format=custom --file="edvanta-$(date +%F).dump"
   ```

2. Comprueba que el respaldo se puede leer:

   ```bash
   pg_restore --list "edvanta-$(date +%F).dump" | grep -c "TABLE DATA"
   ```

3. Con el código anterior ya desplegado:

   ```bash
   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f scripts/studio-revertir.sql
   ```

El guion va en una transacción y se detiene sin cambiar nada si el aula todavía usa bloques o preguntas de Studio.

## Qué está probado y qué no

- **Probado** (`api/tests/aula-studio-revertir.test.js`): revertir quita solo lo de Studio, conserva las clases, se niega cuando el aula usa sus bloques, y volver a instalar deja el mismo esquema.
- **No probado**: el respaldo y su restauración sobre la base de producción. Hazlo una vez antes del primer despliegue.
