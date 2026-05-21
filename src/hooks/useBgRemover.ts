import { useState, useCallback, useRef } from 'react';
import type { BgRemoverState } from '@/types';

const initialState: BgRemoverState = {
  status: 'idle',
  originalUrl: null,
  resultUrl: null,
  progress: 0,
  error: null,
  fileName: null,
};

export function useBgRemover() {
  const [state, setState] = useState<BgRemoverState>(initialState);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearProgress = useCallback(() => {
    if (progressRef.current) {
      clearInterval(progressRef.current);
      progressRef.current = null;
    }
  }, []);

  const startProgress = useCallback(() => {
    clearProgress();
    let current = 0;
    progressRef.current = setInterval(() => {
      current += Math.random() * 8 + 2;
      if (current >= 90) current = 90;
      setState((prev) => ({ ...prev, progress: Math.round(current) }));
    }, 200);
  }, [clearProgress]);

  const processImage = useCallback(
    async (file: File) => {
      // Create original preview
      const originalUrl = URL.createObjectURL(file);

      setState({
        status: 'processing',
        originalUrl,
        resultUrl: null,
        progress: 0,
        error: null,
        fileName: file.name,
      });

      startProgress();

      try {
        const formData = new FormData();
        formData.append('image_file', file);
        formData.append('size', 'auto');

        const response = await fetch('https://api.remove.bg/v1.0/removebg', {
          method: 'POST',
          headers: {
            'X-Api-Key': import.meta.env.VITE_BG_API_KEY,
          },
          body: formData,
        });

        if (!response.ok) {
          const err = await response.json();
          throw new Error(
            err.errors?.[0]?.title || 'Background removal failed'
          );
        }

        const blob = await response.blob();
        const resultUrl = URL.createObjectURL(blob);

        clearProgress();
        setState((prev) => ({
          ...prev,
          status: 'done',
          resultUrl,
          progress: 100,
        }));
      } catch (error) {
        clearProgress();
        const message =
          error instanceof Error ? error.message : 'An unexpected error occurred';
        setState((prev) => ({
          ...prev,
          status: 'error',
          progress: 0,
          error: message,
        }));
      }
    },
    [startProgress, clearProgress]
  );

  const reset = useCallback(() => {
    clearProgress();
    // Revoke object URLs to free memory
    if (state.originalUrl) URL.revokeObjectURL(state.originalUrl);
    if (state.resultUrl) URL.revokeObjectURL(state.resultUrl);
    setState(initialState);
  }, [clearProgress, state.originalUrl, state.resultUrl]);

  return {
    ...state,
    processImage,
    reset,
  };
}
