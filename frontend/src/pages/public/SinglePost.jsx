import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../utils/api';
import { formatDate } from '../../utils/helpers';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';

export default function SinglePost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/api/posts/slug/${slug}`)
      .then((r) => setPost(r.data.data))
      .catch(() => setPost(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="py-20 text-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-500 border-t-transparent mx-auto" /></div>;
  if (!post) return <div className="py-20 text-center text-gray-500">Post not found.</div>;

  return (
    <article className="py-16">
      <div className="section-container max-w-3xl">
        <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-purple-600 mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to blog
        </Link>

        {post.featuredImage && <img src={post.featuredImage} alt={post.title} className="w-full rounded-2xl mb-8 max-h-80 object-cover" />}

        <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
          {post.author && <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> {post.author.name}</span>}
          <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {formatDate(post.publishedAt || post.createdAt)}</span>
          {post.category && <span className="flex items-center gap-1"><Tag className="h-3.5 w-3.5" /> {post.category}</span>}
        </div>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{post.title}</h1>

        <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: post.content }} />

        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-8">
            {post.tags.map((t) => <span key={t} className="text-xs px-2 py-0.5 rounded bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400">#{t}</span>)}
          </div>
        )}
      </div>
    </article>
  );
}
