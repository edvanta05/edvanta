/**
 * Imágenes de revistas científicas para las guías de pacientes.
 *
 * Se curan como las de las clases (docs/PLANTILLA-CLASE.md, «Imágenes»):
 * figuras de artículos de acceso abierto en PubMed Central con licencia
 * CC0, CC BY o CC BY-SA leída en el propio artículo, sin rostros
 * reconocibles y con un pie que se entiende sin formación médica: qué
 * es, dónde mirar, qué significa y qué no se puede concluir.
 *
 * El archivo y el crédito los escribe scripts/imagenes-revista.py:
 *   python3 -I scripts/imagenes-revista.py usar ebooks PMC… <archivo> <nombre> [recorte]
 * que guarda public/img/ebooks/revista/<nombre>.webp y anota el crédito,
 * leído del XML del artículo, en contenido/ebooks/imagenes.json.
 * Aquí solo se dice en qué sección va y qué dice el pie.
 *
 * `seccion`: esencial, queEs, sintomas, riesgo, diagnostico, tratamiento o vivir.
 */
import { readFileSync } from 'node:fs';

const REGISTRO = JSON.parse(readFileSync(new URL('./imagenes.json', import.meta.url), 'utf8'));

/** Une el pie escrito aquí con el archivo y el crédito del registro. */
function img(src, seccion, alt, pie, cambios) {
  const r = REGISTRO[src];
  if (!r) throw new Error(`${src} no está en contenido/ebooks/imagenes.json: cúrala con scripts/imagenes-revista.py`);
  return { tipo: 'revista', seccion, src, ancho: r.ancho, alto: r.alto, alt, pie, credito: { ...r.credito, ...(cambios || r.recorte ? { cambios: cambios || 'Recorte.' } : {}) } };
}

const R = '/img/ebooks/revista/';

export const IMAGENES_DE_PACIENTES = {
  'cancer-de-mama': [
    img(`${R}mama-mamografia-microcalcificaciones.webp`, 'esencial',
      'Mamografía de una mama en dos vistas, con flechas blancas que señalan pequeños puntos brillantes.',
      'Mamografía de una mujer con cáncer de mama, vista desde arriba (A) y de lado (B). Las flechas blancas señalan un grupo de puntos muy pequeños y brillantes: son microcalcificaciones, depósitos diminutos de calcio. Algunas formas de microcalcificaciones hacen sospechar un cáncer en etapa temprana, aun antes de que se pueda palpar un bulto, y por eso se estudian con más imágenes o con una biopsia. La mayoría de las calcificaciones que aparecen en una mamografía no son cáncer: solo la biopsia confirma el diagnóstico.'),
    img(`${R}mama-ecografia-masa.webp`, 'diagnostico',
      'Ecografía de mama en tonos grises con una zona oscura de bordes irregulares en el centro.',
      'Ecografía de un bulto que se palpaba en la mama. La zona oscura del centro, de bordes irregulares y poco definidos, es una masa sólida; las cruces pequeñas marcan dónde se midió. La ecografía ayuda a saber si un bulto es sólido o contiene líquido y a guiar la biopsia. Una imagen así hace sospechar, pero no confirma un cáncer ni dice de qué tipo es: eso lo dice la biopsia.'),
  ],
  'cancer-colorrectal': [
    img(`${R}colon-polipos-colonoscopia.webp`, 'queEs',
      'Cuatro imágenes de colonoscopia del interior del colon, cada una con un pólipo distinto.',
      'Pólipos vistos por dentro del colon durante una colonoscopia, en personas a quienes la prueba de sangre oculta en heces les salió positiva. En (a) se ve un pólipo pequeño y abultado de un tipo que casi nunca se vuelve canceroso; en (b) a (d), pólipos planos de otro tipo, más difíciles de ver, que con los años sí pueden volverse cancerosos. En (d) la misma lesión de (c) se ilumina con una luz especial (en inglés, narrow-band imaging) que resalta su borde. A simple vista no se sabe qué pólipo es peligroso: por eso se retiran y se analizan en el laboratorio.'),
    img(`${R}colon-cancer-ciego-colonoscopia.webp`, 'diagnostico',
      'Imagen de colonoscopia con una masa abultada e irregular que ocupa la pared del intestino.',
      'Cáncer en el ciego, la primera parte del colon, visto en una colonoscopia. La masa abultada, de superficie irregular, ocupa buena parte de la pared. Esta persona tenía anemia por falta de hierro y una colonoscopia reciente se había informado como normal: el cáncer no se había visto. La imagen muestra que una lesión puede pasar inadvertida en un examen, y por qué un síntoma que persiste merece volver a consultar. No permite saber cuánto se ha extendido el cáncer: eso lo dicen la biopsia y otros estudios.'),
  ],
  'cancer-de-pulmon': [
    img(`${R}pulmon-nodulo-tac-pet.webp`, 'diagnostico',
      'Dos cortes del tórax: arriba, una tomografía en grises; abajo, la misma zona en color con un punto brillante.',
      'Arriba (A), un corte de tomografía del tórax, como si se mirara el cuerpo en rebanadas desde los pies; los pulmones se ven oscuros. Abajo, la misma zona en una PET-TC, un estudio que usa una sustancia con glucosa marcada: las zonas que la consumen mucho brillan en amarillo y naranja. El punto brillante corresponde a un nódulo, una pequeña mancha redondeada en el pulmón. Brillar en la PET-TC hace sospechar cáncer, pero las infecciones y las inflamaciones también brillan: el diagnóstico lo confirma la biopsia.',
      'Recorte: paneles A y B.'),
  ],
  'cancer-de-prostata': [
    img(`${R}prostata-biopsia-fusion-resonancia.webp`, 'diagnostico',
      'Dos imágenes lado a lado, una de resonancia y otra de ecografía, con un círculo rosado en el mismo punto.',
      'Biopsia de la próstata guiada por fusión de imágenes. A la izquierda, la resonancia magnética de la próstata; a la derecha, la ecografía que se hace en tiempo real durante la biopsia. El círculo rosado marca en ambas el mismo nódulo sospechoso: el equipo superpone las dos imágenes para que la aguja llegue justo a ese punto. Así se toman muestras de la zona que preocupa y no solo al azar. La imagen no dice si el nódulo es cáncer ni su puntaje de Gleason: eso lo dice el análisis de la muestra.',
      'Recorte: panel A.'),
  ],
  'leucemia-mieloide-cronica': [
    img(`${R}lmc-frotis-sangre.webp`, 'queEs',
      'Gota de sangre vista al microscopio, con muchas células moradas grandes entre los glóbulos rojos rosados.',
      'Gota de sangre extendida sobre un vidrio y vista al microscopio (frotis de sangre periférica) de una persona con leucemia mieloide crónica. Los círculos rosados pequeños son glóbulos rojos; las células moradas, más grandes, son glóbulos blancos. Aquí hay muchísimos, y muchos son formas inmaduras que normalmente solo están en la médula ósea. Este hallazgo hace sospechar la enfermedad, pero no la confirma: para eso se busca el cromosoma Filadelfia.',
      'Recorte: panel a.'),
  ],
  'mieloma-multiple': [
    img(`${R}mieloma-medula-celulas-plasmaticas.webp`, 'queEs',
      'Muestra de médula ósea al microscopio con células moradas señaladas por flechas negras y glóbulos rojos apilados señalados por flechas rojas.',
      'Muestra de médula ósea vista al microscopio, de una mujer de 64 años con mieloma múltiple. Las flechas negras señalan células plasmáticas: células de defensa con el núcleo hacia un lado, que en el mieloma se multiplican sin control. Las flechas rojas señalan glóbulos rojos apilados como monedas, algo que se ve cuando hay mucha proteína anormal en la sangre. Era una forma poco común de mieloma que produce poca proteína; contar estas células ayuda al diagnóstico, pero no basta solo con esta imagen.'),
    img(`${R}mieloma-craneo-lesiones-liticas.webp`, 'diagnostico',
      'Radiografías del cráneo de lado y de frente con varias manchas oscuras redondeadas señaladas por flechas rojas.',
      'Radiografías del cráneo de la misma mujer, de lado (A) y de frente (B). Las manchas oscuras y redondeadas que señalan las flechas rojas son lesiones líticas: zonas donde el mieloma ha destruido hueso, que en la radiografía se ven como agujeros. Por eso el diagnóstico incluye estudios de imagen de los huesos. Que no se vean lesiones en una radiografía no descarta el mieloma: hay estudios más sensibles, como la tomografía o la resonancia.'),
  ],
  'linfoma-no-hodgkin': [
    img(`${R}linfoma-no-hodgkin-pet-tc.webp`, 'diagnostico',
      'Imagen de cuerpo entero en blanco y negro con numerosos puntos negros en el cuello, el tórax, el abdomen y la pelvis.',
      'Imagen de cuerpo entero de una PET-TC, un estudio que usa una sustancia con glucosa marcada: las zonas que la consumen mucho se ven oscuras. Los puntos negros del cuello, el tórax, el abdomen, la pelvis y las ingles son ganglios afectados; las flechas señalan el bazo y un ganglio grande en la pelvis. El cerebro, el corazón y la vejiga se ven oscuros de forma normal. Esta persona tenía a la vez un linfoma y una leucemia, una combinación poco frecuente. La PET-TC muestra hasta dónde llega la enfermedad, pero no dice qué tipo de linfoma es: eso lo dice la biopsia.'),
  ],
  'linfoma-de-hodgkin': [
    img(`${R}hodgkin-celula-reed-sternberg.webp`, 'diagnostico',
      'Muestra al microscopio con glóbulos rojos y una célula grande morada señalada por una flecha negra.',
      'Muestra tomada con aguja fina y vista al microscopio. La flecha señala una célula de Reed-Sternberg: una célula grande, con núcleo doble o de varios lóbulos, típica del linfoma de Hodgkin. En este caso la enfermedad se manifestó como un nódulo en la tiroides, algo poco común. Encontrar esta célula orienta el diagnóstico, pero se confirma con la biopsia de un ganglio y pruebas especiales del tejido.'),
  ],
  'artritis-reumatoide': [
    img(`${R}artritis-ecografia-doppler-muneca.webp`, 'diagnostico',
      'Ecografía de la muñeca en grises con varias manchas rojas y amarillas dentro de un recuadro.',
      'Ecografía de la muñeca derecha (en inglés, R wrist) de una persona con artritis reumatoide, hecha con Doppler de potencia (power Doppler), una técnica que muestra el flujo de sangre. Las manchas rojas y amarillas dentro del recuadro indican más flujo del normal en el revestimiento de la articulación: es inflamación activa (sinovitis). La ecografía ayuda a ver la inflamación y a seguir la respuesta al tratamiento. Por sí sola no confirma la enfermedad: ningún examen aislado la confirma o la descarta.'),
  ],
  vih: [
    img(`${R}vih-viriones-microscopia-electronica.webp`, 'queEs',
      'Imagen de microscopio electrónico con muchos círculos pequeños agrupados y dos ampliados en recuadros.',
      'Partículas del virus de inmunodeficiencia humana vistas con un microscopio electrónico, que aumenta decenas de miles de veces. Cada círculo pequeño es un virus, acumulado dentro de una célula de defensa infectada (un macrófago). En los recuadros ampliados se ve un virus inmaduro, con un anillo grueso, y uno maduro, con un centro oscuro: el virus madura para poder infectar otras células. La imagen se obtuvo en un laboratorio a partir de células infectadas; el VIH no se diagnostica así, sino con un análisis de sangre.'),
  ],
  'hepatitis-c': [
    img(`${R}hepatitis-biopsia-hepatitis-de-interfase.webp`, 'queEs',
      'Tejido de hígado al microscopio, rosado, con una zona central llena de pequeños puntos morados.',
      'Biopsia de hígado vista al microscopio. El fondo rosado es tejido hepático; la mancha de puntos morados del centro son células de defensa que se acumulan alrededor de un pequeño conducto y empiezan a invadir el tejido vecino. Se llama hepatitis de interfase y es una señal de inflamación activa del hígado en las hepatitis crónicas. Esta imagen no es de un caso de hepatitis C en particular: la misma lesión aparece en otras causas de hepatitis crónica, y por eso el diagnóstico se hace con pruebas de sangre.'),
    img(`${R}hepatitis-biopsia-cirrosis.webp`, 'queEs',
      'Tejido de hígado teñido en rojo y azul: islas rojas redondeadas rodeadas de bandas azules.',
      'Hígado con cirrosis visto al microscopio con una tinción que colorea de azul la cicatriz (fibrosis). Las islas rojas son grupos de células del hígado y las bandas azules que las rodean son cicatriz: el tejido sano ha sido reemplazado poco a poco y el hígado funciona peor. Así puede terminar una hepatitis C crónica que no se trata. Esta muestra es de una cirrosis por alcohol, pero la cicatriz se ve igual; hoy la fibrosis suele medirse sin biopsia, con estudios como la elastografía.'),
  ],
  'esclerosis-multiple': [
    img(`${R}esclerosis-resonancia-flair-lesiones.webp`, 'diagnostico',
      'Dos cortes iguales de resonancia del cerebro con manchas coloreadas junto a los ventrículos.',
      'Resonancia magnética del cerebro en una secuencia llamada FLAIR, que hace resaltar las zonas inflamadas o con daño de mielina. En las dos imágenes, las manchas coloreadas pegadas a los ventrículos (las cavidades oscuras del centro) son lesiones típicas de la esclerosis múltiple; en (b) un programa de computador numera cada lesión (en inglés, lesion) para seguirla en el tiempo. El color lo añade el programa: en la resonancia original se ven como manchas blancas. Una lesión así no basta para el diagnóstico, porque otras enfermedades dejan manchas parecidas.'),
  ],
  hemofilia: [
    img(`${R}hemofilia-resonancia-rodilla-hemartrosis.webp`, 'sintomas',
      'Resonancia de una rodilla vista de frente, con una flecha blanca gruesa y una flecha negra delgada sobre una zona muy brillante.',
      'Resonancia magnética de la rodilla de un hombre de 27 años con hemofilia, vista de frente. La flecha negra delgada señala sangre dentro de la articulación (hemartrosis), que en esta imagen se ve muy brillante. La flecha blanca gruesa señala el revestimiento de la articulación engrosado e inflamado (sinovitis), una consecuencia de los sangrados repetidos. Las letras en inglés son la orientación de la imagen: R es derecha y L, izquierda. La imagen no dice cuántos sangrados ha tenido la rodilla ni si el daño se puede revertir.',
      'Recorte: panel a, sin los datos del encabezado.'),
    img(`${R}hemofilia-radiografia-tobillo-artropatia.webp`, 'tratamiento',
      'Radiografía de un tobillo de frente con una flecha negra que señala la articulación estrecha e irregular.',
      'Radiografía de frente de un tobillo con artropatía hemofílica: el daño que dejan los sangrados repetidos dentro de la articulación. La flecha señala la unión entre los huesos, donde el espacio se ve estrecho y los bordes irregulares. Este daño es el que la profilaxis busca evitar, porque prevenir los sangrados protege las articulaciones. La radiografía muestra el daño ya hecho, pero no dice cuánto dolor causa ni cuánto movimiento conserva la persona.',
      'Recorte: panel a.'),
  ],
  'diabetes-tipo-2': [
    img(`${R}diabetes-retinopatia-fondo-de-ojo.webp`, 'riesgo',
      'Fotografía del fondo del ojo, de color naranja, con cuatro flechas blancas marcadas a, b, c y d sobre manchas pequeñas.',
      'Fotografía del fondo del ojo, es decir, de la retina vista por dentro con una cámara, en una persona con diabetes. El círculo claro de la derecha es el nervio óptico y las líneas rojas son los vasos de la retina. Las flechas señalan el daño que el azúcar alto deja en esos vasos con los años: (a) microaneurismas, pequeñas dilataciones de los vasos más finos; (b) una hemorragia; (c) un exudado duro, un depósito amarillo de grasa y proteína que se escapa del vaso; (d) una mancha algodonosa, una zona que se quedó sin riego. Todo esto suele aparecer sin que la persona note nada, y por eso el examen de ojos se hace cada año aunque se vea bien. La foto no dice cuánta visión conserva esta persona ni si necesita tratamiento: eso lo decide el oftalmólogo.',
      'Recorte: panel C.'),
    img(`${R}diabetes-pie-ulcera-plantar.webp`, 'vivir',
      'Planta de un pie fotografiada de cerca, con una llaga redonda y de bordes engrosados debajo del dedo gordo.',
      'Planta del pie de una persona con diabetes. La llaga redonda, rodeada de piel dura y amarillenta, está justo debajo de la articulación del dedo gordo, donde el pie apoya con más fuerza al caminar. Se llama mal perforante plantar y es la úlcera típica del pie diabético: cuando la diabetes daña los nervios, el pie deja de avisar con dolor, la persona sigue caminando sobre el mismo punto y la piel acaba abriéndose. Por eso se revisan los pies todos los días, se busca el roce del calzado y se consulta pronto por cualquier herida. La fotografía no dice si la úlcera está infectada ni si llega sangre suficiente al pie: eso lo valora el equipo de salud.',
      'Recorte: panel (a).'),
  ],
  'enfermedad-renal-cronica': [
    img(`${R}rinon-anatomia-esquema.webp`, 'queEs',
      'Dos dibujos en grises: a la izquierda, la silueta de un tronco con dos riñones y la vejiga; a la derecha, un riñón cortado por la mitad.',
      'Esquema de dónde están los riñones y cómo son por dentro. En (A), los dos riñones (kidney) están en la parte de atrás del abdomen, uno a cada lado de la columna, y bajan hasta la vejiga (bladder) por dos conductos, los uréteres (ureter); de la vejiga sale la uretra (urethra). En (B), un riñón cortado por la mitad: la capa de afuera es la corteza (renal cortex), donde están los filtros, y hacia el centro las pirámides (renal pyramids) recogen la orina en el pelvis renal (renal pelvis), con la arteria y la vena renales entrando por el costado. El dibujo muestra la estructura normal, no la enfermedad: en la enfermedad renal crónica se dañan poco a poco los filtros microscópicos de la corteza, que no se ven a este tamaño.',
      'Recorte: paneles A y B.'),
    img(`${R}rinon-ecografia-normal-y-erc.webp`, 'diagnostico',
      'Tres ecografías en blanco y negro de un riñón, una al lado de la otra, cada vez menos definida.',
      'Tres ecografías de riñón puestas lado a lado. En (a), un riñón normal: se distingue bien su contorno y la parte central más clara. En (b), el riñón de una persona con enfermedad renal crónica leve o moderada, y en (c), el de una enfermedad renal crónica grave: el riñón se ve más pequeño, más blanco y con los bordes y las capas cada vez más borrosos, porque el tejido sano va siendo reemplazado por cicatriz. Las palabras en inglés son los rótulos del estudio: normal, CKD leve y moderada, CKD grave (CKD es enfermedad renal crónica). La ecografía ayuda a ver el tamaño y la forma de los riñones, pero no mide cómo funcionan: el diagnóstico y el estadio se establecen con análisis de sangre y de orina.'),
  ],
  'hipertension-arterial': [
    img(`${R}tension-arterial-medicion-brazo.webp`, 'diagnostico',
      'Primer plano de un brazo apoyado en una camilla, con el manguito del tensiómetro en la parte alta y una mano sosteniendo el fonendoscopio en el pliegue del codo.',
      'Así se toma bien la presión arterial. El brazo descansa apoyado en una superficie, a la altura del corazón; el manguito rodea la parte alta del brazo, sobre la piel y no sobre la ropa; y el fonendoscopio se apoya en el pliegue del codo, encima de la arteria braquial, para oír cuándo vuelve a pasar la sangre. Detalles que parecen menores cambian el resultado: haber descansado cinco minutos sentado, no hablar durante la medición, no haber tomado café ni fumado poco antes, y usar un manguito del tamaño adecuado para el brazo. Una sola cifra alta, sobre todo tomada deprisa, no basta para decir que alguien tiene hipertensión: el diagnóstico necesita varias mediciones bien hechas, en días distintos.'),
    img(`${R}hipertension-retinopatia-fondo-de-ojo.webp`, 'riesgo',
      'Fotografías del fondo de los dos ojos, anaranjadas, con manchas blancas y una línea azul horizontal en cada una.',
      'Fondo de ojo, es decir, la retina fotografiada por dentro, de los dos ojos de una mujer de 33 años que consultó por pérdida grave de visión y tenía la presión arterial en 240/160. Las manchas blancas y esponjosas son zonas de retina que se quedaron sin riego, y entre ellas hay hemorragias; las arterias se ven adelgazadas y el nervio óptico, el círculo claro del centro de cada imagen, está algo hinchado. Es el daño que la presión muy alta hace a los vasos pequeños, los mismos que hay en el riñón y en el cerebro. La línea azul no es parte del ojo: marca por dónde se hizo otro estudio. Este es un caso extremo y de causa poco frecuente (una enfermedad del riñón que elevó la presión), no lo que le ocurre a la mayoría de las personas con hipertensión; es, justamente, lo que el tratamiento sostenido evita.',
      'Recorte: panel A.'),
  ],
  'insuficiencia-cardiaca': [
    img(`${R}insuficiencia-cardiaca-ecocardiograma.webp`, 'queEs',
      'Ecografía del corazón en forma de abanico, en blanco y negro, con cuatro flechas blancas que apuntan a cuatro cavidades oscuras.',
      'Ecocardiograma, una ecografía del corazón hecha apoyando la sonda en el pecho. Esta vista, tomada desde la punta del corazón, muestra sus cuatro cavidades a la vez: arriba en la imagen están los dos ventrículos y abajo las dos aurículas. Las flechas señalan que las cuatro están dilatadas, más grandes de lo que deberían. Un corazón así se ha ido estirando y, cuanto más se estira, con menos fuerza empuja la sangre: eso es la insuficiencia cardíaca con la fuerza de bombeo reducida. Una imagen congelada no mide esa fuerza; la fracción de eyección, la cifra que suele aparecer en el informe, se calcula viendo el corazón en movimiento.'),
    img(`${R}insuficiencia-cardiaca-radiografia-torax.webp`, 'diagnostico',
      'Radiografía de tórax de frente: la sombra blanca del corazón ocupa buena parte del centro y los pulmones se ven con trazos blancos difusos.',
      'Radiografía de tórax del mismo paciente, un hombre joven con insuficiencia cardíaca. La sombra blanca del centro es el corazón: ocupa más de la mitad del ancho del pecho, es decir, está agrandado. A los lados, los pulmones, que normalmente se ven casi negros porque están llenos de aire, aparecen con un dibujo blanquecino difuso: es líquido que se acumula cuando el corazón no logra mover toda la sangre que le llega, y es lo que hace que falte el aire al acostarse o al caminar. En este caso la causa fue poco frecuente, pero la radiografía se ve igual sea cual sea el origen. Muestra el líquido y el tamaño del corazón; no dice cuánta fuerza le queda ni por qué falló, y por eso se completa con ecocardiograma y análisis.',
      'Recorte: se quitó la marca del pie de la imagen.'),
  ],
  asma: [
    img(`${R}asma-bronquio-normal-y-crisis.webp`, 'queEs',
      'Dibujo con dos bronquios en corte transversal: a la izquierda uno abierto y a la derecha uno estrechado y con pliegues.',
      'Dibujo de un bronquio, uno de los tubos por donde entra el aire a los pulmones, visto en corte, como si se cortara una manguera. A la izquierda, el bronquio normal (en inglés, normal bronchus): el conducto central está abierto y el anillo de músculo que lo rodea está relajado. A la derecha, el mismo bronquio durante una crisis de asma (acute early asthmatic reaction): el músculo se contrae y aprieta el tubo, la pared se hincha porque se filtra líquido, y las glándulas producen más moco. El resultado es un conducto mucho más estrecho: por eso aparecen los silbidos, la tos y la sensación de que el aire no entra. Es un esquema, no una fotografía, y no todas las crisis llegan al mismo punto ni se desencadenan por lo mismo.',
      'Recorte: panel b, fila superior.'),
    img(`${R}asma-inhalador-esquema.webp`, 'tratamiento',
      'Dibujo en corte de un inhalador de bolsillo, con el cartucho encajado en la carcasa y una nube de puntos saliendo por la boquilla.',
      'Corte de un inhalador de cartucho presurizado, el inhalador de bolsillo que se acciona apretando. Dentro del cartucho metálico (canister) el medicamento está mezclado con un gas a presión (gas phase y suspension); al apretar, la válvula dosificadora (metering valve) deja salir siempre la misma cantidad, que se convierte en una nube finísima al pasar por la carcasa (actuator) y sale por la boquilla (mouth piece). Que esa nube llegue al pulmón y no se quede en la boca depende de la técnica, y por eso conviene que alguien la revise de vez en cuando. El dibujo explica cómo funciona el aparato por dentro; no enseña a usarlo, y no todos los inhaladores funcionan así: los de polvo seco no llevan gas y se usan de otra manera.'),
  ],
  epoc: [
    img(`${R}epoc-enfisema-microscopia.webp`, 'queEs',
      'Dos imágenes de tejido pulmonar al microscopio: la de la izquierda con espacios grandes y vacíos, la de la derecha con celdillas pequeñas y regulares.',
      'Dos trozos de pulmón vistos al microscopio, uno al lado del otro. En (A), pulmón con enfisema asociado al tabaco: las paredes que separan los alvéolos, las celdillas diminutas donde el oxígeno pasa a la sangre, se han roto y en su lugar quedan espacios grandes y casi vacíos. En (B), pulmón normal: muchas celdillas pequeñas y regulares. Cuantas menos paredes quedan, menos superficie hay para intercambiar oxígeno y más aire queda atrapado al soltar el aire; de ahí la falta de aire al esforzarse. Este daño ya hecho no se recupera, pero dejar de fumar frena su avance. La imagen no dice cuánto aire mueve una persona ni cómo se siente: eso lo mide la espirometría y lo cuenta ella misma.'),
    img(`${R}epoc-radiografia-torax-hiperinsuflacion.webp`, 'diagnostico',
      'Radiografía de tórax de frente, con los pulmones muy oscuros y alargados y el diafragma aplanado en la parte baja.',
      'Radiografía de tórax de un hombre de 82 años con EPOC. Los pulmones son las dos zonas oscuras: aquí se ven más negros y más largos de lo habitual, las costillas quedan más separadas y el diafragma, el músculo que cierra el tórax por abajo y que normalmente dibuja una cúpula, aparece aplanado. Todo eso indica hiperinsuflación: el aire entra pero cuesta sacarlo, así que el pecho vive medio inflado y queda poco margen para tomar aire nuevo. Es una de las razones por las que falta el aire al caminar. La radiografía apoya la sospecha y sirve para descartar otras causas, pero la EPOC no se diagnostica con ella: se confirma con una espirometría.',
      'Recorte: panel A.'),
  ],
  'rinitis-alergica': [
    img(`${R}nariz-mucosa-normal-e-inflamada.webp`, 'queEs',
      'Dos cortes del revestimiento de la nariz vistos al microscopio: el de la izquierda con muy pocas células debajo de la capa superficial y el de la derecha con muchísimas.',
      'Dos trozos del revestimiento de la nariz, la mucosa, vistos al microscopio uno al lado del otro. En (C), mucosa normal: arriba, la capa de células que tapiza la nariz, ordenada y con un fleco rosado en el borde, que son los cilios, los pelitos que empujan el moco hacia afuera; debajo, el tejido de sostén, casi vacío. En (D), mucosa inflamada: debajo de esa capa hay un gentío de puntos oscuros, que son células de defensa llegadas desde la sangre. Esa inflamación es la que hincha la nariz y la tapa, y la que hace que gotee y pique, aunque por fuera no se vea nada; por eso los tratamientos que más sirven son los que la desinflaman y no los que solo secan. Son muestras de personas distintas, no el antes y el después de la misma nariz, y la rinitis alérgica no se diagnostica mirando la mucosa al microscopio: se diagnostica con lo que la persona cuenta y con las pruebas de alergia.',
      'Recorte: paneles C y D.'),
    img(`${R}rinitis-prueba-cutanea-alergia.webp`, 'diagnostico',
      'Dos fotografías: a la izquierda, dos antebrazos marcados con tinta junto a un estuche con frascos de colores; a la derecha, una mano que roza la piel del antebrazo con una lanceta.',
      'La prueba cutánea de alergia, que también se llama prueba de punción o prick. En (a), los dos antebrazos marcados con tinta: sobre cada marca se deja caer una gota de un extracto distinto, los frascos de colores de la caja, más dos gotas de control que sirven para comparar. En (b), se atraviesa cada gota con una lanceta, una punta muy fina que apenas levanta la piel y casi no duele; al lado de las marcas está escrito a qué corresponde cada una (en inglés, grass mix es mezcla de pastos, cypress es ciprés y olive, olivo). A los quince minutos, donde la persona es alérgica sale una roncha con picor, parecida a una picadura de mosquito, que se mide y se compara con los controles. La prueba muestra a qué está sensibilizado el cuerpo, que no es lo mismo que estar enfermo por eso: una roncha positiva solo cuenta como alergia si coincide con lo que a la persona le pasa cuando se expone. Los alérgenos que se prueban cambian de una región a otra; estos son los de un panel europeo.'),
  ],
  'apnea-del-sueno': [
    img(`${R}apnea-via-aerea-normal-y-cerrada.webp`, 'queEs',
      'Dos dibujos de la cabeza y el cuello en corte, de perfil: en el de la izquierda el conducto del aire está abierto y en el de la derecha lo cierra la lengua.',
      'Dibujo de la cabeza y el cuello cortados por la mitad y vistos de perfil, como si se pudiera mirar por dentro. A la izquierda, lo normal (normal): el aire entra por la nariz y baja por la garganta sin tropiezos (free flow of air, paso libre del aire). A la derecha, lo que ocurre en la apnea obstructiva del sueño (obstructive sleep apnea): al dormir, los músculos de la garganta se relajan, la lengua (tongue) y el paladar caen hacia atrás y el conducto se cierra, así que el aire deja de pasar (obstructed airflow, paso de aire obstruido). La persona sigue haciendo el esfuerzo de respirar, se despierta un instante sin enterarse, la garganta se abre y todo vuelve a empezar, muchas veces cada noche; de ahí el ronquido que se corta, el sueño que no descansa y el sueño de día. Es un esquema, no una fotografía: no todas las apneas se cierran en el mismo sitio ni por la misma causa, y la imagen no dice cuántas veces por hora le pasa a alguien, que es justamente lo que mide el estudio del sueño.',
      'Recorte: panel a.'),
    img(`${R}apnea-cpap-esquema.webp`, 'tratamiento',
      'Dibujo de una persona dormida de lado sobre una almohada, con una mascarilla en la nariz unida por un tubo a un aparato pequeño que está al lado de la cama.',
      'Dibujo de cómo se usa el CPAP, el tratamiento más eficaz para la apnea obstructiva del sueño. El aparato toma el aire de la habitación, lo filtra y lo impulsa por el tubo hasta la mascarilla. No es oxígeno ni un medicamento: es el mismo aire del cuarto a una presión un poco mayor, y esa presión actúa como un puntal que sostiene abierta la garganta mientras los músculos están relajados, de modo que ya no se cierra. Por eso hace efecto solo las noches en que se usa, y acostumbrarse a la mascarilla toma tiempo, ajustes y paciencia. El dibujo no dice qué presión necesita cada persona ni qué mascarilla le va a servir: eso se define con el equipo de salud, y hay otras opciones cuando el CPAP no se tolera.',
      'Recorte: se dejó solo la ilustración, sin el esquema de las partes del aparato.'),
  ],
  'calculos-renales': [
    img(`${R}calculos-renales-piedras-aspecto.webp`, 'queEs',
      'Dos fotografías sobre fondo negro: a la izquierda, una piedra parda de superficie rugosa; a la derecha, una piedra cortada por la mitad, con anillos y rayos que salen del centro.',
      'Dos fotografías muy ampliadas de cálculos urinarios de verdad, del tipo más frecuente, el de oxalato de calcio. En (A), una piedra entera de unos pocos milímetros: parda, dura y de superficie irregular. En (B), otra piedra del mismo tipo cortada por la mitad: se ven capas concéntricas y rayos que salen del centro, porque un cálculo no aparece de un día para otro, sino que va creciendo capa sobre capa durante meses o años a partir de un punto de partida. Por eso vale la pena recoger la piedra cuando se expulsa o se extrae: analizar de qué está hecha es lo que explica por qué se formó y qué cambiar para que no vuelva. No todas se ven así: las de ácido úrico suelen ser lisas y anaranjadas, y otras son amarillentas; el aspecto por sí solo no reemplaza el análisis de laboratorio.',
      'Recorte: paneles A y B.'),
    img(`${R}calculos-renales-tac-ureter-hidronefrosis.webp`, 'diagnostico',
      'Dos cortes de tomografía en blanco y negro: a la izquierda, la pelvis con una flecha que apunta a un punto blanco diminuto; a la derecha, el abdomen con una flecha que apunta a un riñón.',
      'Tomografía sin contraste, el estudio que mejor encuentra los cálculos; muestra el cuerpo en rebanadas, como si se mirara desde los pies. A la izquierda, un corte a la altura de la vejiga, que es la bolsa oscura del centro: la flecha señala un punto blanco diminuto, un cálculo de 4 milímetros detenido justo donde el uréter desemboca en la vejiga, el paso más estrecho de todo el recorrido; las dos manchas blancas grandes de los lados son los huesos de la cadera. A la derecha, un corte más arriba, a la altura de los riñones: la flecha señala el riñón de ese mismo lado, cuyo centro se ve oscuro y abierto porque la orina quedó represada detrás de la piedra, algo que se llama hidronefrosis. Las dos imágenes son de la misma persona con diez días de diferencia: al principio la piedra estaba ahí sin represar la orina y después sí. Este caso fue poco frecuente, porque una piedra en un solo lado rara vez alcanza a alterar la función de los riñones, y la mayoría de los cálculos de este tamaño salen solos. La tomografía dice dónde está la piedra, cuánto mide y si hay represamiento; no dice de qué está hecha ni si va a salir sin ayuda.'),
  ],
  'infeccion-urinaria': [
    img(`${R}infeccion-urinaria-via-ascendente.webp`, 'queEs',
      'Esquema de los dos riñones, los uréteres y la vejiga, con bacterias dibujadas como bastoncitos que suben desde la uretra, y una columna de flechas al lado.',
      'Esquema de por dónde entra una infección urinaria y hasta dónde puede llegar. Abajo del todo, las bacterias, los bastoncitos azules, llegan desde el intestino a la zona de alrededor de la uretra (contamination of periurethral area), suben por la uretra (ascension via urethra) y alcanzan la vejiga, donde se pegan a la pared y se multiplican (colonization and invasion of bladder, biofilm formation): eso es la cistitis, la infección urinaria corriente. Si siguen subiendo por los uréteres (ascension to kidneys) llegan al riñón (colonization of kidneys): eso es la pielonefritis, que da fiebre alta y dolor en la espalda y es mucho más seria, y desde ahí, rara vez, las bacterias pueden pasar a la sangre (systemic spread). El dibujo explica el camino, no la frecuencia: la gran mayoría de las infecciones urinarias se quedan en la vejiga y se resuelven con tratamiento, y subir al riñón es la excepción. Tampoco es un dibujo a escala ni una fotografía de bacterias reales.'),
    img(`${R}infeccion-urinaria-vias-altas-y-bajas.webp`, 'sintomas',
      'Dibujo de los riñones, los uréteres y la vejiga, con una línea horizontal que separa la parte alta de la baja y cuatro recuadros de texto alrededor.',
      'Dibujo que parte la vía urinaria en dos pisos con una línea azul. Arriba quedan los riñones (right kidney y left kidney, el derecho y el izquierdo) y los uréteres (ureter), los conductos que bajan la orina; abajo, la vejiga (bladder) y la uretra (urethra), por donde sale. Los recuadros de la izquierda nombran la infección según el piso en que esté: arriba se llama infección urinaria alta, del riñón (pielonefritis) o del uréter; abajo, infección urinaria baja, de la vejiga (cistitis) o de la uretra (uretritis). Los de la derecha recuerdan en qué se nota cada una: la del riñón, con dolor en el costado (flank pain), fiebre alta (high fever) y orina oscura o de mal olor; la de la vejiga, con ardor al orinar (dysuria) y ganas de ir al baño todo el tiempo (increased urinary frequency), y es mucho más común en mujeres. Son los síntomas típicos, no una regla fija: en personas mayores, en el embarazo o con sonda la infección puede notarse de otro modo o casi no notarse, y los síntomas por sí solos no siempre distinguen un piso del otro.'),
  ],
  'colesterol-alto': [
    img(`${R}colesterol-placa-formacion-esquema.webp`, 'queEs',
      'Cuatro dibujos de la pared de una arteria, uno al lado del otro, en los que una masa amarilla va creciendo hacia el interior del vaso.',
      'Dibujo de cómo se forma una placa en la pared de una arteria, en cuatro momentos. La franja roja de abajo es la sangre que corre por dentro del vaso; las capas rosadas de arriba son su pared. En (A), las partículas de colesterol LDL, el que conviene tener bajo, circulan por la sangre. En (B) empiezan a colarse hacia la pared. En (C), las células de defensa las rodean y se llenan de grasa. En (D), todo eso forma una placa, la masa amarilla, que abulta hacia dentro y le va quitando espacio a la sangre. Esto ocurre a lo largo de años y sin que se sienta nada: por eso el colesterol se mide aunque uno esté bien. Es un esquema, no una fotografía: no todas las personas con el colesterol alto llegan a este punto ni todas las placas crecen al mismo ritmo.'),
    img(`${R}colesterol-arteria-coronaria-obstruida.webp`, 'riesgo',
      'Corte redondo de una arteria visto al microscopio, teñido de rosa y morado, rodeado por dentro por una línea azul, con tres manchas blancas de borde rojo.',
      'Corte de una arteria del corazón visto al microscopio, en un estudio hecho sobre autopsias. La línea azul marca por dónde va la pared interna del vaso: todo lo que queda dentro de ella debería ser canal abierto para la sangre. Lo que se ve en su lugar es placa, el material que se fue acumulando con los años. Las tres manchitas blancas rodeadas de rojo son lo único que queda de canal. Las líneas de colores las dibujó el programa que midió la arteria; no son parte del tejido. Es un caso extremo, de una arteria estudiada después de la muerte: no es lo que se encuentra en la mayoría de las personas con el colesterol alto, sino hasta dónde puede llegar el proceso cuando nada lo frena.',
      'Recorte: panel B.'),
  ],
  'enfermedad-coronaria': [
    img(`${R}coronaria-angiografia-obstruccion.webp`, 'diagnostico',
      'Imagen de rayos X del tórax en tonos grises, con un vaso oscuro y estrecho que se interrumpe de golpe; una flecha roja señala el punto donde termina.',
      'Angiografía coronaria, el estudio que se hace en el cateterismo: por un catéter delgado se inyecta un líquido de contraste y las arterias del corazón quedan dibujadas como tubos oscuros sobre el gris del tórax. Esta es la de un hombre durante un infarto. La flecha roja señala el punto donde la arteria coronaria derecha se interrumpe: un coágulo formado sobre una placa la tenía tapada casi por completo. Más allá de ese punto la arteria no se ve, no porque no exista, sino porque el contraste no logra pasar; y el músculo que esa arteria alimenta se estaba quedando sin sangre. La angiografía muestra el calibre de las arterias, pero no dice cuánto músculo se ha dañado: eso se valora con el electrocardiograma, los análisis de sangre y la ecografía del corazón.'),
    img(`${R}coronaria-angiografia-tras-stent.webp`, 'tratamiento',
      'La misma imagen de rayos X, ahora con el vaso oscuro recorrido de principio a fin y con sus ramas visibles; una flecha roja señala el tramo tratado.',
      'La misma arteria del paciente anterior, justo después del tratamiento. Por el mismo catéter se llevó un balón hasta la obstrucción, se infló para abrir el paso y se dejó puesto un stent: una malla metálica que sostiene la pared abierta desde dentro. La flecha roja señala el tramo tratado. Ahora el contraste recorre toda la arteria y llega a sus ramas, es decir, la sangre volvió a pasar. Cuanto antes se abre la arteria, menos músculo se pierde: por eso un dolor de pecho que no cede es una urgencia y no algo para esperar en casa. Abrir una arteria tampoco cura la enfermedad de fondo, porque la placa sigue estando en las demás; por eso después se continúa con los medicamentos y con el control de la presión, el colesterol, el azúcar y el cigarrillo.'),
  ],
  'accidente-cerebrovascular': [
    img(`${R}acv-tac-hemorragia-cerebral.webp`, 'queEs',
      'Dos tomografías del cerebro en blanco y negro, una vista desde arriba y otra de frente, con una mancha blanca ovalada en el mismo sitio.',
      'Tomografía del cerebro de una persona con un ataque cerebrovascular hemorrágico: el que ocurre cuando una arteria se rompe y la sangre se derrama dentro del cerebro. La misma lesión se ve en dos cortes, (A) desde arriba y (B) de frente. La mancha blanca y ovalada es sangre reciente, que en la tomografía se ve brillante; está en una zona profunda del lado derecho del cerebro, de las que con más frecuencia sangran cuando la presión arterial lleva años alta y mal controlada. Las letras R y L del borde son derecha e izquierda en inglés. Los dos tipos de ataque cerebrovascular, el que tapa un vaso y el que lo rompe, se parecen por fuera: dan síntomas súbitos muy parecidos y solo la imagen los distingue. Por eso la tomografía se hace de urgencia, antes de decidir el tratamiento, que es distinto en cada caso.',
      'Recorte: se quitó la marca del pie de la imagen.'),
    img(`${R}acv-tac-infarto-cerebral.webp`, 'diagnostico',
      'Tomografía del cerebro vista desde arriba, en blanco y negro, con una flecha azul que señala una zona algo más oscura cerca del borde.',
      'Tomografía del cerebro, hecha sin contraste, de una persona con un ataque cerebrovascular isquémico: el que ocurre cuando una arteria se tapa. El corte se mira como si se viera a la persona desde los pies, así que lo que aparece a la derecha de la imagen es el lado izquierdo del cerebro. La flecha azul señala una zona algo más oscura y con los pliegues borrados: es el territorio que se quedó sin riego. Como cada mitad del cerebro manda sobre la mitad contraria del cuerpo, una lesión en este sitio se nota en el brazo, la pierna y la cara del lado derecho, y muchas veces en el habla. En las primeras horas la tomografía puede verse casi normal aunque los síntomas sean evidentes: no se espera a que la imagen cambie para actuar, porque el tiempo que pasa es tejido que se pierde.'),
  ],
  'fibrilacion-auricular': [
    img(`${R}fibrilacion-auricular-electrocardiograma.webp`, 'diagnostico',
      'Electrocardiograma impreso sobre cuadrícula azul, con varias tiras de trazado y latidos separados por distancias desiguales.',
      'Electrocardiograma de una persona con fibrilación auricular. Cada pico alto es un latido de los ventrículos, las cavidades que empujan la sangre hacia el cuerpo. Hay dos cosas que mirar, sobre todo en la tira larga de abajo. La primera: la distancia entre un pico y el siguiente cambia todo el tiempo, sin seguir ningún compás; de ahí la sensación de que el corazón se desboca o da tumbos. La segunda: entre un pico y otro no aparece la pequeña onda redondeada que deja la contracción ordenada de las aurículas, sino una línea temblorosa, porque las aurículas ya no se contraen, solo vibran. El electrocardiograma confirma la fibrilación mientras está ocurriendo; cuando va y viene puede salir normal, y entonces se busca con un aparato que registra el ritmo durante varios días.'),
    img(`${R}fibrilacion-auricular-trombo-orejuela.webp`, 'riesgo',
      'Ecografía del corazón en tonos marrones, con rótulos rojos y una flecha que señalan la aurícula izquierda, su orejuela y un coágulo dentro de ella.',
      'Ecografía del corazón hecha desde el esófago (ecocardiograma transesofágico), que permite mirar de cerca la aurícula izquierda. Los rótulos rojos los puso el autor del artículo: LA es la aurícula izquierda, LAA es su orejuela, un rinconcito con forma de dedo que sale de ella, y thrombus es el coágulo que se formó allí dentro, la zona más clara a la que apunta la flecha. Cuando las aurículas solo vibran, la sangre se queda quieta en ese rincón y puede coagularse; si un trozo se suelta, viaja por las arterias y puede tapar una del cerebro. Ese es el motivo por el que a muchas personas con fibrilación auricular se les formula un anticoagulante aunque no sientan nada. Este coágulo era de los grandes y no es lo que se encuentra en la mayoría de los casos. La ecografía dice si hay coágulo en ese momento, no si lo habrá más adelante: por eso el riesgo se calcula además con la edad y las otras enfermedades de cada persona.'),
  ],
  lupus: [
    img(`${R}lupus-eritema-en-alas-de-mariposa.webp`, 'sintomas',
      'Primer plano de las mejillas y la nariz de una persona, con un enrojecimiento que cubre los dos pómulos y el puente de la nariz.',
      'Recorte de la fotografía de la cara de una mujer con lupus: solo se ven las mejillas y la nariz. El enrojecimiento ocupa los dos pómulos y cruza por encima del puente de la nariz, dibujando una forma que recuerda las alas de una mariposa; por eso se llama eritema en alas de mariposa. Suele respetar los surcos que van de la nariz a las comisuras de los labios y muchas veces aparece o empeora después de tomar sol. No todas las personas con lupus lo tienen, y no todo enrojecimiento de la cara es lupus: la rosácea o una quemadura de sol se le parecen. El diagnóstico se hace con la historia, el examen médico y los análisis de sangre, nunca con una foto.',
      'Recorte: solo las mejillas y la nariz, para no mostrar el rostro.'),
    img(`${R}lupus-lesiones-por-el-sol-en-la-mano.webp`, 'vivir',
      'Dorso de una mano fotografiado de cerca, con muchas manchas y pequeñas lesiones rojizas repartidas por la piel.',
      'Dorso de la mano de una persona con lupus. Las manchas y las pequeñas lesiones rojizas están justo donde más le da el sol: el dorso de la mano y los dedos. En el lupus, la luz ultravioleta puede desencadenar lesiones en la piel y, en algunas personas, también brotes de la enfermedad; eso es la fotosensibilidad. Por eso la protección del sol todos los días (sombra, ropa de manga larga, sombrero y bloqueador) hace parte del tratamiento y no es solo un consejo de belleza. La fotografía no dice qué tan activo está el lupus ni qué tratamiento necesita esta persona.'),
  ],
  psoriasis: [
    img(`${R}psoriasis-placa-en-el-codo.webp`, 'queEs',
      'Codo fotografiado de cerca, con una placa redondeada, algo elevada y rosada, cubierta de escamas blanquecinas.',
      'Codo de una persona con psoriasis. La zona elevada, de borde bien marcado y color rosado, cubierta de escamas blanquecinas, es una placa: ahí la piel se renueva mucho más rápido de lo normal y las células muertas se acumulan en la superficie en vez de desprenderse sin que uno se dé cuenta. Los codos, las rodillas, el cuero cabelludo y la parte baja de la espalda son los sitios donde aparece con más frecuencia. La psoriasis no se contagia: no se pega al dar la mano, al compartir el baño ni al abrazarse. Una placa aislada no dice qué tan extensa es la enfermedad ni qué tratamiento conviene: eso lo valora el dermatólogo.',
      'Recorte: panel A.'),
    img(`${R}psoriasis-placas-en-piel-clara-y-oscura.webp`, 'diagnostico',
      'Dos rodillas lado a lado: a la izquierda, en piel clara, placas rosadas con escamas; a la derecha, en piel oscura, placas moradas y grisáceas con escamas.',
      'La misma enfermedad en dos tonos de piel. A la izquierda (A), las placas de psoriasis en una piel clara se ven claramente rojas o rosadas. A la derecha (B), en una piel más oscura, el enrojecimiento casi no se nota: las placas se ven moradas, grises o simplemente más oscuras que la piel de alrededor, y lo que más resalta es la escama. Por eso en pieles morenas y negras la psoriasis se reconoce más tarde o se confunde con otras cosas, y al sanar suele dejar manchas claras u oscuras que tardan meses en irse. Las dos imágenes son de psoriasis en placas; no sirven para calificar la gravedad ni para descartar otras enfermedades de la piel que se le parecen.'),
  ],
  osteoporosis: [
    img(`${R}osteoporosis-hueso-trabecular-62-y-92-anos.webp`, 'queEs',
      'Dos cubos de hueso reconstruidos en blanco y negro, uno encima del otro: arriba una red tupida de vigas, abajo una red más escasa, de vigas delgadas y huecos grandes.',
      'Dos trozos de hueso esponjoso de la tibia, reconstruidos en tres dimensiones a partir de imágenes de gran aumento; la barra blanca de cada cubo mide 1 milímetro. Arriba (c), el hueso de una mujer de 62 años: una red tupida de vigas diminutas (se llaman trabéculas) que se cruzan y se sostienen entre sí. Abajo (d), el de una mujer de 92: quedan menos vigas, más delgadas y peor conectadas, y los huecos entre ellas son mucho más grandes. Un hueso así soporta menos peso y se rompe con un golpe pequeño; eso es lo que la osteoporosis le hace al hueso por dentro, aunque por fuera se vea igual. Es una comparación entre dos edades, no entre una persona sana y una enferma, y la osteoporosis no se diagnostica con estas imágenes sino con una densitometría ósea.',
      'Recorte: paneles c y d.'),
    img(`${R}osteoporosis-vertebras-aplastadas-resonancia.webp`, 'sintomas',
      'Resonancia de la columna vista de lado, con tres vértebras rotuladas que se ven aplastadas y afiladas hacia adelante, frente a las de abajo, que son rectangulares.',
      'Resonancia magnética de la columna de una mujer de 87 años con osteoporosis, vista de lado; la cabeza queda hacia arriba. Las vértebras son los bloques apilados: las de abajo se ven como rectángulos de altura pareja, mientras que las tres rotuladas (T11, T12 y L1) están aplastadas y afiladas hacia adelante. Son fracturas por compresión, la fractura típica de la osteoporosis: el hueso cede con un esfuerzo pequeño, a veces solo al agacharse o al toser. Varias vértebras aplastadas explican que una persona pierda estatura y se le vaya curvando la espalda hacia adelante. A esta paciente le dolió la espalda dos años antes de que se identificaran las fracturas. Muchas fracturas como estas duelen poco o nada, así que no sentir dolor no significa que no existan.',
      'Recorte: panel B.'),
  ],
  migrana: [
    img(`${R}migrana-nervio-trigemino-esquema.webp`, 'queEs',
      'Dibujo de una cabeza de perfil, semitransparente, con el cerebro en rosado y un nervio amarillo que se ramifica por la frente, la mejilla y la mandíbula.',
      'Dibujo de una cabeza vista de lado. En rosado, el cerebro; en amarillo, el nervio trigémino (en inglés, trigeminal nerve V), el nervio que recoge la sensibilidad de la cara y también la de las membranas que envuelven el cerebro. En la migraña, las ramas que llegan a esas membranas se vuelven más sensibles y se activan, y el cerebro interpreta esa señal como un dolor fuerte en un lado de la cabeza, muchas veces alrededor del ojo y en la sien. Eso explica por qué duele la cabeza aunque el cerebro mismo no sienta dolor. Es un esquema de cómo se cree que funciona, no una imagen de una persona con migraña: la migraña se diagnostica por los síntomas y no con estudios de imagen.',
      'Recorte: la cabeza con el nervio trigémino.'),
    img(`${R}migrana-aura-visual-simulacion.webp`, 'sintomas',
      'Cuatro fotografías iguales de la cúpula de un edificio contra un cielo azul, cada una alterada de un modo distinto: líneas en zigzag, un destello, puntos blancos y una mancha oscura.',
      'Simulación de cómo se ve el aura visual de la migraña: la misma escena, la cúpula de un edificio contra el cielo, alterada de cuatro maneras. En (a), líneas de colores en zigzag, que muchas personas describen como una muralla o un vidrio roto; en (b), un destello brillante; en (c), puntos blancos que se mueven; en (d), una mancha oscura que borra parte de lo que se está mirando. El aura suele empezar pequeña, crecer en unos minutos y desaparecer antes de una hora, y después muchas veces llega el dolor de cabeza. Son imágenes hechas con computador para explicarlo, no fotografías de lo que ve una persona, y no todo el que tiene migraña tiene aura. Si estos síntomas aparecen por primera vez, duran más de una hora o vienen con debilidad o dificultad para hablar, hay que consultar de inmediato: puede no ser una migraña.',
      'Recorte: paneles a a d, los del aura de migraña.'),
  ],
  'diabetes-tipo-1': [
    img(`${R}diabetes-tipo-1-islotes-perdida-de-insulina.webp`, 'queEs',
      'Cuatro muestras de páncreas al microscopio, una al lado de la otra: en la primera el grupo de células del centro es casi todo marrón y en la última es todo rosado.',
      'Cuatro islotes de Langerhans vistos al microscopio, en personas a quienes les acababan de diagnosticar diabetes tipo 1. Un islote es un grupito de células repartidas por el páncreas, y dentro de él las células beta son las que fabrican la insulina. La tinción pinta de marrón la insulina y de rojo el glucagón, otra hormona del mismo islote. De izquierda a derecha se ve lo que va pasando: el primer islote todavía conserva muchas células con insulina y el último ya no tiene ninguna, solo quedan las rojas. El islote mantiene su tamaño y su forma: lo que se pierde son las células que producen la insulina. Las líneas negras de abajo son una regla de tamaño y miden una décima de milímetro. Esto no se ve con ningún examen de rutina: son muestras de personas donantes, estudiadas en un laboratorio.'),
    img(`${R}insulina-inyeccion-subcutanea-esquema.webp`, 'tratamiento',
      'Dibujo en corte de la piel: una mano levanta un pliegue y una jeringa entra inclinada hasta la capa de grasa.',
      'Dibujo de cómo se pone una inyección debajo de la piel, que es la forma en que se aplica la insulina. El corte muestra las capas, con sus nombres en inglés: la capa más externa (epidermis), la piel propiamente dicha (dermis), la grasa que hay debajo (subcutaneous tissue) y, más abajo, el músculo (muscle). La mano levanta un pliegue para separar la piel del músculo y la aguja entra inclinada unos 45 grados, de modo que la insulina quede en la grasa: desde ahí pasa a la sangre poco a poco y de forma pareja, cosa que no ocurre si llega al músculo. Es un esquema general de la técnica, no una instrucción para una persona concreta: con las agujas cortas de los lápices de insulina muchas veces no hace falta pellizcar y se entra recto. Quién debe pellizcar, con qué aguja y en qué ángulo lo enseña el equipo de salud, y conviene que revise la técnica cada cierto tiempo.'),
  ],
  prediabetes: [
    img(`${R}pancreas-islotes-y-celulas-beta-esquema.webp`, 'esencial',
      'Dibujo de un trozo de páncreas visto al microscopio, con un grupo de células rosadas en el centro señalado por flechas.',
      'Dibujo de un trozo de páncreas, como si se mirara al microscopio. Casi todo el páncreas (lo amarillo) fabrica jugos para digerir la comida. Repartidos entre ese tejido hay grupitos de células, los islotes de Langerhans (en inglés, islets of Langerhans): es la mancha rosada del centro. Dentro del islote están las células beta (B-cells, las del borde azul y verde), que fabrican la insulina y la sueltan a la sangre (enters into bloodstream). En la prediabetes esas células siguen funcionando, pero trabajan de más, porque el cuerpo responde peor a la insulina; con los años pueden ir rindiendo menos, y es entonces cuando la prediabetes puede convertirse en diabetes tipo 2. El dibujo muestra la estructura normal y está muy aumentado: un islote suele medir menos de medio milímetro y no se ve en una ecografía ni en una radiografía.',
      'Recorte: el páncreas, arriba a la izquierda.'),
    img(`${R}prediabetes-glucosa-entra-a-la-celula.webp`, 'queEs',
      'Esquema con el aparato digestivo, el páncreas, el hígado, el músculo y la grasa, y un recuadro que muestra en cuatro pasos cómo entra la glucosa a una célula.',
      'Esquema de qué pasa con el azúcar después de comer. Arriba a la izquierda, la digestión absorbe la glucosa de los alimentos (los círculos amarillos) y la pasa a la sangre; eso hace que el páncreas suelte insulina (los pentágonos verdes). La insulina llega al hígado (en inglés, liver), a la grasa (adipose tissue) y al músculo (skeletal muscles), donde la glucosa se guarda como reserva. El recuadro de la izquierda es el detalle de una célula, en cuatro pasos: la insulina se une a su receptor (1), eso enciende una señal dentro de la célula (2), unos paquetitos llevan hasta la superficie las compuertas por donde pasa la glucosa (3) y la glucosa entra (4). En la prediabetes ese mecanismo responde peor: la insulina llama a la puerta y la célula abre menos, así que el páncreas fabrica más insulina para compensar y el azúcar queda un poco por encima de lo normal. Es un esquema de cómo funciona el cuerpo sano, no una imagen de la prediabetes, y no sirve para saber si alguien la tiene: eso lo dicen los análisis de sangre.'),
  ],
  obesidad: [
    img(`${R}obesidad-grasa-visceral-tac.webp`, 'queEs',
      'Dos cortes de tomografía del abdomen, lado a lado, con la grasa de dentro pintada de amarillo y la de debajo de la piel de morado.',
      'Dos tomografías del abdomen, como si se cortara el cuerpo en rebanadas a la altura de la cintura; en el centro de cada una se ve la columna. Un programa pintó de amarillo la grasa que está dentro del abdomen, entre los órganos (la grasa visceral), y de morado la que está justo debajo de la piel. Las dos personas pesan lo mismo para su estatura: las dos tienen un índice de masa corporal de 23,2, que se considera normal. Y aun así, la de la izquierda (A) tiene casi nueve veces más grasa visceral que la de la derecha (B). Eso es lo que la balanza no alcanza a mostrar: la grasa de dentro es la que más se relaciona con el azúcar alto, la presión y el hígado graso, y hay cuerpos delgados que la tienen y cuerpos grandes que tienen poca. Esta tomografía no se hace para evaluar el peso de nadie, se usa en investigación; en consulta se usan medidas sencillas como el perímetro de la cintura.'),
    img(`${R}obesidad-manga-gastrica-esquema.webp`, 'tratamiento',
      'Dibujo de un estómago en el que una línea separa un tubo estrecho de la parte ancha, rotulada como la porción que se retira.',
      'Dibujo de una manga gástrica, una de las cirugías que se usan para tratar la obesidad. El estómago tiene forma de bolsa: en esta operación se retira la parte ancha (en inglés, removed portion of stomach) y queda un tubo estrecho (gastric sleeve, new stomach), por donde la comida sigue el mismo camino de siempre. Se come menos de una vez y, sobre todo, cambian las señales de hambre y de saciedad que el estómago le manda al cerebro, que es buena parte del efecto. No es la única cirugía y no es para todo el mundo: quién puede operarse, con qué técnica y en qué momento lo decide un equipo, y después hacen falta controles, vitaminas y seguimiento de por vida. El dibujo muestra cómo queda el estómago; no explica cómo se hace la operación ni qué riesgos tiene.'),
  ],
  'higado-graso': [
    img(`${R}higado-graso-biopsia-esteatosis.webp`, 'queEs',
      'Tejido de hígado al microscopio, rosado, con muchas burbujas blancas y redondas que ocupan casi todo el campo.',
      'Biopsia de hígado vista al microscopio en un caso de hígado graso. Lo rosado es el tejido del hígado y cada burbuja blanca y redonda es una gota de grasa dentro de una célula hepática. La gota crece tanto que empuja el núcleo de la célula, los puntos morados, contra la pared. Para hablar de hígado graso basta con que la grasa esté en más de 5 de cada 100 células; aquí hay muchísimas más, así que es un caso marcado y no lo que se ve habitualmente. La línea negra de la esquina es una regla de tamaño: mide veinte milésimas de milímetro. La imagen no dice si el hígado además está inflamado o con cicatriz, que es lo que de verdad cambia el pronóstico, y hoy eso casi siempre se estudia sin biopsia.'),
    img(`${R}higado-graso-ecografia-grados.webp`, 'diagnostico',
      'Cuatro ecografías del hígado puestas en fila, cada vez más blancas, con rótulos en inglés encima de cada una.',
      'Cuatro ecografías del hígado, de personas distintas, de menos a más grasa: sin grasa (en inglés, no steatosis), leve (mild), moderada (moderate) y grave (severe); «esteatosis» es la palabra técnica para la grasa dentro del hígado. En la primera, el hígado se ve oscuro y granulado, y debajo se distingue el riñón con un tono parecido. A medida que se acumula grasa, el hígado refleja más el ultrasonido: se ve más blanco y más uniforme, hasta que en la última casi no se distinguen sus bordes ni los vasos que lo recorren. Por eso en algunos informes aparece la expresión «hígado brillante». La ecografía detecta bien la grasa cuando ya hay bastante, pero se le escapan las cantidades pequeñas, depende del ojo de quien la mira y no mide la inflamación ni la cicatriz: para eso están los análisis y estudios como la elastografía.'),
  ],
};
export { img };

/**
 * Pies de imagen que Karla ya revisó: slug de la condición → fecha
 * (AAAA-MM-DD). El texto de cada guía tiene su revisión en
 * src/data/revisionClinica.js, pero estos pies se escribieron para los
 * ebooks: mientras una guía no figure aquí, su ebook sale como edición
 * preliminar y no se vende.
 */
export const PIES_REVISADOS = {};
