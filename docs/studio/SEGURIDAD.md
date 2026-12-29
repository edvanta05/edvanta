# Informe de seguridad de Edvanta Studio

Revisión del código de la rama, el 29 de diciembre de 2026. No es una auditoría externa ni una prueba de intrusión sobre producción.

## Resultado

No quedan fallas conocidas de gravedad alta en lo que Studio agrega. Hay cuatro asuntos abiertos, al final.

## Qué se comprobó

| Riesgo | Cómo se controla | Comprobación |
| --- | --- | --- |
| Entrar o publicar sin permiso | El servidor revisa el permiso en cada ruta; ocultar el botón es solo comodidad | Pruebas automáticas y en navegador: sin sesión 401, estudiante 403, editor no aprueba ni publica |
| Ver cursos ajenos | Límite por curso en la cuenta | Persona limitada a un curso: 1 curso visible, 403 en la clase de otro |
| Código escondido en un contenido (XSS) | Todo HTML se limpia al guardar, al importar y al recibir una propuesta de IA | 12 cargas maliciosas en todos los campos de los 28 bloques: ninguna llega a la página (`aula-studio-html-seguro.test.js`) |
| Consultas alteradas (inyección SQL) | Parámetros en todas las consultas | Lectura del código |
| Que el servidor visite direcciones internas al revisar enlaces | Se bloquean direcciones privadas, también tras una redirección | Pruebas automáticas |
| Que la IA publique o invente | Los agentes solo crean propuestas. Se descartan DOI, PMID, enlaces, autores y citas que no estaban | Pruebas automáticas con proveedor simulado |
| Datos personales hacia la IA | Solo se envía el contenido. Los textos con correo, celular o documento no se envían | Pruebas automáticas |
| Claves en el navegador | La clave de IA se lee en el servidor y nunca se devuelve | Búsqueda en el sitio compilado: solo aparece el nombre de la variable, en una instrucción |
| Pérdida de trabajo | Versiones que no se borran y aviso si dos personas editan a la vez | Pruebas automáticas y en navegador |
| Sin rastro de quién hizo qué | Bitácora de cambios, aprobaciones, publicaciones y permisos | Pruebas automáticas |

## Dependencias

- Se agregó una: `temml` (fórmulas).
- Se actualizaron las que tenían avisos y atienden a Studio o a la API: `sanitize-html`, `dompurify`, `react-router`, `body-parser` y `proxy-addr`, este último con un aviso crítico. Producción sigue con las versiones anteriores hasta desplegar.
- Después del cambio se repitieron todas las pruebas y el recorrido en navegador.

## Asuntos abiertos

1. **Quedan avisos en otras dependencias.** En la API, `qs` (moderado). En el sitio, `es-toolkit`, `papaparse` y `zod` (altos según npm). Ya estaban antes de Studio y no se evaluó si afectan a Edvanta. `npm audit fix` falla en el sitio, así que hay que subirlas una por una.
2. **La bitácora muestra los últimos 200 registros.** Los anteriores siguen en la base.
3. **Quien administra puede aprobar y publicar su propio texto.** Queda registrado con nombre y fecha. Si se quiere exigir dos personas, es una regla por agregar.
4. **No se probó en producción**, ni la entrada con la cuenta real del sitio dentro de este entorno.
