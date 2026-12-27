/** Íconos de las salas y del concurso. Al agregar un tema o una herramienta, dale aquí su ícono. */
import {
  BookMarked, BookOpenCheck, BookOpenText, CircleQuestionMark, ClipboardCheck, FlaskConical, Gavel, GraduationCap, Presentation, BriefcaseBusiness, Medal, ImagePlus, Landmark, MessagesSquare, Mic, Microscope, PenLine, Pill, Quote, Route, SearchCheck, Stethoscope, Table2, Workflow,
} from 'lucide-react';
import { cx } from '../comunidad/piezas';

/** Una ilustración de public/img/ilustraciones.svg (scripts/generar-ilustraciones.mjs). */
export const Dibujo = ({ id, className }) => <svg className={cx('dib', className)} viewBox="0 0 24 24" aria-hidden="true"><use href={`/img/ilustraciones.svg#${id}`} /></svg>;

/** Ilustración (texto), logo de marca (lista) o ícono de Lucide. Siempre decorativo: el texto va al lado. */
export function Ficha({ icono, tono = 'teal', className, children }) {
  const marca = Array.isArray(icono);
  const dibujo = typeof icono === 'string';
  const Icono = marca || dibujo ? null : icono;
  return (
    <span className={cx('fic', marca ? 'marca-x' : `t-${tono}`, className)} aria-hidden="true">
      {marca ? <svg viewBox="0 0 24 24" fill={icono[0]}><path d={icono[1]} /></svg> : dibujo ? <Dibujo id={icono} /> : <Icono />}{children}
    </span>
  );
}

export const TONOS = ['teal', 'lila', 'ambar', 'azul', 'coral', 'verde'];
export const tono = (i) => TONOS[i % TONOS.length];

/** Logos de Simple Icons (CC0). Cada marca es de su dueño. */
const MARCAS = {
  pubmed: ['#326599', 'M8.23 7.982l.006-1.005C7.846 1.417 5.096 0 5.096 0l.048 2.291C3.73 1.056 2.6 1.444 2.6 1.444l.118 15.307s4.218-1.796 5.428 5.505C10.238 13.535 21.401 24 21.401 24V9S10.52-.18 8.231 7.982zm9.79 9.941l-1.046-5.232-1.904 4.507h-.96l-1.72-4.301-1.046 5.04H9.321l2.093-9.39h.802l2.491 5.543 2.508-5.557h.869l2.075 9.39h-2.138z'],
  claude: ['#D97757', 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z'],
  googlegemini: ['#8E75B2', 'M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81'],
  mermaid: ['#FF3670', 'M23.99 2.115A12.223 12.223 0 0 0 12 10.149 12.223 12.223 0 0 0 .01 2.115a12.23 12.23 0 0 0 5.32 10.604 6.562 6.562 0 0 1 2.845 5.423v3.754h7.65v-3.754a6.561 6.561 0 0 1 2.844-5.423 12.223 12.223 0 0 0 5.32-10.604Z'],
  notebooklm: ['#000000', 'M11.999 3.201C5.372 3.201 0 8.528 0 15.101V20.8h2.212v-.568c0-2.666 2.178-4.827 4.866-4.827 2.688 0 4.866 2.16 4.866 4.827v.568h2.212v-.568c0-3.877-3.17-7.019-7.078-7.019A7.075 7.075 0 0 0 2.992 14.5a7.355 7.355 0 0 1 6.568-4.016c4.057 0 7.347 3.264 7.347 7.287V20.8h2.212V17.77c0-5.235-4.28-9.481-9.56-9.481a9.563 9.563 0 0 0-6.217 2.28A9.795 9.795 0 0 1 12 5.393c5.406 0 9.788 4.346 9.788 9.707V20.8H24V15.1c-.001-6.573-5.373-11.9-12.001-11.9Z'],
  orcid: ['#A6CE39', 'M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z'],
  osf: ['#2CB9F1', 'M12.088 0a2.984 2.984 0 0 0-2.986 2.984 2.984 2.984 0 0 0 .525 1.68 2.654 2.654 0 0 1 2.482-1.734c1.121 0 2.083.706 2.467 1.695a2.984 2.984 0 0 0 .496-1.64A2.984 2.984 0 0 0 12.088 0zM5.65 2.666A2.984 2.984 0 0 0 2.666 5.65 2.984 2.984 0 0 0 5.65 8.635 2.984 2.984 0 0 0 8.635 5.65 2.984 2.984 0 0 0 5.65 2.666zm12.7 0a2.984 2.984 0 0 0-2.985 2.984 2.984 2.984 0 0 0 2.985 2.985 2.984 2.984 0 0 0 2.986-2.985 2.984 2.984 0 0 0-2.986-2.984zm-6.24.764a2.147 2.147 0 0 0-2.147 2.146 2.147 2.147 0 0 0 2.146 2.147 2.147 2.147 0 0 0 2.147-2.147 2.147 2.147 0 0 0-2.147-2.146zM9.112 6.04a3.497 3.497 0 0 1-2.984 3.06 2.147 2.147 0 0 0 1.363.493A2.147 2.147 0 0 0 9.64 7.447a2.147 2.147 0 0 0-.526-1.406zm5.782.047a2.147 2.147 0 0 0-.489 1.36 2.147 2.147 0 0 0 2.147 2.146 2.147 2.147 0 0 0 1.355-.489 3.494 3.494 0 0 1-3.013-3.017zM2.985 9.016A2.984 2.984 0 0 0 0 12a2.984 2.984 0 0 0 2.984 2.984 2.984 2.984 0 0 0 1.659-.505A2.655 2.655 0 0 1 2.922 12c0-1.131.719-2.102 1.723-2.479a2.984 2.984 0 0 0-1.66-.505zm18.03 0a2.984 2.984 0 0 0-1.673.52 2.655 2.655 0 0 1 1.71 2.474c0 1.12-.705 2.082-1.695 2.467a2.984 2.984 0 0 0 1.659.507A2.984 2.984 0 0 0 24 12a2.984 2.984 0 0 0-2.984-2.984zm-15.447.838A2.147 2.147 0 0 0 3.422 12a2.147 2.147 0 0 0 2.146 2.146A2.147 2.147 0 0 0 7.715 12a2.147 2.147 0 0 0-2.147-2.146zm12.838.01a2.147 2.147 0 0 0-2.146 2.146 2.147 2.147 0 0 0 2.146 2.146 2.147 2.147 0 0 0 2.147-2.146 2.147 2.147 0 0 0-2.147-2.147zM7.492 14.376a2.147 2.147 0 0 0-1.398.518 3.496 3.496 0 0 1 3.015 3.037 2.147 2.147 0 0 0 .53-1.409 2.147 2.147 0 0 0-2.147-2.146zm9.06 0a2.147 2.147 0 0 0-2.146 2.146 2.147 2.147 0 0 0 .492 1.362 3.495 3.495 0 0 1 3.047-2.996 2.147 2.147 0 0 0-1.392-.512zm-10.902.988a2.984 2.984 0 0 0-2.984 2.985 2.984 2.984 0 0 0 2.984 2.986 2.984 2.984 0 0 0 2.985-2.986 2.984 2.984 0 0 0-2.985-2.985zm12.7 0a2.984 2.984 0 0 0-2.985 2.985 2.984 2.984 0 0 0 2.985 2.986 2.984 2.984 0 0 0 2.986-2.986 2.984 2.984 0 0 0-2.986-2.985zm-6.35.908a2.147 2.147 0 0 0-2.146 2.147A2.147 2.147 0 0 0 12 20.566a2.147 2.147 0 0 0 2.146-2.146A2.147 2.147 0 0 0 12 16.273zm2.268 3.504A2.65 2.65 0 0 1 12 21.067a2.65 2.65 0 0 1-2.188-1.16 2.734 2.635 0 0 0-.46 1.458A2.734 2.635 0 0 0 12.086 24a2.734 2.635 0 0 0 2.734-2.635 2.734 2.635 0 0 0-.552-1.588z'],
  zotero: ['#CC2936', 'M21.231 2.462 7.18 20.923h14.564V24H2.256v-2.462L16.308 3.076H2.975V0h18.256v2.462z'],
};

export const DE_HERRAMIENTA = {
  'PubMed': MARCAS.pubmed,
  'SciELO': 'book-open-bookmark',
  'Biblioteca Virtual en Salud': 'shelf-books-1',
  'Cochrane': 'data-file-graph',
  'Epistemonikos': 'layers-stacked',
  'Europe PMC': 'earth-pin-2',
  'DOAJ': 'lock-unlock-4',
  'DeCS': 'conversation-sync',
  'Elicit': 'office-file-xls',
  'Consensus': 'task-list-approve',
  'ResearchRabbit': 'business-rabbit-hat-1',
  'Connected Papers': 'network',
  'NotebookLM': MARCAS.notebooklm,
  'Claude': MARCAS.claude,
  'ChatGPT': 'messages-bubble-square-typing-1',
  'Gemini': MARCAS.googlegemini,
  'Zotero': MARCAS.zotero,
  'Ejemplos oficiales de Vancouver': 'notes-paper-text',
  'Recomendaciones del ICMJE': 'business-deal-handshake-1',
  'ORCID': MARCAS.orcid,
  'NIH BioArt': 'lab-flask-experiment',
  'Servier Medical Art': 'medical-specialty-knee-1',
  'Bioicons': 'science-molecule',
  'BioRender': 'color-palette-sample-1',
  'Mermaid': MARCAS.mermaid,
  'EQUATOR': 'checklist',
  'Rayyan': 'filter-1',
  'PROSPERO': 'certified-diploma',
  'OSF': MARCAS.osf,
  'Think. Check. Submit.': 'shield-check-1',
  'Resolución 8430 de 1993': 'office-file-stamp',
};

export const DE_GRUPO = { buscar: ['search-circle', 'teal'], 'ia-buscar': ['binocular', 'lila'], 'ia-escribir': ['idea-strategy', 'azul'], citar: ['content-ink-pen-write', 'coral'], imagenes: ['color-palette', 'ambar'], metodo: ['compass-1', 'verde'] };

export const DE_SALA_CLAVE = {
  antimicrobianos: 'drugs-sheet', 'asma-y-epoc': 'weather-cloud-wind-3', 'bpm-en-planta': 'style-three-pin-factory', 'control-de-calidad': 'lab-flask-experiment',
  'diabetes-caso-a-caso': 'blood-drop', 'dossiers-paso-a-paso': 'archive-books', 'escritura-cientifica': 'content-typing-machine-1', farmacovigilancia: 'megaphone',
  'hipertension-arterial': 'gauge-dashboard', 'insuficiencia-cardiaca': 'monitor-heart-beat', oncologia: 'transfusion-bag-hang', oratoria: 'presentation-microphone-1', 'requerimientos-invima': 'office-file-stamp',
};

export const DE_TEMA = {
  'antimicrobianos': { espectro: 'shapes', pkpd: 'analytics-graph-lines', resistencia: 'remove-shield', drogueria: 'farmers-market-kiosk-1', proa: 'hospital-building', casos: 'medical-notes' },
  'asma-y-epoc': { diferenciar: 'strategy-split', 'solo-salbutamol': 'alarm-bell-ring', tecnica: 'weather-cloud-wind-4', gina: 'task-list-approve', gold: 'analytics-bars-3d', seguimiento: 'calendar-edit-1' },
  'bpm-en-planta': { marco: 'building-2', contaminacion: 'locker-room-wash-hands', lote: 'notes-book', integridad: 'touch-id', esteriles: 'lab-tube', inspeccion: 'data-file-search' },
  'control-de-calidad': { muestreo: 'lab-tube', hplc: 'analytics-mountain', validacion: 'check-badge', impurezas: 'science-molecule', oos: 'monitor-warning', decision: 'strategy-split' },
  'diabetes-caso-a-caso': { diagnostico: 'lab-tube-experiment', metas: 'business-team-goal', metformina: 'drugs-sheet', 'corazon-rinon': 'monitor-heart-beat', insulina: 'blood-drops-positive', seguimiento: 'calendar-edit-1' },
  'dossiers-paso-a-paso': { ctd: 'maps', 'principio-activo': 'science-molecule-strucutre', especificaciones: 'design-tool-pencil-ruler', estabilidad: 'temperature-thermometer-high', bioexencion: 'ab-testing-monitors', versiones: 'synchronize-arrows-three' },
  'escritura-cientifica': { pregunta: 'question-help-message', buscar: 'book-search', disenos: 'hierarchy-5', vancouver: 'notes-paper-text', ia: 'computer-chip-core', etica: 'business-deal-handshake-1' },
  'farmacovigilancia': { sospecha: 'alarm-bell-ring', reporte: 'paper-write', causalidad: 'module-puzzle', subregistro: 'view-off', senales: 'satellite', comunicar: 'megaphone' },
  'hipertension-arterial': { medicion: 'gauge-dashboard', 'primera-linea': 'drugs-sheet', metas: 'business-team-goal', combinaciones: 'module-hands-puzzle', resistente: 'performance-increase', seguimiento: 'calendar-edit-1' },
  'insuficiencia-cardiaca': { clasificar: 'hierarchy-5', pilares: 'module-four', titular: 'analytics-bars-3d', potasio: 'fruit-banana', evitar: 'stop-sign', alta: 'house-4' },
  'oncologia': { familias: 'shapes', inmunoterapia: 'shield-check-1', 'manejo-seguro': 'chef-gear-gloves', soporte: 'single-neutral-actions-heart', validacion: 'task-list-approve', acceso: 'login-key' },
  'oratoria': { miedo: 'show-theater-masks', idea: 'idea-strategy', estructura: 'list-numbers', datos: 'presentation-board-graph', paciente: 'team-chat', comentarios: 'medical-specialty-hearing-1' },
  'requerimientos-invima': { autoridad: 'building-2', clasificacion: 'tags-1', lectura: 'scanner', expediente: 'archive-books', confianza: 'shield-globe', poscomercializacion: 'satellite' },
};

export const DE_PROMPT = { pregunta: CircleQuestionMark, busqueda: SearchCheck, lectura: BookOpenCheck, tabla: Table2, redaccion: PenLine, jurado: Gavel, citas: Quote, imagen: ImagePlus, diagrama: Workflow };
export const DE_REGLA = ['book-search', 'lock-shield', 'allowances-no-photos', 'content-pen-write-2'];
export const DE_PESTANA = { ruta: Route, articulos: BookOpenText, investigar: Microscope, conversacion: MessagesSquare };
export const DE_AREA = { 'farmacia-clinica': Stethoscope, calidad: FlaskConical, regulatorio: Landmark, 'habilidades-blandas': Mic };
export const TONO_DE_AREA = { 'farmacia-clinica': 'teal', calidad: 'lila', regulatorio: 'azul', 'habilidades-blandas': 'coral' };
export const DE_RUBRICA = { pregunta: 'question-help-message', metodo: 'book-search', evidencia: 'strategy-split', aplicacion: 'drugs-sheet', redaccion: 'notes-paper-text' };

/** El tipo de estudio se reconoce por su nombre; gana la primera regla. */
const DISENOS = [
  [/alcance/i, 'binocular'],
  [/metaan|cohorte/i, 'data-file-graph'],
  [/sistem/i, 'layers-stacked'],
  [/revisiones/i, 'shelf-books-1'],
  [/encuesta|poblacional/i, 'task-list-text-1'],
  [/documento|cartas|inspecc|objecion|solicitud/i, 'data-file-search'],
  [/instrumento|metodol/i, 'design-tool-pencil-ruler'],
  [/compara/i, 'ab-testing-monitors'],
  [/gu[ií]a de/i, 'book-star'],
  [/citas/i, 'notes-paper-text'],
  [/cualitativo/i, 'team-chat'],
  [/estudio|comunidades/i, 'multiple-users-1'],
];
export const deDiseno = (nombre) => DISENOS.find(([r]) => r.test(nombre))?.[1] || 'book-open-bookmark';

const ENLACES = [[/^curso/i, GraduationCap], [/^clase/i, Presentation], [/^carrera/i, BriefcaseBusiness], [/^competencia/i, Medal], [/^caso/i, Stethoscope], [/^examen/i, ClipboardCheck], [/^(ficha|vadem)/i, Pill], [/^(guía|kit)/i, BookMarked]];
export const deEnlace = (texto) => ENLACES.find(([r]) => r.test(texto))?.[1] || BookOpenText;

/** El color de la portada de cada sala. */
const COLOR_DE_SALA = {
  antimicrobianos: '#a5dcd5', 'asma-y-epoc': '#c3d8fb', 'bpm-en-planta': '#ffd98a', 'control-de-calidad': '#d2c8fa', 'diabetes-caso-a-caso': '#fbc5ca',
  'dossiers-paso-a-paso': '#ffd98a', 'escritura-cientifica': '#d2c8fa', farmacovigilancia: '#ffc9a3', 'hipertension-arterial': '#c3d8fb',
  'insuficiencia-cardiaca': '#fbc5ca', oncologia: '#d2c8fa', oratoria: '#ffc9a3', 'requerimientos-invima': '#a5dcd5',
};
const COLOR_DE_AREA = { 'farmacia-clinica': '#a5dcd5', calidad: '#d2c8fa', regulatorio: '#c3d8fb', 'habilidades-blandas': '#ffc9a3' };
export const colorDeSala = (s) => COLOR_DE_SALA[s.clave] || COLOR_DE_AREA[s.area] || '#d2c8fa';
export const dibujoDeSala = (s) => DE_SALA_CLAVE[s.clave] || { 'farmacia-clinica': 'medical-notes', calidad: 'lab-flask-experiment', regulatorio: 'building-2', 'habilidades-blandas': 'presentation-microphone-1' }[s.area] || 'team-chat';
