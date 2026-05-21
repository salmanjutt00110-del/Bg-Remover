import { motion } from 'framer-motion';
import { Zap, Shield, Download } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'AI removes backgrounds in under 3 seconds',
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description: 'Your images are never stored on our servers',
  },
  {
    icon: Download,
    title: 'HD Quality',
    description: 'Download full resolution transparent PNG',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeatureCards() {
  return (
    <section className="mt-20 px-4">
      <h2 className="font-kanit text-2xl sm:text-3xl font-bold text-center text-text-primary mb-10">
        Why{' '}
        <span className="bg-gradient-to-r from-accent-cyan to-accent-violet bg-clip-text text-transparent">
          BG Remover Pro
        </span>
        ?
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-[1000px] mx-auto">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: i * 0.15 }}
            className="group rounded-2xl bg-bg-card backdrop-blur-sm border border-border-subtle p-7 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,212,255,0.1)] hover:border-accent-cyan/20 transition-all duration-300"
          >
            <div className="w-11 h-11 rounded-xl bg-accent-cyan/10 flex items-center justify-center mb-4 group-hover:bg-accent-cyan/15 transition-colors">
              <feature.icon className="w-5 h-5 text-accent-cyan" />
            </div>
            <h3 className="font-kanit text-lg font-bold text-text-primary mb-2">
              {feature.title}
            </h3>
            <p className="text-text-muted text-sm leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
