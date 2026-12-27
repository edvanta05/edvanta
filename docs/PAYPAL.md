# PayPal en Edvanta

Se cobra con PayPal, **en dólares (USD)**, todo lo que hoy se cobra en línea: cursos con certificado, ebooks con PDF subido y guías con archivo listo. Funciona al lado de Mercado Pago, que no cambia.

El código está en:

- `api/lib/paypal.js`: cliente de PayPal.
- `api/lib/paypal-precios.js`: precio en USD.
- `api/lib/paypal-tienda.js`: órdenes, entrega, webhook, conciliación y reembolsos.
- `api/routes/aula/paypal.js`: rutas.
- `api/routes/paypal-webhook.js`: avisos de PayPal.
- `src/lib/paypal.js` y `src/pages/Carrito.jsx`: el sitio.

## Cómo funciona

1. **Precio.** El navegador manda solo ids. El servidor pone el precio en COP (`api/lib/catalog.js`; los cursos, su nivel, país y plazo en `api/lib/precio-certificado.js`, ver `docs/PRECIOS.md`) y en USD. El precio en USD sale de la primera regla que aplique:
   1. `paypal_precios_usd`: el precio internacional que fija la administración. Empieza vacía.
   2. Todo lo demás, cursos incluidos: COP ÷ **TRM oficial vigente** (Superintendencia Financiera, publicada en datos.gov.co), redondeado a 2 decimales. Hasta el 27-dic-2026 los cursos tenían un precio fijo (USD 15 / 50); con los precios por nivel se cobra el mismo valor en pesos con cualquier medio de pago. La comisión de PayPal va incluida: no se suma al comprador.

   Sin TRM confiable (la consulta falla o el dato tiene más de 2 días) el producto **no se ofrece** con PayPal: nunca se inventa una tasa. Cada orden guarda la tasa, su fecha y el origen de cada precio.
2. **Orden.** `POST /api/aula/paypal/ordenes` crea la orden en PayPal (Orders API v2, `intent: CAPTURE`, `PayPal-Request-Id`).
   - El mismo `intento` (doble clic, otra pestaña) devuelve la misma orden.
   - Sin cuenta, el navegador recibe una **clave** que prueba que la orden es suya. Va en la cabecera `X-Paypal-Clave` y vive solo en `sessionStorage`, nunca en la dirección.
3. **Pago.** `/carrito/pago` ofrece dos medios, sin selector de país:
   - **Mercado Pago**, en pesos: en su página aparecen todos sus medios (tarjeta, PSE, Nequi, efectivo). El carrito manda `medio: 'mercadopago'`, que no excluye ninguno (`api/lib/mp-preferencia.js`).
   - **PayPal**, en dólares: botones oficiales (cuenta PayPal y, cuando PayPal lo permite, tarjeta). Si el SDK no carga, ofrece abrir PayPal en su página. Va primero cuando el servidor detecta un país distinto de Colombia; solo aparece si la API tiene PayPal activo.

   Para transferencia u otro medio, el mismo paso enlaza a WhatsApp con la lista del pedido.
4. **Captura y verificación.** `POST /api/aula/paypal/ordenes/:id/capturar` captura la orden. Antes de entregar nada, el servidor comprueba:
   - estado `COMPLETED`;
   - orden y moneda USD;
   - monto exacto, referencia interna (`custom_id`);
   - comercio que recibe: `PAYPAL_MERCHANT_ID` o, si no está, el de la orden creada.
5. **Entrega, una sola vez** (`entregada_el`), aunque lleguen la captura y varios avisos a la vez:
   - abre el curso (`aula_certificate_payments` → `aprobado`);
   - manda el correo con las descargas firmadas (`/api/ebooks/descargar?t=p<id>.<ebook>.<firma>`, servidas por `API_URL`) y el aviso del curso, por Brevo.
6. **Carrito.** Al aprobarse solo salen del carrito los productos pagados. Si el pago falla o se cancela, el carrito queda intacto. Volver a `/carrito/resultado` no entrega nada: solo consulta el estado.

## Afiliados y contabilidad

**Afiliados** (`api/lib/afiliados.js`). La comisión usa la misma `referencia` que la orden de PayPal, así que cada venta se sigue de punta a punta:

| Momento | Qué pasa con la comisión |
| --- | --- |
| Se crea la orden | El navegador manda el `visitante` del enlace (`datosDeAfiliado()`) y la comisión queda `iniciada` en USD (`anotarIntento`). |
| El cobro se verifica (captura, webhook o conciliación) | Queda `aprobada` sobre lo cobrado, una sola vez (`confirmarComision`). Comprar por el propio enlace no da comisión. |
| El cobro no cuadra (`error`) | No se aprueba. |
| Reembolso parcial (cada uno) | La comisión baja a lo que se quedó (`revertirComision` con el total devuelto). |
| Reembolso total o contracargo | Se anula. Si ya se había pagado, se descuenta del próximo pago (ajuste). |
| Pagos de cursos de antes de la migración 292 | El webhook aprueba la comisión con la captura y la baja con el reembolso, como antes. |

**Contabilidad.**

- Cada orden guarda:
  - la TRM oficial del día, también cuando el precio en USD es fijo;
  - lo cobrado, la comisión de PayPal (`comision_paypal`), lo neto recibido (`neto_recibido`) y lo reembolsado.
- `GET /api/aula/admin/paypal/ordenes?q=<referencia|orden|captura|correo>` muestra todo eso más el afiliado (enlace, estado y valor de la comisión).
- En finanzas, cada venta con PayPal entra en USD con su referencia (`pp<id>` para la tienda; los cursos, en certificados). La hoja «Ventas» del informe trae la TRM del pago y su equivalente en pesos.
- La hoja de resultados sigue sumando solo pesos, como estaba definido.
- La comisión de PayPal y el pago a cada afiliado se registran como gasto («Comisiones de pago» y «Comisiones de afiliados»). El pago a afiliados lo registra el panel de afiliados.

## Estados de una orden (`paypal_ordenes.estado`)

| Estado | Qué significa |
| --- | --- |
| `creada` | Orden creada; el comprador aún no aprueba. |
| `aprobada` | Aprobó; falta la captura. |
| `pendiente` | Captura en revisión de PayPal. Se entrega cuando llegue `COMPLETED`. |
| `completada` | Cobrado y verificado. Se entrega. |
| `rechazada` | Medio rechazado (`INSTRUMENT_DECLINED`). El botón deja elegir otro. |
| `cancelada` | No se aprobó o PayPal la venció. Nunca hubo cobro. |
| `reembolso_parcial` | Se devolvió una parte. El acceso sigue. |
| `reembolsada`, `revertida` | Reembolso total o contracargo. Se cierran el curso y las descargas; los certificados ya emitidos quedan anotados para revisión académica. |
| `error` | PayPal cobró algo que no cuadra (monto, moneda, comercio). **No se entrega**: revisar y reembolsar. |

Después de un cobro el estado solo avanza. Un `COMPLETED` que llega después de un reembolso no reabre nada.

## Webhook

URL que se registra en PayPal Developer (cada app, Sandbox y Live, tiene la suya):

```
https://api.edvanta.co/api/paypal-webhook
```

`edvanta.co/api/*` es el sitio estático (Amplify) y responde 404: el webhook va a `api.edvanta.co`.

Eventos:

- `CHECKOUT.ORDER.APPROVED`
- `PAYMENT.CAPTURE.COMPLETED`
- `PAYMENT.CAPTURE.PENDING`
- `PAYMENT.CAPTURE.DENIED`
- `PAYMENT.CAPTURE.REFUNDED`
- `PAYMENT.CAPTURE.REVERSED`

Cómo se procesa un aviso:

- La firma se verifica con PayPal (`/v1/notifications/verify-webhook-signature` + `PAYPAL_WEBHOOK_ID`) usando el **cuerpo exacto** que llegó. Sin firma válida: 400, nada cambia.
- El aviso solo dice «mira esta orden»: el estado se pide a la API de PayPal. Si la orden está `APPROVED` (aprobó y no volvió), se captura ahí.
- Cada evento queda en `paypal_eventos` por su id: el repetido responde `duplicado`. Un error pasajero responde 500 y PayPal reintenta.

## Conciliación y reembolsos

- **Conciliación**, cada 15 minutos en la API (con candado entre instancias) y a pedido en `POST /api/aula/admin/paypal/conciliar`:
  - pone al día los pagos a medias (conexión cortada, aviso perdido, correo que no salió);
  - captura las órdenes aprobadas;
  - cierra las vencidas: sin aprobar en 72 h, o que PayPal ya no tiene.
  - `PAYPAL_CONCILIACION=apagada` la desactiva.
- **Reembolso** (política de Edvanta: cobro repetido, acceso que no se habilitó, archivo dañado): `POST /api/aula/admin/paypal/ordenes/:id/reembolso` con `{ "motivo": "…", "usd": 10 }`. Sin `usd` es total. Queda en la bitácora del aula.

### Panel (solo administradores del aula)

| Ruta | Para qué |
| --- | --- |
| `GET /api/aula/admin/paypal/ordenes?estado=&q=` | Órdenes, con la tasa usada y las fechas. |
| `GET/PUT /api/aula/admin/paypal/precios/:productoId` | Precio internacional en USD (de 1 a 5.000). |
| `GET /api/aula/admin/paypal/diagnostico` | Qué variable falta, si PayPal acepta las credenciales en el ambiente elegido (`invalid_client` = Sandbox y Live mezclados), TRM vigente. No muestra valores. |

## Base de datos (migración `292_aula_pagos_paypal_tienda.sql`, solo agrega)

- `paypal_ordenes`, con estas restricciones únicas: referencia, orden de PayPal, captura e idempotencia. Guarda:
  - id interno, usuario, ítems;
  - COP, USD, tasa, fecha y fuente de la tasa;
  - estado, captura, comercio y monto reembolsado;
  - fechas de creación, aprobación, cobro, entrega, correo y reembolso;
  - hash de la clave del navegador.
- `paypal_eventos`: avisos recibidos y procesados.
- `paypal_precios_usd`: precios internacionales.
- RLS activado en las tres, sin políticas: solo la API, como dueña, las lee. El navegador nunca escribe un estado de pago: todo pasa por la API, que comprueba quién es dueño de la orden.
- `aula_certificate_payments` admite el estado `reembolsado`.
- No se toca ningún pago anterior. Los pagos de cursos con PayPal creados antes de esta migración se siguen aprobando por el camino de siempre.

## Variables

| Variable | Dónde | Para qué |
| --- | --- | --- |
| `PAYPAL_ENV` | API | `sandbox` (por defecto) o `live`. Solo `live` cobra de verdad. |
| `PAYPAL_CLIENT_ID` | API | Id de la app. Es público. |
| `PAYPAL_CLIENT_SECRET` | API | **Solo en el servidor** (AWS Secrets Manager `edvanta/api/produccion`). |
| `PAYPAL_WEBHOOK_ID` | API | Id del webhook de esa misma app. |
| `PAYPAL_MERCHANT_ID` | API | Recomendada: comercio que debe recibir cada pago. |
| `PAYPAL_CONVERSION` | API | `apagada`: sin TRM (solo los precios de `paypal_precios_usd`). |
| `PAYPAL_CONCILIACION` | API | `apagada`: sin conciliación automática. |
| `PAYPAL_CLAVES_SECRET` | API | Opcional; sin ella firma con `JWT_SECRET`. |
| `VITE_PAYPAL_CLIENT_ID` | Sitio (Amplify) | Opcional. Si está y no coincide con el del servidor, el sitio no ofrece PayPal. |

`/api/health` dice `configured` o `missing` para cada credencial, sin valores.

## Activar en producción

Cada paso necesita la confirmación de la dueña antes de cobrar de verdad.

1. En developer.paypal.com > Apps & Credentials > **Live**, abrir la app de Edvanta:
   - copiar el Client ID y el Secret;
   - en «Webhooks», agregar la URL de arriba con los 6 eventos y copiar el Webhook ID;
   - el Merchant ID está en paypal.com > Configuración de la cuenta > Información de la empresa.
2. Cargar los valores sin que aparezcan en pantalla. El script le pregunta a PayPal si acepta el Client ID con el Secret, y revisa la URL del webhook:

   ```bash
   AWS_PROFILE=pharmarket bash deploy/aws-ec2/cargar-secretos.sh PAYPAL_ENV PAYPAL_CLIENT_ID PAYPAL_CLIENT_SECRET PAYPAL_WEBHOOK_ID PAYPAL_MERCHANT_ID
   ```

3. La API toma los valores en menos de 2 minutos. Revisar `https://api.edvanta.co/api/health`: `paypal: "configured"`, `paypal_modo: "live"`.
4. Revisar `GET /api/aula/admin/paypal/diagnostico`: credenciales `ok: true` y TRM vigente.
5. Hacer una compra real pequeña y reembolsarla desde el panel.

## Pruebas

- `api/tests/paypal-tienda.test.js`: 34 casos contra PostgreSQL real y un simulador de PayPal (`api/tests/paypal-simulador.js`). Cubren:
  - compra individual y múltiple, curso, ebook y guía;
  - aprobado, rechazado, cancelado, vencido y pendiente;
  - doble clic, aviso repetido, firma inválida, manipulación de precio, conexión cortada;
  - reembolso parcial y total, contracargo, fuera de orden;
  - dueño de la orden, límite de intentos, TRM, otro ambiente.
- `api/tests/paypal.test.js`: rutas de siempre del aula y pagos de antes de la migración.
- `src/__tests__/pagar-con-paypal.test.js` y `src/__tests__/carrito-pagina.test.jsx`: el sitio.

```bash
npm run test:api
```

```bash
npx vitest run
```
