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
