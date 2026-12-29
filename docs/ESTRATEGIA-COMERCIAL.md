# Estrategia comercial

Panel `/aula/admin/estrategia` (solo administración). Responde qué hacer para vender más y con qué datos se decide. Usa las ventas, los cursos, la analítica propia y los correos que ya existen: no duplica datos ni crea otra fuente de verdad.

**Propone, no ejecuta.** No envía correos, no cambia precios y no publica. Lo único que escribe: campañas, enlaces, pruebas, el estado de cada recomendación, etiquetas del CRM y el gasto de una campaña en Finanzas. Todo queda en la bitácora (`estrategia.*`).

## Secciones

| Sección | Para qué | Código (`api/lib/aula/estrategia/`) |
|---|---|---|
| Qué hacer | Lista ordenada de acciones, con su evidencia, su valor estimado y cómo se calcula. Se marca hecha (14 días), pospuesta (7) o no aplica (90) | `acciones.js` |
| Pronóstico | Cierre del mes frente a la meta de Finanzas, dos meses más y cifras fuera de lo normal | `ventas.js` |
| Clientes | Grupos, probabilidad de compra, tiempo hasta comprar, cohortes y qué se compra junto | `clientes.js`, `propension.js` |
| Campañas | Plan, enlaces con UTM y QR, inversión, ventas por campaña y canal, mejor día y hora | `campanas.js` |
| Cursos | Camino de inscripción a pago por curso y el paso donde más pierde | `cursos.js` |
| Correos | Clics y compras por correo | `correos.js` |
| Pruebas A/B | Dos a cuatro enlaces de una campaña comparados, y calculadora de muestra | `experimentos.js` |
| Simulador | «¿Qué pasa si…?» en el navegador; no guarda nada | `src/aula/pages/admin/estrategia/Simulador.jsx` |

El informe en Excel (`informe.js`) reúne las cifras sin datos personales. Las rutas de la API están en `api/routes/aula/admin-estrategia.js`; las tablas, en la migración `320_aula_estrategia.sql` (aditiva).

## Cómo se calcula

Las fórmulas viven en `nucleo.js`, sin base de datos y con pruebas propias.

- **Pronóstico:** simula los días que faltan con días reales del mismo día de la semana; los recientes pesan más. El rango contiene 8 de cada 10 simulaciones. Se pone a prueba con meses pasados y la pantalla dice cuántas veces acertó. Mínimo: 8 semanas y 10 ventas.
- **Fuera de lo normal:** mediana y desviación mediana del mismo tipo de día, sobre la escala de Anscombe (sirve para conteos pequeños).
- **Tiempo hasta comprar:** Kaplan–Meier. Quien se registró ayer no cuenta como «no compró».
- **Probabilidad de compra:** regresión logística. Aprende de meses anteriores y se examina con el último, que no vio; el examen también corrige los porcentajes. Mínimo 40 compras, 10 en el examen y AUC de 0,62. Si no llega, no hay lista. Solo mira cursos, pagos y fechas: nunca salud, edad, género, empleador ni páginas de pacientes.
- **A quién se le reconoce una venta:** cinco modelos (último toque, primero, lineal, por posición, por cercanía) y ventana de 7 a 90 días. Cada venta suma 1 en todos. Una visita directa solo cuenta si no hubo otra.
- **Pruebas A/B:** la muestra se fija con 95 % de confianza y 80 % de potencia. Antes de completarla solo se decide si la diferencia es enorme (p < 0,001, al menos 100 personas por versión y 25 éxitos). Con más de dos versiones se corrige por comparaciones múltiples (Bonferroni).
- **Cursos:** intervalos de Wilson. Un curso «pierde» solo si la diferencia con los demás no es azar, y con 20 inscritos o más.
- **Correos:** cada compra se anota al último correo recibido en los 7 días anteriores.

## Límites que hay que conocer

- Solo se unen a una visita las ventas de quien aceptó la analítica y usó el mismo equipo. Las cifras por campaña son un mínimo; el panel muestra cuántas ventas quedaron sin origen.
- El pronóstico supone que todo sigue igual. No sabe de campañas nuevas ni de cambios de precio.
- «Compró después del correo» no es «compró por el correo».
- Las ventas en otra moneda sin tasa guardada se cuentan aparte y no se suman.

## Rutina sugerida

1. **Lunes:** abrir «Qué hacer» y atender las tres primeras. Mirar si alguna cifra salió de lo normal.
2. **Antes de publicar:** crear la campaña y un enlace por cada lugar donde se publique.
3. **Al pagar pauta:** registrar la inversión desde la campaña. Es el mismo gasto de Finanzas: no se escribe dos veces.
4. **Fin de mes:** comparar campañas con «primer toque» (quién trae gente nueva) y «último toque» (quién cierra). Descargar el Excel.
