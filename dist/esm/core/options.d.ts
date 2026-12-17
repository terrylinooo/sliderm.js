import type { ResolvedOptions, SlidermOptions } from '../types';
/**
 * Make sure that the number of columns is usable.
 *
 * @param value The value.
 * @param defaults What to use if the value is invalid.
 */
export declare const toColumns: (value: unknown, defaults: number) => number;
/**
 * Create the options of an instance. The fields missing from a detailed setting,
 * the ones with the prefix "_", are filled in from the default settings.
 *
 * @param options The options given by the user.
 */
export default function createOptions(options?: SlidermOptions): ResolvedOptions;
