# Edvanta Studio: auditoría inicial

Fecha: 29 de diciembre de 2026. Cada cifra sale de una medición de ese día. Tres fuentes:

- **Sitio**: lectura de `edvanta.co` y `api.edvanta.co` (sitemaps completos y 240 páginas de muestra, solo GET).
- **Repositorio**: rama `claude/quirky-shannon-9idjpy`, desde el commit `131c8a2`.
- **Catálogo local**: todas las migraciones aplicadas en una base en memoria (`scripts/lib/catalogo-local.mjs`).

No se consultó la base de producción. Matrículas, avance, pagos y lo editado a mano en el panel del aula **no están en estas cifras**.

## 1. Conclusión

Edvanta ya tenía un LMS sólido (el aula), pero ningún gestor para lo demás. Artículos, vademécum, guías, comunidades y herramientas vivían en archivos del repositorio: corregir una frase exigía editar código y desplegar. Studio se integra sobre lo que existe: usa la sesión, la base, los archivos y las versiones del aula, y agrega un motor editorial común.

## 2. Sitio en producción

| Medición | Resultado |
| --- | --- |
| Direcciones en los sitemaps | 2.265, sin repetidas |
| Muestra revisada (3 por sección) | 240 páginas: todas responden 200, con `<h1>` y sin `noindex` |
| Tiempo de respuesta del HTML | mediana 149 ms, percentil 95 de 237 ms |
| Secciones más grandes | cursos y clases abiertas 958; artículos 613; vademécum 168; ebooks 167; casos clínicos 67; competencias 51; guías 38; comunidades 24 |

El rastreo cubre lo que anuncian los sitemaps. No se recorrieron las páginas privadas ni las 2.265 completas.

## 3. Stack real

| Capa | Hoy | Nota |
| --- | --- | --- |
| Sitio | React 18, Vite 8, React Router 7, Tailwind 3. **JavaScript, no TypeScript** | HTML generado en el build |
| Hosting del sitio | AWS Amplify, estático | `edvanta.co/api/*` responde 404; la API está en `api.edvanta.co` |
| API | Node 20, Express 4, en EC2 con 2 procesos | La imagen **no contiene** los artículos ni casi nada de `src/data` |
| Base | PostgreSQL 17.12 propia | 234 tablas antes de Studio, 100 de ellas del aula |
| Identidad | Supabase para el sitio, canjeada por una sesión del aula (cookie httpOnly) | Un solo inicio de sesión |
| Editor | TipTap 3, `@dnd-kit`, `sanitize-html`, `dompurify` ya instalados | Studio agrega una sola dependencia: `temml` (ecuaciones) |
| IA | `@anthropic-ai/sdk` ya instalado en la API | `/api/health` no informa si hay clave en producción |

**Permisos en la base.** Las tablas del aula no usan RLS: ningún navegador llega a la base y la API autoriza cada ruta. Studio sigue ese modelo. Activar RLS sin rediseñar las conexiones no agregaría protección real.

### Integraciones según `/api/health`

| Integración | Estado |
| --- | --- |
| Base de datos, Mercado Pago (producción, con firma), Brevo y su webhook | Configurados |
| PayPal | **Incompleto**: faltan `client_id` y `merchant_id` |
| Hotmart (webhook), Resend, token de subida de ebooks | Sin configurar |

«Configurado» significa que la variable existe. No se hicieron cobros ni envíos de prueba.

## 4. De dónde sale cada contenido

| Contenido | Fuente | Cantidad | ¿Se editaba sin código? |
| --- | --- | --- | --- |
| Cursos propios | Base (`aula_*`) | 86 cursos, 1.963 clases, 293 evaluaciones, 1.172 preguntas | Sí, en `/aula/admin`, sin revisión editorial ni comparación |
| Cursos externos y afiliados | Base (`courses`) | Solo en producción | Sí, en `/admin/design` |
| Artículos | `src/data/*.js` + `public/articulos/**/*.md` | 3.153 en el catálogo; 590 indexables | No |
| Vademécum | `src/data/vademecum/` | 152 monografías y 15 grupos | No |
| Casos clínicos, exámenes, medicamentos | `src/data/` | 5, 24 y 4 archivos | No |
| Comunidades | `src/data/comunidadesSalud.js` | 23 | No |
| Guías, herramientas, Contigo, instituciones, marketing | `src/data/` | Varios archivos (6,8 MB en total) | No |
| Ebooks | `contenido/ebooks/plan.mjs` + almacenamiento privado | 167 páginas publicadas | Los PDF sí, los textos no |

### Clases por área (cursos propios)

Farmacología 405 · Asuntos regulatorios 342 · Calidad farmacéutica 338 · Regulatorios de productos especiales 336 · Farmacoterapia 154 · Visita médica 108 · Mi tratamiento 81 · Marketing farmacéutico 60 · otras áreas 139.

Curso de Gestión de Calidad Farmacéutica: 5 unidades y 35 clases.

## 5. Paneles que ya existían

| Panel | Protección | Qué hace Studio con él |
| --- | --- | --- |
| `/aula/admin` | Sesión, CSRF y auditoría | Lo reutiliza: matrículas, reglas, certificados y estudiantes siguen allí |
| `/admin/design`, `/admin/edvanta`, `/admin/academia` | `ADMIN_TOKEN` único, guardado en el navegador | No los toca. Ver riesgo 1 |
| `/admin/orders`, `/admin/community` | `ADMIN_TOKEN` | No los toca |

**Cómo se publicaba una clase:** se edita la copia de trabajo y «publicar curso» congela una versión de *todo* el curso. Quien tuviera a medias otra clase la publicaba sin querer. Studio publica solo la clase aprobada.

## 6. Hallazgos

### Integridad: en buen estado

- Las 1.700 clases con formato completo tienen fuentes y sus citas pasan la revisión Vancouver del repositorio. Eso comprueba numeración y formato, **no** que cada fuente respalde la frase.
- Ningún artículo del catálogo apunta a un archivo que falte. No hay direcciones repetidas ni clases vacías.

### Por corregir (nada se borró ni se cambió)

| Hallazgo | Cantidad | Qué conviene |
| --- | --- | --- |
| Artículos que no se dejan indexar (lotes de plantilla) | 2.563 | Reescribir o retirar por partes. Studio permite volverlos indexables al mejorarlos |
| Artículos del catálogo con DOI o PubMed | 111 | Los demás citan sitios o nada verificable: candidatos al agente científico |
| Artículos indexables sin sección de fuentes ni enlaces | 21 | Primera tanda de mejora |
| Archivos `.md` que ningún artículo usa | 120 | Revisar antes de decidir |
| Pares de artículos con el mismo título | 5 (planes de 30 días de farmacología) | Compiten entre sí: unificar con redirección |

## 7. Riesgos

1. **Paneles antiguos con clave compartida.** `ADMIN_TOKEN` se guarda en `localStorage` y no distingue personas. Conviene pasarlos a la sesión del aula. Fuera de este alcance; no se tocó.
2. **Migraciones de contenido que pueden pisar a Studio.** Las clases se sembraron con migraciones. Una migración futura que reescriba una clase cambiaría lo editado en Studio. Studio lo detecta (`aula_cambio`), pero la regla debe ser: el contenido se cambia en Studio, no con migraciones.
3. **Dirección nueva en un sitio estático.** Un artículo creado en Studio se ve enseguida, pero hasta el siguiente build responde con la plantilla general, que lleva `noindex`. Los buscadores lo ven tras el despliegue.
4. **Secretos.** No hay claves reales en el repositorio: las coincidencias encontradas son ejemplos de pruebas y validaciones.

## 8. Decisiones de arquitectura

1. Las clases siguen en `aula_lessons`, con los mismos ids. Studio guarda borradores aparte y publica encima.
2. Una migración que **solo agrega** tablas `aula_studio_*`, más un tipo de bloque nuevo (`documento`).
3. El catálogo estático se trae a Studio pieza por pieza, al editarlo. Si Studio o la API fallan, el sitio muestra su versión de siempre.
4. Un motor para cuatro formatos (clase, documento, monografía y ficha). Ver [docs/studio/ARQUITECTURA.md](docs/studio/ARQUITECTURA.md).
