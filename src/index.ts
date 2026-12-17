/* istanbul ignore file */
import Sliderm from './sliderm';

declare global {
  interface Window {
    Sliderm: typeof Sliderm;
  }
}

if (typeof window !== 'undefined') {
  window.Sliderm = Sliderm;
}

export default Sliderm;
