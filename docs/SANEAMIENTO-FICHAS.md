# Saneamiento de las 300 fichas de salud

Qué se hizo con las 100 fichas de `/medicamentos/` y las 200 de `/salud/`
después de la caída en buscadores de noviembre y diciembre de 2026, con qué
criterio, y qué falta.

## El diagnóstico, en una línea

El sitio publicó cientos de páginas de salud en pocos meses, de plantilla y
de unas 170 palabras, con un dominio sin autoridad. Google dejó de
indexarlas y el dominio perdió posiciones en casi todo. No hay acceso a
Search Console desde aquí, así que la causa exacta no está confirmada: la
coincidencia con los *core updates* del 10 al 24 de noviembre y del 2 al 18
de diciembre es fuerte, pero solo Search Console puede decirlo.

## Lo que ya estaba hecho antes de esta tanda

- Las 300 fichas están en `noindex,follow` y **ninguna entra al sitemap**.
  Se comprueba corriendo `node scripts/generar-sitemaps.mjs dist` y mirando
  `dist/sitemap-salud.xml`: ahí solo hay vademécum, casos clínicos,
  exámenes, comunidades, enfermedades y Contigo.
- `src/data/seo/podaPorRendimiento.js` guarda 349 rutas con cero
  impresiones en tres meses, entre ellas 72 fichas de medicamento y 167 de
  salud.
- Una ficha vuelve al índice solo si cumple las tres condiciones de
  `robotsDeFicha`: está en `FICHAS_REESCRITAS`, tiene revisión anotada en
  `REVISION_FICHAS` y no está podada.

## Lo que se hizo ahora

### 1. Contenido de verdad donde hay demanda

De las 100 fichas de medicamento, 28 recibieron impresiones; las otras 72
están podadas. Se escribieron las fichas ampliadas de **26 de esas 28**,
cada una con su prospecto de CIMA leído el 29 de diciembre de 2026, sin una
sola dosis, en lenguaje de paciente y con los controles que el prospecto
exige. Pasan de unas 170 palabras a entre 1.200 y 1.600.

Quedan dos sin ampliar:

- **cefpodoxima**: no tiene prospecto en CIMA, ni vigente ni histórico. Se
  comprobó por tres vías de la API de la AEMPS. Necesita otra fuente
  (inserto del INVIMA o FDA) o se queda en `noindex`.
- **aspirina**: ya estaba ampliada desde el 26 de diciembre.

Además hay 23 fichas ampliadas de cardiología y digestivo escritas antes,
que corresponden a fichas podadas: están listas para cuando se quiera.

### 2. Cada ficha lleva a algo

Las 300 fichas no ofrecían una sola guía, curso ni ficha del vademécum. Las
de `/salud/` solo enlazaban unas a otras. Ahora cada una termina con dos o
tres destinos que corresponden a su tema, en
`src/data/medicamentos/siguientePaso.js`:

- la guía para pacientes de su condición, y solo si está a la venta;
- la guía profesional de su área, cuando existe;
- el vademécum y la escuela que corresponde.

`src/__tests__/fichas-llevan-a-algo.test.js` comprueba las 300, una por
una: que tengan destino, que ninguna ofrezca una guía pendiente de revisión
y que ningún enlace apunte a una página que no existe.

### 3. Una dirección vacía ya no se indexa

El sitio es una aplicación de una sola página: el servidor responde 200 a
cualquier dirección. El aviso de «no encontramos esto» ahora marca la
página `noindex` y le quita el canonical, en el componente que todas las
páginas comparten (`NoEsta`, en `components/estudio/piezas.jsx`).

## Qué falta, y quién lo decide

1. **La revisión clínica de las 26 fichas nuevas.** `REVISION_FICHAS` dice
   que Karla las revisó el 18 de noviembre de 2026, pero eso era la versión
   de plantilla. El texto nuevo no lo ha leído nadie.
2. **Activar la indexación.** Cuando las lea, se añaden sus slugs a
   `FICHAS_REESCRITAS` (en `src/data/medicamentos/fichas.js`) y se actualiza
   su `reviewedAt`. Hasta entonces siguen en `noindex`, que es lo correcto:
   indexarlas con una fecha de revisión que no corresponde al texto sería
   repetir el error que nos costó las posiciones.
3. **Decidir qué pasa con las 167 fichas podadas de `/salud/`.** Son plantas
   y suplementos con evidencia limitada, que compiten con MedlinePlus y no
   llevan a ningún producto de Edvanta. Caben tres caminos: reescribirlas,
   agruparlas en unas pocas páginas por tema, o retirarlas. Hoy están fuera
   del índice y no hacen daño, pero tampoco aportan.
4. **Lo que no se puede resolver desde el código**: revisar Acciones
   manuales en Search Console, comparar clics por carpeta antes y después de
   cada *core update*, y conseguir enlaces legítimos de universidades,
   gremios y laboratorios.
