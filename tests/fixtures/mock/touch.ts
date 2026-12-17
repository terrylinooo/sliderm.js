/**
 * Mock Touch
 */
export default class Touch {
  clientX: number;

  clientY: number;

  constructor(clientX: number, clientY = 100) {
    this.clientX = clientX;
    this.clientY = clientY;
  }
}
