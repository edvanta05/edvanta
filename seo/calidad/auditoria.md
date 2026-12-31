# Auditoría de confianza del contenido de salud

Generada por `node scripts/auditar-contenido-salud.mjs`. No se edita a mano.

El puntaje (0 a 100) mide si una página **se puede comprobar**: evidencia (40), originalidad (25), profundidad (20) y revisión vigente (15). No dice si lo escrito es cierto; eso lo decide la lectura contra la fuente y la revisión de Karla. Alto ≥ 80, medio 60-79, bajo 40-59, crítico < 40.

## Resumen

| Tipo | Páginas | En Google | Puntaje medio | Alto | Medio | Bajo | Crítico |
|---|---|---|---|---|---|---|---|
| artículo | 401 | 379 | 82 | 277 | 48 | 76 | 0 |
| medicamento | 100 | 0 | 45 | 0 | 2 | 82 | 16 |
| salud | 200 | 0 | 39 | 0 | 0 | 167 | 33 |
| vademécum | 152 | 152 | 86 | 97 | 55 | 0 | 0 |
| enfermedad | 9 | 9 | 58 | 0 | 3 | 6 | 0 |

## Lo que más afecta (60 primeras)

Prioridad = lo que le falta a la página × si está en Google × sus búsquedas × su riesgo clínico.

| Puntaje | E/O/P/C | Página | Palabras | Fuentes 1.º+2.º | Citas | Parecido | En serie | Búsq./mes | Prioridad |
|---|---|---|---|---|---|---|---|---|---|
| 56 | 0/25/16/15 | `/enfermedades/nodulos-tiroideos` | 715 | 0+0 | 0 | 0.01 | 0 % |  | 57 |
| 57 | 0/25/17/15 | `/enfermedades/hipertiroidismo` | 743 | 0+0 | 0 | 0.01 | 0 % |  | 56 |
| 58 | 0/25/18/15 | `/enfermedades/vivir-sin-tiroides` | 801 | 0+0 | 0 | 0.03 | 0 % |  | 55 |
| 59 | 0/25/19/15 | `/enfermedades/cancer-de-tiroides` | 833 | 0+0 | 0 | 0.01 | 0 % |  | 53 |
| 60 | 0/25/20/15 | `/enfermedades/hipotiroidismo` | 966 | 0+0 | 0 | 0.05 | 0 % |  | 52 |
| 60 | 0/25/20/15 | `/enfermedades/levotiroxina` | 927 | 0+0 | 0 | 0.05 | 0 % |  | 52 |
| 60 | 0/25/20/15 | `/enfermedades/nutricion-tiroidea` | 904 | 0+0 | 0 | 0.01 | 0 % |  | 52 |
| 56 | 32/0/9/15 | `/articulos/idursulfasa-para-que-sirve` | 797 | 2+0 | 12 | 0.47 | 48 % |  | 44 |
| 57 | 32/0/10/15 | `/articulos/anastrozol-para-que-sirve` | 798 | 2+0 | 11 | 0.41 | 43 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/lamivudina-para-que-sirve` | 832 | 2+0 | 12 | 0.43 | 45 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/darunavir-para-que-sirve` | 854 | 2+0 | 13 | 0.40 | 45 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/raltegravir-para-que-sirve` | 810 | 2+0 | 12 | 0.40 | 44 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/glecaprevir-pibrentasvir-para-que-sirve` | 852 | 2+0 | 14 | 0.44 | 47 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/agalsidasa-para-que-sirve` | 816 | 2+0 | 12 | 0.42 | 44 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/alglucosidasa-alfa-para-que-sirve` | 811 | 2+0 | 11 | 0.42 | 44 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/laronidasa-para-que-sirve` | 811 | 2+0 | 12 | 0.47 | 46 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/ruxolitinib-para-que-sirve` | 826 | 2+0 | 13 | 0.33 | 43 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/sorafenib-para-que-sirve` | 812 | 2+0 | 11 | 0.37 | 43 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/durvalumab-para-que-sirve` | 880 | 2+0 | 12 | 0.45 | 47 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/ipilimumab-para-que-sirve` | 874 | 2+0 | 12 | 0.45 | 49 % |  | 43 |
| 57 | 32/0/10/15 | `/articulos/carfilzomib-para-que-sirve` | 829 | 2+0 | 12 | 0.36 | 44 % |  | 43 |
| 58 | 32/0/11/15 | `/articulos/certolizumab-para-que-sirve` | 960 | 2+0 | 13 | 0.45 | 47 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/golimumab-para-que-sirve` | 943 | 2+0 | 13 | 0.45 | 47 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/abatacept-para-que-sirve` | 878 | 2+0 | 15 | 0.34 | 41 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/baricitinib-para-que-sirve` | 869 | 2+0 | 14 | 0.40 | 43 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/atezolizumab-para-que-sirve` | 949 | 2+0 | 12 | 0.45 | 50 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/efavirenz-para-que-sirve` | 851 | 2+0 | 12 | 0.38 | 41 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/abacavir-para-que-sirve` | 852 | 2+0 | 13 | 0.43 | 41 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/tenofovir-para-que-sirve` | 833 | 2+0 | 14 | 0.38 | 41 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/ledipasvir-sofosbuvir-para-que-sirve` | 891 | 2+0 | 15 | 0.47 | 46 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/imiglucerasa-para-que-sirve` | 868 | 2+0 | 11 | 0.39 | 43 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/belimumab-para-que-sirve` | 817 | 2+0 | 10 | 0.31 | 37 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/gemcitabina-para-que-sirve` | 843 | 2+0 | 11 | 0.33 | 39 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/pemetrexed-para-que-sirve` | 868 | 2+0 | 13 | 0.35 | 41 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/everolimus-para-que-sirve` | 828 | 2+0 | 12 | 0.33 | 38 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/sunitinib-para-que-sirve` | 830 | 2+0 | 13 | 0.39 | 42 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/lenvatinib-para-que-sirve` | 813 | 2+0 | 11 | 0.37 | 40 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/cabozantinib-para-que-sirve` | 825 | 2+0 | 13 | 0.39 | 42 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/pomalidomida-para-que-sirve` | 857 | 2+0 | 12 | 0.48 | 40 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/hidroxicarbamida-para-que-sirve` | 840 | 2+0 | 11 | 0.33 | 40 % |  | 42 |
| 58 | 32/0/11/15 | `/articulos/eltrombopag-para-que-sirve` | 789 | 2+0 | 11 | 0.28 | 39 % |  | 42 |
| 58 | 0/25/18/15 | `/enfermedades/hashimoto` | 801 | 0+0 | 0 | 0.01 | 0 % |  | 42 |
| 58 | 0/25/18/15 | `/enfermedades/salud-metabolica` | 822 | 0+0 | 0 | 0.01 | 0 % |  | 42 |
| 59 | 32/0/12/15 | `/articulos/upadacitinib-para-que-sirve` | 922 | 2+0 | 15 | 0.40 | 40 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/nivolumab-para-que-sirve` | 1008 | 2+0 | 13 | 0.45 | 45 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/abemaciclib-para-que-sirve` | 915 | 2+0 | 12 | 0.46 | 43 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/tamoxifeno-para-que-sirve` | 878 | 2+0 | 10 | 0.35 | 39 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/enzalutamida-para-que-sirve` | 853 | 2+0 | 10 | 0.36 | 39 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/osimertinib-para-que-sirve` | 894 | 2+0 | 12 | 0.34 | 39 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/bictegravir-emtricitabina-tenofovir-para-que-sirve` | 947 | 2+0 | 14 | 0.37 | 43 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/dolutegravir-para-que-sirve` | 895 | 2+0 | 13 | 0.40 | 42 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/emicizumab-para-que-sirve` | 912 | 2+0 | 13 | 0.29 | 41 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/ocrelizumab-para-que-sirve` | 891 | 2+0 | 13 | 0.38 | 40 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/natalizumab-para-que-sirve` | 913 | 2+0 | 14 | 0.33 | 40 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/ofatumumab-para-que-sirve` | 914 | 2+0 | 13 | 0.38 | 40 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/teriflunomida-para-que-sirve` | 855 | 2+0 | 13 | 0.31 | 37 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/dimetilfumarato-para-que-sirve` | 886 | 2+0 | 14 | 0.34 | 40 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/cladribina-para-que-sirve` | 886 | 2+0 | 15 | 0.34 | 40 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/nusinersen-para-que-sirve` | 796 | 2+0 | 14 | 0.30 | 33 % |  | 41 |
| 59 | 32/0/12/15 | `/articulos/eculizumab-para-que-sirve` | 830 | 2+0 | 13 | 0.28 | 33 % |  | 41 |

## Choques de intención entre páginas que están en Google

| Solape | Página A | Puntaje | Página B | Puntaje |
|---|---|---|---|---|
| 1 | `/articulos/sintomas-de-diabetes-tipo-2` | 92 | `/articulos/diabetes-tipo-2-tratamiento` | 93 |
| 1 | `/articulos/levotiroxina-para-que-sirve` | 92 | `/enfermedades/levotiroxina` | 60 |
| 1 | `/articulos/pharmacotherapy-workup-cipolle-strand-morley` | 93 | `/articulos/curso-pharmacotherapy-workup-cipolle-strand-morley` | 93 |
| 1 | `/articulos/vivir-sin-tiroides` | 99 | `/enfermedades/vivir-sin-tiroides` | 58 |
| 1 | `/articulos/recien-diagnosticado-con-hipotiroidismo` | 92 | `/articulos/guia-para-recien-diagnosticados-con-hipotiroidismo` | 92 |
| 0.75 | `/articulos/gestion-integral-farmacoterapia-fundamentos` | 92 | `/articulos/curso-gestion-integral-farmacoterapia` | 93 |
| 0.67 | `/articulos/presion-alta-sintomas-y-como-bajarla` | 93 | `/articulos/medicamentos-para-la-presion-alta` | 92 |
| 0.67 | `/articulos/presion-alta-en-el-embarazo` | 93 | `/articulos/medicamentos-para-la-presion-alta` | 92 |
| 0.67 | `/articulos/calculos-renales-sintomas-y-tratamiento` | 92 | `/articulos/dieta-para-calculos-renales` | 92 |
| 0.67 | `/articulos/linfoma-no-hodgkin-sintomas-tratamiento-y-medicamentos` | 91 | `/articulos/linfoma-de-hodgkin-sintomas-tratamiento-y-medicamentos` | 91 |
| 0.67 | `/articulos/conciliacion-medicamentosa` | 92 | `/articulos/conciliacion-medicamentosa-guia-practica` | 92 |
| 0.67 | `/articulos/entrevista-farmaceutica-claves-comunicacion-clinica` | 92 | `/articulos/curso-entrevista-farmaceutica-avanzada-comunicacion-clinica` | 93 |
| 0.67 | `/articulos/terapia-reemplazo-enzimatico-guia-farmaceutica-lisosomal` | 92 | `/articulos/curso-terapia-reemplazo-enzimatico-enfermedades-lisosomales` | 93 |
| 0.67 | `/articulos/curso-problemas-farmacoterapeuticos` | 93 | `/articulos/curso-seguridad-medicamento-problemas-farmacoterapeuticos` | 93 |
| 0.67 | `/articulos/diario-emocional-hipotiroidismo` | 89 | `/articulos/diario-de-sintomas-o-emocional` | 92 |
| 0.6 | `/articulos/sintomas-de-diabetes-tipo-2` | 92 | `/articulos/medicamentos-diabetes-tipo-2-preguntas-frecuentes` | 93 |
| 0.6 | `/articulos/diabetes-tipo-2-tratamiento` | 93 | `/articulos/medicamentos-diabetes-tipo-2-preguntas-frecuentes` | 93 |
| 0.6 | `/articulos/enfermedad-renal-cronica-sintomas-y-etapas` | 92 | `/articulos/dieta-para-enfermedad-renal-cronica` | 92 |
| 0.6 | `/articulos/hipertension-arterial-intervencion-farmaceutica` | 99 | `/articulos/estrategias-farmaceuticas-hipertension-arterial` | 92 |
| 0.6 | `/articulos/hipertension-arterial-intervencion-farmaceutica` | 99 | `/articulos/curso-atencion-farmaceutica-hipertension-arterial` | 93 |
| 0.6 | `/articulos/estrategias-farmaceuticas-hipertension-arterial` | 92 | `/articulos/curso-atencion-farmaceutica-hipertension-arterial` | 93 |
| 0.6 | `/articulos/plan-cuidados-farmacoterapeutico-diseno-seguimiento` | 92 | `/articulos/curso-plan-cuidados-farmacoterapeutico` | 93 |
| 0.6 | `/articulos/stewardship-farmaceutico-proa-optimizacion-antimicrobianos` | 92 | `/articulos/curso-stewardship-farmaceutico-proa` | 93 |

Hay 17 choques más en los que al menos una página ya está fuera del índice (ver `auditoria.json`).

## Frases repetidas en serie (en 5 artículos o más)

| Páginas | Frase |
|---|---|
| 122 | edvanta educa y acompana no diagnostica no formula y no reemplaza a tu equipo tratante |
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
| 55 | ver que incluye la guia comprar en hotmart |
| 53 | si recibes tratamiento contra el cancer tambien puedes dejar tu interes en tu ruta oncologica |
| 48 | la dosis y el horario los define tu especialista |
| 45 | este contenido es educativo y no reemplaza la consulta medica |
| 43 | este contenido es educativo y esta dirigido a profesionales y estudiantes de la salud |
| 34 | se administra por la vena infusion en un centro de salud con vigilancia durante la aplicacion |
| 33 | lo formula y lo vigila un especialista en oncologia |
| 31 | aviso editorial este contenido es educativo y no reemplaza la consulta |
| 29 | no reemplaza la consulta el diagnostico ni la prescripcion medica |
| 26 | para profundizar edvanta ofrece el curso de terapias dirigidas en oncologia y la guia seguridad del medicamento |
| 25 | sin cambios en la figura se convirtio a formato web |
| 25 | ningun paciente debe iniciar cambiar o suspender un medicamento a partir de esta lectura |
| 22 | consulta pronto o ve a urgencias si es intenso ante |
| 22 | si es una emergencia llama a la linea 123 |
| 22 | algunas ideas practicas para que el tratamiento no se interrumpa |
| 22 | pide copia de tu historia clinica de tus resultados y de cada formula |
| 22 | te sirven en cualquier tramite y si cambias de prestador |
| 22 | si una autorizacion o una entrega se demora pide por escrito el motivo y la fecha probable y avisale a tu especialista |
| 22 | si la eps no responde puedes presentar un derecho de peticion y si sigue sin solucion una queja ante la superintendencia nacional de salud |
| 22 | cuando la demora pone en riesgo tu salud la accion de tutela protege el derecho a la salud |
| 22 | marcala antes de entrar a consulta te ayuda a no olvidar nada importante |
| 22 | llevo la lista de todos mis medicamentos vitaminas y productos naturales |
| 22 | anote mis sintomas de las ultimas semanas cuando empezaron y que tan fuertes son |
| 22 | pregunte que senales de alarma deben hacerme consultar antes de la proxima cita |
| 22 | se cuando es mi proximo control y que examenes debo llevar |
