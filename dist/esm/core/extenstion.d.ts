import type { Extension } from '../types';
/**
 * The keys are the names the modules are called by. Don't derive them from the functions,
 * because minifiers rename those.
 */
export declare const modules: Record<string, Extension>;
/**
 * The keys are the names of the options that enable the components.
 */
export declare const components: Record<string, Extension>;
