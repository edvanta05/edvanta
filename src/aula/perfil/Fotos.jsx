/**
 * Cambiar o quitar la foto de perfil y la de portada: se elige la imagen,
 * se recorta en el navegador, se sube y queda en el perfil.
 */
import { useRef, useState } from 'react';
import { Camera, Trash2 } from 'lucide-react';
import { fileUrl, uploadFile } from '../api';
import { Avatar, useAccion } from '../comunidad/piezas';
import { Modal } from '../ui/Dialog';
import { useToast } from '../ui/Toast';
import { Recortar } from './Recortar';

const TIPOS = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_MB = 25;

export function useFotos({ perfil, iniciales, alGuardar }) {
  const toast = useToast();
  const entrada = useRef(null);
  const [forma, setForma] = useState('foto');
  const [opciones, setOpciones] = useState(null);
  const [archivo, setArchivo] = useState(null);
  const quitar = useAccion();

  const elegir = (cual) => { setForma(cual); setOpciones(null); requestAnimationFrame(() => entrada.current?.click()); };
  const abrir = (cual) => {
    const actual = cual === 'foto' ? perfil.fotoId : perfil.portadaId;
    if (actual) setOpciones(cual); else elegir(cual);
  };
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
  const sacar = (cual) => quitar.correr(async () => {
    await alGuardar(cual === 'foto' ? { fotoId: null } : { portadaId: null });
    setOpciones(null);
    toast.success(cual === 'foto' ? 'Quitaste tu foto de perfil.' : 'Quitaste tu foto de portada.');
  });

  const elementos = (
    <>
      <input ref={entrada} type="file" accept={TIPOS.join(',')} className="sr-only" tabIndex={-1} aria-hidden="true" onChange={alElegir} />
      {opciones && (
        <Modal
          open onClose={() => setOpciones(null)} size={opciones === 'portada' ? 'lg' : 'md'}
          title={opciones === 'foto' ? 'Foto de perfil' : 'Foto de portada'}
          description={perfil.visible ? 'La ven tus colegas en tu perfil y en el muro.' : 'Tu perfil está oculto: por ahora solo la ves tú.'}
          footer={(
            <>
              <button type="button" className="rs-btn pf-quitar" onClick={() => sacar(opciones)} disabled={quitar.ocupado}><Trash2 className="i" aria-hidden="true" />{quitar.ocupado ? 'Quitando…' : 'Quitar'}</button>
              <button type="button" className="rs-btn g" onClick={() => elegir(opciones)} data-autofocus><Camera className="i" aria-hidden="true" />{opciones === 'foto' ? 'Cambiar foto' : 'Cambiar portada'}</button>
            </>
          )}
        >
          <div className="pf-ver">
            {opciones === 'foto'
              ? <Avatar iniciales={iniciales} foto={perfil.fotoId} tam={240} />
              : <img className="pf-ver-p" src={fileUrl(perfil.portadaId)} alt="Tu foto de portada" width="1584" height="396" />}
          </div>
          {quitar.error && <p className="rs-errm" role="alert">{quitar.error}</p>}
        </Modal>
      )}
      {archivo && <Recortar archivo={archivo} forma={forma} alCancelar={() => setArchivo(null)} alListo={subir} />}
    </>
  );

  return { abrirFoto: () => abrir('foto'), abrirPortada: () => abrir('portada'), elementos };
}
