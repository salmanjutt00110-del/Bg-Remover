import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageComparisonProps {
  originalUrl: string;
  resultUrl: string;
}

export default function ImageComparison({ originalUrl, resultUrl }: ImageComparisonProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percent);
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    updateSlider(e.clientX);
  }, [updateSlider]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setIsDragging(true);
    updateSlider(e.touches[0].clientX);
  }, [updateSlider]);

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      e.preventDefault();
      updateSlider(e.clientX);
    };
    const handleTouchMove = (e: TouchEvent) => {
      updateSlider(e.touches[0].clientX);
    };
    const handleUp = () => setIsDragging(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleUp);
    };
  }, [isDragging, updateSlider]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="w-full max-w-2xl mx-auto"
    >
      <div
        ref={containerRef}
        className="relative rounded-2xl overflow-hidden cursor-col-resize select-none h-[300px] sm:h-[420px] border border-border-subtle"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        {/* Original (left side - full width behind) */}
        <div className="absolute inset-0">
          <img
            src={originalUrl}
            alt="Original"
            className="w-full h-full object-contain bg-bg-secondary"
            draggable={false}
          />
        </div>

        {/* Result (right side - clipped) */}
        <div
          className="absolute inset-0 checkerboard"
          style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
        >
          <img
            src={resultUrl}
            alt="Background removed"
            className="w-full h-full object-contain"
            draggable={false}
          />
        </div>

        {/* Labels */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-xs font-medium text-text-primary">
          Original
        </div>
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-xs font-medium text-accent-cyan">
          Removed
        </div>

        {/* Slider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.3)]"
          style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
        >
          {/* Slider handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-bg-primary/80 backdrop-blur-sm border-2 border-accent-cyan shadow-[0_0_20px_rgba(0,212,255,0.4)] flex items-center justify-center gap-0.5 cursor-grab active:cursor-grabbing">
            <ChevronLeft className="w-3.5 h-3.5 text-accent-cyan" />
            <ChevronRight className="w-3.5 h-3.5 text-accent-cyan" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
