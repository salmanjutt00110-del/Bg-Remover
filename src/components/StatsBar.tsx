import { motion } from 'framer-motion';

const stats = [
  { label: 'Images Processed', value: '10M+' },
  { label: 'Accuracy', value: '99.2%' },
  { label: 'Average Speed', value: '< 3s' },
];

export default function StatsBar() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 py-6 text-sm"
    >
      {stats.map((stat, i) => (
        <div key={stat.label} className="flex items-center gap-3">
          <span className="font-kanit text-lg font-bold text-accent-cyan">
            {stat.value}
          </span>
          <span className="text-text-muted">{stat.label}</span>
          {i < stats.length - 1 && (
            <span className="hidden sm:block w-px h-4 bg-border-subtle ml-4" />
          )}
        </div>
      ))}
    </motion.div>
  );
}
