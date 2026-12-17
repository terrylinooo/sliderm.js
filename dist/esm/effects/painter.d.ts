import type { Area } from './stage';
declare const names: readonly ["imageA", "imageB", "depthA", "depthB"];
export type Pictures = Partial<Record<typeof names[number], HTMLCanvasElement>>;
type Values = Record<string, number | [number, number]>;
/**
 * Draw with the numbers that a shader uses.
 */
export type Draw = (values: Values) => void;
/**
 * Draws pictures with WebGL. A slider has only one, because browsers limit their number.
 */
export default class Painter {
    canvas: HTMLCanvasElement;
    private gl;
    private programs;
    private textures;
    constructor();
    /**
     * Compile a shader once.
     */
    private compile;
    /**
     * Start with an empty canvas.
     *
     * @param width In CSS pixels.
     * @param height In CSS pixels.
     */
    clear(width: number, height: number): void;
    /**
     * Get ready to draw in a part of the canvas.
     *
     * @param fragment The shader.
     * @param pictures The pictures it uses.
     * @param area The part in CSS pixels.
     * @return A function that draws. Null if it isn't possible, for example if a picture is from
     * another site that doesn't allow it.
     */
    prepare(fragment: string, pictures: Pictures, area: Area): Draw | null;
    private load;
    destroy(): void;
}
export {};
