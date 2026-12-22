import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BookOpen, Check, Clock3, GraduationCap, Library } from 'lucide-react';
import BrasilLayout from '../../components/brasil/BrasilLayout';
import { Boton, Flecha, Heroe, Icono, Pg } from '../../components/programas/Piezas';
import { artigoBrasil, BRASIL_ARTIGOS_SEMENTE, BRASIL_NAV, BRASIL_CURSOS, BRASIL_GUIAS, cursoBrasil, guiaBrasil } from '../../data/brasil';
import { useBrasilSeo } from '../../lib/brasil/seo';
import { waLink } from '../../config/links';
import { trackEvent } from '../../utils/analytics';

const config = {
  artigos: { title: 'Artigos em português', description: 'Conteúdo sobre medicamentos, saúde, qualidade e prática farmacêutica.', icon: BookOpen, foto: { src: '/img/fotos/estudio-en-linea.webp', ancho: 1440, alto: 811, encuadre: '72% center', alt: 'Uma estudante de uniforme azul faz anotações entre livros' } },
  cursos: { title: 'Cursos para o Brasil', description: 'Formação farmacêutica aplicada, organizada por área profissional.', icon: GraduationCap, foto: { src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811, encuadre: '78% center', alt: 'Uma equipe de farmácia ouve a explicação de um colega de jaleco' } },
  guias: { title: 'Guias práticos', description: 'Materiais para estudar, revisar e aplicar conhecimentos farmacêuticos.', icon: Library, foto: { src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800, alt: 'Uma equipe confere medicamentos em um serviço de farmácia' } },
};

const data = { artigos: BRASIL_ARTIGOS_SEMENTE, cursos: BRASIL_CURSOS, guias: BRASIL_GUIAS };

export function BrasilCatalogo({ tipo }) {
  const meta = config[tipo];
  const items = data[tipo];
  useBrasilSeo({ title: `${meta.title} | Edvanta Brasil`, description: meta.description, path: `/br/${tipo}`, espanhol: tipo === 'artigos' ? '/articulos' : `/${tipo === 'guias' ? 'guias' : 'cursos'}` });

  return (
    <BrasilLayout>
      <main>
        <Pg>
          <Heroe
            imagen={meta.foto}
            migas={[{ to: '/br', label: 'Edvanta Brasil' }, { label: BRASIL_NAV.find((n) => n.to === `/br/${tipo}`).label }]}
            icono={meta.icon}
            etiqueta="Edvanta Brasil"
            titulo={meta.title}
            lead={meta.description}
          />
          <section className="s2">
            <div className="wrap">
              <ul className="pr-rec pr-rec--dos">
                {items.map((item) => (
                  <li key={item.slug}>
                    <Link to={`/br/${tipo}/${item.slug}`}>
                      <span>
                        <small>{item.categoria}</small>
                        <h2>{item.titulo}</h2>
                        <span className="pr-rec__d">{item.descricao || item.resumo}</span>
                        {item.estado && <span className="pr-eti">{item.estado}</span>}
                      </span>
                      <Flecha />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Pg>
      </main>
    </BrasilLayout>
  );
}

function NaoEncontrado({ titulo, to, voltar }) {
  return (
    <BrasilLayout>
      <main><Pg><Heroe tipo="texto" titulo={titulo} acciones={<Boton to={to}>{voltar}</Boton>} /></Pg></main>
    </BrasilLayout>
  );
}

export function BrasilArtigo() {
  const { slug = '' } = useParams();
  const artigo = artigoBrasil(slug);
  const [markdown, setMarkdown] = useState('');
  const [erro, setErro] = useState(false);

  useEffect(() => {
    let alive = true;
    setErro(false);
    setMarkdown('');
    if (!artigo) return undefined;
    fetch(artigo.mdPath).then((response) => {
      if (!response.ok) throw new Error('Tradução indisponível');
      return response.text();
    }).then((text) => {
      // Se a tradução ainda não existe, o servidor pode devolver a página do site em vez do artigo.
      if (/^\s*<!doctype/i.test(text)) throw new Error('Tradução indisponível');
      if (alive) setMarkdown(text);
    }).catch(() => { if (alive) setErro(true); });
    return () => { alive = false; };
  }, [artigo]);

  const jsonLd = useMemo(() => artigo ? ({ '@context': 'https://schema.org', '@type': 'Article', headline: artigo.titulo, description: artigo.descricao, inLanguage: 'pt-BR', url: `https://edvanta.co/br/artigos/${artigo.slug}`, publisher: { '@type': 'Organization', name: 'Edvanta' } }) : null, [artigo]);
  useBrasilSeo({ title: `${artigo?.titulo || 'Artigo'} | Edvanta Brasil`, description: artigo?.descricao || 'Artigo da Edvanta Brasil.', path: `/br/artigos/${slug}`, espanhol: artigo?.origem || '/articulos', robots: artigo?.revisao === 'aprovada' ? 'index,follow' : 'noindex,follow', type: 'article', jsonLd });

  if (!artigo) return <NaoEncontrado titulo="Artigo não encontrado" to="/br/artigos" voltar="Voltar aos artigos" />;

  return (
    <BrasilLayout>
      <main>
        <Pg>
          <Heroe
            tipo="texto"
            migas={[{ to: '/br', label: 'Edvanta Brasil' }, { to: '/br/artigos', label: 'Artigos' }, { label: artigo.titulo }]}
            icono={BookOpen}
            etiqueta={artigo.categoria}
            titulo={artigo.titulo}
            lead={artigo.descricao}
          >
            {artigo.revisao !== 'aprovada' && <p className="pr-revisao">Tradução editorial em revisão. Esta página ainda não é indexada pelos buscadores.</p>}
          </Heroe>
        </Pg>
        <article className="prb-ler">
          {erro ? (
            <div role="alert">
              <p><strong>A tradução deste artigo está sendo preparada.</strong></p>
              <p>Volte em breve ou consulte a versão original em espanhol.</p>
              <a href={artigo.origem} className="prf-bt">Ver original</a>
            </div>
          ) : markdown
            ? <div className="ed-prose"><ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown></div>
            : <p role="status">Carregando o artigo…</p>}
        </article>
      </main>
    </BrasilLayout>
  );
}

export function BrasilProduto({ tipo }) {
  const { slug = '' } = useParams();
  const item = tipo === 'cursos' ? cursoBrasil(slug) : guiaBrasil(slug);
  const singular = tipo === 'cursos' ? 'Curso' : 'Guia';
  const description = item?.resumo || `${singular} da Edvanta Brasil.`;
  useBrasilSeo({ title: `${item?.titulo || singular} | Edvanta Brasil`, description, path: `/br/${tipo}/${slug}`, espanhol: item?.origem || `/${tipo === 'guias' ? 'guias' : 'cursos'}`, robots: 'index,follow' });

  if (!item) return <NaoEncontrado titulo={`${singular} não encontrado`} to={`/br/${tipo}`} voltar="Voltar ao catálogo" />;
  const interest = waLink(`Olá, equipe Edvanta. Quero entrar na lista de interesse de ${item.titulo} em português do Brasil.`);

  return (
    <BrasilLayout>
      <main>
        <Pg>
          <Heroe
            tipo="texto"
            migas={[{ to: '/br', label: 'Edvanta Brasil' }, { to: `/br/${tipo}`, label: tipo === 'cursos' ? 'Cursos' : 'Guias' }, { label: item.titulo }]}
            icono={config[tipo].icon}
            etiqueta={item.categoria}
            titulo={item.titulo}
            lead={description}
            acciones={(
              <>
                <Boton externo href={interest} onClick={() => trackEvent('brasil_interest', { type: tipo, slug: item.slug })}>Entrar na lista de interesse</Boton>
                <Boton tono="s" href={item.origem}>Ver referência em espanhol</Boton>
              </>
            )}
            puntos={[{ icono: Clock3, texto: item.estado }]}
          />
          <section className="s2">
            <div className="wrap pr-dos pr-dos--par">
              <div>
                <div className="s2h"><h2>{tipo === 'cursos' ? 'Conteúdo planejado' : 'O que você encontrará'}</h2></div>
                <ul className="pr-si">
                  {(item.modulos || [item.resumo, `Material pensado para ${item.paraQuem.toLowerCase()}`, 'Edição em português do Brasil']).map((text) => <li key={text}><Icono de={Check} />{text}</li>)}
                </ul>
              </div>
              <div>
                <div className="s2h"><h2>Para quem</h2><p>{item.publico || item.paraQuem}</p></div>
                <p className="pr-pie">A lista de interesse mede a demanda e avisa quando a edição brasileira estiver pronta. Nenhuma cobrança é feita nesta etapa.</p>
              </div>
            </div>
          </section>
        </Pg>
      </main>
    </BrasilLayout>
  );
}
