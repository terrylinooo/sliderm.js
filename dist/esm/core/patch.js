/**
 * The declarations of an inline style, regardless of their order.
 */
const declarations = ({ style }) => {
    const list = Array.from(style).map((name) => `${name}:${style.getPropertyValue(name)}${style.getPropertyPriority(name)}`);
    return list.sort((a, b) => a.localeCompare(b)).join(';');
};
export default class Patch {
    constructor() {
        this.attributes = new Map();
        this.styles = new Map();
    }
    /**
     * Set an attribute.
     *
     * @param node The DOM element.
     * @param name The attribute name.
     * @param value The attribute value.
     */
    setAttribute(node, name, value) {
        if (!this.attributes.has(node)) {
            this.attributes.set(node, {});
        }
        const saved = this.attributes.get(node);
        if (saved[name] === undefined) {
            saved[name] = node.getAttribute(name);
        }
        node.setAttribute(name, value);
    }
    /**
     * Put the original value of an attribute back.
     *
     * @param node The DOM element.
     * @param name The attribute name.
     */
    restoreAttribute(node, name) {
        const saved = this.attributes.get(node);
        if (!saved || saved[name] === undefined) {
            return;
        }
        if (saved[name] === null) {
            node.removeAttribute(name);
        }
        else {
            node.setAttribute(name, saved[name]);
        }
        delete saved[name];
    }
    /**
     * Set an inline style.
     *
     * @param node The DOM element.
     * @param name The CSS property.
     * @param value The value.
     */
    setStyle(node, name, value) {
        if (!this.styles.has(node)) {
            this.styles.set(node, {
                attribute: node.getAttribute('style'),
                declarations: declarations(node),
                properties: {},
            });
        }
        const { properties } = this.styles.get(node);
        if (properties[name] === undefined) {
            // A shorthand such as `padding` is stored as `padding-top` and so on.
            properties[name] = Array.from(node.style)
                .filter((property) => property === name || property.startsWith(`${name}-`))
                .map((property) => [
                property,
                node.style.getPropertyValue(property),
                node.style.getPropertyPriority(property),
            ]);
        }
        node.style.setProperty(name, value);
    }
    /**
     * Put the original value of an inline style back.
     *
     * @param node The DOM element.
     * @param name The CSS property.
     */
    restoreStyle(node, name) {
        const saved = this.styles.get(node);
        if (!saved || saved.properties[name] === undefined) {
            return;
        }
        node.style.removeProperty(name);
        saved.properties[name].forEach((property) => node.style.setProperty(...property));
        delete saved.properties[name];
    }
    /**
     * Put everything back.
     */
    restore() {
        this.attributes.forEach((saved, node) => {
            Object.keys(saved).forEach((name) => this.restoreAttribute(node, name));
        });
        this.styles.forEach((saved, node) => {
            Object.keys(saved.properties).forEach((name) => this.restoreStyle(node, name));
            // Nobody else has changed the styles, so the attribute can be exactly what it was.
            if (declarations(node) === saved.declarations) {
                // Chromium keeps an empty attribute if it's removed right after changing the styles.
                node.setAttribute('style', saved.attribute || '');
                if (saved.attribute === null) {
                    node.removeAttribute('style');
                }
            }
        });
        this.attributes.clear();
        this.styles.clear();
    }
}
