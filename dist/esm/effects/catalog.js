import * as masks from './masks';
import * as moves from './moves';
import { diagonal, outward, scattered } from './order';
import * as pieces from './pieces';
import * as shaders from './shaders';
import { blinds, book, cube, flip, fold, mosaic } from './solid';
/**
 * The effects made of HTML elements. They work with any content.
 */
export const elements = {
    // Solid things
    cube: cube('Y'),
    'cube-up': cube('X'),
    'cube-inside': cube('Y', true),
    flip: flip([0, 1]),
    'flip-up': flip([1, 0]),
    'flip-diagonal': flip([1, 1]),
    book: book('Y'),
    calendar: book('X'),
    fold: fold('Y'),
    'fold-up': fold('X'),
    blinds: blinds('X', 8),
    'blinds-vertical': blinds('Y', 10),
    mosaic: mosaic([1, 1], diagonal),
    'mosaic-random': mosaic([0, 1], scattered),
    'mosaic-center': mosaic([1, 0], outward),
    // Movements
    fade: moves.fade,
    'fade-black': moves.fadeBlack,
    'fade-white': moves.fadeWhite,
    blur: moves.blur,
    zoom: moves.zoom,
    'zoom-out': moves.zoomOut,
    push: moves.push,
    'push-up': moves.pushUp,
    parallax: moves.parallax,
    cover: moves.cover,
    'cover-up': moves.coverUp,
    uncover: moves.uncover,
    'uncover-up': moves.uncoverUp,
    squeeze: moves.squeeze,
    spin: moves.spin,
    newspaper: moves.newspaper,
    swing: moves.swing,
    fall: moves.fall,
    rise: moves.rise,
    hinge: moves.hinge,
    carousel: moves.carousel,
    coverflow: moves.coverflow,
    shuffle: moves.shuffle,
    toss: moves.toss,
    drop: moves.drop,
    depart: moves.depart,
    wheel: moves.wheel,
    // Pieces
    shatter: pieces.shatter,
    explode: pieces.explode,
    assemble: pieces.assemble,
    vortex: pieces.vortex,
    crumble: pieces.crumble,
    bricks: pieces.bricks,
    shred: pieces.shred,
    dominoes: pieces.dominoes,
    'tiles-shrink': pieces.tilesShrink,
    'tiles-spiral': pieces.tilesSpiral,
    'tiles-snake': pieces.tilesSnake,
    checker: pieces.checker,
    diamonds: pieces.diamonds,
    bubbles: pieces.bubbles,
    comb: pieces.comb,
    'comb-wide': pieces.combWide,
    curtain: pieces.curtain,
    stairs: pieces.stairs,
    strips: pieces.strips,
    louver: pieces.louver,
    quarters: pieces.quarters,
    split: pieces.splitWide,
    'split-up': pieces.splitUp,
    doors: pieces.doors,
    'doors-close': pieces.doorsClose,
    hatch: pieces.hatch,
    // Shapes
    iris: masks.iris,
    'iris-close': masks.irisClose,
    star: masks.star,
    heart: masks.heart,
    diamond: masks.diamond,
    hexagon: masks.hexagon,
    triangle: masks.triangle,
    flower: masks.flower,
    gear: masks.gear,
    corner: masks.corner,
    eye: masks.eye,
    barn: masks.barn,
    wipe: masks.wipe,
    'wipe-diagonal': masks.wipeDiagonal,
    'wipe-soft': masks.wipeSoft,
    zigzag: masks.zigzag,
    waves: masks.waves,
    clock: masks.clock,
    propeller: masks.propeller,
    fan: masks.fan,
    dots: masks.dots,
    stripes: masks.stripes,
};
/**
 * The effects drawn with WebGL. They only work with images.
 */
export const pictures = {
    ripple: shaders.ripple,
    burn: shaders.burn,
    liquid: shaders.liquid,
    pixelate: shaders.pixelate,
    glitch: shaders.glitch,
    swirl: shaders.swirl,
    dust: shaders.dust,
    kaleidoscope: shaders.kaleidoscope,
    honeycomb: shaders.honeycomb,
    halftone: shaders.halftone,
    ink: shaders.ink,
    smoke: shaders.smoke,
    melt: shaders.melt,
    wind: shaders.wind,
    channel: shaders.channel,
    beam: shaders.beam,
    hyperspace: shaders.hyperspace,
    glass: shaders.glass,
    neon: shaders.neon,
    frost: shaders.frost,
    globe: shaders.globe,
    curl: shaders.curl,
};
/**
 * The same, but the photos have depth. They also move between the effects.
 */
export const spaces = {
    depth: shaders.dive,
    'depth-orbit': shaders.orbit,
    'depth-scan': shaders.scan,
    'depth-fog': shaders.fog,
    'depth-theater': shaders.theater,
    'depth-focus': shaders.focus,
};
/**
 * The names of all effects.
 */
export const names = [elements, pictures, spaces].flatMap(Object.keys);
