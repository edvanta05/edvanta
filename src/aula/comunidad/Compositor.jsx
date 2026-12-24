/**
 * Crear una publicación: texto (con fondo si es corto), fotos o un PDF,
 * pregunta, caso, recurso o encuesta.
 *
 * Las fotos se vuelven a codificar en el navegador antes de subirlas:
 * pesan menos y pierden los metadatos (la ubicación del GPS, el modelo
 * del celular) que no tienen por qué viajar a la comunidad.
 */
import { useEffect, useRef, useState } from 'react';
import {
  BarChart3, CircleHelp, ClipboardList, FileText, ImagePlus, Link2, Palette, Plus, Sparkles, Type, X,
} from 'lucide-react';
import { cancelUpload, get, post, uploadFile } from '../api';
import { fmtBytes } from '../labels';
import { useAulaSession } from '../session';
import { useToast } from '../ui/Toast';
import { Avatar, cx, Falla, inicialesDe, Opciones, useAccion } from './piezas';
import { AREAS_MURO, FONDOS, MAX_FONDO } from './red';

const TIPOS = [
  ['publicacion', 'Publicación', Type, '¿Qué quieres compartir con tus colegas?'],
  ['pregunta', 'Pregunta', CircleHelp, '¿Qué estás estudiando o resolviendo hoy?'],
  ['caso', 'Caso', ClipboardList, 'Cuenta el caso sin nombres, documentos ni datos que identifiquen a la persona.'],
  ['recurso', 'Recurso', Link2, '¿Qué te sirvió y para qué?'],
  ['encuesta', 'Encuesta', BarChart3, '¿Qué quieres preguntarles a tus colegas?'],
];
const CON_ADJUNTOS = ['publicacion', 'pregunta', 'caso', 'recurso'];
const MAX_FOTOS = 6;
const MAX_MB = 25;
const FOTOS = ['image/jpeg', 'image/png', 'image/webp'];
const LADO_MAX = 2048;

/** Reduce y limpia una foto. Si el navegador no puede, sube la original. */
export async function prepararFoto(file) {
  if (typeof createImageBitmap === 'undefined' || typeof document === 'undefined') return file;
  // Un PNG pequeño se deja: suele ser una captura o un esquema con transparencia.
  if (file.type === 'image/png' && file.size < 1.5 * 1024 * 1024) return file;
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const escala = Math.min(1, LADO_MAX / Math.max(bmp.width, bmp.height));
    const lienzo = document.createElement('canvas');
    lienzo.width = Math.round(bmp.width * escala);
    lienzo.height = Math.round(bmp.height * escala);
    lienzo.getContext('2d').drawImage(bmp, 0, 0, lienzo.width, lienzo.height);
    bmp.close?.();
    const blob = await new Promise((r) => { lienzo.toBlob(r, 'image/jpeg', 0.85); });
    if (!blob || blob.size >= file.size * 1.05) return file;
    const nombre = file.name.replace(/\.[^.]+$/, '') || 'foto';
    return new File([blob], `${nombre}.jpg`, { type: 'image/jpeg' });
  } catch {
    return file;
  }
}

function Adjunto({ a, alQuitar, alDescribir }) {
  return (
    <li className={cx('rs-adj', a.clase === 'pdf' && 'pdf')}>
      {a.clase === 'imagen'
        ? <img src={a.vista} alt="" />
        : <span className="rs-pdfi"><FileText className="i" aria-hidden="true" /><b>{a.nombre}</b><small>{fmtBytes(a.tamano)}</small></span>}
      {a.estado === 'subiendo' && <span className="rs-prog" role="progressbar" aria-label={`Subiendo ${a.nombre}`} aria-valuenow={Math.round(a.avance * 100)} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${Math.round(a.avance * 100)}%` }} /></span>}
      {a.estado === 'error' && <span className="rs-err" role="alert">{a.error}</span>}
      <button type="button" className="rs-x" aria-label={`Quitar ${a.nombre}`} onClick={() => alQuitar(a)}><X className="i" aria-hidden="true" /></button>
      {a.clase === 'imagen' && a.estado === 'listo' && (
        <input className="rs-alt" aria-label={`Describe la foto ${a.nombre} para quien no la ve`} placeholder="Describe la foto (opcional)" maxLength={300} value={a.alt} onChange={(e) => alDescribir(a, e.target.value)} />
      )}
    </li>
  );
}

export default function Compositor({ alPublicar, areaInicial = '', idea = '', abrirCon = null }) {
  const { user } = useAulaSession();
  const toast = useToast();
  const [abierto, setAbierto] = useState(false);
  const [tipo, setTipo] = useState('publicacion');
  const [texto, setTexto] = useState('');
  const [area, setArea] = useState(areaInicial || 'general');
  const [fondo, setFondo] = useState(null);
  const [verFondos, setVerFondos] = useState(false);
  const [enlace, setEnlace] = useState('');
  const [curso, setCurso] = useState('');
  const [cursos, setCursos] = useState(null);
  const [opciones, setOpciones] = useState(['', '']);
  const [adjuntos, setAdjuntos] = useState([]);
  const { ocupado, error, setError, correr } = useAccion();
  const fotos = useRef(null);
  const pdf = useRef(null);
  const caja = useRef(null);

  useEffect(() => { if (areaInicial) setArea(areaInicial); }, [areaInicial]);
  useEffect(() => {
    if (!abrirCon) return;
    setAbierto(true);
    if (abrirCon.tipo) setTipo(abrirCon.tipo);
    if (abrirCon.texto) setTexto(abrirCon.texto);
    requestAnimationFrame(() => caja.current?.focus());
  }, [abrirCon]);
  // Los cursos solo hacen falta para enlazar uno.
  useEffect(() => {
    if (tipo !== 'recurso' || cursos) return;
    get('/me/courses').then((c) => setCursos(c.filter((x) => x.kind === 'edvanta'))).catch(() => setCursos([]));
  }, [tipo, cursos]);
  // Liberar las vistas previas al salir.
  useEffect(() => () => adjuntos.forEach((a) => a.vista && URL.revokeObjectURL(a.vista)), []); // eslint-disable-line react-hooks/exhaustive-deps

  const conFoto = adjuntos.some((a) => a.clase === 'imagen');
  const conPdf = adjuntos.some((a) => a.clase === 'pdf');
  const subiendo = adjuntos.some((a) => a.estado === 'subiendo');
  const puedeFondo = tipo === 'publicacion' && !adjuntos.length && texto.length <= MAX_FONDO;
  const fondoActivo = puedeFondo ? fondo : null;
  const cambiar = (id, cambios) => setAdjuntos((l) => l.map((a) => (a.local === id ? { ...a, ...cambios } : a)));

  const abrir = (que) => {
    setAbierto(true); setError('');
    if (que === 'foto') { if (!CON_ADJUNTOS.includes(tipo)) setTipo('publicacion'); requestAnimationFrame(() => fotos.current?.click()); return; }
    if (que === 'pdf') { if (!CON_ADJUNTOS.includes(tipo)) setTipo('publicacion'); requestAnimationFrame(() => pdf.current?.click()); return; }
    if (que) setTipo(que);
    requestAnimationFrame(() => caja.current?.focus());
  };

  const subir = async (lista, clase) => {
    setError('');
    if (clase === 'pdf' && (adjuntos.length || lista.length > 1)) { setError('Un documento PDF va solo: quita las fotos o publica el PDF aparte.'); return; }
    if (clase === 'imagen' && conPdf) { setError('Ya agregaste un PDF. Las fotos van en otra publicación.'); return; }
    if (clase === 'imagen' && adjuntos.length + lista.length > MAX_FOTOS) { setError(`Puedes agregar hasta ${MAX_FOTOS} fotos por publicación.`); return; }
    setFondo(null);
    for (const original of lista) {
      if (clase === 'imagen' && !FOTOS.includes(original.type)) { setError('Las fotos deben ser JPG, PNG o WEBP.'); continue; }
      if (clase === 'pdf' && original.type !== 'application/pdf' && !/\.pdf$/i.test(original.name)) { setError('El documento debe ser un PDF.'); continue; }
      const local = `${Date.now()}-${Math.random()}`;
      const file = clase === 'imagen' ? await prepararFoto(original) : original;
      if (file.size > MAX_MB * 1024 * 1024) { setError(`${original.name} pesa ${fmtBytes(file.size)}; el máximo es ${MAX_MB} MB.`); continue; }
      setAdjuntos((l) => [...l, {
        local, clase, nombre: original.name, tamano: file.size, estado: 'subiendo', avance: 0, alt: '',
        vista: clase === 'imagen' ? URL.createObjectURL(file) : null,
      }]);
      uploadFile(file, {
        purpose: 'muro',
        onStart: (u) => cambiar(local, { uploadId: u.id }),
        onProgress: (avance) => cambiar(local, { avance }),
      }).then((u) => cambiar(local, { estado: 'listo', fileId: u.id, avance: 1 }))
        .catch((e) => cambiar(local, { estado: 'error', error: e.message }));
    }
  };

  const quitar = (a) => {
    if (a.estado === 'subiendo' && a.uploadId) cancelUpload(a.uploadId);
    if (a.vista) URL.revokeObjectURL(a.vista);
    setAdjuntos((l) => l.filter((x) => x.local !== a.local));
  };

  const limpiar = () => {
    adjuntos.forEach((a) => a.vista && URL.revokeObjectURL(a.vista));
    setTexto(''); setEnlace(''); setCurso(''); setOpciones(['', '']); setAdjuntos([]); setFondo(null);
    setVerFondos(false); setTipo('publicacion'); setAbierto(false);
  };

  const publicar = (e) => {
    e.preventDefault();
    const listos = adjuntos.filter((a) => a.estado === 'listo');
    if (subiendo) { setError('Espera a que terminen de subir los archivos.'); return; }
    if (adjuntos.some((a) => a.estado === 'error')) { setError('Quita los archivos que no se pudieron subir.'); return; }
    if (texto.trim().length < 3 && !listos.length) { setError('Escribe algo o agrega una foto o un PDF.'); return; }
    if ((tipo === 'pregunta' || tipo === 'caso') && area === 'general') { setError('Elige el área: así la ven las personas que pueden responder.'); return; }
    const limpias = opciones.map((o) => o.trim()).filter(Boolean);
    if (tipo === 'encuesta' && limpias.length < 2) { setError('Una encuesta necesita al menos dos opciones.'); return; }
    correr(async () => {
      const nueva = await post('/muro', {
        tipo, area, cuerpo: texto.trim(),
        ...(fondoActivo ? { fondo: fondoActivo } : {}),
        ...(listos.length ? { adjuntos: listos.map((a) => ({ fileId: a.fileId, alt: a.alt.trim() || undefined })) } : {}),
        ...(tipo === 'recurso' && enlace.trim() ? { enlace: enlace.trim() } : {}),
        ...(tipo === 'recurso' && curso ? { courseId: Number(curso) } : {}),
        ...(tipo === 'encuesta' ? { opciones: limpias } : {}),
      });
      limpiar();
      toast.success('Publicado. Te avisamos cuando tus colegas reaccionen.');
      alPublicar(nueva);
    });
  };

  const placeholder = tipo === 'publicacion' && idea ? idea : TIPOS.find(([c]) => c === tipo)[3];

  if (!abierto) {
    return (
      <section className="cd rs-comp cerrado" aria-label="Crear una publicación">
        <div className="rs-fila">
          <Avatar iniciales={inicialesDe(user)} foto={user.fotoId} tam={48} />
          <button type="button" className="rs-abrir" onClick={() => abrir(null)}>¿Qué quieres compartir, {user?.firstName}?</button>
        </div>
        <div className="rs-rapidas">
          <button type="button" onClick={() => abrir('foto')}><ImagePlus className="i" aria-hidden="true" />Foto</button>
          <button type="button" onClick={() => abrir('pdf')}><FileText className="i" aria-hidden="true" />Documento PDF</button>
          <button type="button" onClick={() => abrir('pregunta')}><CircleHelp className="i" aria-hidden="true" />Pregunta</button>
          <button type="button" onClick={() => abrir('encuesta')}><BarChart3 className="i" aria-hidden="true" />Encuesta</button>
        </div>
        <input ref={fotos} hidden type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => { subir([...e.target.files], 'imagen'); e.target.value = ''; }} />
        <input ref={pdf} hidden type="file" accept="application/pdf,.pdf" onChange={(e) => { subir([...e.target.files], 'pdf'); e.target.value = ''; }} />
      </section>
    );
  }

  return (
    <form className="cd rs-comp" onSubmit={publicar} aria-label="Crear una publicación">
      <div className="rs-tipos" role="group" aria-label="Tipo de publicación">
        {TIPOS.map(([clave, nombre, Icono]) => (
          <button key={clave} type="button" className={cx(tipo === clave && 'on')} aria-pressed={tipo === clave}
            onClick={() => { setTipo(clave); setError(''); if (!CON_ADJUNTOS.includes(clave) && adjuntos.length) setError('Las encuestas no llevan fotos ni documentos: quítalos para continuar.'); }}>
            <Icono className="i" aria-hidden="true" />{nombre}
          </button>
        ))}
      </div>
      <div className="rs-fila">
        <Avatar iniciales={inicialesDe(user)} foto={user.fotoId} tam={48} />
        <div className={cx('rs-texto', fondoActivo && `fondo ${fondoActivo}`)}>
          <textarea
            ref={caja} rows={fondoActivo ? 3 : 4} aria-label="Escribe tu publicación" placeholder={placeholder}
            maxLength={tipo === 'publicacion' ? 3000 : 2000} value={texto}
            onChange={(e) => { setTexto(e.target.value); if (error) setError(''); }}
          />
        </div>
      </div>
      {tipo === 'caso' && <p className="rs-nota">Sin nombres, documentos, fotos de pacientes ni datos que permitan reconocer a alguien.</p>}

      {adjuntos.length > 0 && (
        <ul className={cx('rs-adjs', conPdf && 'uno')} aria-label="Archivos adjuntos">
          {adjuntos.map((a) => <Adjunto key={a.local} a={a} alQuitar={quitar} alDescribir={(x, alt) => cambiar(x.local, { alt })} />)}
        </ul>
      )}

      {tipo === 'recurso' && (
        <div className="extra">
          <div className="fld corto"><Link2 className="i" aria-hidden="true" /><input type="url" aria-label="Enlace del recurso" placeholder="https:// (opcional si adjuntas un PDF)" value={enlace} onChange={(e) => setEnlace(e.target.value)} /></div>
          {cursos?.length > 0 && (
            <label>Enlazar uno de mis cursos
              <select className="pji" value={curso} onChange={(e) => setCurso(e.target.value)}><option value="">Ninguno</option>{cursos.map((c) => <option key={c.courseId} value={c.courseId}>{c.title}</option>)}</select>
            </label>
          )}
        </div>
      )}
      {tipo === 'encuesta' && (
        <div className="extra">
          {opciones.map((o, i) => (
            <div key={i} className="fld corto"><input aria-label={`Opción ${i + 1}`} placeholder={`Opción ${i + 1}`} maxLength={80} value={o} onChange={(e) => setOpciones(opciones.map((x, j) => (j === i ? e.target.value : x)))} />
              {opciones.length > 2 && <button type="button" className="clr" aria-label={`Quitar la opción ${i + 1}`} onClick={() => setOpciones(opciones.filter((_, j) => j !== i))}><X className="i" aria-hidden="true" /></button>}
            </div>
          ))}
          {opciones.length < 5 && <button type="button" className="lkb" onClick={() => setOpciones([...opciones, ''])}><Plus className="i" aria-hidden="true" />Agregar opción</button>}
        </div>
      )}

      {verFondos && puedeFondo && (
        <div className="rs-fondos" role="group" aria-label="Fondo de color">
          <button type="button" className={cx('sin', !fondo && 'on')} aria-pressed={!fondo} onClick={() => setFondo(null)}>Sin fondo</button>
          {FONDOS.map((f) => <button key={f.clave} type="button" className={cx(f.clave, fondo === f.clave && 'on')} aria-pressed={fondo === f.clave} aria-label={`Fondo ${f.nombre}`} onClick={() => setFondo(f.clave)} />)}
        </div>
      )}

      <div className="extra rs-area"><Opciones etiqueta="Área de la publicación" items={AREAS_MURO} valor={area} alCambiar={(a) => { setArea(a); setError(''); }} /></div>

      <div className="rs-barra">
        <div className="rs-herr">
          {CON_ADJUNTOS.includes(tipo) && (
            <>
              <button type="button" onClick={() => fotos.current?.click()} disabled={conPdf || adjuntos.length >= MAX_FOTOS} aria-label="Agregar fotos" title="Fotos"><ImagePlus className="i" aria-hidden="true" /></button>
              <button type="button" onClick={() => pdf.current?.click()} disabled={adjuntos.length > 0} aria-label="Agregar un documento PDF" title="Documento PDF"><FileText className="i" aria-hidden="true" /></button>
            </>
          )}
          {tipo === 'publicacion' && <button type="button" className={cx(verFondos && 'on')} onClick={() => setVerFondos((v) => !v)} disabled={!puedeFondo} aria-pressed={verFondos} aria-label="Fondo de color" title={puedeFondo ? 'Fondo de color' : `Para textos de hasta ${MAX_FONDO} caracteres sin adjuntos`}><Palette className="i" aria-hidden="true" /></button>}
          {idea && tipo === 'publicacion' && !texto && <button type="button" className="rs-idea" onClick={() => { setTexto(`${idea}\n\n`); caja.current?.focus(); }}><Sparkles className="i" aria-hidden="true" />Usar la idea de la semana</button>}
          <small className="rs-cuenta" aria-live="polite">{texto.length > 2500 ? `${texto.length} / ${tipo === 'publicacion' ? 3000 : 2000}` : ''}</small>
        </div>
        <div className="rs-acc">
          <button type="button" className="btn o" onClick={limpiar} disabled={ocupado}>Cancelar</button>
          <button className="btn g" disabled={ocupado || subiendo}>{ocupado ? 'Publicando…' : subiendo ? 'Subiendo…' : 'Publicar'}</button>
        </div>
      </div>
      <Falla>{error}</Falla>
      <input ref={fotos} hidden type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => { subir([...e.target.files], 'imagen'); e.target.value = ''; }} />
      <input ref={pdf} hidden type="file" accept="application/pdf,.pdf" onChange={(e) => { subir([...e.target.files], 'pdf'); e.target.value = ''; }} />
    </form>
  );
}
