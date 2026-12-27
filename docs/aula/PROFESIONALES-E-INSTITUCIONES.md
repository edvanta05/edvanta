# Dos aulas en una: profesionales e instituciones

Edvanta atiende a dos clientes con promesas distintas, en la misma aula:

- **El profesional** estudia por su cuenta y paga su curso o su certificado.
- **La institución** (laboratorio, hospital, IPS, EPS, empresa) contrata la
  formación de su equipo con una propuesta, y su gente estudia sin pagar nada.

Si las dos se mezclan, se pierden ventas: se le cobra a quien ya pagó su
institución, se le muestran paquetes a quien es del equipo, o al profesional
se le esconde el camino al certificado. Este documento es la referencia del
producto. El código y el agente de prompts (`.claude/agents/agente-prompts-edvanta.md`)
lo siguen. Si una decisión cambia, se cambia aquí primero.

## Quién es quién

| Persona | Cómo la reconoce el aula | Quién pagó | Qué le prometemos |
|---|---|---|---|
| **Profesional por su cuenta** | `role = 'participant'`, `company_id` vacío; matrículas sin `assignment_id` | Él, curso por curso | Se inscribe gratis y ve la primera unidad. Paga el curso completo con certificado verificable, al precio que dice el servidor y con la oferta de 7 días si aplica. Tiene su ruta de carrera. |
| **Equipo de una institución** | `role = 'participant'` con `company_id`; matrículas con `assignment_id` (asignadas a la empresa o a su grupo) | La institución | Entra con el correo de su institución, ve primero su capacitación, con el curso completo y el certificado incluido. Tiene material de campo y su institución solo ve lo que ella le asignó. |
| **Quien administra la institución** | `role = 'empresa'` con `company_id` | La institución | Ve en `/aula/empresa` a su equipo, el avance, los cursos, el material y las solicitudes. Puede tomar los cursos privados para saber qué estudia su gente. |
| **Persona de afuera ante un curso institucional** | Abre la dirección de un curso `kind = 'empresa'` que no es de su institución | Nadie | Ve un aviso claro («Este curso es de uso institucional»), los paquetes para instituciones y un botón de WhatsApp. Nunca un error seco. |
| **Comprador institucional** | Llega a `/instituciones` o pide una propuesta | Aún nadie | Recibe los cuatro paquetes (`src/data/edvanta/servicios.js`), una propuesta escrita y conversación por WhatsApp. No hay precios publicados. |

Una misma persona puede ser las dos cosas: un visitador de Pharmarket puede
comprar por su cuenta un curso del catálogo. Lo de su institución y lo suyo
van separados.

## Qué ve cada uno

| Pantalla | Profesional | Equipo de una institución |
|---|---|---|
| Inicio (`/aula`) | Saludo de bienvenida, «Mi ruta activa», sus cursos, «Más cursos para ti» | «Aquí está la capacitación que {institución} preparó para ti», el bloque «Tu capacitación en {institución}» (avance, fecha límite, certificado incluido, material de campo), luego «Mis cursos por mi cuenta» y «Cursos de Edvanta por tu cuenta» con la nota de que el certificado se paga aparte |
| Metas de la semana | Incluye «Elegir mi carrera objetivo» | Sin la carrera objetivo: lo guía el plan de su institución |
| Tarjeta de un curso | Avance y fecha | Además, la etiqueta «Certificado incluido» |
| Menú | Mi aula, Muro, Salas, Mi perfil y el programa de afiliados | Mi aula, Muro, Salas, «Materiales» y Mi perfil. **Sin afiliados** |
| Dentro del curso | Si no pagó: la muestra, «Activar mi certificado» con su precio | El curso completo, sin precios ni botones de pago |
| Certificado | Precio, oferta, pago, emisión y «Tu siguiente paso» | «Certificado incluido: no tienes que pagar nada». En un curso de empresa no aparece el enlace para calificarlo en una página pública que no existe |
| Correos | Embudo de venta: inscripción, bienvenida con las dos opciones, por vencer, pago pendiente, completado | Acompañamiento sin venta: bienvenida a su capacitación, aviso si no empieza, fecha límite cerca, retomar y «tu certificado va incluido». Quien administra recibe el resumen del lunes |

## Dónde se vende y dónde no

1. **A quien pagó su institución no se le cobra nada dentro de esa capacitación.**
   - En esos cursos no ve precios, ofertas ni botones de pago.
   - `pagoDelCertificado` responde `estado: 'institucion'` y `accesoAlCurso` responde `motivo: 'institucion'`.
2. **El equipo sí puede comprar por su cuenta, sin mezclar.**
   - El catálogo aparece abajo, con el título «por tu cuenta» y la aclaración de que el certificado se paga aparte.
   - Nunca se presenta como parte de su capacitación.
3. **Los correos de venta son solo para el profesional.**
   - `embudo-programado.js` toma solo matrículas sin `assignment_id` en cursos `kind = 'edvanta'`.
   - El correo de inscripción sale solo al inscribirse por su cuenta en el catálogo.
   - Un correo nuevo debe decir a cuál de las dos aulas va.
4. **Las instituciones no tienen afiliados** (decisión de Karla, 27-dic-2026).
   - Ni el equipo ni quien lo administra ven el programa en el menú, y `/aula/afiliados` los devuelve a su inicio.
   - El API responde 403 `afiliados_no_disponible` (`api/routes/aula/afiliados.js`).
   - Es del profesional que estudia por su cuenta.
5. **La institución solo ve lo que asignó.** Lo que alguien estudia por su cuenta no aparece en sus paneles (`DE_LA_EMPRESA` en `api/lib/aula/empresarial.js`).
6. **A quien no puede entrar se le explica por qué, según quién es.**
   - Si es de afuera, ve los paquetes y WhatsApp.
   - Si es del equipo pero no entra (sesión con otro correo, correo sin confirmar, otra empresa, sin asignación), ve el motivo, «Entrar con otra cuenta» y ayuda por WhatsApp. Nunca los paquetes.
7. **Un curso de empresa es privado.** No tiene página pública, precio, valoraciones, SEO ni enlaces desde el catálogo.
8. **El profesional siempre tiene su camino al certificado.**
   - Es este: inicio, curso, «Activar mi certificado», carrito, pago confirmado por el webhook y certificado.
   - Cualquier cambio del aula se prueba también con él.
   - Los precios los pone el servidor (`docs/PRECIOS.md`).
9. **Los paquetes institucionales van bajo propuesta.** No se publican precios, clientes, testimonios ni resultados que no existan.
10. **Los datos personales no van al repositorio, que es público.**
   - Los correos reales de un equipo no van en código, pruebas ni documentos.
   - El equipo entra por el dominio de su correo (`aula_companies.email_domains`, con el correo confirmado) o se carga en producción desde Participantes, Importar.
11. **El material de campo de medicamentos respeta sus canales.**
    - Mensajería y redes nacen apagadas (Decreto 334 de 2022, art. 11).
    - Ver `docs/aula/MATERIAL-DE-CAMPO.md`.

## Correos al equipo

`api/lib/aula/correos-equipo.js` decide quién recibe cada correo y cuándo. Las plantillas están en `api/lib/aula/plantillas-equipo.js`. En el panel aparece como «Acompañamiento a equipos de instituciones» (Correos › Automáticos): **nace apagado** y se puede simular antes de enviar. También manda la variable `CORREOS_EQUIPO` (`simular`, `enviar` o `apagado`).

| Correo | A quién y cuándo |
|---|---|
| `equipo-bienvenida` | Su institución le asignó un curso en los últimos 14 días |
| `equipo-fecha-limite` | Faltan 3 días o menos para su fecha límite y no ha terminado. Una vez por fecha |
| `equipo-sin-empezar` | Lleva de 4 a 30 días asignado y no ha abierto ninguna clase |
| `equipo-retomar` | Empezó, no terminó y lleva de 7 a 30 días sin entrar |
| `equipo-certificado` | Emitió su certificado. Reemplaza al del profesional, que invita a comprar otro curso. Este sale siempre, porque es el aviso del certificado |
| `empresa-resumen` | Los lunes, a quien administra la institución (rol `empresa`): avance, completados, sin empezar, atrasados y una invitación por WhatsApp a sumar otro curso o grupo |

Reglas:

- Solo van a matrículas con `assignment_id` de personas de una institución activa.
- Una persona recibe a lo sumo uno de estos correos por día.
- Salen de 8:00 a 20:00 en Bogotá y nunca dos veces el mismo.
- Respetan la lista de bajas.
- Ninguno lleva precios, catálogo, ofertas ni afiliados.
- Una institución puede quedar por fuera desmarcando «Enviar correos de acompañamiento a su equipo» en su ficha (`aula_companies.correos_equipo`, migración 307).

## Cómo se decide en el código

| Dato | Dónde | Para qué |
|---|---|---|
| `aula_users.company_id`, `role` | sesión (`publicUser`), `user.companyId` en React | Separar al profesional del equipo y de quien administra |
| `aula_enrollments.assignment_id` | `GET /me/courses` → `institucional` | Etiqueta «Certificado incluido» y bloque de capacitación |
| `pagoDelCertificado(...).estado` | `api/lib/aula/checkout.js` | `institucion`: no se cobra. `sin_costo`: curso gratis por su cuenta |
| `accesoAlCurso(...).motivo` | `api/lib/aula/acceso-pago.js` | Curso completo sin pagar para el equipo |
| `aula_courses.kind` | `snapshot.course.kind` | Un curso `empresa` no enlaza a su página pública |
| `GET /me/institucion` | `api/routes/aula/me.js` | El nombre de la institución para hablarle como equipo |
| `aula_companies.email_domains` + `aula_users.email_verified_at` | `api/lib/aula/dominios-empresa.js` | Entrada por el dominio del correo |
| 403 `curso_institucional` con `motivo` | `cursoInstitucional` en `me.js` | El aviso que explica por qué no entra |

En React:

- `src/aula/pages/MiAula.jsx` decide el inicio (`esEquipo`).
- `src/aula/components/CertificadoDeLaClase.jsx` y `src/aula/pages/curso/CertificadoCurso.jsx` dicen «incluido».
- `src/aula/pages/curso/CursoParticipante.jsx` muestra el aviso institucional.
- `src/aula/layout/MarcoAula.jsx` arma el menú.
- `src/aula/pages/Empresa.jsx` es el panel de quien administra.

## Lista de comprobación antes de fusionar un cambio del aula

- [ ] ¿A cuál de las cinco personas afecta? Pruébalo como profesional y como alguien del equipo; si toca el aviso, también como alguien de afuera.
- [ ] El profesional sigue pudiendo inscribirse, ver su precio, pagar y emitir su certificado.
- [ ] El equipo no ve precios ni botones de pago en su capacitación, y su certificado sale sin pagar.
- [ ] Si hay un correo, está claro quién lo recibe y no les llega a los del equipo si es de venta.
- [ ] La institución sigue viendo solo lo que asignó.
- [ ] No entró al repositorio ningún dato personal real.
- [ ] Pasan `api/tests/aula-cursos-de-empresa.test.js`, las pruebas del embudo y `npm run build`.
- [ ] Se ve bien en el computador y en el celular.

## Decisiones pendientes de Karla

- **Encender el acompañamiento por correo.** Ya está construido (ver «Correos al equipo»), pero nace apagado: se enciende en Correos › Automáticos, después de revisar el ejemplo.
