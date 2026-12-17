import { setDom } from '../utilities/dom';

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

/** The distance of a swipe in pixels. */
const threshold = 40;

/**
 * The window that shows the photos in full size. The browser's own <dialog> keeps the focus
 * inside, closes with the Escape key and is above everything else.
 */
export default class Viewer {
  node = setDom('dialog', 'sliderm__lightbox');

  index = 0;

  private photos: Photo[] = [];

  private image = setDom('img', 'sliderm__lightbox-image');

  private caption = setDom('div', 'sliderm__lightbox-caption');

  private counter = setDom('p', 'sliderm__lightbox-counter');

  private previous: HTMLButtonElement;

  private next: HTMLButtonElement;

  private start: { x: number; y: number } | null = null;

  constructor(private settings: Settings) {
    const { labels } = settings;
    const { node } = this;
    const figure = setDom('div', 'sliderm__lightbox-figure');
    const close = Viewer.createButton('close', labels.close);
    this.previous = Viewer.createButton('previous', labels.previous);
    this.next = Viewer.createButton('next', labels.next);

    node.setAttribute('aria-label', labels.title);
    this.counter.setAttribute('aria-live', 'polite');
    figure.append(this.image, this.caption);
    node.append(figure, this.counter, this.previous, this.next, close);

    close.addEventListener('click', () => node.close());
    this.previous.addEventListener('click', () => this.move(-1));
    this.next.addEventListener('click', () => this.move(1));
    node.addEventListener('close', settings.onClose);
    node.addEventListener('click', ({ target }) => {
      // Anywhere beside the photo.
      if (target === node || target === figure) {
        node.close();
      }
    });
    node.addEventListener('keydown', ({ key }) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[key];
      if (step) {
        this.move(settings.isRtl() ? -step : step);
      }
    });
    this.addTouch();
  }

  private static createButton(name: string, label: string) {
    const button = setDom('button', 'sliderm__lightbox-button', `sliderm__lightbox-${name}`);
    button.type = 'button';
    button.setAttribute('aria-label', label);
    return button;
  }

  private addTouch() {
    const { node } = this;
    node.addEventListener(
      'touchstart',
      ({ touches }) => {
        // Two fingers zoom in.
        this.start = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
      },
      { passive: true },
    );
    node.addEventListener('touchend', ({ changedTouches }) => {
      const { start } = this;
      this.start = null;
      // The page has been zoomed in, so the finger moves the photo.
      if (!start || (window.visualViewport?.scale ?? 1) > 1.05) {
        return;
      }
      const x = changedTouches[0].clientX - start.x;
      const y = changedTouches[0].clientY - start.y;
      if (Math.abs(x) >= threshold && Math.abs(x) > Math.abs(y)) {
        this.move(x < 0 !== this.settings.isRtl() ? 1 : -1);
      }
    });
    // Don't scroll the page behind it, but let people zoom.
    node.addEventListener(
      'wheel',
      (e) => {
        if (!e.ctrlKey) {
          e.preventDefault();
        }
      },
      { passive: false },
    );
  }

  open(photos: Photo[], index: number) {
    this.photos = photos;
    this.show(index);
    this.node.showModal();
  }

  /**
   * Find the photo before or after the current one.
   *
   * @return -1 if there is none.
   */
  private find(step: number) {
    const { length } = this.photos;
    const index = this.index + step;
    if (this.settings.isLoop()) {
      return length > 1 ? (index + length) % length : -1;
    }
    return index < length ? index : -1;
  }

  private move(step: number) {
    const index = this.find(step);
    if (index >= 0) {
      this.show(index);
    }
  }

  private show(index: number) {
    const { source, alt, caption } = this.photos[index];
    const { length } = this.photos;
    this.index = index;
    // Don't show the old photo until the new one has been loaded.
    this.image.removeAttribute('src');
    this.image.src = source;
    this.image.alt = alt;
    this.caption.textContent = caption;
    this.caption.hidden = !caption;
    this.counter.textContent = `${index + 1} / ${length}`;
    this.counter.hidden = length < 2;
    [this.previous, this.next].forEach((button, side) => {
      const neighbor = this.find(side ? 1 : -1);
      // A button that is disabled would lose the focus.
      button.setAttribute('aria-disabled', String(neighbor < 0));
      Object.assign(button, { hidden: length < 2 });
      if (neighbor >= 0) {
        new Image().src = this.photos[neighbor].source;
      }
    });
  }
}
