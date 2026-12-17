import type { Effect } from './stage';
/**
 * The effects made of HTML elements. They work with any content.
 */
export declare const elements: Record<string, Effect>;
/**
 * The effects drawn with WebGL. They only work with images.
 */
export declare const pictures: Record<string, string>;
/**
 * The same, but the photos have depth. They also move between the effects.
 */
export declare const spaces: Record<string, string>;
/**
 * The names of all effects.
 */
export declare const names: string[];
