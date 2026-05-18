import type { CellState } from './types';

export interface CategoryRow {
  name: string;
  unavailable: number[];
}

export interface Category {
  id: string;
  name: string;
  group: 'essential' | 'more';
  columns: string[];
  rows: CategoryRow[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'scales',
    name: 'Scales',
    group: 'essential',
    columns: ['C Shape', 'A Shape', 'A Shape Proper', 'G Shape', 'E Shape', 'E Shape Proper', 'D Shape'],
    rows: [
      { name: 'Major',            unavailable: [] },
      { name: 'Major Pentatonic', unavailable: [2, 5] },
      { name: 'Minor Pentatonic', unavailable: [2, 5] },
      { name: 'Minor',            unavailable: [] },
      { name: 'Mixolydian',       unavailable: [] },
      { name: 'Dorian',           unavailable: [] },
      { name: 'Lydian',           unavailable: [] },
      { name: 'Phrygian',         unavailable: [] },
      { name: 'Locrian',          unavailable: [] },
    ],
  },
  {
    id: 'seventh_chords',
    name: '7th Chords',
    group: 'essential',
    columns: ['C Shape', 'A Shape', 'G Shape', 'E Shape', 'D Shape'],
    rows: [
      { name: 'Major 7',     unavailable: [] },
      { name: 'Dominant 7',  unavailable: [] },
      { name: 'Minor 7',     unavailable: [] },
      { name: 'Minor 7(b5)', unavailable: [] },
    ],
  },
  {
    id: 'triads',
    name: 'Triads',
    group: 'essential',
    columns: ['GBE Triads', 'DGB Triads', 'ADG Triads', 'EAD Triads'],
    rows: [
      { name: 'Major',      unavailable: [] },
      { name: 'Minor',      unavailable: [] },
      { name: 'Diminished', unavailable: [] },
    ],
  },
  {
    id: 'arpeggios',
    name: 'Arpeggios',
    group: 'essential',
    columns: ['C Shape', 'A Shape', 'A Shape Proper', 'G Shape', 'E Shape', 'E Shape Proper', 'D Shape'],
    rows: [
      { name: 'Major',       unavailable: [] },
      { name: 'Minor',       unavailable: [] },
      { name: 'Diminished',  unavailable: [2, 5] },
      { name: 'Major 7',     unavailable: [] },
      { name: 'Dominant 7',  unavailable: [] },
      { name: 'Minor 7',     unavailable: [] },
      { name: 'Minor 7(b5)', unavailable: [] },
    ],
  },
  {
    id: 'shell_chords',
    name: 'Shell Chords',
    group: 'more',
    columns: ['E String Root', 'A String Root'],
    rows: [
      { name: 'Major 7',     unavailable: [] },
      { name: 'Dominant 7',  unavailable: [] },
      { name: 'Minor 7',     unavailable: [] },
      { name: 'Minor 7(b5)', unavailable: [] },
    ],
  },
  {
    id: 'dim7',
    name: 'Diminished 7th Chords',
    group: 'more',
    columns: ['E String Root', 'A String Root', 'D String Root'],
    rows: [
      { name: 'Diminished 7', unavailable: [] },
    ],
  },
  {
    id: 'extended',
    name: 'Extended Chords',
    group: 'more',
    columns: ['C Shape', 'A Shape', 'G Shape', 'E Shape', 'D Shape'],
    rows: [
      { name: 'Major 9',          unavailable: [] },
      { name: 'Major 6/9',        unavailable: [] },
      { name: 'Major 13',         unavailable: [] },
      { name: 'Major 7(#11)',     unavailable: [] },
      { name: 'Dominant 9',       unavailable: [] },
      { name: 'Dominant 13',      unavailable: [] },
      { name: 'Dominant Sus',     unavailable: [] },
      { name: 'Dominant 7(#11)',  unavailable: [] },
      { name: 'Minor 9',          unavailable: [] },
      { name: 'Minor 6/9',        unavailable: [] },
      { name: 'Minor 11',         unavailable: [] },
      { name: 'Minor 13',         unavailable: [] },
    ],
  },
];

export const STATES: CellState[] = ['unset', 'progress', 'yes'];

export const STATE_LABELS: Record<CellState, string> = {
  unset: '—',
  progress: 'In progress',
  yes: 'Know it',
};

export const SHAPE_ORDER = [
  'C Shape', 'A Shape', 'A Shape Proper', 'G Shape', 'E Shape', 'E Shape Proper', 'D Shape',
  'GBE Triads', 'DGB Triads', 'ADG Triads', 'EAD Triads',
  'E String Root', 'A String Root', 'D String Root',
];
