import type Sliderm from '../../sliderm';
import type { Labels } from '../../types';
/**
 * The elements that could be in the tab order.
 */
export declare const focusable: string;
/**
 * Get a text for screen readers from the option _labels.
 *
 * @param sliderm The Sliderm object.
 * @param name The name of the label.
 * @param values The values of the placeholders.
 */
export declare const getLabel: (sliderm: Sliderm, name: keyof Labels, values?: Record<string, number>) => string;
/**
 * Make the slider usable for screen readers and keyboards.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 */
export default function accessibility(sliderm: Sliderm, slider: HTMLElement): void;
