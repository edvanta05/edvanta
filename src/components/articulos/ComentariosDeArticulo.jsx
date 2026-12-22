/** Comentarios y preguntas de un artículo (API /api/article-comments). */
import { useEffect, useState } from 'react';
import { apiUrl } from '../../config/api';

export default function ArticleComments({ slug }) {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [body, setBody] = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetch(apiUrl(`/api/article-comments/${slug}`))
      .then(r => r.json())
      .then(d => setComments(d.comments || []))
      .catch(() => {});
  }, [slug]);

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !body.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch(apiUrl('/api/article-comments'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ article_slug: slug, user_name: name.trim(), body: body.trim(), parent_id: replyTo }),
      });
      const data = await res.json();
      if (res.ok) {
        setComments(prev => [...prev, data.comment]);
        setBody('');
        setReplyTo(null);
        setMsg('Comentario enviado.');
        setTimeout(() => setMsg(''), 4000);
      }
      else setMsg('No pudimos enviar tu comentario. Inténtalo de nuevo en un momento.');
    } catch {
      setMsg('No pudimos enviar tu comentario. Revisa tu conexión e inténtalo de nuevo.');
    }
    setSubmitting(false);
  };

  const topComments = comments.filter(c => !c.parent_id);
  const replies = comments.filter(c => c.parent_id);

  return (
    <section className="bp-com">
      <h2>Comentarios y preguntas</h2>
      <p role="status" className={msg ? 'mb-5 rounded-2xl bg-[#e2f3f2] px-5 py-3 text-[15px] text-[#1c5257]' : 'sr-only'}>{msg}</p>
      <form onSubmit={submit}>
        {replyTo && (
          <p className="flex items-center gap-3 text-[15px] text-edvanta-muted">
            Respondiendo a {comments.find((c) => c.id === replyTo)?.user_name || 'un comentario'}
            <button type="button" onClick={() => setReplyTo(null)} className="bp-lk min-h-11">Cancelar</button>
          </p>
        )}
        <label htmlFor="com-nombre">Tu nombre</label>
        <input id="com-nombre" type="text" autoComplete="given-name" value={name} onChange={e => setName(e.target.value)} required />
        <label htmlFor="com-texto">Tu comentario o pregunta</label>
        <textarea id="com-texto" value={body} onChange={e => setBody(e.target.value)} rows={3} required />
        <button type="submit" disabled={submitting || !name.trim() || !body.trim()} className="bp-bot bp-bot--p">
          {submitting ? 'Enviando…' : 'Comentar'}
        </button>
      </form>
      {topComments.length === 0 ? (
        <p className="mt-8 text-[15px] text-edvanta-muted">Todavía no hay comentarios. Deja el primero.</p>
      ) : (
        <div className="mt-10 space-y-6">
          {topComments.map(comment => {
            const commentReplies = replies.filter(r => r.parent_id === comment.id);
            return (
              <div key={comment.id} className="border-b border-edvanta-border pb-5 last:border-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-8 h-8 rounded-full bg-[#e2f3f2] flex items-center justify-center text-xs font-bold text-edvanta-tealdark">
                    {comment.user_name?.charAt(0)?.toUpperCase() || '?'}
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-edvanta-deep">{comment.user_name}</span>
                    <span className="text-xs text-edvanta-muted ml-2">{new Date(comment.created_at).toLocaleDateString('es-CO')}</span>
                  </div>
                </div>
                <p className="text-[15px] leading-7 text-edvanta-ink ml-10">{comment.body}</p>
                <button type="button" onClick={() => { setReplyTo(comment.id); document.getElementById('com-texto')?.focus(); }} className="bp-lk ml-10 min-h-11 text-sm">Responder</button>
                {commentReplies.map(reply => (
                  <div key={reply.id} className="ml-10 mt-3 pl-4 border-l-2 border-[#bcd6d8]">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-6 h-6 rounded-full bg-[#f1effa] flex items-center justify-center text-xs font-bold text-edvanta-deep">
                        {reply.user_name?.charAt(0)?.toUpperCase() || '?'}
                      </div>
                      <span className="text-sm font-semibold text-edvanta-deep">{reply.user_name}</span>
                      <span className="text-xs text-edvanta-muted">{new Date(reply.created_at).toLocaleDateString('es-CO')}</span>
                    </div>
                    <p className="text-[15px] leading-7 text-edvanta-ink ml-8">{reply.body}</p>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
