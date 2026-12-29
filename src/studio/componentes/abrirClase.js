/** Abre una clase del aula en el editor. La primera vez la trae al Studio como borrador. */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../aula/ui/Toast';
import { post } from '../api';

export function useAbrirClase() {
  const ir = useNavigate();
  const toast = useToast();
  const [abriendo, setAbriendo] = useState(null);
  const abrir = async ({ id, contenidoId }) => {
    if (contenidoId) { ir(`/studio/contenido/${contenidoId}`); return; }
    setAbriendo(id);
    try { ir(`/studio/contenido/${(await post(`/clases/${id}/abrir`)).id}`); } catch (e) { toast.error(e.message); setAbriendo(null); }
  };
  return { abrir, abriendo };
}
