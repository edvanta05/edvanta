/**
 * El audio grabado de una carpeta de contenido/experiencias
 * (generar-audio-clases.mjs, generar-podcast-clase.mjs). Solo se publica si
 * dice lo mismo que la clase: si el texto cambió, la clase sale sin
 * «Escuchar».
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { leerExperiencia } from '../../api/lib/experiencia.js';
import { guionDeClase, huellaDeGuion } from '../generar-audio-clases.mjs';
import { huellaDeLectura, huellaDePodcast } from '../generar-podcast-clase.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

/** Devuelve (titulo, experiencia) => experiencia con su audio, si sigue vigente. */
export async function audioDe(clave) {
  const archivoAudio = path.join(raiz, 'contenido', 'experiencias', clave, 'audio.json');
  const AUDIO = existsSync(archivoAudio) ? JSON.parse(readFileSync(archivoAudio, 'utf8')) : {};
  const archivoPodcast = path.join(raiz, 'contenido', 'voz', 'podcast', `${clave}.mjs`);
  const { PODCAST = {}, VOCES } = existsSync(archivoPodcast) ? await import(pathToFileURL(archivoPodcast).href) : {};
  // El podcast vale si se grabó con el guion actual y el guion se revisó con este texto.
  const corresponde = (a, titulo, d) => {
    if (a.tipo !== 'podcast') return a.huella === huellaDeGuion(guionDeClase(titulo, d));
    const p = PODCAST[titulo];
    return Boolean(p) && a.huella === huellaDePodcast(p, VOCES) && p.lectura === huellaDeLectura(titulo, d);
  };
  return (titulo, exp) => {
    const a = AUDIO[titulo];
    if (!a) return exp;
    const vigente = corresponde(a, titulo, leerExperiencia(exp)) && existsSync(path.join(raiz, 'public', a.url));
    if (!vigente) { console.warn(`  Aviso: el audio de «${titulo}» no corresponde al texto actual; sale sin audio.`); return exp; }
    return { ...exp, audio: { url: a.url, segundos: a.segundos, voz: a.voz, marcas: a.marcas, ...(a.textos ? { textos: a.textos } : {}) } };
  };
}
