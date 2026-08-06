import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../utils/api';

/**
 * Generic page renderer for slug-based CMS pages (privacy, terms, about, etc.).
 * Route: /page/:slug
 */
export default function StaticPage() {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/api/pages/slug/${slug}`)
      .then((r) => setPage(r.data.data))
      .catch(() => setPage(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="py-20 text-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-500 border-t-transparent mx-auto" /></div>;
  if (!page) return <div className="py-20 text-center text-gray-500">Page not found.</div>;

  return (
    <section className="py-16">
      <div className="section-container max-w-3xl">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{page.title}</h1>
        <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: page.content }} />
      </div>
    </section>
  );
}
