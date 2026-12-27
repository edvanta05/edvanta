/**
 * Cambiar o quitar la foto de perfil y la de portada: se elige la imagen,
 * se recorta en el navegador, se sube y queda en el perfil.
 *
 * La portada se elige en «Elige tu portada»: una de las seis portadas de la
 * red (src/data/edvanta/portadasDeLaRed.js) o «Subir la mía».
 */
import { useRef, useState } from 'react';
import { Camera, Check, Trash2 } from 'lucide-react';
import { fileUrl, uploadFile } from '../api';
import { PORTADAS_DE_LA_RED, imagenesDePortada } from '../../data/edvanta/portadasDeLaRed';
import { fotoDePortada, tienePortada } from './portadaDelPerfil';
import { Avatar, useAccion } from '../comunidad/piezas';
import { Modal } from '../ui/Dialog';
import { useToast } from '../ui/Toast';
import { Recortar } from './Recortar';

const TIPOS = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_MB = 25;
const SUYA = 'suya';

/** «Elige tu portada»: las seis de la red, la foto que ya subió y «Subir la mía». */
function ElegirPortada({ perfil, sugerida, alCerrar, alSubir, alGuardar }) {
  const toast = useToast();
  const guardar = useAccion();
  const quitar = useAccion();
  const inicial = sugerida || (perfil.portadaId ? SUYA : perfil.portadaLista) || PORTADAS_DE_LA_RED[0].clave;
  const [elegida, setElegida] = useState(inicial);
  const actual = perfil.portadaId ? SUYA : perfil.portadaLista;
  const vista = elegida === SUYA ? fileUrl(perfil.portadaId) : imagenesDePortada(elegida)?.ancha;
  const nombre = PORTADAS_DE_LA_RED.find((p) => p.clave === elegida)?.nombre;

  const listo = () => guardar.correr(async () => {
    if (elegida !== actual) await alGuardar({ portadaLista: elegida });
    toast.success(`Tu portada ahora es ${nombre}.`);
    alCerrar();
  });
  const sacar = () => quitar.correr(async () => {
    await alGuardar(perfil.portadaId ? { portadaId: null, portadaLista: null } : { portadaLista: null });
    toast.success('Quitaste tu portada.');
    alCerrar();
  });

  return (
    <Modal
      open onClose={alCerrar} size="lg" title="Elige tu portada"
      description={perfil.visible ? 'La ven tus colegas en tu perfil, en Colegas y en el muro.' : 'Tu perfil está oculto: por ahora solo la ves tú.'}
      footer={(
        <>
          {tienePortada(perfil) && (
            <button type="button" className="rs-btn pf-quitar" onClick={sacar} disabled={quitar.ocupado || guardar.ocupado}>
              <Trash2 className="i" aria-hidden="true" />{quitar.ocupado ? 'Quitando…' : 'Quitar portada'}
            </button>
          )}
          <button type="button" className="rs-btn" onClick={alCerrar}>Cancelar</button>
          <button type="button" className="rs-btn g" onClick={elegida === SUYA ? alCerrar : listo} disabled={guardar.ocupado} data-autofocus>
            {guardar.ocupado ? 'Guardando…' : 'Usar esta portada'}
          </button>
        </>
      )}
    >
      <div className="pf-elige">
        <img className="pf-ver-p" src={vista} alt={elegida === SUYA ? 'Tu foto de portada' : `Vista previa: ${nombre}`} width="1600" height="400" />
        {sugerida && <p className="pf-elige-n">Es la que elegiste en edvanta.co/red. Puedes cambiarla.</p>}
        <div className="pf-elige-g" role="radiogroup" aria-label="Portadas">
          {PORTADAS_DE_LA_RED.map((p) => (
            <button key={p.clave} type="button" role="radio" aria-checked={elegida === p.clave} onClick={() => setElegida(p.clave)}>
              <img src={imagenesDePortada(p.clave).mosaico} alt="" width="360" height="132" loading="lazy" />
              <span>{p.nombre}{elegida === p.clave && <Check className="i" aria-hidden="true" />}</span>
            </button>
          ))}
          {perfil.portadaId && (
            <button type="button" role="radio" aria-checked={elegida === SUYA} onClick={() => setElegida(SUYA)}>
              <img src={fotoDePortada(perfil.portadaId)} alt="" width="360" height="132" loading="lazy" />
              <span>Tu foto{elegida === SUYA && <Check className="i" aria-hidden="true" />}</span>
            </button>
          )}
          <button type="button" className="pf-elige-sub" onClick={alSubir}>
            <Camera className="i" aria-hidden="true" />
            <span>{perfil.portadaId ? 'Subir otra' : 'Subir la mía'}<small>1584 × 396 px</small></span>
          </button>
        </div>
        {(guardar.error || quitar.error) && <p className="rs-errm" role="alert">{guardar.error || quitar.error}</p>}
      </div>
    </Modal>
  );
}

export function useFotos({ perfil, iniciales, alGuardar }) {
  const toast = useToast();
  const entrada = useRef(null);
  const [forma, setForma] = useState('foto');
  const [opciones, setOpciones] = useState(null);
  const [archivo, setArchivo] = useState(null);
  const [portada, setPortada] = useState(null);
  const quitar = useAccion();

  const elegir = (cual) => { setForma(cual); setOpciones(null); requestAnimationFrame(() => entrada.current?.click()); };
  const abrirFoto = () => { if (perfil.fotoId) setOpciones('foto'); else elegir('foto'); };
  const abrirPortada = (sugerida) => setPortada({ sugerida: sugerida || null });
  const alElegir = (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (!TIPOS.includes(f.type)) { toast.error('Elige una imagen en JPG, PNG o WebP.'); return; }
    if (f.size > MAX_MB * 1024 * 1024) { toast.error(`La imagen pesa más de ${MAX_MB} MB. Elige una más liviana.`); return; }
    setArchivo(f);
  };
  const subir = async (recortada) => {
    const subida = await uploadFile(recortada, { purpose: 'perfil' });
    await alGuardar(forma === 'foto' ? { fotoId: subida.id } : { portadaId: subida.id });
    setArchivo(null);
    toast.success(forma === 'foto' ? 'Foto de perfil actualizada.' : 'Foto de portada actualizada.');
  };
  const sacarFoto = () => quitar.correr(async () => {
    await alGuardar({ fotoId: null });
    setOpciones(null);
    toast.success('Quitaste tu foto de perfil.');
  });

  const elementos = (
    <>
      <input ref={entrada} type="file" accept={TIPOS.join(',')} className="sr-only" tabIndex={-1} aria-hidden="true" onChange={alElegir} />
      {opciones && (
        <Modal
          open onClose={() => setOpciones(null)} size="md" title="Foto de perfil"
          description={perfil.visible ? 'La ven tus colegas en tu perfil y en el muro.' : 'Tu perfil está oculto: por ahora solo la ves tú.'}
          footer={(
            <>
              <button type="button" className="rs-btn pf-quitar" onClick={sacarFoto} disabled={quitar.ocupado}><Trash2 className="i" aria-hidden="true" />{quitar.ocupado ? 'Quitando…' : 'Quitar'}</button>
              <button type="button" className="rs-btn g" onClick={() => elegir('foto')} data-autofocus><Camera className="i" aria-hidden="true" />Cambiar foto</button>
            </>
          )}
        >
          <div className="pf-ver"><Avatar iniciales={iniciales} foto={perfil.fotoId} tam={240} /></div>
          {quitar.error && <p className="rs-errm" role="alert">{quitar.error}</p>}
        </Modal>
      )}
      {portada && (
        <ElegirPortada
          perfil={perfil} sugerida={portada.sugerida} alGuardar={alGuardar}
          alCerrar={() => setPortada(null)} alSubir={() => { setPortada(null); elegir('portada'); }}
        />
      )}
      {archivo && <Recortar archivo={archivo} forma={forma} alCancelar={() => setArchivo(null)} alListo={subir} />}
    </>
  );

  return { abrirFoto, abrirPortada, elementos };
}
