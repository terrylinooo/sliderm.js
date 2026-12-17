/**
 * Display the error message in the console.
 *
 * @param msg
 */
export function error(msg: unknown) {
  // eslint-disable-next-line no-console
  console.error(`[Sliderm] ${msg}`);
}

export default error;
