/** Registrar o corregir una referencia a mano. La cita en Vancouver la escribe el sistema con estos datos. */
import { useState } from 'react';
import { ORGANISMOS, organismoDe } from '../../../api/lib/aula/studio/referencias/organismos.js';
import { vancouver } from '../../../api/lib/estudio/vancouver.js';
import { Button } from '../../aula/ui/Button';
import { errorsFrom, Select, TextArea, TextInput } from '../../aula/ui/Form';
import { Alert } from '../../aula/ui/States';
import { get, post, put } from '../api';
import { escribirAutores, leerAutores } from './piezas';

const TIPOS = [['articulo', 'Artículo'], ['libro', 'Libro'], ['capitulo', 'Capítulo de libro'], ['norma', 'Norma'], ['guia', 'Guía o lineamiento'], ['ensayo', 'Ensayo clínico'], ['web', 'Página web'], ['informe', 'Informe']].map(([value, label]) => ({ value, label }));
const DE = {
  articulo: ['revista', 'fecha_publicacion', 'volumen', 'numero', 'paginas', 'doi', 'pmid'], libro: ['editorial', 'ciudad', 'edicion', 'isbn', 'doi'], capitulo: ['revista', 'editorial', 'ciudad', 'paginas', 'isbn', 'doi'],
  norma: ['organismo', 'jurisdiccion', 'ciudad'], guia: ['organismo', 'jurisdiccion', 'edicion', 'doi'], ensayo: ['nct', 'organismo'], web: ['organismo'], informe: ['organismo', 'ciudad', 'numero', 'doi'],
};
const NOMBRE = {
  revista: 'Revista', fecha_publicacion: 'Fecha de publicación', volumen: 'Volumen', numero: 'Número', paginas: 'Páginas', doi: 'DOI', pmid: 'PMID', editorial: 'Editorial', ciudad: 'Ciudad', edicion: 'Edición',
  isbn: 'ISBN', organismo: 'Organismo que la emite', jurisdiccion: 'País o alcance', nct: 'Registro (NCT)',
};
const CAMPOS = ['tipo', 'titulo', 'anio', 'url', 'notas', ...Object.keys(NOMBRE)];

export default function FormularioReferencia({ inicial = null, onGuardada, onCancelar }) {
  const [v, setV] = useState(() => ({ ...Object.fromEntries(CAMPOS.map((k) => [k, inicial?.[k] ?? ''])), tipo: inicial?.tipo || 'articulo', url: inicial?.urlPropia || '', autores: escribirAutores(inicial?.autores) }));
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState(null);
  const poner = (k) => (e) => { const x = e.target.value; setV((a) => ({ ...a, [k]: x })); };
  const visibles = DE[v.tipo];
  // Lo que ya tenía dato no se esconde al cambiar de tipo.
  const campos = [...visibles, ...Object.keys(NOMBRE).filter((k) => !visibles.includes(k) && inicial?.[k])];
  const { fields, general } = errorsFrom(error, ['titulo', 'anio', 'url', 'autores', 'notas', ...campos]);
  const oficial = organismoDe(v.url);
  const datos = { ...v, autores: leerAutores(v.autores), anio: v.anio === '' ? null : Number(v.anio) };
  const enviar = async (e) => {
    e.preventDefault(); e.stopPropagation();
    setOcupado(true); setError(null);
    const cuerpo = Object.fromEntries(['tipo', 'titulo', 'autores', 'anio', 'url', 'notas', ...campos].map((k) => [k, datos[k] === '' ? null : datos[k]]));
    try { onGuardada(inicial ? await put(`/referencias/${inicial.id}`, cuerpo) : await post('/referencias', cuerpo)); } catch (err) { setError(err); setOcupado(false); }
  };
  const usarLaQueEsta = async () => { try { onGuardada(await get(`/referencias/${error.details.id}`)); } catch (e) { setError(e); } };
  return (
    <form onSubmit={enviar} className="flex flex-col gap-4">
      {general && <Alert tone="danger" action={error.code === 'ya_existe' && !inicial && error.details?.id ? <Button size="sm" variant="secondary" onClick={usarLaQueEsta}>Usar la que está</Button> : undefined}>{general}</Alert>}
      {!inicial && ['articulo', 'ensayo'].includes(v.tipo) && <p className="text-sm text-[var(--aula-muted)]">Si está en PubMed o tiene DOI, es mejor buscarla en las bases: los datos llegan completos y verificados.</p>}
      <div className="grid gap-4 sm:grid-cols-[13rem_minmax(0,1fr)]">
        <Select label="Tipo" value={v.tipo} options={TIPOS} onChange={poner('tipo')} />
        <TextInput label="Título" required value={v.titulo} maxLength={1000} onChange={poner('titulo')} error={fields.titulo} />
      </div>
      <TextArea label="Autores" rows={3} value={v.autores} onChange={poner('autores')} error={fields.autores} hint="Uno por línea: apellido e iniciales (Pérez Gómez JA) o el nombre de la entidad." />
      <TextInput label="Enlace" type="url" value={v.url} onChange={poner('url')} error={fields.url} hint={oficial ? `Dominio oficial de ${oficial.nombre}.` : `Se reconocen los dominios oficiales de ${ORGANISMOS.map((o) => (o.nombre.length > 24 ? o.id.toUpperCase() : o.nombre)).join(', ')}.`} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <TextInput label="Año" inputMode="numeric" value={v.anio} onChange={poner('anio')} error={fields.anio} />
        {campos.map((k) => <TextInput key={k} label={k === 'revista' && v.tipo === 'capitulo' ? 'Libro en el que está' : NOMBRE[k]} value={v[k]} onChange={poner(k)} error={fields[k]} />)}
      </div>
      <TextArea label="Notas internas" rows={2} value={v.notas || ''} onChange={poner('notas')} error={fields.notas} />
      {v.titulo.trim() && <div className="rounded-[var(--aula-radius)] bg-[var(--aula-surface-muted)] px-4 py-3"><p className="text-xs font-bold text-[var(--aula-muted)]">Así se citará</p><p className="mt-1 break-words text-sm leading-relaxed">{vancouver({ ...datos, fecha_consulta: inicial?.fechaConsulta })}</p></div>}
      <div className="flex flex-wrap justify-end gap-2">
        {onCancelar && <Button variant="ghost" onClick={onCancelar}>Cancelar</Button>}
        <Button type="submit" loading={ocupado} disabled={!v.titulo.trim()}>{inicial ? 'Guardar' : 'Agregar a la biblioteca'}</Button>
      </div>
    </form>
  );
}
