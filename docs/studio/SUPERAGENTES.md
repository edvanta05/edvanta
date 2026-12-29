# Manual de los superagentes de Edvanta Studio

Los agentes **proponen**; una persona decide. Ninguno puede publicar, aprobar, borrar ni cambiar precios.

## Qué hace cada uno

| Agente | Para qué sirve | Dónde se usa |
| --- | --- | --- |
| Científico | Señala afirmaciones sin fuente o más fuertes que la evidencia y propone búsquedas | Clases, artículos, monografías |
| Redacción | Aclara y acorta sin cambiar lo que se dice | Todo |
| Regulatorio | Señala normas incompletas o por comprobar y promesas que la publicidad de medicamentos no permite | Todo |
| Citas Vancouver | Ordena los números según se leen y avisa de fuentes sin verificar, retractadas o repetidas | Clases, artículos, monografías |
| Pedagógico | Ajusta objetivos, preguntas y actividades a los niveles de Bloom | Clases |
| Multimedia | Propone tablas, flujos, mapas, líneas de tiempo e Ishikawa con lo que el texto ya dice | Clases, artículos |
| SEO | Propone título, descripción y palabra clave | Artículos, monografías, fichas |
| Control editorial | Ortografía, puntuación, unidades y términos consistentes | Todo |
| Educación para pacientes | Pasa el texto a lenguaje sencillo sin perder advertencias | Contenido para pacientes o público general |
| Supervisor | Lee la propuesta de otro agente y advierte si cambió el sentido | Se activa al lanzar un trabajo |

**Citas Vancouver no usa inteligencia artificial**: es cálculo, no cuesta y funciona sin clave.

## Pedir una mejora de un contenido

1. Abre el contenido y la pestaña **IA**.
2. Elige el agente y, si quieres, escribe una indicación («acorta la introducción»).
3. Al terminar verás cada cambio con el texto de antes, el de ahora y el motivo.
4. Acepta, corrige o rechaza cada uno. Lo aceptado entra al **borrador**. El sitio no cambia hasta que se apruebe y se publique.

## Mejorar muchos contenidos a la vez

En **Superagentes IA**:

1. Elige el agente y el alcance: una unidad, uno o varios cursos, una escuela, las monografías, los artículos de una categoría, o los contenidos con referencias incompletas, pendientes de revisión, con enlaces rotos o posiblemente desactualizados.
2. Mira la vista previa: cuántos entran, cuáles se omiten y por qué, y el costo estimado.
3. Pon un tope en dólares y confirma. Si el alcance cambió desde la vista previa, hay que confirmar de nuevo.
4. Sigue el avance por contenido. Puedes **cancelar** o **reintentar** lo que falló. Si el servidor se reinicia, la cola sigue donde iba.
5. Revisa las propuestas una por una o aprueba en lote. Lo que trae señales queda por fuera del lote, salvo que marques la casilla para incluirlo.

Un contenido no entra dos veces en la cola con el mismo agente.

## Qué se rechaza y qué se señala

El servidor revisa cada respuesta antes de mostrarla.

**Se descarta** si agrega una cita, un DOI, un PMID, un registro, un enlace o unos autores que no estaban; si quita una cita; si agrega datos de una persona; o si rompe la estructura del contenido. Lo descartado se ve en la propuesta, con el motivo.

**Se señala** para mirarlo con cuidado si cambian cifras, dosis o unidades, una norma citada o una negación («no», «sin», «contraindicado»), si se pierde un enlace o si el texto queda en menos de la mitad.

Estas señales no son un juicio clínico. Que un cambio no tenga señales no significa que esté bien.

## Referencias

Los agentes no escriben referencias. Cuando falta una fuente proponen una **búsqueda**; Studio la hace en PubMed, Europe PMC, Crossref o ClinicalTrials.gov y muestra lo que existe. Tú decides cuál importar y dónde citarla.

## Qué información reciben

Solo el texto del contenido, su título, su tipo y las referencias que cita. No reciben estudiantes, pacientes, pagos, correos ni credenciales. Los testimonios y los textos donde se detecta un correo, un celular o un documento de identidad se dejan por fuera, y una indicación con esos datos no se acepta. La detección es por patrones: no reemplaza el cuidado al escribir.

## Costos y límites

En **Configuración** (quien tenga el permiso «Cambiar el modelo y el presupuesto de IA»):

| Ajuste | Valor inicial |
| --- | --- |
| Presupuesto del mes | 50 USD |
| Tope por trabajo | 20 USD |
| Contenidos a la vez | 2 |

El gasto se registra en cada llamada, también si falla, porque se cobra igual. Al llegar al tope o al presupuesto, el trabajo se detiene y se puede reanudar. El costo se calcula con los precios escritos en Configuración: compáralos de vez en cuando con la factura de Anthropic.

## Ponerlos en marcha

1. Agrega `ANTHROPIC_API_KEY` al secreto `edvanta/api/produccion` de AWS Secrets Manager y reinicia la API. Nunca la escribas en Studio, en un chat ni en el repositorio.
2. En **Configuración** debe decir que la IA está configurada. El modelo inicial puede exigir retención de datos de 30 días en la cuenta de Anthropic; si la cuenta no la tiene, Studio lo dice y se puede elegir otro modelo.
3. Empieza con **un solo contenido** y revisa el resultado y el costo antes de lanzar un trabajo grande.

Para detenerlos todos: `STUDIO_IA=apagado` y reiniciar. La cola se conserva.

## Estado de las pruebas

La cola, los límites, los permisos, el filtro de respuestas y las pantallas se probaron con un **proveedor simulado**. La calidad, el formato y el costo con Claude real **no se han probado**: el entorno de desarrollo no tiene clave.
