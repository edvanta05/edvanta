# Analítica propia y segmentos

Herramienta para ver tráfico, leads y todo lo que hace la gente dentro de edvanta.co, y para armar segmentos de personas a las que escribir o vender. Es propia (no depende de Google Analytics): los datos quedan en la base de Edvanta.

- **Panel:** `/aula/admin/analitica` (menú del aula › Ventas › «Analítica y segmentos»). Entra con la cuenta de administración del aula; no pide `ADMIN_TOKEN`.
- `https://edvanta.co/admin/tracking` redirige al panel. El panel anterior (leads de guías, órdenes, academia, retos y clics de afiliados, con `ADMIN_TOKEN`) sigue en `/admin/tracking/anterior`.

## Qué se mide

El rastreador (`src/lib/analitica.js`, montado por `src/components/RastreadorAnalitica.jsx` en `src/App.jsx`) manda lotes cada 5 segundos o cada 25 eventos, y al cerrar la pestaña (`sendBeacon`), a `POST https://api.edvanta.co/api/aula/analitica/eventos` (`text/plain`, sin preflight).

| Evento | Cuándo |
|---|---|
| `pagina` | Cada página vista (espera 0,9 s para leer el título). |
| `lectura` | Al salir de una página: segundos con la pestaña a la vista y hasta dónde bajó (25/50/75/100 %). Se suma a la vista de esa página; no es un evento aparte. |
| `clic_externo`, `descarga`, `correo_click`, `llamada_click` | Clics en enlaces a otros sitios, archivos (pdf, docx, xlsx, zip…), `mailto:` y `tel:`. |
| `clic` | Cualquier elemento con `data-analitica="nombre"` (para medir un botón concreto sin código). |
| Los de `trackEvent()` y `trackLeadEvent()` | `whatsapp_click`, `catalogo_click`, `lead_enviado`, `solicitud_enviada`, `signup_completed`, etc. Llegan solos: `trackEvent` dispara `edvanta:analytics` y el rastreador lo escucha. |
| `identificado` | La persona dejó su correo en un formulario (`rememberLeadEmail`), con permiso. |

El canal sale del primer clic de la visita: `utm_*`, `gclid`/`fbclid`/`msclkid`… (pagado), `?ref=` (afiliado) o la página anterior (buscador, asistente de IA, red social, correo, otro sitio, directo). Una visita termina tras 30 minutos sin actividad.

No se mide: `/admin*`, `/aula/admin`, `/campus/admin`, `/aula/docente`, la navegación de quien tiene sesión de administración, bots, navegadores automatizados, ni el entorno de desarrollo o pruebas.

**Para que las campañas se vean bien:** usa siempre `utm_source`, `utm_medium` y `utm_campaign` en anuncios, correos (Brevo) y publicaciones, con los mismos nombres. Ejemplo: `?utm_source=instagram&utm_medium=social&utm_campaign=farmacovigilancia-enero`.

## Privacidad (Ley 1581 de 2012)

- **Sin permiso** (aviso de cookies sin aceptar o rechazado): la visita se cuenta de forma anónima. No hay identificador del navegador; la visita vive en `sessionStorage` y muere con la pestaña.
- **Con permiso** («Aceptar» en el aviso): el navegador guarda un identificador (`edv_visitante_v1`) y la navegación se une al correo de su cuenta del aula o al que dejó en un formulario. Solo así entra en los segmentos.
- **Páginas de salud** (áreas «Pacientes y salud» y «Medicamentos», ver `AREAS` en `api/lib/aula/analitica.js`): de una persona identificable se guarda solo el área, nunca la página ni los datos del evento. El detalle por página existe solo en el conteo diario anónimo (`analitica_paginas_dia`). Un segmento no puede filtrar por una página de salud (responde 400); sí por el área.
- **Datos que nunca se guardan:** la IP, correos o teléfonos dentro de los datos de un evento, consultas de la dirección (`?…`) ni identificadores de la ruta (se reemplazan por `:id`, `:correo`, `:codigo`, `:token`).
- **Conservación:** eventos 180 días (`ANALITICA_DIAS_EVENTOS`, mínimo 30), visitas y navegadores anónimos 400 días. Tarea diaria en `api/server.js` con candado (`CANDADOS.ANALITICA`); `ANALITICA_DEPURACION=apagada` la desactiva.
- **Borrado:** cuando se suprime un contacto con «borrar datos» en el CRM (`suprimirContacto`), se borra también su navegación (`olvidarNavegacion`).
- La política (`src/data/legal.js`, sección 7) lo explica, y `/privacidad` tiene el botón «Cambiar mis preferencias de analítica».
- Exportar un CSV o etiquetar un segmento queda en la bitácora (`analitica.exportar`, `analitica.etiquetar`). Para una campaña comercial usa solo a las personas «aptas» (aceptaron novedades y no se dieron de baja).

## El panel

| Pestaña | Qué muestra |
|---|---|
| Resumen | Visitas, visitantes, páginas, duración, rebote, en vivo, personas nuevas en la base, cuentas, inscripciones, ventas e ingresos, frente al periodo anterior; visitas y personas nuevas por día. |
| Tráfico | Canales, áreas, páginas más vistas, entradas, fuentes, campañas, sitios que enlazan, dispositivo, país, sistema, navegador, hora y día. |
| Comportamiento | Cada evento (veces, visitas, personas) y su detalle: dónde pasa, canal y valores. Lo último que pasó. |
| Embudo | Visitas › con interés › con acción clave › nuevas en la base › cuenta › inscripción › compra; canal, campaña y página de entrada de quienes convierten. |
| Visitas y en vivo | Quién está ahora (se actualiza cada 30 s) y las visitas una por una con su recorrido. |
| Personas | Constructor de segmentos, puntos de partida, tabla con interés, CSV, «Poner etiqueta» (va a la ficha del CRM) y «Guardar segmento». Ficha de cada persona: CRM, cómo llegó, qué le interesa, qué hizo, aula, compras y recorrido. |
| Segmentos | Los guardados: abrir, contar ahora y borrar. |

El periodo (hoy, 7, 30, 90 días, 1 año) va en la dirección (`?dias=`), así que un enlace se puede compartir.

### Reglas de un segmento

Se cumplen todas a la vez; lo vacío no filtra (`reglasValidas` en `api/lib/aula/analitica.js`):

- **Quién es:** personas en la base (CRM) o navegadores sin ficha; búsqueda; etapa (contacto, con cuenta, estudiante, cliente); público; profesión; inscritos a un curso; etiqueta; marca de la que aceptó novedades; solo aptos.
- **Cómo llegó:** canal de la primera visita, fuente, campaña, país, dispositivo.
- **Qué hizo** (en los últimos N días, 90 por defecto): visitó alguna área, no visitó un área, vio una página (o las de debajo), hizo un evento N veces o más, con o sin navegación.
- **Qué tan activo:** temperatura, visitas mínimas, acciones clave mínimas, activo en los últimos N días, sin volver hace N días; orden por puntaje, recencia o visitas.

**Puntaje de interés (0–100):** visitas × 4 (hasta 24) + páginas (hasta 16) + acciones clave × 8 (hasta 32) + 16 si volvió en 7 días u 8 si en 30 + 6 si tiene cuenta + 6 si está inscrito. Caliente desde 60, tibio desde 30. Una acción clave es un evento cuyo nombre contiene lead, solicitud, checkout, whatsapp, compra, carrito, pago, inscrip, contact, registro, signup, hotmart, descarga, cupón, entre otros (`ACCION_CLAVE`).

Para escribirle a un segmento: «Poner etiqueta» › en «Contactos y correos» filtra por esa etiqueta › campaña.

## Dónde vive

- Migración `api/migrations/316_aula_analitica.sql`: `analitica_visitantes`, `analitica_sesiones`, `analitica_eventos`, `analitica_paginas_dia`, `analitica_segmentos`.
- Lógica: `api/lib/aula/analitica.js`. Rutas: `api/routes/aula/analitica.js` (recolector público con límite de 90 lotes por minuto e IP, y `/api/aula/admin/analitica/*` solo para administración: `resumen`, `trafico`, `comportamiento`, `embudo`, `en-vivo`, `sesiones`, `sesiones/:id`, `opciones`, `personas`, `personas.csv`, `personas/etiquetar`, `persona`, `segmentos`).
- Panel: `src/aula/pages/admin/analitica/` (`Analitica.jsx` marco y resumen, `Trafico.jsx`, `Comportamiento.jsx` con el embudo, `Visitas.jsx`, `Personas.jsx` con los segmentos, `Persona.jsx`, `comun.jsx`).
- Pruebas: `api/tests/analitica.test.js` (recolector, privacidad, reportes, segmentos, CSV, etiquetas, borrado y depuración) y `src/__tests__/analitica-rastreador.test.js` (permiso, correo, exclusiones, clics, tandas).

## Límites conocidos

- Sin permiso no hay forma de saber si dos visitas son de la misma persona: «Visitantes» del resumen cuenta navegadores con permiso más visitas sueltas.
- La navegación anterior a dejar el correo, o en otro dispositivo, solo se une si ese navegador tenía permiso.
- Algunos bloqueadores de anuncios pueden frenar el envío; los números son un mínimo.
- El conteo empieza el día que se publica esta versión: no hay historia anterior. Los eventos de leads de antes siguen en el panel anterior (`lead_events`).
