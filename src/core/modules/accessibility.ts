import type Sliderm from '../../sliderm';
import type { Labels } from '../../types';
import { cssEmptyItem } from '../selector';
import { getFocused } from '../../utilities/dom';

/**
 * The elements that could be in the tab order.
 */
export const focusable =
  'a[href], area[href], button, input, select, textarea, summary, iframe, object, embed, ' +
  'audio[controls], video[controls], [contenteditable], [tabindex]';

/**
 * Get a text for screen readers from the option _labels.
 *
 * @param sliderm The Sliderm object.
 * @param name The name of the label.
 * @param values The values of the placeholders.
 */
export const getLabel = (
  sliderm: Sliderm,
  name: keyof Labels,
  values: Record<string, number> = {},
) => {
  let label = String(sliderm.getOption(`labels.${name}`, ''));
  Object.keys(values).forEach((key) => {
    label = label.replace(`{${key}}`, String(values[key]));
  });
  return label;
};

/**
 * Give an element a role and a name, unless the HTML already provides them.
 */
const describe = (sliderm: Sliderm, node: HTMLElement, label: string) => {
  const hasName = node.hasAttribute('aria-label') || node.hasAttribute('aria-labelledby');
  if (!node.hasAttribute('role')) {
    sliderm.patch.setAttribute(node, 'role', 'group');
  }
  if (!hasName) {
    sliderm.patch.setAttribute(node, 'aria-label', label);
  }
};

/**
 * Take a slide item out of the tab order and the accessibility tree, or put it back.
 */
const toggle = (sliderm: Sliderm, item: HTMLElement, isVisible: boolean) => {
  const elements = [item, ...item.querySelectorAll<HTMLElement>('*')];

  if (isVisible) {
    sliderm.patch.restoreAttribute(item, 'aria-hidden');
    elements.forEach((element) => sliderm.patch.restoreAttribute(element, 'tabindex'));
    return;
  }
  sliderm.patch.setAttribute(item, 'aria-hidden', 'true');
  elements
    .filter((element) => element.matches(focusable))
    .forEach((element) => sliderm.patch.setAttribute(element, 'tabindex', '-1'));
};

/**
 * Make the slider usable for screen readers and keyboards.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 */
export default function accessibility(sliderm: Sliderm, slider: HTMLElement) {
  describe(sliderm, sliderm.getRoot(), getLabel(sliderm, 'carousel'));
  // Announce the new slides, but don't interrupt all the time.
  sliderm.patch.setAttribute(slider, 'aria-live', sliderm.getOption('autoplay') ? 'off' : 'polite');

  const update = () => {
    const page = sliderm.getPage();
    const items = sliderm.getItems();
    const total = items.filter((item) => !item.classList.contains(cssEmptyItem)).length;

    const isVisible = (index: number) => page.isVisible(index) && index < total;
    const focused = getFocused(slider);
    const isLeaving = items.some((item, index) => item.contains(focused) && !isVisible(index));

    items.forEach((item, index) => {
      // Other elements, such as <li> and <a>, have a role already.
      if (item.tagName === 'DIV' && index < total) {
        describe(sliderm, item, getLabel(sliderm, 'slide', { index: index + 1, total }));
      }
      toggle(sliderm, item, isVisible(index));
    });

    // A hidden element must not have the focus. The container is the closest one that can.
    if (isLeaving) {
      sliderm.patch.setAttribute(slider, 'tabindex', '-1');
      slider.focus({ preventScroll: true });
    }
  };

  sliderm.on('position.changed', update);
}
