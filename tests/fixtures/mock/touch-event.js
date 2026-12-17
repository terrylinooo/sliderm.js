/**
 * Mock TouchEvent
 */
export default class TouchEvent {
  constructor(type, options) {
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
