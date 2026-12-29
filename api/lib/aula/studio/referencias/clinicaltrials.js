/** ClinicalTrials.gov, API v2. */
import { ficha, leerNct, o, plano, sinPunto } from './normalizar.js';
import { pedirJson } from './red.js';

const NOMBRE = 'ClinicalTrials.gov';
const BASE = 'https://clinicaltrials.gov/api/v2/studies';
const CAMPOS = 'NCTId,BriefTitle,OfficialTitle,OverallStatus,StudyFirstPostDate,LeadSponsorName,BriefSummary,WhyStopped';
const ESTADOS = { COMPLETED: 'Terminado', RECRUITING: 'Reclutando', NOT_YET_RECRUITING: 'Aún no recluta', ACTIVE_NOT_RECRUITING: 'Activo, sin reclutar', TERMINATED: 'Terminado antes de tiempo', WITHDRAWN: 'Retirado antes de empezar', SUSPENDED: 'Suspendido', UNKNOWN: 'Estado desconocido', ENROLLING_BY_INVITATION: 'Por invitación' };

export function deEstudio(e) {
  const p = e?.protocolSection; const nct = p?.identificationModule?.nctId;
  if (!nct) return null;
  const estado = p.statusModule?.overallStatus;
  const patrocinador = plano(p.sponsorCollaboratorsModule?.leadSponsor?.name, 200);
  return ficha({
    tipo: 'ensayo', titulo: sinPunto(p.identificationModule.briefTitle || p.identificationModule.officialTitle),
    autores: patrocinador ? [{ grupo: patrocinador }] : [], fecha_publicacion: o(p.statusModule?.studyFirstPostDateStruct?.date),
    organismo: 'ClinicalTrials.gov', nct, url: `https://clinicaltrials.gov/study/${nct}`, resumen: o(plano(p.descriptionModule?.briefSummary, 6000)),
    avisos: ['TERMINATED', 'WITHDRAWN', 'SUSPENDED', 'UNKNOWN'].includes(estado) ? [`Estado del ensayo: ${ESTADOS[estado]}.`] : [],
    estadoDelEnsayo: ESTADOS[estado] || null,
  });
}
export async function buscar(q, { limite = 10, ...opts } = {}) {
  const r = await pedirJson(NOMBRE, `${BASE}?${new URLSearchParams({ 'query.term': q, pageSize: String(limite), fields: CAMPOS })}`, opts);
  return (r?.studies || []).map(deEstudio).filter(Boolean);
}
export async function traer(id, opts) {
  const nct = leerNct(id);
  return nct ? deEstudio(await pedirJson(NOMBRE, `${BASE}/${nct}?fields=${CAMPOS}`, opts)) : null;
}
