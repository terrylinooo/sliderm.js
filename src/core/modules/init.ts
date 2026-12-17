import type Sliderm from '../../sliderm';
import { cssWrapper } from '../selector';
import { queue, stop, type Timer } from '../../utilities/await';

/**
 * Do things in the initializing statge.
 *
 * @param sliderm The Sliderm object.
 */
export default function init(sliderm: Sliderm) {
  const root = sliderm.getRoot();
  const added = [`${cssWrapper}--initialize`, `${cssWrapper}--initialized`, `${cssWrapper}--rtl`];
  let timerId: Timer | undefined;

  if (!root.classList.contains(cssWrapper)) {
    added.push(cssWrapper);
  }
  root.classList.add(cssWrapper);
  root.classList.remove(`${cssWrapper}--initialized`);
  root.classList.add(`${cssWrapper}--initialize`);

  sliderm.on('initialized', () => {
    timerId = queue(() => {
      root.classList.remove(`${cssWrapper}--initialize`);
      root.classList.add(`${cssWrapper}--initialized`);
    }, Number(sliderm.getOption('duration')) + 50);
  });

  sliderm.onCleanup('init', () => {
    stop(timerId);
    root.classList.remove(...added);
    if (root.classList.length === 0) {
      root.removeAttribute('class');
    }
  });
}
