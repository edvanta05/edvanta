# Auditoría de confianza del contenido de salud

Generada por `node scripts/auditar-contenido-salud.mjs`. No se edita a mano.

El puntaje (0 a 100) mide si una página **se puede comprobar**: evidencia (40), originalidad (25), profundidad (20) y revisión vigente (15). No dice si lo escrito es cierto; eso lo decide la lectura contra la fuente y la revisión de Karla. Alto ≥ 80, medio 60-79, bajo 40-59, crítico < 40.

## Resumen

| Tipo | Páginas | En Google | Puntaje medio | Alto | Medio | Bajo | Crítico |
|---|---|---|---|---|---|---|---|
| artículo | 401 | 379 | 69 | 93 | 206 | 102 | 0 |
| medicamento | 100 | 0 | 45 | 0 | 2 | 82 | 16 |
| salud | 200 | 0 | 39 | 0 | 0 | 167 | 33 |
| vademécum | 152 | 152 | 83 | 92 | 60 | 0 | 0 |
| enfermedad | 9 | 9 | 58 | 0 | 3 | 6 | 0 |

## Lo que más afecta (60 primeras)

Prioridad = lo que le falta a la página × si está en Google × sus búsquedas × su riesgo clínico.

| Puntaje | E/O/P/C | Página | Palabras | Fuentes 1.º+2.º | Citas | Parecido | En serie | Búsq./mes | Prioridad |
|---|---|---|---|---|---|---|---|---|---|
| 70 | 27/8/20/15 | `/articulos/ibuprofeno-para-que-sirve` | 1312 | 6+1 | 2 | 0.23 | 7 % | 1440 | 70 |
| 71 | 11/25/20/15 | `/articulos/acido-folico-para-que-sirve` | 1453 | 1+1 | 0 | 0.00 | 0 % | 2630 | 70 |
| 52 | 19/0/18/15 | `/articulos/cancer-de-prostata-sintomas-tratamiento-y-medicamentos` | 1342 | 0+1 | 32 | 0.29 | 38 % |  | 62 |
| 66 | 11/25/15/15 | `/articulos/menu-semanal-saludable-para-bajar-de-peso` | 659 | 1+1 | 0 | 0.00 | 0 % | 1430 | 61 |
| 71 | 24/12/20/15 | `/articulos/secnidazol-para-que-sirve` | 1279 | 4+0 | 0 | 0.19 | 5 % | 210 | 60 |
| 54 | 19/0/20/15 | `/articulos/cancer-de-mama-sintomas-tratamiento-y-medicamentos` | 1813 | 0+1 | 32 | 0.26 | 33 % |  | 60 |
| 54 | 19/0/20/15 | `/articulos/cancer-colorrectal-sintomas-tratamiento-y-medicamentos` | 1469 | 0+1 | 36 | 0.29 | 39 % |  | 60 |
| 54 | 19/0/20/15 | `/articulos/cancer-de-pulmon-sintomas-tratamiento-y-medicamentos` | 1501 | 0+1 | 30 | 0.29 | 39 % |  | 60 |
| 56 | 0/25/16/15 | `/enfermedades/nodulos-tiroideos` | 715 | 0+0 | 0 | 0.01 | 0 % |  | 57 |
| 57 | 0/25/17/15 | `/enfermedades/hipertiroidismo` | 743 | 0+0 | 0 | 0.01 | 0 % |  | 56 |
| 69 | 26/8/20/15 | `/articulos/losartan-para-que-sirve` | 2447 | 7+0 | 2 | 0.24 | 4 % | 1260 | 55 |
| 58 | 0/25/18/15 | `/enfermedades/vivir-sin-tiroides` | 801 | 0+0 | 0 | 0.03 | 0 % |  | 55 |
| 47 | 19/0/13/15 | `/articulos/linfoma-de-hodgkin-sintomas-tratamiento-y-medicamentos` | 1153 | 0+1 | 27 | 0.35 | 48 % |  | 53 |
| 59 | 0/25/19/15 | `/enfermedades/cancer-de-tiroides` | 833 | 0+0 | 0 | 0.01 | 0 % |  | 53 |
| 70 | 16/25/14/15 | `/articulos/pastillas-para-adelgazar-riesgos` | 623 | 2+0 | 0 | 0.01 | 0 % | 780 | 52 |
| 60 | 0/25/20/15 | `/enfermedades/hipotiroidismo` | 966 | 0+0 | 0 | 0.05 | 0 % |  | 52 |
| 60 | 0/25/20/15 | `/enfermedades/levotiroxina` | 927 | 0+0 | 0 | 0.05 | 0 % |  | 52 |
| 60 | 0/25/20/15 | `/enfermedades/nutricion-tiroidea` | 904 | 0+0 | 0 | 0.01 | 0 % |  | 52 |
| 72 | 16/24/17/15 | `/articulos/higado-graso-sintomas-y-tratamiento` | 785 | 1+1 | 2 | 0.05 | 2 % | 2010 | 51 |
| 61 | 8/25/13/15 | `/articulos/invima-alerta-14-suplementos-sin-registro` | 590 | 1+0 | 0 | 0.00 | 0 % |  | 51 |
| 78 | 27/16/20/15 | `/articulos/doxiciclina-para-que-sirve` | 1524 | 6+0 | 2 | 0.15 | 5 % | 1280 | 51 |
| 49 | 19/0/15/15 | `/articulos/linfoma-no-hodgkin-sintomas-tratamiento-y-medicamentos` | 1267 | 0+1 | 26 | 0.35 | 46 % |  | 51 |
| 72 | 24/13/20/15 | `/articulos/sertralina-para-que-sirve` | 968 | 4+1 | 0 | 0.16 | 8 % | 1600 | 50 |
| 50 | 19/0/16/15 | `/articulos/mieloma-multiple-sintomas-tratamiento-y-medicamentos` | 1204 | 0+1 | 25 | 0.30 | 41 % |  | 50 |
| 51 | 19/0/17/15 | `/articulos/hepatitis-c-sintomas-tratamiento-y-medicamentos` | 1212 | 0+1 | 28 | 0.25 | 38 % |  | 49 |
| 51 | 4/22/10/15 | `/articulos/evidencia-cientifica-farmacia-practica-basada` | 450 | 0+0 | 1 | 0.06 | 5 % |  | 49 |
| 62 | 18/18/11/15 | `/articulos/piel-seca-e-hipotiroidismo` | 538 | 1+1 | 2 | 0.11 | 7 % |  | 49 |
| 52 | 19/0/18/15 | `/articulos/leucemia-mieloide-cronica-sintomas-tratamiento-y-medicamentos` | 1246 | 0+1 | 24 | 0.29 | 36 % |  | 48 |
| 52 | 19/0/18/15 | `/articulos/esclerosis-multiple-sintomas-tratamiento-y-medicamentos` | 1280 | 0+1 | 30 | 0.24 | 36 % |  | 48 |
| 63 | 4/24/20/15 | `/articulos/farmacocinetica-clinica-ajuste-de-dosis` | 1713 | 0+0 | 3 | 0.05 | 1 % |  | 48 |
| 63 | 4/24/20/15 | `/articulos/farmacos-embarazo-lactancia-seguridad` | 1547 | 0+0 | 3 | 0.04 | 2 % |  | 48 |
| 63 | 4/24/20/15 | `/articulos/anticoagulacion-manejo-farmaceutico` | 1599 | 0+0 | 3 | 0.04 | 2 % |  | 48 |
| 63 | 5/24/19/15 | `/articulos/como-comprar-guias-feliz-sin-tiroides` | 868 | 0+0 | 2 | 0.06 | 2 % |  | 48 |
| 53 | 19/0/19/15 | `/articulos/vih-sintomas-tratamiento-y-medicamentos` | 1289 | 0+1 | 14 | 0.24 | 34 % |  | 47 |
| 64 | 18/19/12/15 | `/articulos/levotiroxina-trabajo-por-turnos` | 561 | 1+1 | 2 | 0.12 | 4 % |  | 47 |
| 64 | 18/20/11/15 | `/articulos/caida-del-cabello-y-tiroides` | 543 | 1+1 | 2 | 0.10 | 6 % |  | 47 |
| 65 | 11/25/14/15 | `/articulos/desayunos-para-diabeticos` | 620 | 1+1 | 0 | 0.00 | 0 % |  | 46 |
| 54 | 19/0/20/15 | `/articulos/artritis-reumatoide-sintomas-tratamiento-y-medicamentos` | 1355 | 0+1 | 31 | 0.25 | 35 % |  | 46 |
| 54 | 22/0/17/15 | `/articulos/hemofilia-sintomas-tratamiento-y-medicamentos` | 1194 | 0+2 | 31 | 0.25 | 37 % |  | 46 |
| 65 | 6/24/20/15 | `/articulos/antibioticos-uso-racional-resistencia` | 1438 | 0+0 | 4 | 0.05 | 1 % |  | 46 |
| 65 | 6/24/20/15 | `/articulos/diabetes-mellitus-seguimiento-farmaceutico` | 1337 | 0+0 | 4 | 0.05 | 2 % |  | 46 |
| 72 | 24/13/20/15 | `/articulos/fosfomicina-para-que-sirve` | 1155 | 4+0 | 0 | 0.18 | 6 % | 260 | 45 |
| 55 | 7/22/11/15 | `/articulos/curso-seguridad-medicamento-problemas-farmacoterapeuticos` | 549 | 0+0 | 2 | 0.08 | 6 % |  | 45 |
| 55 | 6/21/13/15 | `/articulos/curso-stewardship-farmaceutico-proa` | 645 | 0+0 | 2 | 0.07 | 6 % |  | 45 |
| 72 | 24/13/20/15 | `/articulos/metronidazol-para-que-sirve` | 1491 | 4+0 | 0 | 0.18 | 4 % | 210 | 44 |
| 56 | 32/0/9/15 | `/articulos/idursulfasa-para-que-sirve` | 791 | 2+0 | 12 | 0.47 | 48 % |  | 44 |
| 56 | 6/22/13/15 | `/articulos/curso-entrevista-farmaceutica-avanzada-comunicacion-clinica` | 621 | 0+0 | 2 | 0.06 | 5 % |  | 44 |
| 56 | 7/21/13/15 | `/articulos/curso-gestion-integral-farmacoterapia` | 602 | 0+0 | 2 | 0.08 | 6 % |  | 44 |
| 56 | 7/21/13/15 | `/articulos/curso-plan-cuidados-farmacoterapeutico` | 607 | 0+0 | 2 | 0.08 | 6 % |  | 44 |
| 66 | 22/18/11/15 | `/articulos/cambio-de-marca-levotiroxina` | 541 | 1+1 | 3 | 0.12 | 6 % |  | 44 |
| 67 | 24/8/20/15 | `/articulos/acetaminofen-para-que-sirve` | 1342 | 4+1 | 0 | 0.23 | 7 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/anastrozol-para-que-sirve` | 798 | 2+0 | 11 | 0.41 | 43 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/lamivudina-para-que-sirve` | 826 | 2+0 | 12 | 0.43 | 45 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/darunavir-para-que-sirve` | 848 | 2+0 | 13 | 0.40 | 44 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/raltegravir-para-que-sirve` | 804 | 2+0 | 12 | 0.40 | 44 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/glecaprevir-pibrentasvir-para-que-sirve` | 846 | 2+0 | 14 | 0.44 | 47 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/agalsidasa-para-que-sirve` | 810 | 2+0 | 12 | 0.42 | 43 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/alglucosidasa-alfa-para-que-sirve` | 805 | 2+0 | 11 | 0.41 | 44 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/laronidasa-para-que-sirve` | 805 | 2+0 | 12 | 0.47 | 46 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/ruxolitinib-para-que-sirve` | 826 | 2+0 | 13 | 0.33 | 43 % |  | 43 |

## Choques de intención entre páginas que están en Google

| Solape | Página A | Puntaje | Página B | Puntaje |
|---|---|---|---|---|
| 1 | `/articulos/sintomas-de-diabetes-tipo-2` | 84 | `/articulos/diabetes-tipo-2-tratamiento` | 87 |
| 1 | `/articulos/levotiroxina-para-que-sirve` | 79 | `/enfermedades/levotiroxina` | 60 |
| 1 | `/articulos/pharmacotherapy-workup-cipolle-strand-morley` | 60 | `/articulos/curso-pharmacotherapy-workup-cipolle-strand-morley` | 57 |
| 1 | `/articulos/vivir-sin-tiroides` | 83 | `/enfermedades/vivir-sin-tiroides` | 58 |
| 1 | `/articulos/recien-diagnosticado-con-hipotiroidismo` | 73 | `/articulos/guia-para-recien-diagnosticados-con-hipotiroidismo` | 69 |
| 0.75 | `/articulos/gestion-integral-farmacoterapia-fundamentos` | 61 | `/articulos/curso-gestion-integral-farmacoterapia` | 56 |
| 0.67 | `/articulos/presion-alta-sintomas-y-como-bajarla` | 85 | `/articulos/medicamentos-para-la-presion-alta` | 85 |
| 0.67 | `/articulos/presion-alta-en-el-embarazo` | 87 | `/articulos/medicamentos-para-la-presion-alta` | 85 |
| 0.67 | `/articulos/calculos-renales-sintomas-y-tratamiento` | 75 | `/articulos/dieta-para-calculos-renales` | 62 |
| 0.67 | `/articulos/linfoma-no-hodgkin-sintomas-tratamiento-y-medicamentos` | 49 | `/articulos/linfoma-de-hodgkin-sintomas-tratamiento-y-medicamentos` | 47 |
| 0.67 | `/articulos/conciliacion-medicamentosa` | 89 | `/articulos/conciliacion-medicamentosa-guia-practica` | 68 |
| 0.67 | `/articulos/entrevista-farmaceutica-claves-comunicacion-clinica` | 61 | `/articulos/curso-entrevista-farmaceutica-avanzada-comunicacion-clinica` | 56 |
| 0.67 | `/articulos/terapia-reemplazo-enzimatico-guia-farmaceutica-lisosomal` | 60 | `/articulos/curso-terapia-reemplazo-enzimatico-enfermedades-lisosomales` | 57 |
| 0.67 | `/articulos/curso-problemas-farmacoterapeuticos` | 57 | `/articulos/curso-seguridad-medicamento-problemas-farmacoterapeuticos` | 55 |
| 0.67 | `/articulos/diario-emocional-hipotiroidismo` | 73 | `/articulos/diario-de-sintomas-o-emocional` | 78 |
| 0.6 | `/articulos/sintomas-de-diabetes-tipo-2` | 84 | `/articulos/medicamentos-diabetes-tipo-2-preguntas-frecuentes` | 76 |
| 0.6 | `/articulos/diabetes-tipo-2-tratamiento` | 87 | `/articulos/medicamentos-diabetes-tipo-2-preguntas-frecuentes` | 76 |
| 0.6 | `/articulos/enfermedad-renal-cronica-sintomas-y-etapas` | 87 | `/articulos/dieta-para-enfermedad-renal-cronica` | 87 |
| 0.6 | `/articulos/hipertension-arterial-intervencion-farmaceutica` | 64 | `/articulos/estrategias-farmaceuticas-hipertension-arterial` | 60 |
| 0.6 | `/articulos/hipertension-arterial-intervencion-farmaceutica` | 64 | `/articulos/curso-atencion-farmaceutica-hipertension-arterial` | 57 |
| 0.6 | `/articulos/estrategias-farmaceuticas-hipertension-arterial` | 60 | `/articulos/curso-atencion-farmaceutica-hipertension-arterial` | 57 |
| 0.6 | `/articulos/plan-cuidados-farmacoterapeutico-diseno-seguimiento` | 61 | `/articulos/curso-plan-cuidados-farmacoterapeutico` | 56 |
| 0.6 | `/articulos/stewardship-farmaceutico-proa-optimizacion-antimicrobianos` | 61 | `/articulos/curso-stewardship-farmaceutico-proa` | 55 |

Hay 17 choques más en los que al menos una página ya está fuera del índice (ver `auditoria.json`).

## Frases repetidas en serie (en 5 artículos o más)

| Páginas | Frase |
|---|---|
| 135 | edvanta educa y acompana no diagnostica no formula y no reemplaza a tu equipo tratante |
| 100 | la ficha tecnica citada es la de la agencia espanola que se publica completa en espanol |
| 100 | las indicaciones aprobadas en colombia pueden variar tu especialista confirma si tu caso es una de ellas |
| 100 | la dosis la frecuencia y la duracion las define tu especialista segun tu caso |
| 100 | no suspendas ni cambies el tratamiento por tu cuenta si algo te preocupa consulta primero |
| 100 | antes de empezar cuentale a tu medico que otros medicamentos vitaminas o productos naturales usas y si tienes otras enfermedades |
| 100 | si un efecto te molesta comentalo con tu equipo tratante muchas veces se puede manejar sin suspender el tratamiento |
| 100 | si es una emergencia ve a urgencias o llama a la linea 123 |
| 100 | lo formula el especialista y lo entrega o lo aplica la red de tu eps |
| 100 | segun el caso se formula dentro del plan de beneficios o por mipres la herramienta del ministerio de salud para lo que no se financia con la upc |
| 100 | si la entrega se demora pide por escrito el motivo y la fecha probable y avisale a tu medico para no interrumpir el tratamiento |
| 100 | en edvanta contigo encuentras rutas educativas para pacientes y cuidadores |
| 100 | estamos preparando contigo alto costo un programa con quimicos farmaceuticos para personas que usan medicamentos de alto costo en su pagina ves como funcionara  |
| 79 | entiende la enfermedad completa sintomas opciones de tratamiento como acceder en colombia y que preguntar en tu proxima cita |
| 66 | fiebre de 38 c o mas escalofrios o malestar general con las defensas bajas una infeccion puede volverse grave en pocas horas |
| 53 | si recibes tratamiento contra el cancer tambien puedes dejar tu interes en tu ruta oncologica |
| 48 | la dosis y el horario los define tu especialista |
| 46 | ver que incluye la guia comprar en hotmart |
| 43 | aviso editorial este material tiene fines educativos y debe adaptarse a los protocolos competencias profesionales y regulacion aplicable en cada institucion |
| 39 | este contenido es educativo y no reemplaza la consulta medica |
| 35 | consulta pronto o ve a urgencias si es intenso ante |
| 35 | si es una emergencia llama a la linea 123 |
| 35 | algunas ideas practicas para que el tratamiento no se interrumpa |
| 35 | pide copia de tu historia clinica de tus resultados y de cada formula |
| 35 | te sirven en cualquier tramite y si cambias de prestador |
| 35 | si una autorizacion o una entrega se demora pide por escrito el motivo y la fecha probable y avisale a tu especialista |
| 35 | si la eps no responde puedes presentar un derecho de peticion y si sigue sin solucion una queja ante la superintendencia nacional de salud |
| 35 | cuando la demora pone en riesgo tu salud la accion de tutela protege el derecho a la salud |
| 35 | marcala antes de entrar a consulta te ayuda a no olvidar nada importante |
| 35 | llevo la lista de todos mis medicamentos vitaminas y productos naturales |
| 35 | anote mis sintomas de las ultimas semanas cuando empezaron y que tan fuertes son |
| 35 | pregunte que senales de alarma deben hacerme consultar antes de la proxima cita |
| 35 | se cuando es mi proximo control y que examenes debo llevar |
| 35 | no tienes que entender todo esto en soledad |
| 35 | contigo alto costo programa de acompanamiento con quimicos farmaceuticos para personas que usan medicamentos de alto costo y sus cuidadores |
| 35 | en su pagina ves como funcionara y cuando abre el registro |
| 35 | la primera unidad es gratis empieza hoy y decide despues |
| 34 | se administra por la vena infusion en un centro de salud con vigilancia durante la aplicacion |
| 33 | estas fichas explican con la ficha tecnica como fuente para que sirve cada medicamento como se aplica o se toma sus efectos secundarios y cuando consultar |
| 33 | que medicamento recibe cada persona lo decide su especialista |
