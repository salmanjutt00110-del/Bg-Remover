import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownToLine, Copy, RefreshCw, Check } from 'lucide-react';
import { downloadImage, copyImageToClipboard } from '@/utils/imageHelpers';

interface DownloadPanelProps {
  resultUrl: string;
  fileName: string;
  onReset: () => void;
  onToast: (type: 'success' | 'error' | 'warning', message: string) => void;
}

const buttonVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0 },
};

export default function DownloadPanel({ resultUrl, fileName, onReset, onToast }: DownloadPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleDownload = () => {
    downloadImage(resultUrl, fileName);
    onToast('success', 'Download started!');
  };

  const handleCopy = async () => {
    try {
      await copyImageToClipboard(resultUrl);
      setCopied(true);
      onToast('success', 'Image copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast('error', 'Failed to copy image. Try downloading instead.');
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.1, delayChildren: 0.3 }}
      className="w-full max-w-2xl mx-auto mt-6"
    >
      <div className="rounded-2xl bg-bg-card backdrop-blur-xl border border-border-subtle p-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Download button */}
          <motion.button
            variants={buttonVariants}
            onClick={handleDownload}
            className="flex-1 flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-accent-cyan text-bg-primary font-semibold text-sm hover:bg-cyan-400 transition-all duration-200 hover:shadow-[0_0_25px_rgba(0,212,255,0.35)] active:scale-[0.98]"
          >
            <ArrowDownToLine className="w-4 h-4" />
            Download PNG
          </motion.button>

          {/* Copy button */}
          <motion.button
            variants={buttonVariants}
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl border border-border-subtle text-text-primary text-sm font-medium hover:bg-white/5 transition-all duration-200 active:scale-[0.98]"
          >
            {copied ? (
              <><Check className="w-4 h-4 text-green-400" /> Copied!</>
            ) : (
              <><Copy className="w-4 h-4" /> Copy Image</>
            )}
          </motion.button>

          {/* Reset button */}
          <motion.button
            variants={buttonVariants}
            onClick={onReset}
            className="flex-1 flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl text-text-muted text-sm font-medium hover:bg-white/5 hover:text-text-primary transition-all duration-200 active:scale-[0.98]"
          >
            <RefreshCw className="w-4 h-4" />
            Try Another
          </motion.button>
        </div>

        <p className="text-center text-text-muted/60 text-xs mt-4">
          Result is HD quality with transparent background
        </p>
      </div>
    </motion.div>
  );
}
