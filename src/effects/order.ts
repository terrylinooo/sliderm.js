import type Stage from './stage';
import type { Cell } from './stage';

/**
 * When a piece starts, between 0 (first) and 1 (last).
 */
export type Order = (cell: Cell, columns: number, rows: number, sign: 1 | -1) => number;

/**
 * Always the same numbers, so that an effect looks the same every time.
 */
export const random = (seed: number) => Math.abs((Math.sin(seed * 127.1 + 1) * 43758.5453) % 1);

const seedOf = ({ column, row }: Cell) => row * 31 + column + 1;

const along = (column: number, columns: number, sign: 1 | -1) =>
  sign > 0 ? column : columns - 1 - column;

export const diagonal: Order = ({ column, row }, columns, rows, sign) =>
  (along(column, columns, sign) + row) / Math.max(columns + rows - 2, 1);

export const linear: Order = ({ column, row }, columns, rows, sign) =>
  columns > 1 ? along(column, columns, sign) / (columns - 1) : row / Math.max(rows - 1, 1);

export const scattered: Order = (cell) => random(seedOf(cell));

export const outward: Order = ({ column, row }, columns, rows) => {
  const [x, y] = [(column + 0.5) / columns - 0.5, (row + 0.5) / rows - 0.5];
  return Math.min(Math.hypot(x, y) / 0.66, 1);
};

export const checkered: Order = ({ column, row }) => (column + row) % 2;

/**
 * Line by line, there and back again.
 */
export const snake: Order = ({ column, row }, columns, rows) =>
  (row * columns + (row % 2 ? columns - 1 - column : column)) / (columns * rows - 1);

/**
 * From the outer ring to the center.
 */
export const spiral: Order = ({ column, row }, columns, rows) => {
  const ring = Math.min(column, row, columns - 1 - column, rows - 1 - row);
  const rings = Math.ceil(Math.min(columns, rows) / 2);
  const angle = Math.atan2(row - (rows - 1) / 2, column - (columns - 1) / 2) / Math.PI / 2 + 0.5;
  return Math.min((ring + angle) / rings, 1);
};

/**
 * Cut the stage into tiles that are nearly squares.
 */
export const split = (stage: Stage, rows = 5) => {
  const ratio = Math.round((stage.width / stage.height) * rows);
  const columns = Math.min(Math.max(ratio, 3), rows * 2);
  return { columns, rows, cells: stage.grid(columns, rows) };
};
