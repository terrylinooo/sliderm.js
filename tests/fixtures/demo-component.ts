import type Sliderm from '../../src/sliderm';

/**
 * For testing only.
 *
 * @param sliderm The Sliderm instance.
 */
export default function demoComponent(sliderm: Sliderm) {
  sliderm.go('demoModule');

  /**
   * Initialize.
   */
  const init = () => {
    sliderm.on('destory', () => {
      //
    });
  };

  init();
}
