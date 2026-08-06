import { Check, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PricingCard({ tier, service, highlighted }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`glass rounded-2xl p-6 flex flex-col ${highlighted ? 'ring-2 ring-purple-500 dark:ring-purple-400 shadow-xl' : ''}`}
    >
      <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-1">{service?.name}</span>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{tier.name}</h3>
      <div className="mb-4">
        <span className="text-3xl font-extrabold text-gray-900 dark:text-white">
          ${tier.price}
        </span>
        {tier.currency && tier.currency !== 'USD' && (
          <span className="text-xs text-gray-400 ml-1">{tier.currency}</span>
        )}
      </div>
      {tier.timeline && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Timeline: {tier.timeline}</p>
      )}

      <ul className="space-y-2 mb-6 flex-1">
        {tier.features?.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
            <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" /> {f}
          </li>
        ))}
      </ul>

      <a
        href="/contact"
        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium transition-colors bg-purple-600 text-white hover:bg-purple-700"
      >
        Get started <ArrowRight className="h-4 w-4" />
      </a>
    </motion.div>
  );
}
