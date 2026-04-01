import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import client from '../api/client';

interface Category {
  id: number;
  name: string;
}

interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  createdAt: string;
  category: Category;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client.get<Post[]>('/posts').then((res) => {
      setPosts(res.data);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <p className="text-center text-gray-400 py-24">No hay posts publicados todavía.</p>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Últimos artículos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article
            key={post.id}
            className="border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3"
          >
            <span className="inline-block self-start text-xs font-medium bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
              {post.category?.name ?? 'Sin categoría'}
            </span>
            <Link
              to={`/post/${post.slug}`}
              className="text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors leading-snug"
            >
              {post.title}
            </Link>
            <p className="text-sm text-gray-500 flex-1">{post.excerpt}</p>
            <time className="text-xs text-gray-400">
              {new Date(post.createdAt).toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </time>
          </article>
        ))}
      </div>
    </div>
  );
}
