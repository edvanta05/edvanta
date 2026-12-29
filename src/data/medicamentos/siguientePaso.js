/**
 * A dónde lleva una ficha de medicamento.
 *
 * Las 100 fichas traían el 96 % del tráfico de salud y no ofrecían nada:
 * ni una guía, ni un curso, ni el vademécum. Quien llegaba buscando
 * «risperidona para qué sirve» leía seis líneas y se iba.
 *
 * Cada ficha ofrece ahora dos caminos, y solo los que de verdad
 * corresponden a su clase: la guía para pacientes de su tema y la guía
 * profesional o la escuela de su área. Nada se enlaza «por si acaso»: una
 * clase sin guía propia lleva al vademécum, que sí cubre el medicamento.
 *
 * Solo se enlazan guías que están a la venta (las de `GUIAS_DEL_AULA`).
 * Una guía pendiente de revisión clínica no se ofrece.
 */

const ESCUELA_CLINICA = { titulo: 'Escuela de Salud y Farmacia Clínica', url: '/escuelas/salud-y-farmacia-clinica', que: 'Cursos de farmacología, atención farmacéutica y farmacovigilancia.' };
const ESCUELA_REGULATORIA = { titulo: 'Escuela de Asuntos Regulatorios', url: '/escuelas/asuntos-regulatorios', que: 'Registro sanitario, INVIMA y normativa colombiana.' };
const VADEMECUM = { titulo: 'Vademécum de Edvanta', url: '/vademecum', que: 'La ficha técnica de cada medicamento, para quien lo formula o lo dispensa.' };

const guia = (slug, titulo, que) => ({ titulo, url: `/ebooks/${slug}`, que });

/**
 * Temas, en orden: gana el primero cuya `clase` reconozca la ficha.
 * `prueba` se compara contra la clase y el nombre, en minúsculas y sin
 * tildes, así que basta con una palabra que distinga a la familia.
 */
const TEMAS = [
  {
    id: 'diabetes',
    prueba: /sulfonilurea|insulina|tiazolidinediona|alfa-glucosidasa|glp-1|biguanida|metformina/,
    pacientes: guia('diabetes-presion-alta-y-corazon', 'Diabetes, presión alta y corazón', 'Guía para pacientes: qué cambia en el día a día y qué vigilar.'),
    profesional: guia('farmacoterapia-de-la-diabetes-guia-profesional-vol-1', 'Farmacoterapia de la diabetes', 'Guía profesional: cinco volúmenes sobre el manejo farmacológico.'),
    escuela: ESCUELA_CLINICA,
  },
  {
    id: 'respiratorio',
    prueba: /corticoide inhalado|beta-2|anticolinergico|pde4|anti-ige|anti-il-|broncodilatador/,
    pacientes: guia('digestion-rinones-y-respiracion', 'Digestión, riñones y respiración', 'Guía para pacientes: cómo usar los inhaladores y qué vigilar.'),
    profesional: guia('farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-1', 'Farmacoterapia del asma y la EPOC', 'Guía profesional: cinco volúmenes, con el contexto colombiano.'),
    escuela: ESCUELA_CLINICA,
  },
  {
    id: 'cardiovascular',
    prueba: /betabloqueador|calcioantagonista|nitrato|diuretico|alfabloqueador|alfa-2 central|neprilisina|glucosido cardiaco|antiarritmico|corriente if|antiangular|vasodilatador/,
    pacientes: guia('diabetes-presion-alta-y-corazon', 'Diabetes, presión alta y corazón', 'Guía para pacientes: la presión, el pulso y las señales de alarma.'),
    profesional: guia('farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-1', 'Farmacoterapia de la hipertensión arterial', 'Guía profesional: cinco volúmenes sobre selección y seguimiento.'),
    escuela: ESCUELA_CLINICA,
  },
  {
    id: 'lipidos',
    prueba: /fibrato|sintesis de colesterol|estatina/,
    pacientes: guia('diabetes-presion-alta-y-corazon', 'Diabetes, presión alta y corazón', 'Guía para pacientes: qué mide un perfil de lípidos y qué hacer con él.'),
    profesional: null,
    escuela: ESCUELA_CLINICA,
  },
  {
    id: 'digestivo',
    prueba: /bomba de protones|antagonista h2|protector gastrico|prostaglandina|antiemetico|motilidad|antiespasmodico|antibiotico intestinal|acido biliar|aminosalicilato/,
    pacientes: guia('digestion-rinones-y-respiracion', 'Digestión, riñones y respiración', 'Guía para pacientes: molestias digestivas y cuándo consultar.'),
    profesional: guia('farmacologia-gastrointestinal-guia-profesional-vol-1', 'Farmacología gastrointestinal', 'Guía profesional: cinco volúmenes sobre el aparato digestivo.'),
    escuela: ESCUELA_CLINICA,
  },
  {
    id: 'salud-mental',
    prueba: /isrs|irsn|antipsicotico|antidepresivo|ansiolitico|anticonvulsivante/,
    pacientes: guia('dolor-huesos-piel-y-salud-mental', 'Dolor, huesos, piel y salud mental', 'Guía para pacientes: qué esperar del tratamiento y por qué no se suspende solo.'),
    profesional: null,
    escuela: ESCUELA_CLINICA,
  },
  {
    id: 'dolor',
    prueba: /aine|analgesico|antiinflamatorio|antiagregante|opioide/,
    pacientes: guia('dolor-huesos-piel-y-salud-mental', 'Dolor, huesos, piel y salud mental', 'Guía para pacientes: el dolor, el estómago y los riñones.'),
    profesional: null,
    escuela: ESCUELA_CLINICA,
  },
  {
    id: 'infecciones',
    prueba: /cefalosporina|carbapenemico|aminoglucosido|glucopeptido|oxazolidinona|macrolido|tetraciclina|polimixina|antifungico|equinocandina|antiviral|antibiotico/,
    pacientes: guia('fichas-de-medicamentos-para-pacientes', 'Fichas de medicamentos para pacientes', 'Guía para pacientes: cómo leer la caja, el prospecto y las alarmas.'),
    profesional: null,
    escuela: ESCUELA_CLINICA,
  },
  {
    id: 'tiroides',
    prueba: /tiroide|levotiroxina|metimazol/,
    pacientes: guia('guia-de-la-tiroides-para-pacientes', 'Guía de la tiroides para pacientes', 'Guía para pacientes: cómo se toma, qué la interfiere y qué controlar.'),
    profesional: null,
    escuela: ESCUELA_CLINICA,
  },
];

const limpio = (texto) => (texto || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export const temaDeFicha = (ficha) => {
  if (!ficha) return null;
  const texto = `${limpio(ficha.clase)} ${limpio(ficha.nombre)}`;
  return TEMAS.find((t) => t.prueba.test(texto)) || null;
};

/**
 * Hasta tres destinos para una ficha, de más a menos cercano a quien lee:
 * su guía para pacientes, la guía profesional de su área y, siempre, un
 * lugar donde seguir (el vademécum o la escuela).
 */
export function siguientePasoDeFicha(ficha) {
  const tema = temaDeFicha(ficha);
  const pasos = [];
  if (tema?.pacientes) pasos.push({ ...tema.pacientes, para: 'Si lo tomas tú o alguien que acompañas' });
  if (tema?.profesional) pasos.push({ ...tema.profesional, para: 'Si lo formulas o lo dispensas' });
  if (pasos.length < 2) pasos.push({ ...VADEMECUM, para: 'Si lo formulas o lo dispensas' });
  if (pasos.length < 3) pasos.push({ ...(tema?.escuela || ESCUELA_CLINICA), para: 'Si quieres formarte en el tema' });
  return pasos;
}

export { ESCUELA_CLINICA, ESCUELA_REGULATORIA, VADEMECUM };
