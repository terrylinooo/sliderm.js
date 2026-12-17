export default class Patch {
    private attributes;
    private styles;
    constructor();
    /**
     * Set an attribute.
     *
     * @param node The DOM element.
     * @param name The attribute name.
     * @param value The attribute value.
     */
    setAttribute(node: Element, name: string, value: string): void;
    /**
     * Put the original value of an attribute back.
     *
     * @param node The DOM element.
     * @param name The attribute name.
     */
    restoreAttribute(node: Element, name: string): void;
    /**
     * Set an inline style.
     *
     * @param node The DOM element.
     * @param name The CSS property.
     * @param value The value.
     */
    setStyle(node: HTMLElement, name: string, value: string): void;
    /**
     * Put the original value of an inline style back.
     *
     * @param node The DOM element.
     * @param name The CSS property.
     */
    restoreStyle(node: HTMLElement, name: string): void;
    /**
     * Put everything back.
     */
    restore(): void;
}
