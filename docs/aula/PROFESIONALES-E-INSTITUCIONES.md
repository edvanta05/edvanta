# Dos aulas: profesionales e instituciones

Edvanta atiende a dos clientes con promesas distintas, y cada uno tiene su
propia dirección:

| Aula | Dirección | De quién es |
|---|---|---|
| **El aula** | `/aula` | El profesional que estudia por su cuenta y paga su curso o su certificado. Dentro viven también `/aula/admin` (administración de Edvanta) y `/aula/docente` (docencia). |
| **El campus** | `/campus` | El equipo de una institución (laboratorio, hospital, IPS, EPS, empresa), que estudia lo que ella contrató sin pagar nada, y quien la administra, en `/campus/equipo`. |

Hasta diciembre de 2026 las dos vivían en `/aula` y el contenido cambiaba
según quién entrara. Ahora son dos direcciones independientes: cada persona
entra a la suya al iniciar sesión y, si abre la otra, se la devuelve a la
suya. La promesa de cada cliente no cambió; cambió dónde vive.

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
| **Quien administra la institución** | `role = 'empresa'` con `company_id` | La institución | Ve en `/campus/equipo` (antes `/aula/empresa`) a su equipo, el avance, los cursos, el material y las solicitudes. Puede tomar los cursos privados para saber qué estudia su gente. |
| **Persona de afuera ante un curso institucional** | Abre la dirección de un curso `kind = 'empresa'` que no es de su institución | Nadie | Ve un aviso claro («Este curso es de uso institucional»), los paquetes para instituciones y un botón de WhatsApp. Nunca un error seco. |
| **Comprador institucional** | Llega a `/instituciones` o pide una propuesta | Aún nadie | Recibe los cuatro paquetes (`src/data/edvanta/servicios.js`), una propuesta escrita y conversación por WhatsApp. No hay precios publicados. |

Una misma persona puede ser las dos cosas: un visitador de Pharmarket puede
comprar por su cuenta un curso del catálogo. Lo de su institución y lo suyo
van separados, y desde el campus tiene un enlace «Mi aula personal» a `/aula`.

## Las dos direcciones

Las dos aulas son la misma aplicación montada dos veces (`src/App.jsx`):
`/aula/*` y `/campus/*` con `base="/campus"`. Por dentro comparten las
páginas —un curso, el muro, una sala o el perfil funcionan igual—; lo que
cambia es dónde viven, el marco y qué se le muestra a cada quien.

- `src/aula/navegacion.jsx` guarda las dos bases (`AULA_PROFESIONAL = '/aula'`,
  `AULA_INSTITUCIONAL = '/campus'`) y traduce los enlaces: un `to="/aula/muro"`
  abre `/campus/muro` cuando se navega desde el campus, sin escribir la base en
  cada enlace. Lo que debe cruzar de un aula a la otra usa `LinkDeOtraAula`,
  que no se traduce.
- Los avisos del aula se abren con ese mismo `useNavigate`, así que un
  `link: '/aula/muro'` del servidor lleva a `/campus/muro` para quien está en
  el campus. En un correo no pasa: ahí la dirección va completa y apunta a la
  base que diga el texto.
- `esDeInstitucion(user)` (`src/aula/institucion.js`) es quien decide: tiene
  `company_id` o su rol es `empresa`.

### A dónde llega cada quien

`homeFor(user)` (`src/aula/session.jsx`) es el inicio de cada persona: a él
llevan el acceso, los botones «Ir al inicio» y la entrada «Mi aula» del menú.

| Quién | Rol y datos | Su inicio |
|---|---|---|
| Administración de Edvanta | `admin` | `/aula/admin` |
| Docente | `docente` | `/aula/docente` |
| Quien administra la institución | `empresa` | `/campus/equipo` |
| Equipo de una institución | `participant` con `company_id` | `/campus` |
| Profesional por su cuenta | `participant` sin `company_id` | `/aula` |

### Si alguien abre la dirección que no le toca

- Quien es de una institución y abre `/aula` pasa a `/campus`; quien no lo es
  y abre `/campus` pasa a `/aula` (`Home` en `src/aula/AulaApp.jsx`).
- Con rol `empresa`, el inicio de cualquiera de las dos lleva a
  `/campus/equipo`.
- `/campus/equipo` es solo del rol `empresa` y de cuentas de institución
  (`SoloInstitucion`); a los demás los devuelve a su inicio.
- `/aula/empresa`, la dirección vieja del panel, redirige a `/campus/equipo`.
- Los afiliados son del profesional: `SoloProfesional` devuelve a su inicio a
  cualquier cuenta de institución que abra `/aula/afiliados` o
  `/campus/afiliados`.
- Al iniciar sesión, `safeReturn` solo acepta rutas internas de las dos bases
  y solo las que esa persona puede abrir; cualquier otra cosa va a su inicio.
- Sin sesión, cualquier página de las dos lleva a `/cuenta?next=…` y vuelve
  aquí al entrar.
- Las páginas de un curso, el muro, las salas, los materiales y el perfil
  abren en las dos bases: no se revisa quién es para entrar, solo el inicio,
  el panel del equipo y los afiliados. Así un enlace viejo a
  `/aula/curso-de-…` sigue sirviendo para cualquiera.

### El marco del campus

`src/aula/layout/MarcoAula.jsx` es el mismo en las dos, con el menú
desplegable (se abre con el botón de la barra de arriba y se cierra al entrar
a una página, con Escape o al tocar fuera). En el campus, además:

- El nombre de la institución arriba del menú («Capacitación de tu equipo») y
  en la barra de arriba, con la clase `campus` en la raíz para su acento.
- «Mi aula» se llama **«Mi capacitación»**.
- El bloque «Aprender» se llama «Por tu cuenta» y abre con **«Mi aula
  personal»**, que lleva a `/aula`, porque alguien del equipo también puede
  estudiar por su cuenta.
- «Mi equipo» aparece solo con el rol `empresa`, y «Materiales», solo con
  `company_id`.

## Qué ve cada uno

| Pantalla | Profesional (`/aula`) | Equipo de una institución (`/campus`) |
|---|---|---|
| Inicio | Saludo de bienvenida, «Mi ruta activa», sus cursos, «Más cursos para ti» | «Aquí está la capacitación que {institución} preparó para ti», el bloque «Tu capacitación en {institución}» (avance, fecha límite, certificado incluido, material de campo), luego «Mis cursos por mi cuenta» y «Cursos de Edvanta por tu cuenta» con la nota de que el certificado se paga aparte |
| Metas de la semana | La tarjeta «Mi semana» ya no está en el inicio ni en el muro: el ancho es para los cursos y las guías. La pieza queda en `src/aula/comunidad/MiSemana.jsx`, lista para reusar, y el servidor sigue armando las metas con «Elegir mi carrera objetivo» | Cuando esa tarjeta vuelva, sin la carrera objetivo: el servidor no se la arma a quien tiene `company_id` (`api/lib/aula/perfil.js`), porque lo guía el plan de su institución |
| Tarjeta de un curso | Avance y fecha | Además, la etiqueta «Certificado incluido» |
| Menú (desplegable) | Mi aula, Muro, Colegas, Salas, Mi perfil, Mensajes y el programa de afiliados | El nombre de su institución, «Mi capacitación», Muro, Colegas, Salas, «Materiales», Mi perfil y Mensajes, más «Mi aula personal» hacia `/aula`. Con el rol `empresa`, «Mi equipo». **Sin afiliados** |
| Colegas y Mensajes | El directorio (`/aula/colegas`) y los mensajes 1:1 (`/aula/mensajes`) funcionan igual en las dos aulas. En el celular, Colegas va en la barra de abajo y Mensajes arriba, junto a la campana. En Colegas aparecen todas las cuentas activas de participantes y docentes con su perfil completo: nombre, foto, portada, titular, ciudad y trayectoria. No hay opción de ocultar el perfil (migración `312_aula_perfiles_siempre_visibles.sql`). Las cuentas de administración y de empresa son de gestión: no salen en Colegas y se les escribe solo si te siguen. Reglas de Mensajes: solo texto; se le escribe a cualquier persona que aparece en Colegas; tres mensajes como máximo hasta que la otra persona responda; bloquear y reportar; moderación ve solo el mensaje reportado (`api/lib/aula/mensajes.js`) | Igual |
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
   - Ni el equipo ni quien lo administra ven el programa en el menú, y `/aula/afiliados` o `/campus/afiliados` los devuelven a su inicio.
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
- Sus enlaces todavía salen a `/aula…` (`urlDelCurso`, `materialesUrl` y
  `panelUrl` en `api/lib/aula/correos-equipo.js`, y los valores por defecto de
  `api/lib/aula/plantillas-equipo.js`). Llegan igual, porque las páginas del
  curso abren en las dos bases y `/aula/empresa` redirige a `/campus/equipo`,
  pero quien los abre queda navegando en la base del profesional y no en su
  campus. Pasarlos a `/campus` está pendiente de decidir.
- Una institución puede quedar por fuera desmarcando «Enviar correos de acompañamiento a su equipo» en su ficha (`aula_companies.correos_equipo`, migración 307).

## Cómo se decide en el código

| Dato | Dónde | Para qué |
|---|---|---|
| `aula_users.company_id`, `role` | sesión (`publicUser`), `user.companyId` en React | Separar al profesional del equipo y de quien administra |
| `esDeInstitucion(user)` | `src/aula/institucion.js` | Quién vive en el campus: tiene `company_id` o su rol es `empresa` |
| `homeFor(user)` | `src/aula/session.jsx` | El inicio de cada quien, en su propia dirección |
| `AULA_PROFESIONAL`, `AULA_INSTITUCIONAL`, `enBase` | `src/aula/navegacion.jsx` | Las dos bases y la traducción de los enlaces |
| `aula_enrollments.assignment_id` | `GET /me/courses` → `institucional` | Etiqueta «Certificado incluido» y bloque de capacitación |
| `pagoDelCertificado(...).estado` | `api/lib/aula/checkout.js` | `institucion`: no se cobra. `sin_costo`: curso gratis por su cuenta |
| `accesoAlCurso(...).motivo` | `api/lib/aula/acceso-pago.js` | Curso completo sin pagar para el equipo |
| `aula_courses.kind` | `snapshot.course.kind` | Un curso `empresa` no enlaza a su página pública |
| `GET /me/institucion` | `api/routes/aula/me.js` | El nombre de la institución para hablarle como equipo |
| `aula_companies.email_domains` + `aula_users.email_verified_at` | `api/lib/aula/dominios-empresa.js` | Entrada por el dominio del correo |
| 403 `curso_institucional` con `motivo` | `cursoInstitucional` en `me.js` | El aviso que explica por qué no entra |

En React:

- `src/App.jsx` monta las dos aulas: `/aula/*` y `/campus/*`.
- `src/aula/AulaApp.jsx` reparte las rutas dentro de cada base y devuelve a su
  aula a quien se equivoca (`Home`, `SoloProfesional`, `SoloInstitucion`).
- `src/aula/navegacion.jsx` traduce los enlaces a la base donde se navega.
- `src/aula/pages/MiAula.jsx` decide el inicio (`esEquipo`).
- `src/aula/components/CertificadoDeLaClase.jsx` y `src/aula/pages/curso/CertificadoCurso.jsx` dicen «incluido».
- `src/aula/pages/curso/CursoParticipante.jsx` muestra el aviso institucional.
- `src/aula/layout/MarcoAula.jsx` arma el menú desplegable y, en el campus, el
  nombre de la institución y «Mi capacitación».
- `src/aula/pages/Empresa.jsx` es el panel de quien administra (`/campus/equipo`).

## Lista de comprobación antes de fusionar un cambio del aula

- [ ] ¿A cuál de las cinco personas afecta? Pruébalo como profesional y como alguien del equipo; si toca el aviso, también como alguien de afuera.
- [ ] Pruébalo en las dos direcciones, `/aula` y `/campus`: cada quien llega a la suya al entrar, a quien se equivoca se le devuelve a la suya y ningún enlace salta de un aula a la otra sin querer.
- [ ] El profesional sigue pudiendo inscribirse, ver su precio, pagar y emitir su certificado.
- [ ] El equipo no ve precios ni botones de pago en su capacitación, y su certificado sale sin pagar.
- [ ] Si hay un correo, está claro quién lo recibe y no les llega a los del equipo si es de venta.
- [ ] La institución sigue viendo solo lo que asignó.
- [ ] No entró al repositorio ningún dato personal real.
- [ ] Pasan `api/tests/aula-cursos-de-empresa.test.js`, las pruebas del embudo y `npm run build`.
- [ ] Se ve bien en el computador y en el celular.

## Decisiones pendientes de Karla

- **Encender el acompañamiento por correo.** Ya está construido (ver «Correos al equipo»), pero nace apagado: se enciende en Correos › Automáticos, después de revisar el ejemplo.
