import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
} as const;

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
} as const;

export default function HeroSection() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="text-center pt-28 pb-6 px-4 relative"
    >
      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-accent-cyan/30"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      <motion.h1
        variants={item}
        className="font-kanit text-5xl sm:text-6xl lg:text-7xl font-black leading-tight tracking-tight"
      >
        <span className="text-text-primary">Remove Backgrounds</span>
        <br />
        <span className="bg-gradient-to-r from-accent-cyan via-cyan-300 to-accent-violet bg-clip-text text-transparent italic">
          Instantly.
        </span>
      </motion.h1>

      <motion.p
        variants={item}
        className="mt-5 text-text-muted text-lg sm:text-xl max-w-xl mx-auto font-dmsans"
      >
        AI-powered precision. One click. Free forever.
      </motion.p>

      <motion.div
        variants={item}
        className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm text-text-muted/80"
      >
        <span className="flex items-center gap-1.5">
          <span className="text-accent-cyan">✓</span> No signup
        </span>
        <span className="hidden sm:inline text-border-subtle">|</span>
        <span className="flex items-center gap-1.5">
          <span className="text-accent-cyan">✓</span> HD Quality
        </span>
        <span className="hidden sm:inline text-border-subtle">|</span>
        <span className="flex items-center gap-1.5">
          <span className="text-accent-cyan">✓</span> 100% Free
        </span>
      </motion.div>
    </motion.section>
  );
}
