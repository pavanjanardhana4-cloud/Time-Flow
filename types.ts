
export enum AppState {
  IDLE = 'IDLE',
  CAPTURING = 'CAPTURING',
  SELECTING_ERA = 'SELECTING_ERA',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT'
}

export interface HistoricalEra {
  id: string;
  name: string;
  description: string;
  promptSuffix: string;
  thumbnail: string;
}

export interface GenerationResult {
  imageUrl: string;
  era: HistoricalEra;
  timestamp: number;
}
