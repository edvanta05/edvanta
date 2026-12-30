// Solo direcciones públicas y títulos. Nunca incluye datos del estudiante.
export const temas = {
  "sistema": "introduccion-al-curso-la-calidad-como-sistema",
  "medicamentos": "vademecum|monografia",
  "asma": "asma\\b|epoc",
  "diabetes": "diabetes|diabetico",
  "hta": "hipertension-arterial",
  "corazon": "cardiovascular|insuficiencia-cardiaca",
  "alimentacion": "recetas|nutrifst|alimentacion",
  "tiroides": "tiroid|hashimoto",
  "magistral": "magistral",
  "auditoria": "auditoria",
  "bpm": "bpm\\b|buenas-practicas-de-manufactura",
  "riesgo": "gestion-de-riesgo",
  "calidad": "calidad|iso-9001",
  "seguridad": "farmacovigilancia|seguridad-del-medicamento",
  "marketing": "marketing|mercadeo",
  "normas": "regulatori|regulacion|legislacion",
  "infecciones": "control-de-infecciones",
  "hospital": "hospitalaria",
  "atencion": "atencion-farmaceutica",
  "clinica": "farmacia-clinica|atenfarmaclinic",
  "ciencia": "investigacion-y-desarrollo",
  "empleo": "empleabilidad|hoja-de-vida|linkedin|vacantes",
  "farmacologia": "farmacologia|farmacocinetica",
  "farmacia": "servicios?-farmaceuticos?",
  "comunidad": "comunidad|grupos-de-apoyo",
  "pacientes": "pacientes|vida-360|contigo",
  "guias": "guia|ebook|libros?",
  "blog": "blog|articulos?",
  "aula": "aula",
  "cursos": "curso|academia",
  "certificado": "certificado|certificacion"
};
const reglas = Object.entries(temas).map(([tema, patron]) => [tema, new RegExp(patron)]);
export function miniatura(ruta = '', titulo = '') {
  const path = String(ruta).replace(/^https?:\/\/[^/]+/, '').split(/[?#]/)[0];
  const texto = (path + ' ' + titulo).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const tema = !path || path === '/' ? 'inicio' : reglas.find(([, re]) => re.test(texto))?.[0] || 'inicio';
  return 'https://edvanta.co/img/social/' + tema + '-v1.jpg';
}
