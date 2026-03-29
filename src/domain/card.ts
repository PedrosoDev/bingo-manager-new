import { randomUUID } from "crypto";

const COLUMN_RANGES = [
  { min: 1, max: 15 },
  { min: 16, max: 30 },
  { min: 31, max: 45 },
  { min: 46, max: 60 },
  { min: 61, max: 75 },
];

function pickUnique(min: number, max: number, count: number): number[] {
  const pool: number[] = [];
  for (let i = min; i <= max; i++) pool.push(i);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

function generateGrid(): number[][] {
  const columns = COLUMN_RANGES.map(({ min, max }) => pickUnique(min, max, 5));
  const grid: number[][] = Array.from({ length: 5 }, (_, row) =>
    Array.from({ length: 5 }, (_, col) => columns[col][row])
  );
  grid[2][2] = 0;
  return grid;
}

export class Card {
  readonly serialNumber: string;
  readonly numbers: number[][];

  constructor() {
    this.serialNumber = randomUUID();
    this.numbers = generateGrid();
  }
}
