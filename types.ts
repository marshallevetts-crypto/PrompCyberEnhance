
export type GenerationType = 'IMAGE' | 'VIDEO';

export interface GenerationResult {
  id: string;
  type: GenerationType;
  url: string;
  timestamp: number;
  prompt: string;
}

export interface GenerationStatus {
  loading: boolean;
  error: string | null;
  progress: string;
}
