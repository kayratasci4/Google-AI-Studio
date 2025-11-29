export interface StockAnalysisResult {
  symbol: string;
  recommendation: 'AL' | 'SAT' | 'TUT' | 'NÖTR';
  summary: string;
  entryPoints: string[];
  exitPoints: string[];
  risks: string[];
  rawText: string;
  sources: GroundingSource[];
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
