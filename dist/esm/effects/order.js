/**
 * Always the same numbers, so that an effect looks the same every time.
 */
export const random = (seed) => Math.abs((Math.sin(seed * 127.1 + 1) * 43758.5453) % 1);
const seedOf = ({ column, row }) => row * 31 + column + 1;
const along = (column, columns, sign) => sign > 0 ? column : columns - 1 - column;
export const diagonal = ({ column, row }, columns, rows, sign) => (along(column, columns, sign) + row) / Math.max(columns + rows - 2, 1);
export const linear = ({ column, row }, columns, rows, sign) => columns > 1 ? along(column, columns, sign) / (columns - 1) : row / Math.max(rows - 1, 1);
export const scattered = (cell) => random(seedOf(cell));
export const outward = ({ column, row }, columns, rows) => {
    const [x, y] = [(column + 0.5) / columns - 0.5, (row + 0.5) / rows - 0.5];
    return Math.min(Math.hypot(x, y) / 0.66, 1);
};
export const checkered = ({ column, row }) => (column + row) % 2;
/**
 * Line by line, there and back again.
 */
export const snake = ({ column, row }, columns, rows) => (row * columns + (row % 2 ? columns - 1 - column : column)) / (columns * rows - 1);
/**
 * From the outer ring to the center.
 */
export const spiral = ({ column, row }, columns, rows) => {
    const ring = Math.min(column, row, columns - 1 - column, rows - 1 - row);
    const rings = Math.ceil(Math.min(columns, rows) / 2);
    const angle = Math.atan2(row - (rows - 1) / 2, column - (columns - 1) / 2) / Math.PI / 2 + 0.5;
    return Math.min((ring + angle) / rings, 1);
};
/**
 * Cut the stage into tiles that are nearly squares.
 */
export const split = (stage, rows = 5) => {
    const ratio = Math.round((stage.width / stage.height) * rows);
    const columns = Math.min(Math.max(ratio, 3), rows * 2);
    return { columns, rows, cells: stage.grid(columns, rows) };
};
