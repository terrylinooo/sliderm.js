/**
 * Get the picture of a slide.
 */
export declare const findImage: (item: Element) => HTMLImageElement | null;
/**
 * Load the depth map of a picture, which is the attribute `data-depth`.
 */
export declare const loadDepth: (image: HTMLImageElement) => HTMLImageElement | null;
/**
 * Draw the picture of a slide.
 *
 * @return Null if there is no picture, or it hasn't been loaded.
 */
export declare const drawImage: (item: Element, area: DOMRect) => HTMLCanvasElement | null;
/**
 * Draw the depth map of a slide. Without one, the picture is a plane that leans back.
 */
export declare const drawDepth: (item: Element, area: DOMRect) => HTMLCanvasElement;
