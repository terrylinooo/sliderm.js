import { create, createGroup, ease, shade, stagger } from './stage';
/**
 * The slides are two sides of a cube.
 */
export const cube = (stage) => {
    const { width, sign } = stage;
    const group = createGroup();
    const from = stage.piece('from', {}, group);
    const to = stage.piece('to', {}, group);
    const [shadeFrom, shadeTo] = [shade(from), shade(to)];
    from.style.transform = `translateZ(${width / 2}px)`;
    to.style.transform = `rotateY(${90 * sign}deg) translateZ(${width / 2}px)`;
    stage.node.append(group);
    return (progress) => {
        const t = ease(progress);
        const distance = width / 2 + Math.sin(t * Math.PI) * width * 0.25;
        group.style.transform = `translateZ(${-distance}px) rotateY(${-90 * sign * t}deg)`;
        shadeFrom(t * 0.6);
        shadeTo((1 - t) * 0.6);
    };
};
/**
 * The slides are the front and the back of a card.
 */
export const flip = (stage) => {
    const group = createGroup();
    const shades = [stage.piece('from', {}, group), stage.piece('to', {}, group)].map(shade);
    group.lastElementChild.style.transform = 'rotateY(180deg)';
    stage.node.append(group);
    return (progress) => {
        const t = ease(progress);
        const lift = Math.sin(t * Math.PI);
        group.style.transform = `translateZ(${-lift * stage.width * 0.35}px) rotateY(${-180 * stage.sign * t}deg)`;
        shades.forEach((set) => set(lift * 0.35));
    };
};
/**
 * The slides are the pages of an open book.
 */
export const book = (stage) => {
    const [left, right] = stage.grid(2, 1);
    const hinge = right.x;
    const [turning, opposite] = stage.sign > 0 ? [right, left] : [left, right];
    // What is below the leaf: the next slide where it was, the previous one where it lands.
    const shadeBelow = shade(stage.piece('to', turning));
    const shadeLanding = shade(stage.piece('from', opposite));
    const leaf = createGroup({ transformOrigin: `${hinge}px 50%` });
    const shadeFront = shade(stage.piece('from', turning, leaf));
    const back = stage.piece('to', opposite, leaf);
    const shadeBack = shade(back);
    back.style.transformOrigin = `${hinge - opposite.x}px 50%`;
    back.style.transform = 'rotateY(180deg)';
    stage.node.append(leaf);
    return (progress) => {
        const t = ease(progress);
        leaf.style.transform = `rotateY(${-180 * stage.sign * t}deg)`;
        shadeFront(Math.min(t, 0.5));
        shadeBack(Math.min(1 - t, 0.5));
        shadeBelow(0.5 * Math.max(1 - 2 * t, 0));
        shadeLanding(0.5 * Math.max(2 * t - 1, 0));
    };
};
/**
 * The previous slide is folded like an accordion, while the next one is unfolded beside it.
 */
export const fold = (stage) => {
    const strips = stage.grid(8, 1);
    const build = (side) => strips.map((strip) => {
        const node = stage.piece(side, strip);
        Object.assign(node.style, { left: '0', transformOrigin: '0 50%' });
        return { node, shadow: shade(node), strip };
    });
    const sheets = { from: build('from'), to: build('to') };
    /**
     * @param side Which slide.
     * @param visible How much of its width is visible, between 0 and 1.
     * @param start Where it starts, in pixels.
     */
    const place = (side, visible, start) => {
        const angle = Math.acos(visible);
        sheets[side].forEach(({ node, shadow, strip }, index) => {
            const isEven = index % 2 === 0;
            const x = start + strip.x * visible;
            const z = isEven ? 0 : -(strip.x - strips[index - 1].x) * Math.sin(angle);
            const turn = isEven ? angle : -angle;
            Object.assign(node.style, {
                transform: `translate3d(${x}px, 0, ${z}px) rotateY(${turn}rad)`,
                visibility: visible < 0.001 ? 'hidden' : 'visible',
            });
            shadow(Math.sin(angle) * (isEven ? 0.55 : 0.15));
        });
    };
    return (progress) => {
        const t = ease(progress);
        place('from', 1 - t, stage.sign > 0 ? 0 : stage.width * t);
        place('to', t, stage.sign > 0 ? stage.width * (1 - t) : 0);
    };
};
/**
 * The slides are cut into long bars that turn one after another.
 */
export const blinds = (stage) => {
    const cells = stage.grid(1, 8);
    const bars = cells.map(({ y, height }) => {
        const bar = createGroup({ transformOrigin: `50% ${y + height / 2}px` });
        const from = stage.piece('from', { y, height }, bar);
        const to = stage.piece('to', { y, height }, bar);
        from.style.transform = `translateZ(${height / 2}px)`;
        to.style.transform = `rotateX(${-90 * stage.sign}deg) translateZ(${height / 2}px)`;
        stage.node.append(bar);
        return { bar, height, shades: [shade(from), shade(to)] };
    });
    return (progress) => {
        bars.forEach(({ bar, height, shades }, index) => {
            const row = stage.sign > 0 ? index : bars.length - 1 - index;
            const t = ease(stagger(progress, row / (bars.length - 1), 0.55));
            bar.style.transform = `translateZ(${-height / 2}px) rotateX(${90 * stage.sign * t}deg)`;
            shades[0](t * 0.6);
            shades[1]((1 - t) * 0.6);
        });
    };
};
/**
 * The slides are cut into tiles that flip over in a diagonal wave.
 */
export const mosaic = (stage) => {
    const rows = 5;
    const columns = Math.min(Math.max(Math.round((stage.width / stage.height) * rows), 3), 10);
    const tiles = stage.grid(columns, rows).map((cell) => {
        const { x, y, width, height, column, row } = cell;
        const tile = create({
            left: `${x}px`,
            top: `${y}px`,
            width: `${width}px`,
            height: `${height}px`,
            transformStyle: 'preserve-3d',
        });
        const faces = ['from', 'to'].map((side) => stage.piece(side, cell, tile));
        faces.forEach((face) => Object.assign(face.style, { left: '0', top: '0' }));
        faces[1].style.transform = 'rotate3d(1, 1, 0, 180deg)';
        stage.node.append(tile);
        const distance = (stage.sign > 0 ? column : columns - 1 - column) + row;
        return { tile, width, order: distance / (columns + rows - 2) };
    });
    return (progress) => {
        tiles.forEach(({ tile, width, order }) => {
            const t = ease(stagger(progress, order, 0.45));
            const lift = Math.sin(t * Math.PI) * width * 0.7;
            const angle = 180 * stage.sign * t;
            tile.style.transform = `translateZ(${lift}px) rotate3d(1, 1, 0, ${angle}deg)`;
        });
    };
};
