/**
 * The depth maps that are loaded already, or on their way.
 */
const depths = new Map<string, HTMLImageElement>();

/**
 * Get the picture of a slide.
 */
export const findImage = (item: Element) => item.querySelector('img');

/**
 * Check if a picture has been loaded.
 */
const isReady = (image: HTMLImageElement) => image.complete && image.naturalWidth > 0;

/**
 * Load the depth map of a picture, which is the attribute `data-depth`.
 */
export const loadDepth = (image: HTMLImageElement) => {
  const source = image.dataset.depth;
  if (!source) {
    return null;
  }
  const { href } = new URL(source, document.baseURI);
  if (!depths.has(href)) {
    const depth = new Image();
    depth.crossOrigin = 'anonymous';
    depth.src = href;
    depths.set(href, depth);
  }
  return depths.get(href) as HTMLImageElement;
};

/**
 * Draw an image to where it is on the page, with its `object-fit`.
 *
 * @param image What to draw.
 * @param like The image on the page.
 * @param area The area of the canvas in the window.
 */
const paint = (
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  like: HTMLImageElement,
  area: DOMRect,
) => {
  const rect = like.getBoundingClientRect();
  const [x, y] = [rect.left - area.left, rect.top - area.top];
  const fit = window.getComputedStyle(like).objectFit;
  const scales = [rect.width / like.naturalWidth, rect.height / like.naturalHeight];
  let [width, height] = [rect.width, rect.height];
  if (fit === 'cover' || fit === 'contain') {
    const scale = fit === 'cover' ? Math.max(...scales) : Math.min(...scales);
    [width, height] = [like.naturalWidth * scale, like.naturalHeight * scale];
  }
  context.save();
  context.beginPath();
  context.rect(x, y, rect.width, rect.height);
  context.clip();
  context.drawImage(
    image,
    x + (rect.width - width) / 2,
    y + (rect.height - height) / 2,
    width,
    height,
  );
  context.restore();
};

const createCanvas = (area: DOMRect) => {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(Math.round(area.width * ratio), 1);
  canvas.height = Math.max(Math.round(area.height * ratio), 1);
  const context = canvas.getContext('2d') as CanvasRenderingContext2D;
  context.scale(canvas.width / area.width, canvas.height / area.height);
  return { canvas, context };
};

/**
 * Draw the picture of a slide.
 *
 * @return Null if there is no picture, or it hasn't been loaded.
 */
export const drawImage = (item: Element, area: DOMRect) => {
  const image = findImage(item);
  if (!image || !isReady(image)) {
    return null;
  }
  const { canvas, context } = createCanvas(area);
  paint(context, image, image, area);
  return canvas;
};

/**
 * Draw the depth map of a slide. Without one, the picture is a plane that leans back.
 */
export const drawDepth = (item: Element, area: DOMRect) => {
  const image = findImage(item);
  const depth = image && loadDepth(image);
  const { canvas, context } = createCanvas(area);
  if (image && depth && isReady(depth)) {
    paint(context, depth, image, area);
    return canvas;
  }
  const plane = context.createLinearGradient(0, 0, 0, area.height);
  plane.addColorStop(0, '#222');
  plane.addColorStop(1, '#ddd');
  context.fillStyle = plane;
  context.fillRect(0, 0, area.width, area.height);
  return canvas;
};
