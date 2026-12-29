# Edvanta Studio: terminado y pendiente

Actualizado el 29 de diciembre de 2026. Todo se probó en un entorno local, con una base de prueba. **Nada está en producción todavía.**

## Criterios de aceptación

Recorridos en un navegador, con cursos reales del catálogo.

| Criterio | Resultado |
| --- | --- |
| Entrar como administrador | Cumple, con una entrada local; la cuenta real del sitio no se pudo probar aquí |
| Encontrar un curso real y editar una clase | Cumple |
| Guardar como borrador sin que el estudiante lo vea | Cumple |
| Agregar una referencia real en Vancouver | Cumple, traída de Crossref |
| Agregar un diagrama | Cumple |
| Pedir una mejora al agente científico | **Parcial**: el recorrido funciona con una IA simulada; falta probar con Claude |
| Comparar, aprobar y publicar | Cumple |
| Ver el cambio en la clase | Cumple |
| Conservar el avance del estudiante | Cumple |
| Restaurar la versión anterior | Cumple |
| Editar una monografía existente | Cumple |
| Crear un artículo nuevo | Cumple |
| Operación masiva controlada | **Parcial**: igual que el agente científico, con IA simulada |
| Bloquear a quien no tiene permiso | Cumple |
| No cambiar código por cada edición | Cumple para lo que lista `INVENTARIO.md` |

También se probaron: devolver con comentario, comentar, programar y cancelar, archivar y recuperar, rechazar una propuesta, cancelar un trabajo masivo y limitar a una persona a un curso.

Pruebas automáticas: 1.381 de la API y 1.735 del sitio, todas en verde.

## Hecho, pero sin probar

- Los agentes con Claude real: calidad, formato y costo.
- Importar un archivo Word de verdad y pegar desde Word.
- Arrastrar con el ratón, imprimir y el contraste de color.
- El respaldo y la restauración de la base de producción.

## Pendiente

| Qué falta | Mientras tanto |
| --- | --- |
| Lo nuevo no aparece en las listas del sitio (`/articulos`, `/vademecum`) | Se abre por su dirección y entra al sitemap |
| Publicar no lanza un despliegue | Los buscadores y las redes ven el cambio en el siguiente |
| Las direcciones movidas no usan un 301 del servidor | Redirección inmediata con `canonical` (límite de Amplify) |
| Crear un grupo farmacológico desde cero | Duplicar uno |
| Vista previa de monografías y fichas | Se ven en su página al publicar |
| Avisar al estudiante cuando se califica una respuesta abierta | Se califica en el aula |
| Borrar unidades y clases desde Studio | Se hace en el aula |
| Portadas, listas, webinars y cursos externos | Siguen en el código |
| 53 grupos de páginas repiten el título SEO | Ya pasaba antes; se corrigen en **SEO** |
| Interfaz más profesional | Capturas e instrucción entregadas para Design |

## Antes de publicar en producción

1. Hacer un respaldo de la base y comprobar que se puede restaurar: `RECUPERACION.md`.
2. Aprobar la fusión a `main`. Eso despliega el sitio y la API, y aplica las migraciones 317, 318 y 319, que solo agregan.
3. Para usar los agentes, poner `ANTHROPIC_API_KEY`: `SUPERAGENTES.md`. Studio funciona sin ella.
4. Editar y publicar una sola clase, y comprobarla como estudiante.
