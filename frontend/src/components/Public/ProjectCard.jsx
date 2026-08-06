import { useState } from 'react';
import { ExternalLink, Monitor, Tablet, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

const DEVICE_ICONS = { Desktop: Monitor, Tablet: Tablet, Mobile: Smartphone };

export default function ProjectCard({ project, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const thumb = project.images?.[0];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      className="glass rounded-2xl overflow-hidden cursor-pointer group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onSelect?.(project)}
    >
      {/* Image with bottom-to-top scroll effect */}
      <div className="relative h-52 overflow-hidden bg-gray-100 dark:bg-gray-800">
        {thumb?.url ? (
          <motion.img
            src={thumb.url}
            alt={thumb.altText || project.title}
            className="w-full h-full object-cover"
            animate={{ y: hovered ? -10 : 0 }}
            transition={{ duration: 0.4 }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">No image</div>
        )}
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <p className="text-white text-sm font-medium line-clamp-2">{project.shortDescription}</p>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 line-clamp-1">{project.title}</h3>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1 mb-2">
          {project.techStack?.slice(0, 4).map((t) => (
            <span key={t} className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300">
              {t}
            </span>
          ))}
          {project.cmsUsed && project.cmsUsed !== 'Custom' && (
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
              {project.cmsUsed}
            </span>
          )}
        </div>

        {/* Devices + links */}
        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            {(project.devices || []).map((d) => {
              const Icon = DEVICE_ICONS[d] || Monitor;
              return <Icon key={d} className="h-3.5 w-3.5 text-gray-400" title={d} />;
            })}
          </div>
          <div className="flex gap-2">
            {project.projectUrl && (
              <a href={project.projectUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="text-gray-400 hover:text-purple-600">
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="text-gray-400 hover:text-purple-600">
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
