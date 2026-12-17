import type Touch from './touch';

/**
 * Mock TouchEvent
 */
export default class TouchEvent {
  type: string;

  changedTouches: Touch[];

  touches: Touch[];

  cancelable: boolean;

  defaultPrevented: boolean;

  constructor(type: string, options: { changedTouches: Touch[]; touches?: Touch[] }) {
    this.type = type;
    this.changedTouches = options.changedTouches;
    this.touches = options.touches || options.changedTouches;
    this.cancelable = true;
    this.defaultPrevented = false;
  }

  preventDefault() {
    this.defaultPrevented = true;
  }
}
