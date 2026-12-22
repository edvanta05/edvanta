/**
 * Los apuntes de quien está inscrito: una nota por clase, guardada en su
 * cuenta (PUT /api/aula/me/courses/:id/lessons/:id/note).
 *
 * Se guardan solos, pero no en cada tecla: eso serían decenas de peticiones
 * por párrafo. Se espera a que la persona deje de escribir. «Guardar
 * apunte» lo hace en el momento.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { get, put } from '../../aula/api';

const PAUSA_ANTES_DE_GUARDAR = 1200;

const AVISOS = {
  cargando: 'Abriendo tus apuntes…',
  escribiendo: 'Se guarda solo…',
  guardando: 'Guardando…',
  guardado: 'Guardado',
  error: 'No se pudo guardar. Revisa tu conexión.',
  sinAbrir: 'No pudimos abrir tus apuntes. Revisa tu conexión y vuelve a cargar la página.',
  listo: '',
};

export default function ApuntesDelAula({ courseId, lessonId }) {
  const [texto, setTexto] = useState('');
  const [estado, setEstado] = useState('cargando');
  const temporizador = useRef(null);
  const ultimoGuardado = useRef('');
  // Lo que hay escrito ahora mismo, para poder guardarlo al desmontar
  // sin que el efecto dependa del estado.
  const pendiente = useRef('');
  const guardarRef = useRef(null);

  useEffect(() => {
    let vivo = true;
    setEstado('cargando');
    get(`/me/courses/${courseId}/lessons/${lessonId}/note`)
      .then((n) => {
        if (!vivo) return;
        setTexto(n.body || '');
        ultimoGuardado.current = n.body || '';
        pendiente.current = n.body || '';
        setEstado('listo');
      })
      // Sin haber leído lo guardado no se deja escribir: lo nuevo lo pisaría.
      .catch(() => { if (vivo) setEstado('sinAbrir'); });
    return () => {
      vivo = false;
      window.clearTimeout(temporizador.current);
    };
  }, [courseId, lessonId]);

  const guardar = useCallback(async (valor) => {
    if (valor === ultimoGuardado.current) return;
    setEstado('guardando');
    try {
      await put(`/me/courses/${courseId}/lessons/${lessonId}/note`, { body: valor });
      ultimoGuardado.current = valor;
      setEstado('guardado');
    } catch {
      setEstado('error');
    }
  }, [courseId, lessonId]);

  guardarRef.current = guardar;

  const alEscribir = (valor) => {
    setTexto(valor);
    pendiente.current = valor;
    setEstado('escribiendo');
    window.clearTimeout(temporizador.current);
    temporizador.current = window.setTimeout(() => guardar(valor), PAUSA_ANTES_DE_GUARDAR);
  };

  const guardarYa = () => {
    window.clearTimeout(temporizador.current);
    if (texto === ultimoGuardado.current) setEstado('guardado');
    else guardar(texto);
  };

  // Si cierra la pestaña a media escritura, se guarda antes de salir.
  //
  // El efecto NO lleva dependencias a propósito. Con [texto] dentro, su
  // limpieza se ejecutaba en cada tecla: cancelaba el temporizador que
  // acababa de ponerse y guardaba el texto anterior, así que lo último
  // escrito no llegaba nunca. Por eso lo pendiente viaja en una
  // referencia, que siempre tiene el valor de ahora.
  useEffect(() => () => {
    window.clearTimeout(temporizador.current);
    if (pendiente.current !== ultimoGuardado.current) guardarRef.current(pendiente.current);
  }, []);

  const cerrado = estado === 'cargando' || estado === 'sinAbrir';
  return (
    <>
      <label htmlFor="apunte">Tus apuntes de esta clase</label>
      <textarea id="apunte" rows="6" placeholder="Escribe un apunte de esta clase" value={texto} onChange={(e) => alEscribir(e.target.value)} disabled={cerrado} />
      <button type="button" className="bt s" onClick={guardarYa} disabled={cerrado}>Guardar apunte<i aria-hidden="true"><Plus className="i" /></i></button>
      <span role="status" className={`st${estado === 'error' || estado === 'sinAbrir' ? ' mal' : ''}`}>{AVISOS[estado]}</span>
      <p className="va">Solo los ves tú. Se guardan solos en tu cuenta y siguen aquí cuando vuelvas.</p>
    </>
  );
}
