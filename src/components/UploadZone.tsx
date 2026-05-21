import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { ImagePlus } from 'lucide-react';
import { MAX_FILE_SIZE } from '@/utils/imageHelpers';

interface UploadZoneProps {
  onFileSelected: (file: File) => void;
  onError: (message: string) => void;
  isProcessing: boolean;
}

export default function UploadZone({ onFileSelected, onError, isProcessing }: UploadZoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;
      const file = acceptedFiles[0];
      if (file.size > MAX_FILE_SIZE) {
        onError('File size exceeds 25MB limit');
        return;
      }
      onFileSelected(file);
    },
    [onFileSelected, onError]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/webp': ['.webp'],
    },
    maxFiles: 1,
    disabled: isProcessing,
    onDropRejected: (rejections) => {
      const error = rejections[0]?.errors[0];
      if (error) {
        onError(error.message === 'File type must be image/png,image/jpeg,image/webp'
          ? 'Unsupported file format. Use PNG, JPG, or WEBP.'
          : error.message
        );
      }
    },
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div
        {...getRootProps()}
        className={`
          relative cursor-pointer rounded-2xl border-2 border-dashed p-12 sm:p-16
          transition-all duration-300 ease-out text-center
          ${isDragActive
            ? 'border-accent-cyan bg-accent-cyan/5 scale-[1.02] shadow-[0_0_40px_rgba(0,212,255,0.15)]'
            : 'border-border-subtle hover:border-accent-cyan/40 hover:shadow-[0_0_20px_rgba(0,212,255,0.08)] upload-zone-pulse'
          }
          ${isProcessing ? 'pointer-events-none opacity-50' : ''}
        `}
      >
        <input {...getInputProps()} />
        <AnimatePresence mode="wait">
          <motion.div
            key={isDragActive ? 'active' : 'idle'}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center gap-4"
          >
            <div className={`p-4 rounded-2xl transition-colors duration-300 ${
              isDragActive ? 'bg-accent-cyan/10' : 'bg-white/5'
            }`}>
              <ImagePlus className={`w-10 h-10 transition-colors duration-300 ${
                isDragActive ? 'text-accent-cyan' : 'text-accent-cyan/60'
              }`} />
            </div>
            <div>
              <p className="text-text-primary text-base font-medium">
                {isDragActive ? 'Drop your image here' : 'Drop your image here'}
              </p>
              <p className="text-text-muted text-xs mt-1">
                or click to browse
              </p>
            </div>
            <div className="flex items-center gap-2 mt-1">
              {['PNG', 'JPG', 'WEBP'].map((fmt) => (
                <span
                  key={fmt}
                  className="px-2.5 py-0.5 rounded-md bg-white/5 text-text-muted text-[10px] font-medium tracking-wider uppercase"
                >
                  {fmt}
                </span>
              ))}
              <span className="text-text-muted/40 text-[10px]">up to 25MB</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
