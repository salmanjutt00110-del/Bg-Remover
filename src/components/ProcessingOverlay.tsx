import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface ProcessingOverlayProps {
  progress: number;
}

const messages = [
  'Detecting edges...',
  'Analyzing foreground...',
  'Removing background...',
  'Refining details...',
  'Finalizing...',
];

export default function ProcessingOverlay({ progress }: ProcessingOverlayProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="relative rounded-2xl border-2 border-accent-cyan/20 bg-bg-secondary/90 backdrop-blur-xl p-12 sm:p-16 flex flex-col items-center gap-6">
        {/* Spinning arc loader */}
        <div className="relative w-24 h-24">
          <svg className="w-full h-full loader-spin" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="4"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="url(#cyan-gradient)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="180 264"
            />
            <defs>
              <linearGradient id="cyan-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00D4FF" />
                <stop offset="100%" stopColor="#7B5EA7" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-kanit text-2xl font-bold text-text-primary">
              {progress}%
            </span>
          </div>
        </div>

        {/* Status message */}
        <motion.p
          key={messageIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="text-text-muted text-sm font-medium"
        >
          {messages[messageIndex]}
        </motion.p>
      </div>
    </motion.div>
  );
}
