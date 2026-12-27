/** Las pestañas de estudio de una sala: ruta, artículos e investigación. */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, Copy, ExternalLink, FlaskConical, Lightbulb, MessagesSquare, Search, ShieldCheck, Trophy } from 'lucide-react';
import { cx } from '../comunidad/piezas';
import { plural } from '../labels';
import { useToast } from '../ui/Toast';
import { enPubMed, enSciELO, HERRAMIENTAS, PROMPTS, REGLAS_DE_IA } from './herramientas';

function Fuera({ href, children, className = 'lk' }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ExternalLink className="i" aria-hidden="true" /><span className="sr-only"> (abre en otra pestaña)</span></a>;
}

export function Copiar({ texto, children, className = 'lkb', aviso = 'Copiado.' }) {
  const toast = useToast();
  const [ya, setYa] = useState(false);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(texto); setYa(true); toast.success(aviso); setTimeout(() => setYa(false), 2500); } catch { toast.error('No pudimos copiar. Selecciona el texto y cópialo.'); }
  };
  return <button type="button" className={className} onClick={copiar}>{ya ? <Check className="i" aria-hidden="true" /> : <Copy className="i" aria-hidden="true" />}{children}</button>;
}

const Marca = ({ hecho, etiqueta, alCambiar }) => (
  <button type="button" role="checkbox" aria-checked={hecho} aria-label={etiqueta} className={cx('marca', hecho && 'on')} onClick={() => alCambiar(!hecho)}><Check className="i" aria-hidden="true" /></button>
);

export function Ruta({ c, hechos, marcar, conversar }) {
  const n = c.temas.filter((t) => hechos.has(`tema:${t.id}`)).length;
  const sigue = c.temas.find((t) => !hechos.has(`tema:${t.id}`));
  return (
    <>
      <header className="cta0"><div><h2>Qué estudiar en esta sala</h2><p>{n === c.temas.length ? 'Completaste la ruta. Ayúdale a alguien que apenas empieza.' : `${n} de ${c.temas.length} temas. Sigue con «${sigue.titulo}».`}</p></div></header>
      <ol className="ruta">
        {c.temas.map((t, i) => {
          const hecho = hechos.has(`tema:${t.id}`);
          return (
            <li key={t.id} className={cx('cd', hecho && 'hecho')}>
              <div className="ruta-t"><span className="num">{i + 1}</span><h3>{t.titulo}</h3><Marca hecho={hecho} etiqueta={`Ya estudié ${t.titulo}`} alCambiar={(v) => marcar(`tema:${t.id}`, v)} /></div>
              <p>{t.que}</p>
              {t.enlaces.length > 0 && <ul className="ruta-e">{t.enlaces.map(([x, to]) => <li key={to}><a href={to} target="_blank" rel="noopener"><BookOpen className="i" aria-hidden="true" />{x}</a></li>)}</ul>}
              <div className="piensa"><Lightbulb className="i" aria-hidden="true" /><p><b>Para pensar.</b> {t.piensa}</p></div>
              <button type="button" className="lkb" onClick={() => conversar(`Sobre «${t.titulo}»: ${t.piensa} Yo creo que `)}><MessagesSquare className="i" aria-hidden="true" />Responder en la sala</button>
            </li>
          );
        })}
      </ol>
    </>
  );
}

export function Articulos({ c, hechos, leidos, marcar, conversar }) {
  return (
    <>
      <header className="cta0"><div><h2>Cinco artículos para empezar</h2><p>Cada ficha dice qué responde el estudio y en qué fijarte al leerlo. La cita ya está en norma Vancouver.</p></div></header>
      <div className="paps">
        {c.papers.map((p) => {
          const clave = `paper:${p.pmid}`;
          return (
            <article key={p.pmid} className="cd pap">
              <div className="pap-t"><span className="lb">{p.diseno}</span><span>{p.anio} · {p.revista}</span></div>
              <h3 lang="en">{p.titulo}</h3>
              <p><b>Qué responde.</b> {p.responde}</p>
              <p><b>Cómo leerlo.</b> {p.leer}</p>
              <p className="cita">{p.cita}</p>
              <div className="pap-a">
                {p.pmc && <Fuera href={`https://pmc.ncbi.nlm.nih.gov/articles/${p.pmc}/`}>Leer completo gratis</Fuera>}
                <Fuera href={`https://pubmed.ncbi.nlm.nih.gov/${p.pmid}/`}>PubMed</Fuera>
                <Copiar texto={p.cita} aviso="Cita copiada.">Copiar cita</Copiar>
                <button type="button" className="lkb" onClick={() => conversar(`Estoy leyendo «${p.titulo}» https://pubmed.ncbi.nlm.nih.gov/${p.pmid}/ Me llamó la atención que `)}><MessagesSquare className="i" aria-hidden="true" />Comentar</button>
              </div>
              <div className="pap-l"><Marca hecho={hechos.has(clave)} etiqueta={`Ya leí: ${p.titulo}`} alCambiar={(v) => marcar(clave, v)} /><span>{hechos.has(clave) ? 'Ya lo leíste' : 'Marcar como leído'}{leidos[clave] ? ` · ${plural(leidos[clave], 'persona lo leyó', 'personas lo leyeron')}` : ''}</span></div>
            </article>
          );
        })}
      </div>
      <Busquedas c={c} />
    </>
  );
}

function Busquedas({ c }) {
  return (
    <section className="cd busq"><h2>Sigue buscando</h2><p>Estas búsquedas ya están armadas. Ábrelas y ajústalas a tu pregunta.</p>
      <ul>{c.busquedas.map((b) => (
        <li key={b.titulo}><Search className="i" aria-hidden="true" /><div><b>{b.titulo}</b><code>{b.pubmed}</code></div>
          <div className="busq-a"><Fuera href={enPubMed(b.pubmed)}>PubMed</Fuera><Fuera href={enSciELO(b.scielo)}>SciELO</Fuera></div></li>
      ))}</ul>
    </section>
  );
}

function Ideas({ c, salaId }) {
  return (
    <section className="ideas" aria-labelledby="ideas-t"><header className="cta0"><div><h2 id="ideas-t">Ideas para tu artículo</h2><p>Se pueden responder en tres meses con literatura o documentos públicos. Toma una, cámbiala y hazla tuya.</p></div></header>
      <div className="g3">{c.ideas.map((x) => (
        <article key={x.titulo} className="cd idea"><span className="lb">{x.diseno}</span><h3>{x.titulo}</h3><p>{x.pregunta}</p><p className="paso"><b>Primer paso.</b> {x.paso}</p>
          <Link className="lk" to={`/aula/concurso?${new URLSearchParams({ sala: salaId, titulo: x.titulo, pregunta: x.pregunta })}`}>Escribir sobre esto<ArrowRight className="i" aria-hidden="true" /></Link></article>
      ))}</div>
    </section>
  );
}

export function Investigar({ c, salaId }) {
  const [prompt, setPrompt] = useState(PROMPTS[0].id);
  const elegido = PROMPTS.find((p) => p.id === prompt);
  return (
    <>
      <section className="cc0"><Trophy className="i" aria-hidden="true" /><div><h2>Concurso de artículos científicos</h2><p>Tres meses, un plan semana a semana y un espacio para escribir en equipo.</p></div><Link className="btn" to="/aula/concurso">Ver el concurso</Link></section>
      {c && <Ideas c={c} salaId={salaId} />}
      <section className="cd prmp"><h2>Instrucciones listas para la IA</h2><p>Elige qué necesitas, copia el texto y cambia lo que está entre corchetes.</p>
        <div className="chs" role="group" aria-label="Para qué la necesitas">{PROMPTS.map((p) => <button key={p.id} type="button" className={cx('ch', prompt === p.id && 'on')} aria-pressed={prompt === p.id} onClick={() => setPrompt(p.id)}>{p.para}</button>)}</div>
        <blockquote>{elegido.texto}</blockquote>
        <Copiar className="btn g" texto={elegido.texto} aviso="Instrucción copiada.">Copiar instrucción</Copiar>
        <h3>Cuatro reglas que no se negocian</h3>
        <ul className="ck">{REGLAS_DE_IA.map((r) => <li key={r} className="ok"><ShieldCheck className="i" aria-hidden="true" />{r}</li>)}</ul>
      </section>
      <section aria-labelledby="caja-t"><header className="cta0"><div><h2 id="caja-t">Caja de herramientas</h2><p>Lo necesario para buscar, citar, escribir e ilustrar.</p></div></header>
        <div className="caja">{HERRAMIENTAS.map((g) => (
          <section key={g.id} className="cd"><h3><FlaskConical className="i" aria-hidden="true" />{g.titulo}</h3>{g.aviso && <p className="caja-v">{g.aviso}</p>}
            <ul>{g.items.map(([n, url, d]) => <li key={url}><Fuera href={url}>{n}</Fuera><span>{d}</span></li>)}</ul></section>
        ))}</div>
      </section>
    </>
  );
}
