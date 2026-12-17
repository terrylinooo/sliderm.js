import type { Extension } from '../types';
import pagination from '../components/paginiation';
import spinner from '../components/spinner';
import arrow from '../components/arrow';
import accessibility from './modules/accessibility';
import transition from './modules/transition';
import breakpoint from './modules/breakpoint';
import transform from './modules/transform';
import autoplay from './modules/autoplay';
import grouping from './modules/grouping';
import columns from './modules/columns';
import preview from './modules/preview';
import spacing from './modules/spacing';
import clone from './modules/clone';
import align from './modules/align';
import reveal from './modules/reveal';
import touch from './modules/touch';
import slide from './modules/slide';
import loop from './modules/loop';
import init from './modules/init';

/**
 * The keys are the names the modules are called by. Don't derive them from the functions,
 * because minifiers rename those.
 */
export const modules: Record<string, Extension> = {
  accessibility,
  breakpoint,
  transition,
  transform,
  autoplay,
  grouping,
  columns,
  preview,
  spacing,
  reveal,
  align,
  touch,
  clone,
  slide,
  loop,
  init,
};

/**
 * The keys are the names of the options that enable the components.
 */
export const components: Record<string, Extension> = { pagination, spinner, arrow };
