/**
 * Imágenes de revistas científicas para el Vademécum Edvanta.
 *
 * Casi todas son figuras ya curadas para las clases del Aula (mismas
 * reglas: PubMed Central, CC0/CC BY/CC BY-SA leída en el artículo, sin
 * rostros reconocibles), así que el archivo, el texto alternativo y el
 * crédito salen del registro de la clase. Las propias del vademécum se
 * curan con
 *   python3 -I scripts/imagenes-revista.py usar ebooks PMC… <archivo> <nombre>
 * y su crédito queda en contenido/ebooks/imagenes.json.
 *
 * El pie se escribe aquí, para químicos farmacéuticos: el de la clase está
 * escrito para su caso y su lector. Dice qué es, dónde mirar, qué
 * significa y qué no se puede concluir, solo con datos del pie de la clase
 * (que salen del artículo) o del texto revisado de la monografía. Sin
 * llamadas a referencias: la fuente es el crédito de la imagen.
 *
 * Clave: slug de la página del vademécum (grupo o monografía).
 * `seccion`: id de la sección tras la que va; 'inicio' = tras los datos clave.
 * `alt` solo para las imágenes que no vienen de una clase.
 */
export const IMAGENES_DEL_VADEMECUM = {
  /* ── Diabetes tipo 2 y enfermedad renal crónica ── */
  'medicamentos-para-la-diabetes-tipo-2': [
    { clase: 'islote-sano-con-tres-hormonas', seccion: 'fisiopatologia-y-dianas',
      pie: 'Islote pancreático de una persona sana, con inmunofluorescencia: insulina en azul claro, glucagón en rojo, somatostatina en verde y núcleos en azul oscuro. Predomina la señal de insulina de las células beta, la población cuya masa y función se deterioran en la diabetes, por mecanismos distintos según el tipo. Es tejido de un donante sano: no muestra la evolución de la enfermedad.' },
  ],
  metformina: [
    { clase: 'colon-con-metformina-cuatro-grados', seccion: 'farmacodinamia',
      pie: 'PET con glucosa marcada de cuatro personas distintas, ordenadas según los cuatro grados de captación intestinal que definió el estudio: de izquierda a derecha, el colon capta cada vez más. En quienes toman metformina esta captación suele aumentar y puede ocultar una lesión, por eso el servicio de imágenes pregunta por el medicamento antes del estudio. La imagen no informa sobre el control glucémico.' },
  ],
  empagliflozina: [
    { clase: 'sglt2-en-tubulo-proximal', seccion: 'farmacodinamia',
      pie: 'Inmunohistoquímica de riñón: la tinción marrón rojiza localiza el SGLT2 en el borde de los túbulos proximales, donde se reabsorbe la glucosa filtrada, y no en el glomérulo (GL). Es tejido equino; la localización del transportador es la que explica el mecanismo de los iSGLT2 en las personas.' },
  ],
  dapagliflozina: [
    { clase: 'candida-con-hifas', seccion: 'reacciones-adversas',
      pie: 'Candida albicans de cuatro aislamientos vaginales cultivados en dos medios (columnas). Las formas redondeadas son levaduras; los filamentos largos, hifas, la forma con la que el hongo invade el tejido. La glucosuria que producen los iSGLT2 favorece su crecimiento, y por eso las infecciones genitales por hongos figuran entre sus reacciones adversas.' },
  ],
  gliclazida: [
    { clase: 'glibenclamida-dentro-del-receptor-sur1', seccion: 'farmacoquimica',
      pie: 'Modelo de criomicroscopía electrónica del canal de potasio sensible a ATP con glibenclamida (GBC, en amarillo) en su sitio de unión. La sulfonilurea no ocluye el poro por donde pasa el potasio: se aloja en la subunidad SUR1 y desde ahí mantiene el canal cerrado. Es glibenclamida, no gliclazida, y es un modelo reconstruido a partir de miles de imágenes, no una fotografía.' },
  ],
  sitagliptina: [
    { clase: 'ampollas-tensas-con-linagliptina', seccion: 'contraindicaciones-y-advertencias',
      pie: 'Penfigoide bulloso en el antebrazo de una persona tratada con linagliptina, otro inhibidor de DPP-4: ampollas tensas, de pared firme, que no se rompen con facilidad. Puede ir precedido de semanas de prurito sin ampollas. La fotografía no confirma la causa; eso lo hacen la biopsia y la cronología de los medicamentos.' },
  ],
  'medicamentos-para-la-enfermedad-renal-cronica': [
    { clase: 'nodulos-de-diabetes-en-glomerulo', seccion: 'mapa',
      pie: 'Glomérulo con glomeruloesclerosis nodular diabética: las flechas señalan nódulos de material rosado que ocupan el lugar de los capilares. Es de una mujer de 56 años que tenía además otras dos nefropatías; por eso un deterioro rápido de la función renal o una hematuria obligan a buscar causas distintas de la diabetes.' },
  ],
  finerenona: [
    { clase: 'filtro-del-rinon-danado', seccion: 'indicaciones',
      pie: 'Microscopía electrónica de la barrera de filtración glomerular en una nefropatía diabética avanzada: la superficie casi ha perdido los pedicelos de los podocitos; el asterisco marca una célula a punto de desprenderse y las flechas, dos soluciones de continuidad. Por una barrera así se pierde la albúmina, el marcador que define la indicación de la finerenona en la enfermedad renal crónica asociada a diabetes tipo 2.' },
  ],

  /* ── Obesidad ── */
  'medicamentos-para-la-obesidad': [
    { clase: 'adipocitos-segun-peso-y-glucemia', seccion: 'fisiopatologia',
      pie: 'Tejido adiposo al microscopio: una fila es grasa subcutánea y la otra, grasa visceral. La primera columna corresponde a personas sin obesidad y las demás, a personas con obesidad y distinta situación glucémica; con obesidad, los adipocitos son más grandes. El tejido adiposo cambia por dentro y además produce hormonas: no es un depósito pasivo.' },
  ],
  semaglutida: [
    { clase: 'contenido-gastrico-retenido-en-endoscopia', seccion: 'contraindicaciones-y-advertencias',
      pie: 'Seis estudios de personas a las que se hizo una endoscopia digestiva alta: proporción con contenido gástrico retenido a pesar del ayuno en usuarios de agonistas del receptor de GLP-1 (barras azules) y en no usuarios (grises). En conjunto, la retención fue unas tres veces más probable con el agonista. Los estudios son retrospectivos y los grupos no eran comparables, así que la magnitud es aproximada; el hallazgo es coherente con la advertencia sobre aspiración en anestesia y sedación profunda.' },
  ],
  tirzepatida: [
    { clase: 'cadenas-de-glp1-gip-y-tirzepatida', seccion: 'farmacoquimica',
      pie: 'Cuatro secuencias de aminoácidos, entre ellas GLP-1, GIP y tirzepatida, representadas residuo a residuo; el color indica de qué hormona procede cada segmento. La flecha marca el sitio de corte de la DPP-4 cerca del comienzo de las hormonas naturales. La tirzepatida tiene modificada esa zona y lleva un ácido graso largo que se une a la albúmina. Rótulos en inglés.' },
  ],
  orlistat: [
    { clase: 'cristales-de-oxalato-en-rinon-con-orlistat', seccion: 'contraindicaciones-y-advertencias',
      pie: 'Biopsia renal de una persona tratada con orlistat que presentó lesión renal: lo que brilla son cristales de oxalato. La grasa no absorbida fija el calcio en la luz intestinal, el oxalato queda libre, se absorbe y llega al riñón. Es un caso raro; recuerda que un fármaco que no se absorbe también puede tener efectos fuera del intestino.' },
  ],

  /* ── Hipertensión arterial ── */
  'medicamentos-para-la-hipertension-arterial': [
    { clase: 'renina-en-la-arteriola-del-rinon', seccion: 'fisiopatologia-y-dianas',
      pie: 'Riñón humano adulto con inmunohistoquímica para renina. A la izquierda, un glomérulo (la estructura clara) y, en marrón, la renina almacenada en la pared de la arteriola que le lleva sangre; a la derecha, la misma zona a mayor aumento: PC señala las células que la almacenan y EC, la luz del vaso. Es el primer eslabón del sistema renina-angiotensina-aldosterona. La tinción no informa sobre la presión arterial de esa persona.' },
    { clase: 'fondo-de-ojo-retinopatia-hipertensiva', seccion: 'seguridad-y-monitorizacion',
      pie: 'Retinografías de una mujer de 48 años que consultó por pérdida brusca de visión con una presión de 167/113 mm Hg: hemorragias y exudados cerca de la mácula. La presión se había elevado por un medicamento oncológico. Ante una hipertensión nueva o que se descontrola, la revisión de la medicación forma parte de la evaluación.' },
  ],
  amlodipino: [
    { clase: 'encia-crecida-por-amlodipino', seccion: 'reacciones-adversas',
      pie: 'Hiperplasia gingival en una mujer de 50 años que tomaba 5 mg diarios de amlodipino: el tejido crece entre los dientes y los va cubriendo; apareció en tres meses. La higiene oral deficiente agrava el cuadro. Es una reacción rara, que suele tratarse como un problema solo de la boca sin relacionarla con el antihipertensivo.' },
  ],
  enalapril: [
    { clase: 'lengua-y-labios-con-angioedema-por-ieca', seccion: 'contraindicaciones-y-advertencias',
      pie: 'Angioedema de lengua y labios en un hombre de 56 años que llevaba tres años con perindopril, otro IECA: tras la cena notó la lengua adormecida y luego no podía tragar ni hablar. No hay urticaria, un dato que orienta al angioedema por bradicinina. El peligro es la obstrucción de la vía aérea, aun después de años de tratamiento sin problemas.' },
  ],
  espironolactona: [
    { clase: 'ginecomastia-por-espironolactona', seccion: 'reacciones-adversas',
      pie: 'Ginecomastia bilateral y dolorosa en un hombre de unos 50 años con hepatopatía, tratado durante meses con espironolactona, primero 100 mg y luego 50 mg al día. Es la reacción adversa más frecuente del fármaco y una causa habitual de abandono silencioso, porque muchos pacientes no la cuentan: conviene preguntarla directamente.' },
  ],
  metoprolol: [
    { clase: 'bradicardia-sinusal-con-betabloqueador', seccion: 'reacciones-adversas',
      pie: 'Electrocardiograma de un hombre de 53 años tratado con metoprolol por una cardiopatía sin insuficiencia cardíaca: bradicardia sinusal a 52 latidos por minuto, ritmo regular, sin síntomas. Un número bajo con betabloqueador se valora junto con los síntomas y el ritmo, no aislado.' },
  ],

  /* ── Dislipidemia y anticoagulación ── */
  'medicamentos-para-la-dislipidemia': [
    { clase: 'arteria-coronaria-con-placa', seccion: 'la-dislipidemia-como-factor-de-riesgo',
      pie: 'Corte histológico de una arteria coronaria humana: varias placas de aterosclerosis de distinta antigüedad estrechan la luz; la marcada con I tiene un núcleo necrótico cubierto por una capa fibrosa delgada. Procede de un donante de tejidos del que el estudio no informa los factores de riesgo.' },
    { clase: 'fibras-de-musculo-muertas-con-simvastatina', seccion: 'seguridad-y-monitorizacion',
      pie: 'Biopsia muscular de un hombre de 70 años con enfermedad renal que tomaba 40 mg de simvastatina desde hacía seis años y al que se añadió colchicina. En A y B, cada asterisco marca una fibra necrótica; C y D son otras tinciones del mismo tejido. Presentó fallo renal agudo y se recuperó con tratamiento. El riesgo muscular de una estatina puede cambiar cuando llega un medicamento nuevo.' },
  ],
  atorvastatina: [
    { clase: 'resonancia-de-muslos-con-dano-muscular', seccion: 'interacciones',
      pie: 'Resonancia magnética de los muslos de una mujer de 71 años que tomaba 40 mg de simvastatina desde hacía unos diez años sin molestias. En B, la señal brillante de ambos lados es músculo inflamado; C muestra el corte frontal. La miopatía apareció al añadir palbociclib, que inhibe la misma enzima hepática que metaboliza la estatina. Es simvastatina, no atorvastatina, pero ilustra el riesgo que comparten las estatinas metabolizadas por CYP3A4 cuando se añade un inhibidor.' },
  ],
  'medicamentos-anticoagulantes': [
    { clase: 'trombo-en-orejuela-izquierda', seccion: 'que-es-la-anticoagulacion',
      pie: 'Trombo que llena casi por completo la orejuela de la aurícula izquierda, desde donde un fragmento puede embolizar al cerebro. Es de una mujer de 50 años con fibrilación auricular y una prótesis valvular, que ya había tenido un ictus; su riesgo no es el de cualquier persona con fibrilación auricular, pero el sitio donde se forma el trombo sí es el mismo.' },
  ],

  /* ── Antibióticos ── */
  'antibioticos-de-uso-ambulatorio': [
    { clase: 'neumococo-en-microscopio-electronico', seccion: 'resistencia',
      pie: 'Streptococcus pneumoniae al microscopio electrónico: cada esfera es una bacteria; el recuadro derecho, a mayor aumento. Crecieron adheridas a una superficie durante 18 horas, formando una biopelícula. Muchas personas lo llevan en la garganta sin enfermar.' },
  ],
  doxiciclina: [
    { clase: 'esofagitis-por-capsula-de-doxiciclina', seccion: 'contraindicaciones-y-advertencias',
      pie: 'Esofagitis por cápsula en la endoscopia de un conductor de 50 años: úlceras de bordes irregulares en el tercio medio del esófago y, pegado a la pared, un resto de la cápsula de doxiciclina que las causó. Consultó por un dolor torácico tan intenso que primero se descartó un origen cardíaco. Se previene tomándola con un vaso grande de agua y permaneciendo erguido al menos 30 minutos. Es un solo caso y no indica la frecuencia.' },
  ],
  azitromicina: [
    { clase: 'electrocardiograma-antes-de-azitromicina', seccion: 'contraindicaciones-y-advertencias',
      pie: 'Electrocardiograma basal de una mujer colombiana de 71 años con enfermedad coronaria, antes de recibir azitromicina intravenosa por una infección aguda: QT corregido de 385 ms, normal.' },
    { clase: 'electrocardiograma-despues-de-azitromicina', seccion: 'contraindicaciones-y-advertencias',
      pie: 'La misma paciente tras una dosis intravenosa única: una hora después presentó una arritmia grave con paro cardíaco recuperado, y el QT corregido subió a 465 ms. La cardiopatía y una alteración tiroidea también contribuyeron, así que el antibiótico no explica todo el episodio; el caso muestra por qué se valora el riesgo cardíaco antes de indicarla.' },
  ],
  claritromicina: [
    { clase: 'helicobacter-tres-antibioticos-en-placa', seccion: 'indicaciones',
      pie: 'Prueba de sensibilidad con tiras de gradiente en tres aislamientos de H. pylori de niños del suroeste de China: de izquierda a derecha, claritromicina, metronidazol y levofloxacino; la flecha marca dónde se lee el resultado. Cuando fallan varios esquemas de erradicación, una prueba así permite elegir según la sensibilidad y no de forma empírica.' },
  ],
  'trimetoprim-sulfametoxazol': [
    { clase: 'electro-con-trimetoprim-y-eplerenona', seccion: 'interacciones',
      pie: 'Electrocardiograma de un hombre de 51 años con enfermedad renal crónica tratado con eplerenona y carvedilol, al que una semana antes se le había prescrito trimetoprim-sulfametoxazol por una otitis: síncope con 39 latidos por minuto y potasio de 8,6 mmol/L. Se recuperó. No fue solo el antibiótico, sino la suma de fármacos que elevan el potasio en un riñón enfermo.' },
  ],

  /* ── Antimicóticos, antivirales y antiparasitarios ── */
  'antimicoticos-antivirales-y-antiparasitarios': [
    { clase: 'candida-con-hifas', seccion: 'mapa-del-grupo',
      pie: 'Candida albicans de cuatro aislamientos vaginales, cultivados en dos medios (columnas). Las formas redondeadas son levaduras; los filamentos largos, hifas, la forma con la que el hongo invade el tejido.' },
  ],
  fluconazol: [
    { clase: 'candidiasis-esofagica-placas', seccion: 'indicaciones',
      pie: 'Candidiasis esofágica en la endoscopia: placas blancas adheridas a la mucosa. Es una de las candidiasis de mucosas en las que está indicado el fluconazol. Ardor en la boca con placas blancas o dolor al tragar son motivo de remisión, no de repetir un enjuague.' },
  ],
  aciclovir: [
    { clase: 'herpes-zoster-en-una-pierna', seccion: 'indicaciones',
      pie: 'Herpes zóster en la pierna de un hombre de 70 años: vesículas y costras limitadas a la franja de piel de un nervio, sin cruzar al otro lado. El dolor suele preceder dos o tres días a la erupción. La publicación no informa la medicación del paciente; la imagen sirve para reconocer el cuadro.' },
  ],
  ivermectina: [
    { clase: 'infeccion-por-parasito-en-asma-con-epoc', seccion: 'indicaciones',
      pie: 'Tomografía de tórax de una mujer de 63 años con asma y EPOC que tomaba prednisona todos los días: las opacidades corresponden a una hiperinfección por Strongyloides, favorecida por la inmunosupresión. Recibió tratamiento y sobrevivió. El riesgo es mayor en quien ha vivido en zonas donde el parásito es frecuente y recibe corticoides orales de forma repetida.' },
  ],

  /* ── Dolor e inflamación ── */
  'medicamentos-para-el-dolor-y-la-inflamacion': [
    { clase: 'ulceras-de-estomago-por-antiinflamatorio', seccion: 'seguridad-comparada',
      pie: 'Endoscopia digestiva alta: las flechas señalan dos úlceras gástricas en una mujer de 85 años que vomitó sangre tras cinco días de ibuprofeno comprado sin fórmula. La automedicación con AINE forma parte de la anamnesis farmacológica.' },
  ],
  alopurinol: [
    { clase: 'tofos-de-gota-en-las-manos', seccion: 'indicaciones',
      pie: 'Tofos en las manos de un hombre de 65 años con quince años de gota sin tratamiento: depósitos de ácido úrico en los tejidos. Tomaba amlodipino, no una tiazida: la imagen no muestra un efecto adverso, sino la complicación de la hiperuricemia que el tratamiento hipouricemiante busca evitar.' },
  ],

  /* ── Aparato digestivo ── */
  'medicamentos-para-el-aparato-digestivo': [
    { clase: 'bomba-de-protones-tenida-en-celulas-parietales', seccion: 'inhibidores-de-la-bomba',
      pie: 'Células parietales gástricas humanas: el azul, y el verde en la otra imagen, marcan la bomba de protones, que ocupa casi toda la célula y es la diana de los inhibidores de la bomba. Los puntos marrones y rojos son Helicobacter pylori dentro de los canalículos por donde sale el ácido.' },
  ],
  metoclopramida: [
    { clase: 'parkinsonismo-por-farmacos-talamo', seccion: 'contraindicaciones-y-advertencias',
      pie: 'Comparación de grupos en cortes cerebrales: en color, el tálamo, donde las personas con parkinsonismo inducido por fármacos tenían menos señal del marcador que las sanas. Entre los responsables había antipsicóticos y procinéticos; a los doce meses de suspenderlos, todos se habían recuperado. La discinesia tardía es otro cuadro y la recuperación no está asegurada.' },
  ],
  loperamida: [
    { clase: 'electrocardiograma-por-sobredosis-de-loperamida', seccion: 'contraindicaciones-y-advertencias',
      pie: 'Electrocardiograma al ingreso de un hombre de 35 años tras una sobredosis de loperamida: complejos anchos, señal de que la conducción eléctrica del corazón está enlentecida. Tenía un desfibrilador implantado, que descargó varias veces durante el traslado; estuvo cinco días hospitalizado. La toxicidad cardíaca se ha descrito con sobredosis.' },
  ],

  /* ── Alergia y vías respiratorias ── */
  salbutamol: [
    { clase: 'electrocardiograma-salbutamol-taquicardia', seccion: 'contraindicaciones-y-advertencias',
      pie: 'Electrocardiograma de una criatura de dos años que ingirió 97 mg de salbutamol en solución oral: taquicardia marcada, con potasio de 2,7 mmol/L. Se recuperó. La hipopotasemia y la taquicardia son los efectos de la sobredosis de un agonista beta-2: un frasco de salbutamol al alcance de un niño no es un jarabe inofensivo.' },
  ],

  /* ── Corticoides sistémicos y tiroides ── */
  'corticoides-sistemicos': [
    { clase: 'receptor-de-glucocorticoides-en-el-nucleo', seccion: 'mapa-del-grupo',
      pie: 'Células de cáncer de próstata en cultivo: en verde, el receptor de glucocorticoides; en azul, los núcleos. Compárese la primera fila, sin tratar, con la última, una hora después de dexametasona: el receptor se ha trasladado al núcleo. Las filas intermedias prueban otras proteínas que también lo desplazan. Es un cultivo, no tejido de una persona tratada.' },
  ],
  dexametasona: [
    { clase: 'cara-redonda-por-corticoide-oral-en-asma', seccion: 'reacciones-adversas',
      pie: 'Signos de síndrome de Cushing en un hombre de 60 años con asma que tomó dexametasona a diario durante unos tres años: cara redonda y llena (A) y manchas oscuras en el abdomen (B). Es el exceso sistémico de glucocorticoide, no lo que deja un curso corto. Tras meses de uso diario no se aconseja suspenderlo: se remite, porque la retirada brusca es peligrosa.' },
  ],
  'medicamentos-para-la-tiroides': [
    { clase: 'electrocardiograma-lento-en-hipotiroidismo', seccion: 'mapa',
      pie: 'Electrocardiograma de un hombre con tiroiditis de Hashimoto y TSH mayor de 100: frecuencia lenta y ondas de bajo voltaje. Sin hormona tiroidea casi todo se enlentece, también el corazón.' },
  ],
  levotiroxina: [
    { clase: 'tiroides-invadida-por-linfocitos', seccion: 'indicaciones',
      pie: 'Tiroiditis de Hashimoto: las manchas moradas son acúmulos de linfocitos que han ocupado el lugar de los folículos donde se fabrica la hormona. Cuando queda poco tejido útil, la levotiroxina sustituye la hormona que la glándula ya no produce.' },
  ],

  /* ── Salud mental y sistema nervioso ── */
  'salud-mental-y-sistema-nervioso': [
    { clase: 'parkinsonismo-por-farmacos-talamo', seccion: 'mapa-del-grupo',
      pie: 'Comparación de grupos en cortes cerebrales: en color, el tálamo, donde las personas con parkinsonismo inducido por fármacos tenían menos señal del marcador que las sanas. Entre los fármacos responsables había antipsicóticos y procinéticos; a los doce meses de suspenderlos, todos se habían recuperado. La discinesia tardía es otro cuadro y la recuperación no está asegurada.' },
  ],

  /* ── Oncología de alto costo ── */
  trastuzumab: [
    { clase: 'congestion-pulmonar-tras-trastuzumab', seccion: 'contraindicaciones-y-advertencias',
      pie: 'Radiografía de tórax de una mujer en tratamiento por cáncer de mama que llegó a urgencias sin poder acostarse: el corazón está agrandado y la flecha señala una arteria pulmonar ensanchada. Tres meses antes, su fracción de eyección era normal.' },
    { clase: 'ventriculo-con-fevi-de-cinco-tras-trastuzumab', seccion: 'contraindicaciones-y-advertencias',
      pie: 'Ecocardiograma de la misma paciente en el momento de máxima contracción: la cavidad del ventrículo izquierdo sigue dilatada, con una fracción de eyección del 5 %. Tras descartar otras causas se atribuyó al trastuzumab; había recibido antes quimioterapia por una leucemia. La ficha indica suspender y reevaluar si la fracción de eyección cae 10 puntos o más y queda por debajo del 50 %.' },
  ],
  imatinib: [
    { src: '/img/ebooks/revista/imatinib-gist-antes-tomografia.webp', seccion: 'indicaciones',
      alt: 'Corte axial de tomografía de abdomen: una gran masa homogénea ocupa el abdomen superior, por delante de los riñones.',
      pie: 'Tomografía de abdomen con contraste de un tumor del estroma gastrointestinal (GIST) antes del tratamiento: masa de 21 × 12 cm.' },
    { src: '/img/ebooks/revista/imatinib-gist-seis-meses-tomografia.webp', seccion: 'indicaciones',
      alt: 'Corte axial de tomografía de abdomen a la misma altura: la masa, mucho más pequeña, queda a la izquierda.',
      pie: 'La misma persona tras seis meses de imatinib antes de la cirugía: el tumor se redujo a 10 × 8 cm. En el GIST, la diana del imatinib es el receptor KIT mutado o sobreexpresado. Es un caso publicado por su respuesta llamativa: no representa la respuesta esperable en todos los pacientes.' },
  ],
  capecitabina: [
    { src: '/img/ebooks/revista/capecitabina-sindrome-mano-pie.webp', seccion: 'contraindicaciones-y-advertencias',
      alt: 'Dos fotografías de las plantas de los pies con piel engrosada, descamada y con manchas oscuras.',
      pie: 'Síndrome mano-pie en una persona tratada con capecitabina: hiperpigmentación, descamación y sequedad en las plantas y la cara interna de los pies. Es una de las advertencias de la ficha técnica; preguntar por la piel de manos y pies en cada dispensación permite detectarlo a tiempo. La imagen es de un solo caso.' },
  ],
};

/**
 * Pies revisados por Karla, por slug de página: { slug: 'AAAA-MM-DD' }.
 * Mientras un volumen tenga pies sin revisar sale como edición preliminar.
 */
export const PIES_REVISADOS_VADEMECUM = {};

/**
 * Guía de la tiroides (Feliz Sin Tiroides), para pacientes: imágenes de las
 * clases con un pie en lenguaje claro. Clave: slug de la página de
 * src/data/enfermedades.js. `seccion`: what, causes, symptoms, diagnosis,
 * treatment o followUp.
 */
export const IMAGENES_DE_TIROIDES = {
  hipotiroidismo: [
    { clase: 'electrocardiograma-lento-en-hipotiroidismo', seccion: 'symptoms',
      pie: 'Electrocardiograma de un hombre con tiroiditis de Hashimoto y la TSH muy alta, por encima de 100. El corazón late despacio y las ondas se ven bajas. Sin suficiente hormona tiroidea, casi todo el cuerpo va más lento, también el pulso. El electrocardiograma no diagnostica el hipotiroidismo: eso se hace con el examen de sangre de TSH y T4 libre.' },
  ],
  hashimoto: [
    { clase: 'tiroides-invadida-por-linfocitos', seccion: 'what',
      pie: 'Tejido de una tiroides con enfermedad de Hashimoto, visto al microscopio. Las manchas moradas son grupos de linfocitos, células de defensa que ocuparon el lugar de los folículos, las bolsitas donde se fabrica la hormona. Cuando queda poco tejido que funcione, aparece el hipotiroidismo, y la levotiroxina reemplaza la hormona que falta.' },
    { clase: 'bocio-en-tomografia-de-cuello', seccion: 'symptoms',
      pie: 'Tomografía del cuello y la parte alta del pecho, vista de frente. La flecha señala una tiroides tan grande que rodea la tráquea y baja por detrás del esternón: eso es un bocio. En esta persona la causa fue una tiroiditis de Hashimoto, confirmada al microscopio. El tamaño de la tiroides no dice si produce mucha o poca hormona: eso lo dice el examen de TSH.' },
  ],
  hipertiroidismo: [
    { clase: 'gammagrafia-de-tiroides-en-graves', seccion: 'diagnosis',
      pie: 'Gammagrafía de tiroides en la enfermedad de Graves. Se aplica un trazador que la tiroides capta, y lo oscuro es donde se acumula. Aquí la glándula entera lo capta con fuerza y de forma pareja: toda la tiroides está trabajando de más, no un solo nódulo. Por eso la gammagrafía ayuda a diferenciar las causas del hipertiroidismo.' },
  ],
  'cancer-de-tiroides': [
    { clase: 'celulas-c-de-tiroides', seccion: 'what',
      pie: 'Tejido de tiroides con una tinción que hace brillar en rojo las células C, las que producen calcitonina. En la foto C, de tiroides sana, son pocas y están entre los folículos, marcados con F. En A y B, de un cáncer medular de tiroides, las células rojas lo llenan todo. El medular es uno de los tipos menos frecuentes; a esta mujer de 54 años se lo encontraron por casualidad.' },
  ],
};

/** Pies de la guía de la tiroides revisados por Karla: { slug: 'AAAA-MM-DD' }. */
export const PIES_REVISADOS_TIROIDES = {};

/**
 * Biblioteca Feliz Sin Tiroides: imágenes de revista en lenguaje claro, solo
 * donde el artículo trata ese tema. `seccion`: slug del título de nivel 2
 * del artículo tras el que va la imagen. Clave: slug del artículo.
 */
const deTiroides = (pagina, clase) => ({ ...IMAGENES_DE_TIROIDES[pagina].find((e) => e.clase === clase) });
export const IMAGENES_DE_BIBLIOTECA_FST = {
  'hashimoto-e-hipotiroidismo': [{ ...deTiroides('hashimoto', 'tiroides-invadida-por-linfocitos'), seccion: 'que-es-la-tiroiditis-de-hashimoto' }],
  'diferencia-hipotiroidismo-e-hipertiroidismo': [{ ...deTiroides('hipertiroidismo', 'gammagrafia-de-tiroides-en-graves'), seccion: 'que-pruebas-se-usan' }],
  'levotiroxina-y-antiacidos': [{ clase: 'bomba-de-protones-tenida-en-celulas-parietales', seccion: 'por-que-los-antiacidos-afectan-la-levotiroxina',
    pie: 'Células del estómago que fabrican el ácido, vistas al microscopio. El azul, y el verde en la otra imagen, marca la bomba de protones: la pieza que saca el ácido y sobre la que actúan el omeprazol y los medicamentos parecidos. Con menos ácido, la levotiroxina se disuelve y se absorbe peor; por eso, si empiezas o dejas uno de ellos, se vigila la función tiroidea. Los puntos marrones y rojos son una bacteria del estómago, Helicobacter pylori, que no tiene que ver con este tema.' }],
  'regreso-a-casa-despues-de-tiroidectomia': [{ src: '/img/ebooks/revista/paratiroides-en-ecografia-antes-de-tiroidectomia.webp', seccion: 'calcio-y-paratiroides',
    alt: 'Cuatro ecografías del cuello con flechas que señalan las glándulas paratiroides junto a la tiroides',
    pie: 'Ecografías del cuello hechas antes de una tiroidectomía. Las flechas con siglas señalan las paratiroides (LSPG, superior izquierda; RIPG, inferior derecha; LIPG, inferior izquierda): glándulas de medio centímetro, pegadas a la parte de atrás de la tiroides, cerca de sus polos superior e inferior («upper pole» y «lower pole»). Por estar tan cerca, la cirugía puede afectarlas y bajar el calcio por un tiempo; en este estudio, ubicarlas antes de operar redujo ese problema.' }],
  'hashimoto-y-gluten': [{ src: '/img/ebooks/revista/duodeno-normal-y-celiaquia-en-tiroiditis.webp', seccion: 'cuando-evaluar-celiaquia',
    alt: 'Cuatro cortes de intestino al microscopio: arriba con vellosidades largas, abajo aplanadas',
    pie: 'Biopsias del duodeno, la primera parte del intestino delgado, de un estudio en personas con tiroiditis autoinmune. Arriba (A y B), una mucosa normal: vellosidades largas, como dedos, que absorben los nutrientes. Abajo (C y D), los cambios de la celiaquía: vellosidades cortas y aplanadas y muchas células de defensa. Estos cambios se ven mientras la persona come gluten; por eso las pruebas se hacen antes de retirarlo.' }],
  'te-verde-tiroides-beneficios-precauciones': [{ src: '/img/ebooks/revista/higado-tras-te-para-adelgazar-con-camellia.webp', seccion: 'te-verde-en-capsulas-el-riesgo-de-los-extractos',
    alt: 'Dos cortes de hígado al microscopio con flechas amarillas que señalan zonas inflamadas',
    pie: 'Biopsia de hígado de una mujer de 42 años que había tomado un té para adelgazar con Camellia sinensis, la planta del té verde. Las flechas señalan células de defensa alrededor de los vasos y conductos del hígado (A) y, a mayor aumento, un conducto biliar dañado (B); los médicos lo atribuyeron a una hepatitis autoinmune desencadenada por el producto. Es un solo caso, con un producto para adelgazar y no con el té común; ilustra el daño hepático poco frecuente que describe el texto.' }],
};

/** Pies de la Biblioteca Feliz Sin Tiroides revisados por Karla: { slug: 'AAAA-MM-DD' }. */
export const PIES_REVISADOS_BIBLIOTECA_FST = {};

/**
 * Casos clínicos: imágenes de las clases tras las claves de cada caso. El
 * pie es el mismo del vademécum (escrito para químicos farmacéuticos)
 * cuando la imagen ya está allí; si no, se escribe aquí.
 * Clave: slug del caso (src/data/casosClinicos/casos/).
 */
const PIE_PROFESIONAL = Object.fromEntries(Object.values(IMAGENES_DEL_VADEMECUM).flat().map((e) => [e.clase || e.src.split('/').pop().replace(/\.webp$/, ''), e.pie]));
const caso = (clase, pie) => {
  const texto = pie || PIE_PROFESIONAL[clase];
  if (!texto) throw new Error(`Imagen de caso sin pie: ${clase}`);
  return { clase, seccion: 'claves', pie: texto };
};

export const IMAGENES_DE_CASOS = {
  'hipertension-arterial': [caso('renina-en-la-arteriola-del-rinon')],
  'crisis-hipertensiva': [caso('fondo-de-ojo-retinopatia-hipertensiva')],
  'fibrilacion-auricular': [caso('trombo-en-orejuela-izquierda')],
  dislipidemia: [caso('arteria-coronaria-con-placa')],
  'insuficiencia-cardiaca': [caso('ginecomastia-por-espironolactona')],
  'diabetes-tipo-2': [caso('sglt2-en-tubulo-proximal')],
  'diabetes-tipo-1': [caso('islote-sano-con-tres-hormonas')],
  hipotiroidismo: [caso('tiroides-invadida-por-linfocitos')],
  hipertiroidismo: [caso('gammagrafia-de-tiroides-en-graves', 'Gammagrafía tiroidea en la enfermedad de Graves: la glándula entera capta el trazador con fuerza y de forma homogénea, sin huecos. Toda la tiroides trabaja de más, no un nódulo aislado; por eso la gammagrafía ayuda a diferenciar el Graves de las causas nodulares, como el adenoma tóxico o el bocio multinodular tóxico.')],
  obesidad: [caso('adipocitos-segun-peso-y-glucemia')],
  asma: [caso('cara-redonda-por-corticoide-oral-en-asma')],
  'neumonia-adquirida-en-la-comunidad': [caso('neumococo-en-microscopio-electronico')],
  'helicobacter-pylori': [caso('helicobacter-tres-antibioticos-en-placa')],
  'herpes-zoster': [caso('herpes-zoster-en-una-pierna')],
  parkinson: [caso('parkinsonismo-por-farmacos-talamo')],
  'reflujo-gastroesofagico': [caso('bomba-de-protones-tenida-en-celulas-parietales')],
  estrenimiento: [caso('melanosis-del-colon-por-laxantes', 'Melanosis del colon en un hombre de 31 años que usó bisacodilo y lactulosa durante más de cinco años: el pigmento café está guardado dentro de las células que limpian la mucosa. Alarma en el informe de la colonoscopia, pero es benigna.')],
  'diarrea-aguda': [caso('electrocardiograma-por-sobredosis-de-loperamida')],
  gota: [caso('tofos-de-gota-en-las-manos')],
  'enfermedad-renal-cronica': [caso('nodulos-de-diabetes-en-glomerulo')],
};

/** Pies de los casos revisados por Karla: { slug del caso: 'AAAA-MM-DD' }. */
export const PIES_REVISADOS_CASOS = {};


/**
 * Imágenes que van dentro del libro con su pie, pero no en la cubierta:
 * fotos clínicas del cuerpo de un paciente (ahí se verían sin
 * explicación) y diagramas o gráficos con rótulos.
 */
export const NO_PORTADA = new Set([
  'ginecomastia-por-espironolactona', 'cara-redonda-por-corticoide-oral-en-asma', 'encia-crecida-por-amlodipino',
  'lengua-y-labios-con-angioedema-por-ieca', 'ampollas-tensas-con-linagliptina', 'tofos-de-gota-en-las-manos',
  'herpes-zoster-en-una-pierna', 'capecitabina-sindrome-mano-pie',
  // Diagramas y gráficos con rótulos: en la cubierta son texto ilegible.
  'cadenas-de-glp1-gip-y-tirzepatida', 'contenido-gastrico-retenido-en-endoscopia', 'glibenclamida-dentro-del-receptor-sur1',
]);

/**
 * Exámenes de práctica: una imagen de las clases tras las preguntas, solo
 * cuando alguna pregunta trata ese tema; el pie es el del vademécum.
 * Clave: slug del examen (src/data/examenes/).
 */
const examen = (nombre) => {
  const deRevista = Object.values(IMAGENES_DEL_VADEMECUM).flat().find((x) => x.src?.endsWith(`/${nombre}.webp`));
  return deRevista ? { ...deRevista, seccion: 'claves' } : caso(nombre);
};
export const IMAGENES_DE_EXAMENES = {
  'examen-de-hipertension-arterial': [examen('renina-en-la-arteriola-del-rinon')],
  'examen-de-diabetes-tipo-2': [examen('glibenclamida-dentro-del-receptor-sur1')],
  'examen-de-insuficiencia-cardiaca': [examen('sglt2-en-tubulo-proximal')],
  'examen-de-asma-y-epoc': [examen('cara-redonda-por-corticoide-oral-en-asma')],
  'examen-de-farmacologia-cardiovascular': [examen('fibras-de-musculo-muertas-con-simvastatina')],
  'examen-avanzado-de-farmacologia-cardiovascular': [examen('renina-en-la-arteriola-del-rinon')],
  'examen-avanzado-de-diabetes': [examen('islote-sano-con-tres-hormonas')],
  'examen-avanzado-de-diabetes-y-comorbilidades': [examen('nodulos-de-diabetes-en-glomerulo')],
  'examen-avanzado-de-asma': [examen('electrocardiograma-salbutamol-taquicardia')],
  'examen-avanzado-de-asma-y-epoc': [examen('cara-redonda-por-corticoide-oral-en-asma')],
  'examen-avanzado-de-trombosis-y-anticoagulacion': [examen('trombo-en-orejuela-izquierda')],
  'examen-avanzado-de-cardiologia-aguda': [examen('arteria-coronaria-con-placa')],
  'examen-avanzado-de-oncologia-de-soporte': [examen('capecitabina-sindrome-mano-pie')],
};

/** Pies de los exámenes revisados por Karla: { slug del examen: 'AAAA-MM-DD' }. */
export const PIES_REVISADOS_EXAMENES = {};

/**
 * Biblioteca AtenFarmaClinic: imágenes de las clases con el pie profesional
 * del vademécum, tras la sección del artículo que trata ese tema.
 */
const profesional = (clase, seccion) => ({ ...caso(clase), seccion });
export const IMAGENES_DE_BIBLIOTECA_ATENFARMA = {
  'diferencia-prm-rnm': [profesional('lengua-y-labios-con-angioedema-por-ieca', 'clasificacion-de-los-rnm')],
  'interacciones-medicamentosas-deteccion-manejo': [profesional('fibras-de-musculo-muertas-con-simvastatina', 'interacciones-farmacocineticas')],
  'farmacos-geriatricos-criterios-beers': [profesional('parkinsonismo-por-farmacos-talamo', 'medicamentos-a-evitar-en-todos-los-ancianos')],
  'antibioticos-uso-racional-resistencia': [profesional('neumococo-en-microscopio-electronico', 'resistencia-antimicrobiana')],
  'diabetes-mellitus-seguimiento-farmaceutico': [profesional('sglt2-en-tubulo-proximal', 'farmacos-antidiabeticos')],
  'hipertension-arterial-intervencion-farmaceutica': [profesional('renina-en-la-arteriola-del-rinon', 'clasificacion-de-antihipertensivos')],
  'dislipidemias-manejo-farmacologico': [profesional('arteria-coronaria-con-placa', 'objetivos-de-ldl-segun-riesgo-cv')],
  'anticoagulacion-manejo-farmaceutico': [profesional('trombo-en-orejuela-izquierda', 'warfarina-vs-acod')],
  'dolor-cronico-manejo-farmacologico-seguro': [profesional('ulceras-de-estomago-por-antiinflamatorio', 'analgesicos-no-opioides')],
};

/** Pies de la Biblioteca AtenFarmaClinic revisados por Karla: { slug: 'AAAA-MM-DD' }. */
export const PIES_REVISADOS_BIBLIOTECA_ATENFARMA = {};

/**
 * Biblioteca Edvanta Contigo: imágenes de las clases con un pie en lenguaje
 * de paciente (sin dosis), tras la sección del artículo que trata ese tema.
 */
const paciente = (clase, seccion, pie) => ({ ...caso(clase, pie), seccion });
export const IMAGENES_DE_BIBLIOTECA_CONTIGO = {
  'resistencia-a-la-insulina-sintomas': [paciente('islote-sano-con-tres-hormonas', 'inicio', 'Islote del páncreas de una persona sana, con un color para cada hormona: la insulina en azul claro, el glucagón en rojo y la somatostatina en verde. La insulina la fabrican las células beta y permite que el azúcar de la sangre entre en las células. En la diabetes tipo 2 el cuerpo responde mal a ella y, con los años, estas células funcionan cada vez peor.')],
  'alimentos-para-bajar-el-colesterol': [paciente('arteria-coronaria-con-placa', 'que-es-el-colesterol-ldl-y-por-que-importa', 'Corte al microscopio de una arteria del corazón: varias placas de aterosclerosis, formadas en parte por colesterol, estrechan el espacio por donde pasa la sangre. Es lo que el colesterol LDL alto favorece con los años, sin dar síntomas. La imagen no dice cuánto riesgo tiene una persona: eso se calcula con el perfil lipídico y los demás factores.')],
  'fibrilacion-auricular-sintomas-y-tratamiento': [paciente('trombo-en-orejuela-izquierda', 'prevencion-del-accidente-cerebrovascular', 'Coágulo (trombo) que llena casi por completo la orejuela, una pequeña bolsa de la aurícula izquierda del corazón. En la fibrilación auricular la sangre se estanca allí y puede coagularse; si un fragmento se suelta y llega al cerebro, causa un accidente cerebrovascular. Es de una mujer que además tenía una válvula artificial y ya había tenido uno: el riesgo de cada persona lo estima el médico.')],
  'gastritis-sintomas-causas-tratamiento': [paciente('ulceras-de-estomago-por-antiinflamatorio', 'causas', 'Imagen de una endoscopia, la cámara que entra por la boca hasta el estómago: las flechas señalan dos úlceras en una mujer de 85 años que vomitó sangre tras cinco días de ibuprofeno comprado sin fórmula. Los antiinflamatorios pueden lesionar el estómago en pocos días, sobre todo en personas mayores.')],
  'enfermedad-renal-cronica-sintomas-y-etapas': [paciente('nodulos-de-diabetes-en-glomerulo', 'causas-frecuentes', 'Glomérulo, uno de los pequeños filtros del riñón, visto al microscopio en una persona con daño renal por diabetes: las flechas señalan nódulos de material rosado que ocupan el lugar de los vasos que filtran la sangre. Es de una mujer que tenía además otras dos enfermedades del riñón. Este daño avanza sin síntomas durante años.')],
  'gota-sintomas-y-tratamiento': [paciente('tofos-de-gota-en-las-manos', 'sintomas-de-una-crisis', 'Tofos en las manos de un hombre con quince años de gota sin tratamiento: son depósitos de ácido úrico en los tejidos, alrededor de las articulaciones. Aparecen cuando el ácido úrico se mantiene alto durante años; el tratamiento que lo baja de forma sostenida busca evitarlos.')],
  'hongos-en-la-piel-sintomas-y-tratamiento': [paciente('candida-con-hifas', 'tipos-frecuentes', 'Candida albicans cultivada en el laboratorio y vista al microscopio: las formas redondeadas son levaduras; los filamentos largos, hifas, la forma con la que el hongo invade el tejido. Es la levadura de la candidiasis de los pliegues de la piel. La imagen no sirve para reconocer una infección en la propia piel.')],
};

/** Pies de la Biblioteca Edvanta Contigo revisados por Karla: { slug: 'AAAA-MM-DD' }. */
export const PIES_REVISADOS_BIBLIOTECA_CONTIGO = {};

