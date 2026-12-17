import type Sliderm from './sliderm';
/**
 * A module or a view component. Yours are added with the option `extensions`. They have to be
 * named functions, because the name decides what they are called by.
 */
export type Extension = (sliderm: Sliderm, slider: HTMLElement, ...args: any[]) => void;
/**
 * A listener of the events of a slider, such as `slide.end`.
 */
export type Listener = (...args: any[]) => void;
/**
 * Where to go: a page number starting from 1, or one page forward or back.
 */
export type Direction = number | '>' | '<' | string;
export interface ArrowOptions {
    /** The arrow icon's color. */
    color: string;
    /** The background color of the arrow's container. */
    bgColor: string;
    /** The opacity of the arrow's container. */
    opacity: number;
    /** The size of the arrow icons, 13 - 28. */
    size: number;
    /** The shape of the arrow icon. */
    shape: 'circle' | 'square' | 'none';
    /** The bold of the arrow icon. */
    bold: 1 | 2 | 3;
}
export interface PaginationOptions {
    /** The border color of the dots. */
    color: string;
    /** The border color of the dot of the current page. */
    activeColor: string;
}
export interface PreviewOptions {
    /** The width of the edge of the previous and next items, in pixels. */
    edge: number;
}
export interface SpinnerOptions {
    /** The color of the spinner. */
    color: string;
}
export interface BreakpointOptions {
    /** The numbers of columns, and the screen widths in pixels below which they apply. */
    columns: Record<string, number | false> | false;
}
export interface TouchOptions {
    /** The minimum distance traveled to be considered a swipe, in pixels. */
    threshold: number;
    /** The maximum time spent to be considered a swipe, in milliseconds. */
    duration: number;
}
export interface AutoplayOptions {
    /** The direction that slider items will move on. */
    direction: 'left' | 'right';
    /** The time to stay and then play the next, in milliseconds. */
    duration: number;
}
/**
 * How the effects work with several columns.
 */
export interface EffectOptions {
    /** Change each slide on its own, or the whole row as one picture. */
    target: 'slide' | 'row';
    /** How much later the last slide starts than the first one, between 0 and 0.9. */
    stagger: number;
}
/**
 * How the lightbox works.
 */
export interface LightboxOptions {
    /** What opens it: a click anywhere on the photo, or a button in its bottom right corner. */
    trigger: 'image' | 'button';
    /** Display the text of `data-caption` or `<figcaption>`. */
    caption: boolean;
}
/**
 * The texts for screen readers. {index} and {total} are replaced with numbers.
 */
export interface Labels {
    carousel: string;
    slide: string;
    previous: string;
    next: string;
    pagination: string;
    page: string;
    /** Opens the lightbox. Only for that extension, like the next one. */
    enlarge?: string;
    /** Closes the lightbox. */
    close?: string;
}
/**
 * All options of a slider, after the default values have been filled in.
 */
export interface KnownOptions {
    /** Display the arrow buttons. */
    arrow: boolean;
    /** Display the pagination dots. */
    pagination: boolean;
    /** Display the spinner when loading the slider. */
    spinner: boolean;
    /** Slide a group of columns at once. */
    grouping: boolean;
    /** Start over after the last slide. */
    loop: boolean;
    /** Preview a part of the previous and next item. */
    preview: boolean;
    /** Make the slider responsive. */
    breakpoint: boolean;
    /** Add support for touch swipes. */
    touch: boolean;
    /** Autoplay the carousel. */
    autoplay: boolean;
    /** How many items per view. */
    columns: number;
    /** The duration of transition, in milliseconds. */
    duration: number;
    /** The spacing between each item, in pixels. */
    spacing: number;
    /** Align the slide items vertically. */
    align: 'top' | 'center' | 'bottom';
    /** How to change the slides. `slide` moves them. */
    effect: string;
    /** Show the photos in full size. */
    lightbox: boolean;
    /** Your own modules and view components. */
    extensions: Extension[];
    _arrow: ArrowOptions;
    _pagination: PaginationOptions;
    _preview: PreviewOptions;
    _spinner: SpinnerOptions;
    _breakpoint: BreakpointOptions;
    _touch: TouchOptions;
    _autoplay: AutoplayOptions;
    _effect: EffectOptions;
    _lightbox: LightboxOptions;
    _labels: Labels;
}
/**
 * Extensions can have options of their own.
 */
export type ResolvedOptions = KnownOptions & {
    [name: string]: unknown;
};
/**
 * The options a slider is created with.
 */
export interface SlidermOptions {
    arrow?: boolean;
    pagination?: boolean;
    spinner?: boolean;
    grouping?: boolean;
    loop?: boolean;
    preview?: boolean;
    breakpoint?: boolean;
    touch?: boolean;
    autoplay?: boolean;
    /** How to change the slides: `slide` (default), or the name of an effect. */
    effect?: string;
    /** Show the photos in full size. It needs the lightbox extension. */
    lightbox?: boolean;
    columns?: number;
    duration?: number;
    spacing?: number;
    align?: 'top' | 'center' | 'bottom';
    extensions?: Extension[];
    _arrow?: Partial<ArrowOptions>;
    _pagination?: Partial<PaginationOptions>;
    _preview?: Partial<PreviewOptions>;
    _spinner?: Partial<SpinnerOptions>;
    _breakpoint?: Partial<BreakpointOptions>;
    _touch?: Partial<TouchOptions>;
    _autoplay?: Partial<AutoplayOptions>;
    _labels?: Partial<Labels>;
    _effect?: Partial<EffectOptions>;
    _lightbox?: Partial<LightboxOptions>;
    [name: string]: unknown;
}
