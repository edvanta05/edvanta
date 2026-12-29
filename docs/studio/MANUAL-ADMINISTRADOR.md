# Manual de Edvanta Studio

Studio es el lugar para editar, revisar y publicar el contenido de Edvanta sin tocar código.

**Entrar:** `/studio`, con la misma cuenta del aula. Quien administra también llega desde el menú del aula, en **Editar contenidos (Studio)**.

## Editar y publicar una clase

1. **Cursos** → abre el curso → pestaña **Contenido** → abre la clase. También sirve el buscador (Ctrl K).
2. Edita. Se guarda solo, como borrador. **Los estudiantes siguen viendo la versión publicada.**
3. Pestaña **Estado** → **Enviar a revisión**.
4. Quien revisa aprueba, o devuelve con un comentario.
5. **Publicar** → ahora, o en una fecha.

La clase cambia de inmediato. Las inscripciones, el avance y las notas no se tocan.

Un artículo, una monografía o una página siguen los mismos pasos. En esos casos los buscadores y las vistas previas de redes ven el cambio con el siguiente despliegue del sitio: `publicacion-en-el-sitio.md`.

## Qué significa cada estado

| Estado | Qué quiere decir |
| --- | --- |
| Borrador | Se está escribiendo |
| En investigación | Faltan fuentes |
| Pendiente de revisión | Espera a quien revisa |
| En revisión científica | La lee quien revisa la evidencia |
| En revisión regulatoria | La lee quien revisa la norma. Solo esa persona puede aprobarla |
| Aprobado | Lista para publicar |
| Programado | Sale en la fecha elegida |
| Publicado | Es lo que se ve |
| Requiere actualización | Está publicada, pero hay que revisarla |
| Archivado | Fuera de las listas. Se puede recuperar |

Si alguien edita algo aprobado, vuelve a borrador: nadie publica un texto distinto del que se aprobó.

## El editor

- **Agregar un bloque:** texto, tabla, imagen, video, fórmula, flujo, Ishikawa, matriz de riesgo, línea de tiempo, gráfico, caso clínico, pregunta y otros.
- **Vista previa:** en computador, tableta y celular. Monografías y fichas no la tienen; se ven en su página al publicarlas.
- **Versiones:** compara dos y restaura la que quieras. Restaurar deja un borrador; falta aprobar y publicar.
- **Dos personas a la vez:** si otra persona guardó antes, Studio avisa y no pisa su trabajo.
- **Plantillas:** estructuras listas para clases de 16 áreas. Traen indicaciones de qué escribir; hay que reemplazarlas antes de publicar.

## Citar una fuente

1. En el texto, pulsa **Citar**.
2. Busca por título, DOI o PMID. Studio consulta PubMed, Europe PMC, Crossref y ClinicalTrials.gov.
3. Elige la referencia. El número y la lista Vancouver se escriben solos y se reordenan si mueves el texto.

Una referencia escrita a mano queda **pendiente de revisión** hasta que alguien con permiso la compare con la fuente. Las de Invima, OMS, FDA, EMA, ICH o Cochrane siempre se escriben a mano, porque no ofrecen una consulta automática.

## Vademécum, artículos y páginas

La lista muestra lo que ya está en el sitio. Al pulsar **Editar** por primera vez, Studio copia la página a un borrador; el sitio no cambia.

- **Artículo nuevo:** se ve en su dirección apenas se publica, pero no aparece en la lista `/articulos` hasta agregarlo al código. Lo mismo pasa con una monografía nueva.
- **Archivar** una página que ya existía en el sitio devuelve el texto original. Archivar una creada en Studio la retira.
- **Precios:** solo los cambia quien tenga el permiso comercial. Cambiar un texto que menciona un precio no cambia lo que se cobra.

## Superagentes

Proponen cambios y tú decides. Cómo pedirlos, revisarlos en lote y controlar el gasto: `SUPERAGENTES.md`.

## Dar acceso a una persona

**Usuarios y permisos** → busca la cuenta → elige uno o varios roles. Puedes limitarla a ciertos cursos; en ese caso no ve el contenido del sitio.

| Rol | Edita | Aprueba | Publica |
| --- | --- | --- | --- |
| Superadministrador, Administrador | Todo | Sí | Sí |
| Editor | Todo menos precios | No | No |
| Docente | Clases, preguntas, referencias e imágenes | No | No |
| Investigador | Contenido y referencias; las declara verificadas | No | No |
| Revisor científico | Referencias; las declara verificadas | Lo científico | No |
| Revisor regulatorio | Referencias; las declara verificadas | Lo regulatorio | No |
| Diseñador | Imágenes, plantillas y componentes | No | No |
| Especialista SEO | Títulos, descripciones y redirecciones | No | No |
| Colaborador institucional | Solo lee y comenta | No | No |

Quien administra el aula es superadministrador de Studio sin configurar nada. Ningún rol de Studio da acceso a datos de estudiantes, pagos ni notas. Quitar los roles vale desde el siguiente clic.

## Si algo sale mal

| Qué pasó | Qué hacer |
| --- | --- |
| Publiqué algo con un error | **Versiones** → restaurar → aprobar → publicar |
| «La clase cambió en el aula» | Alguien la editó allá. Pulsa **Traer lo del aula**; tu borrador queda guardado como versión |
| No me deja publicar | Lee la lista de pendientes: dice qué falta y dónde |
| Un agente no arranca | Falta la clave, se llegó al tope de gasto o la cuenta no admite el modelo. **Configuración** lo dice |

Problemas más graves: `RECUPERACION.md`.

## Qué se sigue haciendo en el aula

Borrar unidades o clases, marcar una actualización como obligatoria, calificar respuestas abiertas, y todo lo de participantes, pagos, empresas y correos.
