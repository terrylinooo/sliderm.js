/**
 * Get the picture of a slide.
 */
export declare const findImage: (item: Element) => HTMLImageElement | null;
/**
 * Load the depth map of a picture, which is the attribute `data-depth`.
 */
export declare const loadDepth: (image: HTMLImageElement) => HTMLImageElement | null;
/**
 * Draw the pictures of some slides.
 *
 * @param outlines The SVG paths of the pictures, if they have round corners.
 * @return Null if a slide has no picture, or it hasn't been loaded.
 */
export declare const drawImage: (items: Element[], area: DOMRect, outlines?: string[]) => HTMLCanvasElement | null;
/**
 * Draw the depth maps of some slides. Without one, the picture is a plane that leans back.
 */
export declare const drawDepth: (items: Element[], area: DOMRect) => HTMLCanvasElement;
