import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { formatDate, truncate } from '../../utils/helpers';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [q, setQ] = useState('');

  const fetchPosts = async (p = 1, search = '') => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: p, limit: 9, status: 'published' });
      if (search) params.set('q', search);
      const { data } = await api.get(`/api/posts?${params}`);
      setPosts(data.data);
      setPagination(data.pagination);
    } catch { /* silent */ }
    setLoading(false);
  };

  useEffect(() => { fetchPosts(page, q); }, [page]);

  const handleSearch = (e) => { e.preventDefault(); setPage(1); fetchPosts(1, q); };

  return (
    <section className="py-16">
      <div className="section-container">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Latest Blog &amp; News</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">Tips, insights and stories from my work in web design and SEO.</p>

        <form onSubmit={handleSearch} className="mb-8 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search posts…" className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-purple-500" />
          </div>
        </form>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1,2,3].map((i) => <div key={i} className="h-64 rounded-2xl bg-gray-200 dark:bg-gray-800 animate-pulse" />)}
          </div>
        ) : posts.length === 0 ? (
          <p className="text-center text-gray-500 py-20">No posts found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map((post) => (
              <motion.article key={post._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl overflow-hidden">
                {post.featuredImage && <img src={post.featuredImage} alt={post.title} className="w-full h-44 object-cover" />}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    {post.category && <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">{post.category}</span>}
                    <span className="text-[10px] text-gray-400">{formatDate(post.publishedAt || post.createdAt)}</span>
                  </div>
                  <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1 line-clamp-2">{post.title}</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">{truncate(post.excerpt || post.content, 100)}</p>
                  <Link to={`/blog/${post.slug}`} className="text-sm font-medium text-purple-600 dark:text-purple-400 hover:underline">Read more →</Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
              <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg text-sm ${p === page ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>{p}</button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
