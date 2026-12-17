import type Sliderm from '../../sliderm';
import type { Direction } from '../../types';
/**
 * Position the slide items horizontally.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 * @param args The arguments: the page, and how to go there. "stop" is without
 * a transition. "layout" is the same, but for a new arrangement of the slides, which is
 * not a movement of its own.
 */
export default function slide(sliderm: Sliderm, slider: HTMLElement, direction: Direction, command?: 'stop' | 'layout'): void;
