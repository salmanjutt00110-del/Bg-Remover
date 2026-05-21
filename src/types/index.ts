export type ProcessingStatus = 'idle' | 'processing' | 'done' | 'error';

export interface BgRemoverState {
  status: ProcessingStatus;
  originalUrl: string | null;
  resultUrl: string | null;
  progress: number;
  error: string | null;
  fileName: string | null;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning';
  message: string;
}
