import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import StatsBar from '@/components/StatsBar';
import UploadZone from '@/components/UploadZone';
import ProcessingOverlay from '@/components/ProcessingOverlay';
import ImageComparison from '@/components/ImageComparison';
import DownloadPanel from '@/components/DownloadPanel';
import FeatureCards from '@/components/FeatureCards';
import Footer from '@/components/Footer';
import ToastContainer from '@/components/Toast';
import { useBgRemover } from '@/hooks/useBgRemover';
import type { ToastMessage } from '@/types';

let toastId = 0;

export default function App() {
  const {
    status,
    originalUrl,
    resultUrl,
    progress,
    error,
    fileName,
    processImage,
    reset,
  } = useBgRemover();

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback(
    (type: 'success' | 'error' | 'warning', message: string) => {
      const id = String(++toastId);
      setToasts((prev) => [...prev, { id, type, message }]);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Show error toast when processing fails
  useEffect(() => {
    if (status === 'error' && error) {
      addToast('error', error);
    }
    if (status === 'done') {
      addToast('success', 'Background removed successfully!');
    }
  }, [status, error, addToast]);

  // Ctrl+V paste image from clipboard
  useEffect(() => {
    const handlePaste = async (e: ClipboardEvent) => {
      if (status === 'processing') return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            processImage(file);
            addToast('success', 'Image pasted from clipboard!');
            return;
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [status, processImage, addToast]);

  const handleFileSelected = useCallback(
    (file: File) => {
      processImage(file);
    },
    [processImage]
  );

  const handleError = useCallback(
    (message: string) => {
      addToast('error', message);
    },
    [addToast]
  );

  return (
    <div className="relative min-h-screen font-dmsans">
      {/* Ambient decorations */}
      <div className="ambient-cyan" />
      <div className="ambient-violet" />

      <Header />

      <main className="relative z-10 max-w-[1200px] mx-auto px-4">
        <HeroSection />
        <StatsBar />

        <div className="py-6">
          <AnimatePresence mode="wait">
            {status === 'idle' || status === 'error' ? (
              <UploadZone
                key="upload"
                onFileSelected={handleFileSelected}
                onError={handleError}
                isProcessing={false}
              />
            ) : status === 'processing' ? (
              <ProcessingOverlay key="processing" progress={progress} />
            ) : status === 'done' && originalUrl && resultUrl ? (
              <div key="result">
                <ImageComparison
                  originalUrl={originalUrl}
                  resultUrl={resultUrl}
                />
                <DownloadPanel
                  resultUrl={resultUrl}
                  fileName={fileName || 'image'}
                  onReset={reset}
                  onToast={addToast}
                />
              </div>
            ) : null}
          </AnimatePresence>
        </div>

        <FeatureCards />
      </main>

      <Footer />
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
