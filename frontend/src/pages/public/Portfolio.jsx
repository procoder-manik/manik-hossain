import { useState, useEffect } from 'react';
import ProjectCard from '../../components/Public/ProjectCard.jsx';
import api from '../../utils/api';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [selected, setSelected] = useState(null);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('q', search);
      if (category) params.set('category', category);
      const { data } = await api.get(`/api/projects?${params}`);
      setProjects(data.data);
    } catch { /* silent */ }
    setLoading(false);
  };

  useEffect(() => { fetchProjects(); }, [category]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProjects();
  };

  const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))];

  return (
    <section className="py-16">
      <div className="section-container">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">See Some Of My Projects</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">A selection of projects I'm proud of.</p>

        {/* Search & filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <form onSubmit={handleSearch} className="flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects…" className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </form>
          <div className="flex gap-2 overflow-x-auto">
            <button onClick={() => setCategory('')} className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap ${!category ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>All</button>
            {categories.map((c) => (
              <button key={c} onClick={() => setCategory(c)} className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap ${category === c ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>{c}</button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3].map((i) => <div key={i} className="h-64 rounded-2xl bg-gray-200 dark:bg-gray-800 animate-pulse" />)}
          </div>
        ) : projects.length === 0 ? (
          <p className="text-center text-gray-500 py-20">No projects found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => <ProjectCard key={p._id} project={p} onSelect={setSelected} />)}
          </div>
        )}
      </div>

      {/* Project detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-gray-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800"><X className="h-5 w-5" /></button>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{selected.title}</h2>
            <p className="text-sm text-gray-500 mb-4">{selected.shortDescription}</p>
            {selected.images?.length > 0 && (
              <div className="space-y-3 mb-4">
                {selected.images.map((img) => (
                  <img key={img.url} src={img.url} alt={img.altText} className="w-full rounded-xl object-cover max-h-64" />
                ))}
              </div>
            )}
            <div className="text-sm text-gray-700 dark:text-gray-300 prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: selected.description }} />
            <div className="flex flex-wrap gap-1 mt-4">
              {selected.techStack?.map((t) => <span key={t} className="text-xs px-2 py-0.5 rounded bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300">{t}</span>)}
            </div>
            <div className="flex gap-3 mt-6">
              {selected.projectUrl && <a href={selected.projectUrl} target="_blank" rel="noreferrer" className="text-sm text-purple-600 dark:text-purple-400 hover:underline">Live site →</a>}
              {selected.githubUrl && <a href={selected.githubUrl} target="_blank" rel="noreferrer" className="text-sm text-gray-500 hover:underline">GitHub →</a>}
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
