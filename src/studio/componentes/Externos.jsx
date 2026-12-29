/** Cursos de otras plataformas: se corrige su ficha y, con permiso comercial, sus enlaces. Su contenido es de la plataforma. */
import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Button } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { errorsFrom, Select, TextArea, TextInput, Toggle } from '../../aula/ui/Form';
import { Alert, EmptyState } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { put } from '../api';
import { useStudio } from '../contexto';
import { Filtros, Tabla, useLista } from './formacion';
import ListaDeTextos from './ListaDeTextos';

const PLATAFORMAS = { edutin: 'Edutin Academy', coursera: 'Coursera', udemy: 'Udemy' };
const NIVEL = [['beginner', 'Básico'], ['intermediate', 'Intermedio'], ['advanced', 'Avanzado'], ['mixed', 'Todos los niveles'], ['unknown', 'Sin indicar']].map(([value, label]) => ({ value, label }));
const COMERCIAL = ['enlaceAfiliado', 'enlaceOriginal', 'destacado', 'activo'];
const precioDe = (c) => (c.precio === null ? 'Según la plataforma' : c.precio === 0 ? 'Gratis' : `${c.precio.toLocaleString('es-CO')} ${c.moneda || ''}`);

function Ficha({ curso, onCerrar, onListo }) {
  const { puede } = useStudio();
  const toast = useToast();
  const [f, setF] = useState(curso);
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const edita = puede('contenido.editar') && puede('contenido.publicar');
  const comercial = edita && puede('contenido.comercial');
  const { fields, general } = errorsFrom(error);
  const poner = (k) => (e) => setF((x) => ({ ...x, [k]: e?.target ? e.target.value : e }));
  const campo = (k, label, resto = {}) => <TextInput label={label} readOnly={!edita} value={f[k] || ''} onChange={poner(k)} error={fields[k]} {...resto} />;
  const guardar = async (e) => {
    e.preventDefault(); setOcupado(true); setError(null);
    const limpia = (l) => (l || []).map((x) => x.trim()).filter(Boolean);
    const { titulo, resumen, descripcion, categoria, area, idioma, nivel, duracion, institucion, instructor } = f;
    const body = { titulo, resumen, descripcion, categoria, area, idioma, nivel, duracion, institucion, instructor, habilidades: limpia(f.habilidades), resultados: limpia(f.resultados), requisitos: limpia(f.requisitos), ...(comercial ? Object.fromEntries(COMERCIAL.map((k) => [k, f[k]])) : {}) };
    try { await put(`/externos/${curso.id}`, body); toast.success('Ficha guardada. Ya se ve en el sitio.'); onListo(); } catch (err) { setError(err); setOcupado(false); }
  };
  return (
    <Modal open size="lg" onClose={onCerrar} dismissable={!ocupado} title={curso.titulo} description={`${PLATAFORMAS[curso.plataforma]}. El contenido y el precio son de la plataforma: ${precioDe(curso)}.`}
      footer={edita ? <><Button variant="ghost" onClick={onCerrar} disabled={ocupado}>Cancelar</Button><Button type="submit" form="st-externo" loading={ocupado}>Guardar</Button></> : <Button onClick={onCerrar}>Cerrar</Button>}>
      <form id="st-externo" onSubmit={guardar} noValidate className="flex flex-col gap-4">
        {general && <Alert tone="danger">{general}</Alert>}
        {!edita && <Alert tone="info">Esta ficha se ve en el sitio en cuanto se guarda. La cambia quien puede publicar.</Alert>}
        {campo('titulo', 'Título', { required: true, maxLength: 300 })}
        <TextArea label="Resumen" rows={2} maxLength={600} readOnly={!edita} value={f.resumen || ''} onChange={poner('resumen')} error={fields.resumen} />
        <TextArea label="Descripción" rows={5} maxLength={8000} readOnly={!edita} value={f.descripcion || ''} onChange={poner('descripcion')} error={fields.descripcion} />
        <div className="grid gap-4 sm:grid-cols-2">
          {campo('categoria', 'Categoría', { maxLength: 120 })}{campo('area', 'Área profesional', { maxLength: 120 })}
          <Select label="Nivel" disabled={!edita} value={f.nivel || 'unknown'} options={NIVEL} onChange={poner('nivel')} error={fields.nivel} />
          {campo('duracion', 'Duración', { maxLength: 120 })}{campo('idioma', 'Idioma', { maxLength: 40 })}{campo('institucion', 'Institución', { maxLength: 200 })}{campo('instructor', 'Quien enseña', { maxLength: 200 })}
        </div>
        <ListaDeTextos etiqueta="Habilidades" uno="Habilidad" valor={f.habilidades} onChange={poner('habilidades')} error={fields.habilidades} soloLectura={!edita} />
        <ListaDeTextos etiqueta="Resultados de aprendizaje" uno="Resultado" valor={f.resultados} onChange={poner('resultados')} error={fields.resultados} soloLectura={!edita} />
        <ListaDeTextos etiqueta="Requisitos" uno="Requisito" valor={f.requisitos} onChange={poner('requisitos')} error={fields.requisitos} soloLectura={!edita} />
        <fieldset className="flex flex-col gap-4 rounded-xl border border-[var(--aula-border)] p-4">
          <legend className="px-1 text-sm font-bold">Datos comerciales</legend>
          {!comercial && <p className="text-sm text-[var(--aula-muted)]">Los cambia quien tiene el permiso comercial.</p>}
          {campo('enlaceAfiliado', 'Enlace de afiliado', { readOnly: !comercial, inputMode: 'url', placeholder: 'https://…', maxLength: 2048 })}
          {campo('enlaceOriginal', 'Enlace del curso', { readOnly: !comercial, inputMode: 'url', placeholder: 'https://…', maxLength: 2048 })}
          <Toggle label="Destacado" disabled={!comercial} checked={Boolean(f.destacado)} onChange={poner('destacado')} />
          <Toggle label="Visible en el sitio" disabled={!comercial} checked={Boolean(f.activo)} onChange={poner('activo')} />
        </fieldset>
      </form>
    </Modal>
  );
}

export default function Externos() {
  const lista = useLista('/externos');
  const [abierto, setAbierto] = useState(null);
  const { puede } = useStudio();
  const columnas = [
    { key: 'titulo', header: 'Curso', render: (c) => <span className="block min-w-[14rem]"><button type="button" onClick={() => setAbierto(c)} className="text-left font-semibold hover:text-[var(--studio-morado)] hover:underline">{c.titulo}</button><span className="block text-xs text-[var(--aula-muted)]">{c.categoria || 'Sin categoría'}</span></span> },
    { key: 'plataforma', header: 'Plataforma', render: (c) => PLATAFORMAS[c.plataforma] },
    { key: 'enlace', header: 'Enlace de afiliado', render: (c) => (c.enlaceAfiliado ? <a href={c.enlaceAfiliado} target="_blank" rel="noopener nofollow" className="inline-flex items-center gap-1 text-[var(--studio-morado)] hover:underline">Abrir <ExternalLink className="h-3.5 w-3.5" aria-label="en otra pestaña" /></a> : <span className="font-semibold text-[var(--aula-warning)]">Falta</span>) },
    { key: 'precio', header: 'Precio', render: precioDe },
    { key: 'activo', header: 'En el sitio', render: (c) => (c.activo ? 'Visible' : 'Oculto') },
    { key: 'editar', header: <span className="sr-only">Abrir</span>, align: 'right', render: (c) => <Button size="sm" variant="secondary" onClick={() => setAbierto(c)}>{puede('contenido.publicar') ? 'Editar ficha' : 'Ver ficha'}</Button> },
  ];
  const filtrada = ['q', 'plataforma', 'enlace', 'activo'].some((k) => lista.state[k]);
  return (
    <>
      <Filtros lista={lista} buscar="Buscar un curso externo" filtros={[
        { clave: 'plataforma', etiqueta: 'Plataforma', opciones: Object.entries(PLATAFORMAS).map(([value, label]) => ({ value, label })), todos: 'Todas' },
        { clave: 'enlace', etiqueta: 'Enlace', opciones: [{ value: 'sin', label: 'Sin enlace de afiliado' }] },
        { clave: 'activo', etiqueta: 'En el sitio', opciones: [{ value: 'si', label: 'Visibles' }, { value: 'no', label: 'Ocultos' }] }]} />
      <Tabla lista={lista} titulo="Cursos externos" columnas={columnas} vacio={filtrada ? undefined : <EmptyState title="No hay cursos externos cargados" description="Llegan con la importación de afiliados del panel de administración. Los que están escritos en el código del sitio no se editan aquí." />} />
      {abierto && <Ficha key={abierto.id} curso={abierto} onCerrar={() => setAbierto(null)} onListo={() => { setAbierto(null); lista.reload(); }} />}
    </>
  );
}
