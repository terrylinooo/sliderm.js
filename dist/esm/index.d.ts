import Sliderm from './sliderm';
declare global {
    interface Window {
        Sliderm: typeof Sliderm;
    }
}
export default Sliderm;
