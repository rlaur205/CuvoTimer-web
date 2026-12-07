export interface PuzzleCategory {
  id: string;
  label: string;
  badge?: string;
}

export const PUZZLE_CATEGORIES: PuzzleCategory[] = [
  { id: '2x2', label: '2×2' },
  { id: '3x3', label: '3×3' },
  { id: '3x3 OH', label: '3×3 OH', badge: 'OH' },
  { id: '3x3 BLD', label: '3×3 BLD', badge: 'BLD' },
  { id: '4x4', label: '4×4' },
  { id: '4x4 BLD', label: '4×4 BLD', badge: 'BLD' },
  { id: '5x5', label: '5×5' },
  { id: '5x5 BLD', label: '5×5 BLD', badge: 'BLD' },
  { id: '6x6', label: '6×6' },
  { id: '7x7', label: '7×7' },
  { id: 'Pyraminx', label: 'Pyraminx' },
  { id: 'Megaminx', label: 'Megaminx' },
  { id: 'Skewb', label: 'Skewb' },
  { id: 'Square-1', label: 'Square-1' },
  { id: 'FTO', label: 'FTO' },
];

const FACES = ['U', 'D', 'L', 'R', 'F', 'B'] as const;
const AXIS: Record<string, number> = { U: 0, D: 0, L: 1, R: 1, F: 2, B: 2 };
const MODIFIERS = ['', "'", '2'] as const;

export function generate3x3Scramble(length = 20): string {
  const moves: string[] = [];
  let prevFace = '';
  let prevPrevFace = '';

  while (moves.length < length) {
    const face = FACES[Math.floor(Math.random() * FACES.length)];
    if (face === prevFace) continue;
    if (prevPrevFace && AXIS[face] === AXIS[prevFace] && face === prevPrevFace) continue;

    const mod = MODIFIERS[Math.floor(Math.random() * MODIFIERS.length)];
    moves.push(`${face}${mod}`);
    prevPrevFace = prevFace;
    prevFace = face;
  }

  return moves.join(' ');
}
