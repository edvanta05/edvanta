# Informe de rendimiento de Edvanta Studio

Mide si Studio hace más lento el sitio para quien lo visita. Comparación del sitio compilado antes y después, diciembre de 2026.

**Resultado: el contenido principal tarda entre 1 y 3 % más en aparecer.** En el artículo fueron 16 ms (5 %), con una sola carga. El editor no lo descarga ningún visitante: va en un archivo aparte que solo se pide al abrir `/studio`.

Condiciones: pantalla de 390 px, red lenta y procesador 4 veces más lento, simulados en un computador. Mediana de 3 cargas. Sirven para comparar; no son los tiempos reales de los visitantes.

| Página | Antes | Con Studio |
| --- | ---: | ---: |
| Inicio | 2.812 ms | 2.884 ms |
| Metformina (vademécum) | 5.212 ms | 5.256 ms |
| Losartán (vademécum) | 5.204 ms | 5.292 ms |
| Herramientas | 2.712 ms | 2.780 ms |
| Comunidades | 2.668 ms | 2.692 ms |
| Un artículo (una sola carga) | 328 ms | 344 ms |

| Peso | Antes | Con Studio |
| --- | ---: | ---: |
| JavaScript principal | 273.541 B | 275.228 B |
| Estilos | 288.908 B | 294.684 B |

Cada página transfiere entre 5 y 16 KB más. En metformina, los saltos de diseño pasaron de 0,025 a 0,030; Google considera bueno hasta 0,1.

## Compilación

El sitio completo se compila en unos 38 segundos, con 4.989 páginas. Si la API no responde, compila con el contenido del código.

## Por mejorar

- **Las monografías tardan más de 5 segundos en estas condiciones.** Ya era así antes de Studio.
- No se midió la API con muchas personas editando a la vez, ni el sitio en producción.
- Las cifras son anteriores a la actualización de `dompurify` y `react-router`. Tras actualizarlas el sitio compila bien, pero no se repitió la medición.
