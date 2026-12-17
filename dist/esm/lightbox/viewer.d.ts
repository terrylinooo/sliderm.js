/**
 * What is displayed for a slide.
 */
export interface Photo {
    source: string;
    alt: string;
    caption: string;
}
interface Settings {
    isRtl: () => boolean;
    isLoop: () => boolean;
    labels: Record<'title' | 'close' | 'previous' | 'next', string>;
    onClose: () => void;
}
/**
 * The window that shows the photos in full size. The browser's own <dialog> keeps the focus
 * inside, closes with the Escape key and is above everything else.
 */
export default class Viewer {
    private settings;
    node: HTMLDialogElement;
    index: number;
    private photos;
    private image;
    private caption;
    private counter;
    private previous;
    private next;
    private start;
    constructor(settings: Settings);
    private static createButton;
    private addTouch;
    open(photos: Photo[], index: number): void;
    /**
     * Find the photo before or after the current one.
     *
     * @return -1 if there is none.
     */
    private find;
    private move;
    private show;
}
export {};
