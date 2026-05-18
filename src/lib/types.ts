export type CellState = 'unset' | 'progress' | 'yes';

export type ProgressMap = Map<string, CellState>;

export interface Session {
  sessionId: string;
  name?: string | null;
}

export interface CellValue {
  categoryId: string;
  rowName: string;
  colIndex: number;
  state: CellState;
}

export interface ShapeStat {
  total: number;
  yes: number;
  progress: number;
  unset: number;
}

export interface CategoryStat {
  total: number;
  yes: number;
  progress: number;
  unset: number;
  score: number;
}

export function makeProgressKey(categoryId: string, rowName: string, colIndex: number): string {
  return `${categoryId}|${rowName}|${colIndex}`;
}
