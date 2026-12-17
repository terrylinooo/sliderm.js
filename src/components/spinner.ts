import type Sliderm from '../sliderm';
import { setDom } from '../utilities/dom';
import { cssSpinner } from '../core/selector';

/**
 * The view-component of Sliderm.
 * Create a loading effect of initializing stage.
 *
 * @param sliderm The Sliderm instance.
 */
export default function spinner(sliderm: Sliderm) {
  /**
   * Initialize.
   */
  const init = () => {
    const color = sliderm.getOption('spinner.color');
    const node = setDom('div', cssSpinner);
    node.style.setProperty('color', color);
    sliderm.getRoot().append(node);

    sliderm.onCleanup('spinner', () => node.remove());
  };

  init();
}
