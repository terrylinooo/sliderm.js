import { ease, stagger } from './stage';
/**
 * A simple crossfade. It also replaces the effects that aren't possible.
 */
export const fade = (stage) => {
    stage.piece('from');
    const to = stage.piece('to');
    return (progress) => {
        to.style.opacity = String(ease(progress));
    };
};
/**
 * The camera rushes through the previous slide into the next one.
 */
export const zoom = (stage) => {
    const to = stage.piece('to');
    const from = stage.piece('from');
    return (progress) => {
        const t = ease(progress);
        from.style.transform = `scale(${1 + t * 1.5})`;
        from.style.filter = `blur(${t * 14}px)`;
        from.style.opacity = String(Math.min(2 - 2 * t, 1));
        to.style.transform = `scale(${1.6 - t * 0.6})`;
        to.style.filter = `blur(${(1 - t) * 14}px)`;
    };
};
/**
 * The next slide appears in a growing circle.
 */
export const iris = (stage) => {
    const from = stage.piece('from');
    const to = stage.piece('to');
    const radius = Math.hypot(stage.width, stage.height) / 2;
    return (progress) => {
        const t = ease(progress);
        from.style.transform = `scale(${1 + t * 0.15})`;
        to.style.transform = `scale(${1.25 - t * 0.25})`;
        // The circle is scaled with the slide.
        to.style.clipPath = `circle(${(radius * t) / (1.25 - t * 0.25)}px)`;
    };
};
/**
 * The previous slide breaks like glass, and the pieces fall down.
 */
export const shatter = (stage) => {
    const { width, height } = stage;
    const [columns, rows] = [8, 5];
    // Always the same numbers, so that it looks the same every time.
    const random = (seed) => Math.abs((Math.sin(seed * 127.1) * 43758.5453) % 1);
    const corner = (column, row) => {
        const seed = row * (columns + 1) + column + 1;
        const move = (index, count, value) => index === 0 || index === count ? index / count : (index + (value - 0.5) * 0.75) / count;
        return [
            move(column, columns, random(seed)) * width,
            move(row, rows, random(seed + 0.5)) * height,
        ];
    };
    stage.piece('to');
    const triangles = stage.grid(columns, rows).flatMap(({ column, row }) => {
        const [a, b] = [corner(column, row), corner(column + 1, row)];
        const [c, d] = [corner(column, row + 1), corner(column + 1, row + 1)];
        return (column + row) % 2 ? [[a, b, c], [b, c, d]] : [[a, b, d], [a, c, d]]; // prettier-ignore
    });
    const shards = triangles.map((points, index) => {
        const center = [0, 1].map((axis) => points.reduce((sum, point) => sum + point[axis], 0) / 3);
        // A bit larger, so that there are no lines between them.
        const corners = points.map((point) => point.map((value, axis) => value + Math.sign(value - center[axis])));
        const [xs, ys] = [0, 1].map((axis) => corners.map((point) => point[axis]));
        const [x, y] = [Math.min(...xs), Math.min(...ys)];
        const area = { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y };
        const node = stage.piece('from', area);
        const path = corners.map((point) => `${point[0] - x}px ${point[1] - y}px`).join(', ');
        Object.assign(node.style, {
            clipPath: `polygon(${path})`,
            transformOrigin: `${center[0] - x}px ${center[1] - y}px`,
            backfaceVisibility: 'visible',
        });
        const away = [center[0] / width - 0.5, center[1] / height - 0.5];
        return { node, away, order: Math.hypot(...away) / 0.71, spin: random(index + 7) - 0.5 };
    });
    return (progress) => {
        shards.forEach(({ node, away, order, spin }) => {
            const t = stagger(progress, order, 0.7);
            const x = away[0] * width * 0.9 * t;
            const y = (away[1] * 0.6 * t + 1.1 * t * t) * height;
            const z = (0.35 + spin * 0.4) * width * t;
            const turn = `rotate3d(${away[1] + spin}, ${spin - away[0]}, ${spin}, ${t * 260}deg)`;
            node.style.transform = `translate3d(${x}px, ${y}px, ${z}px) ${turn}`;
            node.style.opacity = String(Math.min((1 - t) * 4, 1));
        });
    };
};
