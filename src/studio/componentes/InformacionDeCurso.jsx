/** La ficha del curso. En un curso publicado se ve al guardar, sin publicar una versión. */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../aula/ui/Button';
import { errorsFrom, Select, TextArea, TextInput, Toggle } from '../../aula/ui/Form';
import { Card } from '../../aula/ui/Page';
import { RichText } from '../../aula/ui/RichText';
import { Alert } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { put } from '../api';
import { useStudio } from '../contexto';
import { NIVELES, pesos, useEscuelas } from './formacion';
import ListaDeTextos from './ListaDeTextos';
import { Rico } from '../evaluacion/comunes';

const dia = (f) => (f ? new Date(f).toLocaleDateString('en-CA', { timeZone: 'America/Bogota' }) : '');
const ROL = { docente: 'Docente', tutor: 'Tutor' };
const inicial = (c) => ({ titulo: c.titulo || '', escuela: c.escuela || '', nivel: c.nivel || '', resumen: c.resumen || '', descripcionHtml: c.descripcionHtml || '', objetivo: c.objetivo || '', resultados: c.resultados || [], requisitos: c.requisitos || '', audiencia: c.audiencia || '', minutos: c.minutos ?? '', autor: c.autor || '', desde: dia(c.desde), hasta: dia(c.hasta), enOrden: Boolean(c.enOrden) });

export default function InformacionDeCurso({ datos, onGuardado, admin }) {
  const { curso, docentes } = datos;
  const { puede } = useStudio();
  const toast = useToast();
  const escuelas = useEscuelas();
  const [antes] = useState(() => inicial(curso));
  const [f, setF] = useState(antes);
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const edita = puede('cursos.estructura') && (curso.estado !== 'publicado' || puede('contenido.publicar'));
  const { fields, general } = errorsFrom(error);
  const poner = (k) => (e) => setF((x) => ({ ...x, [k]: e?.target ? e.target.value : e }));
  const cambios = Object.keys(f).filter((k) => JSON.stringify(f[k]) !== JSON.stringify(antes[k]));
  const comun = (k, max) => ({ readOnly: !edita, value: f[k], onChange: poner(k), error: fields[k], ...(max ? { maxLength: max } : {}) });
  const guardar = async (e) => {
    e.preventDefault(); setOcupado(true); setError(null);
    const limpio = (k) => (k === 'resultados' ? f.resultados.map((r) => r.trim()).filter(Boolean) : ['minutos', 'nivel', 'desde', 'hasta'].includes(k) ? f[k] || null : f[k]);
    try { const r = await put(`/cursos/${curso.id}`, Object.fromEntries(cambios.map((k) => [k, limpio(k)]))); toast.success(curso.estado === 'publicado' ? 'Información guardada. Ya se ve en el curso.' : 'Información guardada.'); onGuardado(r); } catch (err) { setError(err); setOcupado(false); document.querySelector('#st-info [aria-invalid="true"]')?.focus(); }
  };
  return (
    <form id="st-info" onSubmit={guardar} noValidate className="flex flex-col gap-5">
      {curso.estado === 'publicado' && <Alert tone={edita ? 'warning' : 'info'}>{edita ? 'El curso está publicado: estos datos se ven en cuanto los guardas. Solo «En orden» espera a la siguiente versión.' : 'El curso está publicado y estos datos se ven en cuanto se guardan. Los cambia quien puede publicar.'}</Alert>}
      {general && <Alert tone="danger">{general}</Alert>}
      <Card title="Presentación">
        <div className="flex flex-col gap-4">
          <TextInput label="Título" required {...comun('titulo', 160)} />
          <TextArea label="Resumen" rows={2} hint="Aparece en el catálogo." {...comun('resumen', 300)} />
          {edita ? <Rico label="Descripción" value={f.descripcionHtml} onChange={poner('descripcionHtml')} error={fields.descripcionHtml} minHeight={140} /> : <div><p className="mb-1.5 text-sm font-semibold">Descripción</p>{f.descripcionHtml ? <RichText html={f.descripcionHtml} /> : <p className="text-sm text-[var(--aula-muted)]">Sin descripción.</p>}</div>}
        </div>
      </Card>
      <Card title="Aprendizaje">
        <div className="flex flex-col gap-4">
          <TextArea label="Objetivo" rows={3} {...comun('objetivo', 1000)} />
          <ListaDeTextos etiqueta="Resultados de aprendizaje" uno="Resultado" valor={f.resultados} onChange={poner('resultados')} error={fields.resultados} soloLectura={!edita} />
          <div className="grid gap-4 md:grid-cols-2"><TextArea label="A quién va dirigido" rows={3} {...comun('audiencia', 500)} /><TextArea label="Requisitos previos" rows={3} {...comun('requisitos', 500)} /></div>
        </div>
      </Card>
      <Card title="Ficha">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <TextInput label="Escuela" list="st-escuelas" {...comun('escuela', 80)} />
          <datalist id="st-escuelas">{escuelas.filter((x) => !x.value.startsWith('(')).map((x) => <option key={x.value} value={x.value} />)}</datalist>
          <Select label="Nivel" disabled={!edita} placeholder="Sin indicar" options={NIVELES} value={f.nivel} onChange={poner('nivel')} error={fields.nivel} />
          <TextInput label="Duración (minutos)" inputMode="numeric" {...comun('minutos')} onChange={(e) => poner('minutos')(e.target.value.replace(/\D/g, ''))} />
          <TextInput label="Autor o equipo" {...comun('autor', 120)} />
        </div>
        <div className="mt-4 text-sm">
          <p className="font-semibold">Docentes</p>
          <p className="text-[var(--aula-muted)]">{docentes.length ? docentes.map((d) => `${d.nombre}${ROL[d.rol] ? ` (${ROL[d.rol].toLowerCase()})` : ''}`).join(', ') : 'Sin docentes asignados.'} {admin && <Link className="font-semibold text-[var(--studio-morado)] hover:underline" to={`/aula/admin/cursos/${curso.id}/docentes`}>Cambiar en el aula</Link>}</p>
        </div>
      </Card>
      <Card title="Acceso">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <TextInput type="date" label="Abre el" {...comun('desde')} />
          <TextInput type="date" label="Cierra el" {...comun('hasta')} />
          <div className="self-center"><Toggle label="En orden" description="Cada clase se abre al completar la anterior." disabled={!edita} checked={f.enOrden} onChange={poner('enOrden')} /></div>
        </div>
        <p className="mt-4 text-sm text-[var(--aula-muted)]">{curso.tipo === 'empresa' ? 'El certificado está incluido en el contrato de la institución.' : `Certificado: ${pesos(curso.precio)}. Los precios no se cambian en Studio.`}</p>
      </Card>
      {edita && (
        <div className="sticky bottom-0 z-10 -mx-1 flex items-center justify-end gap-3 border-t border-[var(--aula-border)] bg-white px-1 py-3">
          {cambios.length > 0 && <span className="mr-auto text-sm text-[var(--aula-muted)]">Hay cambios sin guardar</span>}
          <Button type="button" variant="ghost" disabled={!cambios.length || ocupado} onClick={() => { setF(antes); setError(null); }}>Descartar</Button>
          <Button type="submit" loading={ocupado} disabled={!cambios.length}>Guardar</Button>
        </div>
      )}
    </form>
  );
}
