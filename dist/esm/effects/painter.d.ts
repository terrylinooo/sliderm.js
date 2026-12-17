declare const names: readonly ["imageA", "imageB", "depthA", "depthB"];
export type Textures = Partial<Record<typeof names[number], HTMLCanvasElement>>;
/**
 * Draws pictures with WebGL. A slider has only one, because browsers limit their number.
 */
export default class Painter {
    canvas: HTMLCanvasElement;
    private gl;
    private programs;
    private program;
    private textures;
    constructor();
    /**
     * Compile a shader once.
     */
    private compile;
    /**
     * Get ready to draw.
     *
     * @param fragment The shader.
     * @param textures The pictures it uses.
     * @param width In CSS pixels.
     * @param height In CSS pixels.
     * @return Whether it's possible. Not if a picture is from another site that doesn't allow it.
     */
    prepare(fragment: string, textures: Textures, width: number, height: number): boolean;
    private load;
    /**
     * Draw with the prepared shader.
     *
     * @param values The numbers it uses.
     */
    draw(values: Record<string, number | [number, number]>): void;
    destroy(): void;
}
export {};
