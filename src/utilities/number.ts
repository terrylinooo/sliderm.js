/**
 * Check whether a variable is numberic.
 *
 * @param input Specify the variable to check.
 */
export function isNumeric(input: string | number) {
  return !(
    Number.isNaN(Number(input)) ||
    parseFloat(String(input)).toString().length !== input.toString().length
  );
}

/**
 * Check whether a variable is integer.
 *
 * @param input Specify the variable to check.
 */
export function isInteger(input: unknown): input is number {
  return Number.isFinite(input);
}
