/* eslint-disable no-console */
import type Sliderm from '../../src/sliderm';

/**
 * For testing only.
 *
 * @param sliderm The Sliderm object.
 */
export default function demoModule(sliderm: Sliderm) {
  console.log('demoModule is executed.');

  sliderm.on('destory', () => {
    //
  });
}
