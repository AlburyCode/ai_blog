import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import client from '../api/client';

interface Category {
  id: number;
  name: string;
}

interface Comment {
  id: number;
  authorName: string;
  authorEmail: string;
  content: string;
  createdAt: string;
}

interface Post {
  id: number;
  title: string;
  slug: string;
  content: string;
  createdAt: string;
  category: Category;
  comments: Comment[];
}

interface CommentForm {
  authorName: string;
  authorEmail: string;
  content: string;
}

const emptyForm: CommentForm = { authorName: '', authorEmail: '', content: '' };

export default function PostDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<CommentForm>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const fetchPost = () => {
    setLoading(true);
    client
      .get<Post>(`/posts/${slug}`)
      .then((res) => {
        setPost(res.data);
        const sorted = [...(res.data.comments ?? [])].sort(
          (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
        setComments(sorted);
      })
      .catch(() => setError('No se pudo cargar el post.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (slug) fetchPost();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!post) return;
    setSubmitting(true);
    setSuccess(false);
    setError('');
    try {
      await client.post(`/posts/${post.id}/comments`, form);
      setForm(emptyForm);
      setSuccess(true);
      // Reload comments by re-fetching the full post
      const res = await client.get<Post>(`/posts/${slug}`);
      const sorted = [...(res.data.comments ?? [])].sort(
        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
      setComments(sorted);
    } catch {
      setError('No se pudo enviar el comentario. Inténtalo de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <p className="text-center text-gray-400 py-24">
        {error || 'Post no encontrado.'}
      </p>
    );
  }

  return (
    <article className="max-w-3xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <span className="inline-block text-xs font-medium bg-purple-100 text-purple-700 px-2 py-1 rounded-full mb-3">
          {post.category?.name ?? 'Sin categoría'}
        </span>
        <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-3">{post.title}</h1>
        <time className="text-sm text-gray-400">
          {new Date(post.createdAt).toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </time>
      </header>

      {/* Content */}
      <div
        className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <hr className="border-gray-200 mb-10" />

      {/* Comments list */}
      <section aria-labelledby="comments-heading" className="mb-12">
        <h2 id="comments-heading" className="text-2xl font-semibold text-gray-900 mb-6">
          Comentarios ({comments.length})
        </h2>

        {comments.length === 0 ? (
          <p className="text-gray-400 text-sm">Sé el primero en comentar.</p>
        ) : (
          <ul className="space-y-6">
            {comments.map((comment) => (
              <li key={comment.id} className="border border-gray-100 rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{comment.authorName}</span>
                  <time className="text-xs text-gray-400">
                    {new Date(comment.createdAt).toLocaleDateString('es-ES', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </time>
                </div>
                <p className="text-sm text-gray-600 whitespace-pre-wrap">{comment.content}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Comment form */}
      <section aria-labelledby="comment-form-heading">
        <h2 id="comment-form-heading" className="text-2xl font-semibold text-gray-900 mb-6">
          Deja un comentario
        </h2>

        {success && (
          <div className="mb-4 rounded-lg bg-green-50 border border-green-200 text-green-700 px-4 py-3 text-sm">
            ¡Comentario enviado con éxito! Gracias por participar.
          </div>
        )}
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 border border-red-200 text-red-600 px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="authorName" className="block text-sm font-medium text-gray-700 mb-1">
                Nombre <span className="text-red-500">*</span>
              </label>
              <input
                id="authorName"
                name="authorName"
                type="text"
                required
                value={form.authorName}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label htmlFor="authorEmail" className="block text-sm font-medium text-gray-700 mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="authorEmail"
                name="authorEmail"
                type="email"
                required
                value={form.authorEmail}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="tu@email.com"
              />
            </div>
          </div>
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
              Comentario <span className="text-red-500">*</span>
            </label>
            <textarea
              id="content"
              name="content"
              required
              rows={5}
              value={form.content}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              placeholder="Escribe tu comentario aquí..."
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
          >
            {submitting ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Enviando…
              </>
            ) : (
              'Publicar comentario'
            )}
          </button>
        </form>
      </section>
    </article>
  );
}
