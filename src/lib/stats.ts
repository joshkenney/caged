import { CATEGORIES, SHAPE_ORDER } from './schema';
import type { Category } from './schema';
import type { ProgressMap, CategoryStat, ShapeStat } from './types';
import { makeProgressKey } from './types';

export function getCellState(progress: ProgressMap, categoryId: string, rowName: string, colIndex: number) {
  return progress.get(makeProgressKey(categoryId, rowName, colIndex)) ?? 'unset';
}

export function getCategoryStats(category: Category, progress: ProgressMap): CategoryStat {
  let total = 0, yes = 0, prog = 0, unset = 0;
  for (const row of category.rows) {
    for (let colIdx = 0; colIdx < category.columns.length; colIdx++) {
      if (row.unavailable.includes(colIdx)) continue;
      total++;
      const s = getCellState(progress, category.id, row.name, colIdx);
      if (s === 'yes') yes++;
      else if (s === 'progress') prog++;
      else unset++;
    }
  }
  const score = total === 0 ? 0 : (yes + prog * 0.5) / total;
  return { total, yes, progress: prog, unset, score };
}

export function getOverallStats(progress: ProgressMap): CategoryStat {
  let total = 0, yes = 0, prog = 0, unset = 0;
  for (const cat of CATEGORIES) {
    const s = getCategoryStats(cat, progress);
    total += s.total;
    yes += s.yes;
    prog += s.progress;
    unset += s.unset;
  }
  const score = total === 0 ? 0 : (yes + prog * 0.5) / total;
  return { total, yes, progress: prog, unset, score };
}

export function getShapeStats(groupFilter: 'essential' | 'more', progress: ProgressMap): Map<string, ShapeStat> {
  const shapeMap = new Map<string, ShapeStat>();
  for (const cat of CATEGORIES) {
    if (cat.group !== groupFilter) continue;
    cat.columns.forEach((colLabel, colIdx) => {
      if (!shapeMap.has(colLabel)) {
        shapeMap.set(colLabel, { total: 0, yes: 0, progress: 0, unset: 0 });
      }
      const s = shapeMap.get(colLabel)!;
      for (const row of cat.rows) {
        if (row.unavailable.includes(colIdx)) continue;
        s.total++;
        const cellState = getCellState(progress, cat.id, row.name, colIdx);
        if (cellState === 'yes') s.yes++;
        else if (cellState === 'progress') s.progress++;
        else s.unset++;
      }
    });
  }

  const ordered = new Map<string, ShapeStat>();
  for (const shape of SHAPE_ORDER) {
    if (shapeMap.has(shape)) ordered.set(shape, shapeMap.get(shape)!);
  }
  return ordered;
}

export function exportCsv(progress: ProgressMap, name: string): string {
  const date = new Date().toISOString().slice(0, 10);
  const overall = getOverallStats(progress);
  const overallPct = Math.round(overall.score * 100);
  const STATE_LABELS: Record<string, string> = { unset: '—', progress: 'In progress', yes: 'Know it' };

  let csv = '';
  csv += `CAGED Filing Cabinet — Proficiency Audit\n`;
  csv += `Student,${name || 'Anonymous'}\n`;
  csv += `Date,${date}\n`;
  csv += `Overall Proficiency,${overallPct}%\n`;
  csv += `Know it,${overall.yes}\n`;
  csv += `In progress,${overall.progress}\n`;
  csv += `Not yet rated,${overall.unset}\n`;
  csv += `\n`;

  for (const cat of CATEGORIES) {
    const stats = getCategoryStats(cat, progress);
    csv += `${cat.name.toUpperCase()},${cat.columns.join(',')},,Proficiency: ${Math.round(stats.score * 100)}%\n`;
    for (const row of cat.rows) {
      const cells = cat.columns.map((_, colIdx) => {
        if (row.unavailable.includes(colIdx)) return 'N/A';
        return STATE_LABELS[getCellState(progress, cat.id, row.name, colIdx)];
      });
      csv += `${row.name},${cells.join(',')}\n`;
    }
    csv += `\n`;
  }

  function writeShapeSection(label: string, shapeMap: Map<string, ShapeStat>) {
    csv += `${label}\n`;
    csv += `Shape,Know it,In progress,Not yet rated,Total,Proficiency\n`;
    for (const [shape, s] of shapeMap) {
      const pct = Math.round(((s.yes + s.progress * 0.5) / s.total) * 100);
      csv += `${shape},${s.yes},${s.progress},${s.unset},${s.total},${pct}%\n`;
    }
    csv += `\n`;
  }

  writeShapeSection('ESSENTIAL TECHNIQUE — BY SHAPE', getShapeStats('essential', progress));
  writeShapeSection('MORE TECHNIQUE — BY SHAPE', getShapeStats('more', progress));

  return csv;
}
