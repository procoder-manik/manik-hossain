import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ServiceCard({ service, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6 flex flex-col"
    >
      {service.image && (
        <img src={service.image} alt={service.name} className="w-full h-40 object-cover rounded-xl mb-4" />
      )}
      <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-1">
        {service.category}
      </span>
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{service.name}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 flex-1 line-clamp-3">{service.description}</p>

      {/* Price hint */}
      {service.tiers?.length > 0 && (
        <p className="text-sm font-semibold text-gray-900 dark:text-white mt-3">
          From ${service.tiers[0].price}
        </p>
      )}

      <button
        onClick={() => onClick?.(service)}
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-purple-600 dark:text-purple-400 hover:gap-2 transition-all"
      >
        Learn more <ArrowRight className="h-4 w-4" />
      </button>
    </motion.div>
  );
}
