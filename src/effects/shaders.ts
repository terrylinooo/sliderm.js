const header = `
precision highp float;
varying vec2 uv;
uniform sampler2D imageA, imageB, depthA, depthB;
uniform float t, aspect, side, inset;
uniform vec2 tilt;

float random(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(random(i), random(i + vec2(1, 0)), f.x),
    mix(random(i + vec2(0, 1)), random(i + vec2(1, 1)), f.x), f.y);
}
float clouds(vec2 p) {
  return noise(p) * 0.5 + noise(p * 2.1) * 0.25 + noise(p * 4.3) * 0.15 + noise(p * 8.7) * 0.1;
}

// Look at a picture from another angle. The depth is 1 for what is near, and 0 for what is far.
// Follow the view from the front to the back until it meets the surface.
vec2 look(sampler2D depth, vec2 p, vec2 angle) {
  float before = 0.0;
  for (int i = 0; i <= 40; i++) {
    float level = 1.0 - float(i) / 40.0;
    float gap = level - texture2D(depth, p - angle * (level - 0.4)).r;
    if (gap <= 0.0) {
      float exact = level + (before > gap ? 0.025 * gap / (gap - before) : 0.0);
      return p - angle * (exact - 0.4);
    }
    before = gap;
  }
  return p + angle * 0.4;
}

vec4 A(vec2 p) { return texture2D(imageA, p); }
vec4 B(vec2 p) { return texture2D(imageB, p); }

// 0 at the start and at the end, 1 in the middle.
float arch() { return sin(t * 3.14159); }

// How far a point is in the direction of the movement.
float along() { return side > 0.0 ? 1.0 - uv.x : uv.x; }

// A bit larger, so that the borders stay outside.
vec2 crop(vec2 p) { return 0.5 + (p - 0.5) * (1.0 - inset); }
`;

/**
 * A drop of water falls on the previous slide. The next one appears behind the wave.
 */
export const ripple = `${header}
void main() {
  vec2 ray = (uv - 0.5) * vec2(aspect, 1.0);
  float radius = length(ray);
  float front = t * (length(vec2(aspect, 1.0)) * 0.5 + 0.35) - 0.1;
  float gap = radius - front;
  float wave = sin(gap * 42.0) * exp(-abs(gap) * 7.0) * sin(min(t, 1.0) * 3.14159);
  vec2 p = uv + ray / max(radius, 0.001) * wave * 0.045;
  vec4 color = mix(texture2D(imageB, p), texture2D(imageA, p), smoothstep(-0.06, 0.06, gap));
  gl_FragColor = color + wave * 0.16 * color.a;
}`;

/**
 * The previous slide burns like paper.
 */
export const burn = `${header}
void main() {
  float along = side > 0.0 ? 1.0 - uv.x : uv.x;
  float paper = clouds(uv * vec2(aspect, 1.0) * 5.0) * 0.6 + along * 0.4;
  float rest = paper - (t * 1.25 - 0.15);
  vec4 a = texture2D(imageA, uv);
  a.rgb *= mix(vec3(0.12, 0.06, 0.03), vec3(1.0), smoothstep(0.02, 0.13, rest));
  float flicker = 0.75 + 0.5 * noise(uv * 30.0 + t * 25.0);
  vec3 fire = mix(vec3(1.0, 0.25, 0.02), vec3(1.0, 0.85, 0.35), smoothstep(0.03, 0.0, abs(rest)));
  vec4 color = rest > 0.0 ? a : texture2D(imageB, uv);
  color.rgb += fire * flicker * smoothstep(0.035, 0.0, abs(rest)) * color.a;
  gl_FragColor = color;
}`;

/**
 * The camera moves into the space of a photo, and arrives in the space of the next one.
 */
export const dive = `${header}
void main() {
  vec2 p = crop(uv);
  vec2 ray = p - 0.5;
  vec2 a = look(depthA, p, ray * t * 1.1 + tilt * (1.0 - t));
  vec2 b = look(depthB, p, ray * (t - 1.0) * 0.6);
  // What is near is passed first.
  float near = texture2D(depthA, a).r;
  float gone = smoothstep(0.0, 0.35, t * 1.35 - (1.0 - near) * 0.75 - 0.1);
  gl_FragColor = mix(texture2D(imageA, a), texture2D(imageB, b), gone);
}`;

/**
 * A photo with depth.
 */
export const space = `${header}
void main() {
  gl_FragColor = texture2D(imageA, look(depthA, crop(uv), tilt));
}`;

/**
 * Both slides flow into each other.
 */
export const liquid = `${header}
void main() {
  vec2 flow = vec2(clouds(uv * 3.0 + t), clouds(uv * 3.0 + 7.0 - t)) - 0.5;
  float m = smoothstep(0.0, 1.0, t);
  gl_FragColor = mix(A(uv + flow * m * 0.7), B(uv - flow * (1.0 - m) * 0.7), m);
}`;

export const pixelate = `${header}
void main() {
  float size = exp2(floor(arch() * 5.5)) / 320.0;
  vec2 cell = vec2(size, size * aspect);
  vec2 p = size > 0.004 ? (floor(uv / cell) + 0.5) * cell : uv;
  gl_FragColor = mix(A(p), B(p), smoothstep(0.4, 0.6, t));
}`;

/**
 * A bad video signal.
 */
export const glitch = `${header}
vec4 both(vec2 p) {
  float block = random(floor(vec2(p.x * 6.0, p.y * 14.0)) + floor(t * 14.0));
  return mix(A(p), B(p), step(block, smoothstep(0.25, 0.75, t)));
}
void main() {
  float power = arch();
  float time = floor(t * 22.0);
  float line = floor(uv.y * 24.0);
  float jump = (random(vec2(line, time)) - 0.5) * step(0.65, random(vec2(time, line))) * power;
  vec2 p = uv + vec2(jump * 0.35, 0.0);
  vec2 split = vec2(0.02 * power * random(vec2(time)), 0.0);
  vec4 color = both(p);
  color.r = both(p + split).r;
  color.b = both(p - split).b;
  gl_FragColor = color * (1.0 - 0.12 * power * step(0.5, fract(uv.y * 120.0)));
}`;

export const swirl = `${header}
void main() {
  vec2 ray = (uv - 0.5) * vec2(aspect, 1.0);
  float angle = arch() * 9.0 * side * pow(max(1.0 - length(ray) / 1.1, 0.0), 2.0);
  ray = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * ray;
  vec2 p = ray / vec2(aspect, 1.0) + 0.5;
  gl_FragColor = mix(A(p), B(p), smoothstep(0.3, 0.7, t));
}`;

/**
 * The previous slide becomes dust in the wind.
 */
export const dust = `${header}
void main() {
  vec2 grain = floor(uv * vec2(aspect, 1.0) * 220.0);
  float start = along() * 0.6 + clouds(uv * 6.0) * 0.35;
  float gone = clamp((t * 1.35 - start) / 0.4, 0.0, 1.0);
  vec2 wind = vec2(side * 0.35, 0.18) * gone * gone * (0.4 + random(grain));
  vec4 a = A(uv + wind + (random(grain + 3.0) - 0.5) * gone * 0.06);
  gl_FragColor = mix(a, B(uv), step(random(grain + 9.0), gone));
}`;

export const kaleidoscope = `${header}
void main() {
  vec2 ray = (uv - 0.5) * vec2(aspect, 1.0);
  float angle = atan(ray.y, ray.x) + t * 2.0;
  float part = 3.14159 / 4.0;
  angle = abs(mod(angle, part * 2.0) - part);
  vec2 mirrored = vec2(cos(angle), sin(angle)) * length(ray) / vec2(aspect, 1.0) * 0.8 + 0.5;
  vec2 p = mix(uv, mirrored, smoothstep(0.0, 0.35, arch() - 0.15));
  gl_FragColor = mix(A(p), B(p), smoothstep(0.35, 0.65, t));
}`;

export const honeycomb = `${header}
void main() {
  vec2 p = uv * vec2(aspect, 1.0) * 9.0;
  vec2 size = vec2(1.0, 1.732);
  vec2 a = mod(p, size) - size * 0.5, b = mod(p - size * 0.5, size) - size * 0.5;
  vec2 cell = dot(a, a) < dot(b, b) ? a : b;
  vec2 center = (p - cell) / 9.0 / vec2(aspect, 1.0);
  vec2 d = abs(cell);
  float edge = max(dot(d, size * 0.5), d.x) * 2.0;
  float start = length((center - 0.5) * vec2(aspect, 1.0)) * 0.55 + random(center) * 0.12;
  float own = clamp((t * 1.2 - start) / 0.35, 0.0, 1.0);
  vec4 color = mix(A(uv), B(uv), step(edge, own * 1.05));
  color.rgb += smoothstep(0.12, 0.0, abs(edge - own)) * step(0.01, own) * step(own, 0.99) * 0.5;
  gl_FragColor = color;
}`;

/**
 * Printed dots get larger.
 */
export const halftone = `${header}
void main() {
  vec2 p = mat2(0.866, 0.5, -0.5, 0.866) * (uv * vec2(aspect, 1.0)) * 34.0;
  float own = clamp((t * 1.5 - along() * 0.5), 0.0, 1.0);
  float hole = length(fract(p) - 0.5);
  gl_FragColor = mix(A(uv), B(uv), smoothstep(0.04, -0.04, hole - own * 0.78 + 0.03));
}`;

/**
 * Ink spreads in water.
 */
export const ink = `${header}
void main() {
  vec2 p = uv * vec2(aspect, 1.0);
  vec2 bent = p + vec2(clouds(p * 3.0), clouds(p * 3.0 + 5.0)) * 0.5;
  float shape = clouds(bent * 4.0) * 0.55 + length((uv - 0.5) * vec2(aspect, 1.0)) * 0.5;
  float rest = shape - t * 1.35 + 0.12;
  vec4 a = A(uv), b = B(uv);
  a.rgb *= 1.0 - 0.85 * smoothstep(0.22, 0.02, rest);
  gl_FragColor = mix(b, a, smoothstep(-0.02, 0.02, rest));
}`;

/**
 * The previous slide goes up in smoke.
 */
export const smoke = `${header}
void main() {
  float rise = smoothstep(0.0, 1.0, t);
  vec2 p = uv + vec2(clouds(uv * 5.0 + vec2(0.0, t * 3.0)) - 0.5, rise * 0.25) * rise * 0.6;
  float fog = clouds(uv * 4.0 + vec2(0.0, t * 4.0));
  float m = smoothstep(fog - 0.25, fog + 0.25, t * 1.5 - 0.25);
  vec4 color = mix(A(p), B(uv), m);
  gl_FragColor = color + vec4(vec3(fog * arch() * 0.25), 0.0) * color.a;
}`;

/**
 * The previous slide melts and runs down.
 */
export const melt = `${header}
void main() {
  float column = floor(uv.x * 90.0);
  float delay = random(vec2(column)) * 0.12 + noise(vec2(uv.x * 9.0, 2.0)) * 0.4;
  float way = max(t * 1.6 - delay, 0.0);
  way *= way;
  gl_FragColor = uv.y < way ? B(uv) : A(uv - vec2(0.0, way));
}`;

export const wind = `${header}
void main() {
  float row = noise(vec2(uv.y * 160.0, 1.0)) * 0.6 + noise(vec2(uv.y * 25.0, 4.0)) * 0.4;
  float front = along() - t * 1.5 + row * 0.5;
  float m = smoothstep(0.0, -0.12, front);
  vec2 drag = vec2(side * smoothstep(0.2, 0.0, abs(front)) * 0.12, 0.0);
  gl_FragColor = mix(A(uv + drag), B(uv), m);
}`;

/**
 * An old television changes the channel.
 */
export const channel = `${header}
void main() {
  float power = smoothstep(0.35, 1.0, arch());
  vec2 p = vec2(uv.x + (noise(vec2(uv.y * 40.0, t * 60.0)) - 0.5) * 0.12 * power,
    fract(uv.y + power * smoothstep(0.3, 0.7, t) * 2.0 * step(0.02, 1.0 - t)));
  vec4 color = mix(A(vec2(p.x, t < 0.5 ? p.y : uv.y)), B(vec2(p.x, t < 0.5 ? uv.y : p.y)), step(0.5, t));
  float snow = random(floor(uv * vec2(aspect, 1.0) * 260.0) + floor(t * 40.0));
  color.rgb = mix(color.rgb, vec3(snow) * color.a, power * 0.65);
  gl_FragColor = color * (1.0 - 0.2 * power * step(0.5, fract(uv.y * 150.0)));
}`;

/**
 * A beam of light passes by.
 */
export const beam = `${header}
void main() {
  float gap = along() + (uv.y - 0.5) * 0.35 - (t * 1.9 - 0.45);
  vec4 color = mix(A(uv), B(uv), smoothstep(0.02, -0.02, gap));
  float glow = exp(-abs(gap) * 14.0) + exp(-abs(gap) * 4.0) * 0.35;
  gl_FragColor = color + vec4(vec3(1.0, 0.86, 0.6) * glow * arch() * 1.6, 0.0) * color.a;
}`;

/**
 * The colors run apart at high speed.
 */
export const hyperspace = `${header}
vec4 both(float scale) {
  vec2 p = 0.5 + (uv - 0.5) * scale;
  return mix(A(p), B(p), smoothstep(0.4, 0.6, t));
}
void main() {
  float power = arch() * arch();
  vec4 color = vec4(0.0);
  for (int i = 0; i < 14; i++) {
    float k = float(i) / 13.0;
    vec4 one = both(1.0 - power * (0.15 + k * 0.6));
    vec3 tint = vec3(1.0 - k, 1.0 - abs(k * 2.0 - 1.0), k) * 2.0;
    color += vec4(one.rgb * mix(vec3(1.0), tint, power), one.a);
  }
  gl_FragColor = color / 14.0;
}`;

/**
 * Seen through fluted glass.
 */
export const glass = `${header}
void main() {
  float count = 22.0;
  float groove = fract(uv.x * count) - 0.5;
  float power = smoothstep(0.0, 0.3, t) * smoothstep(1.0, 0.7, t);
  vec2 p = uv + vec2(groove * 0.22 * power, 0.0);
  float m = smoothstep(-0.15, 0.15, t * 1.6 - 0.3 - along() + groove * 0.3);
  vec4 color = mix(A(p), B(p), m);
  gl_FragColor = color * (1.0 + groove * 0.35 * power);
}`;

/**
 * Only the outlines of the slides glow for a moment.
 */
export const neon = `${header}
vec4 both(vec2 p) { return mix(A(p), B(p), smoothstep(0.35, 0.65, t)); }
void main() {
  vec2 d = vec2(0.0025, 0.0025 * aspect);
  vec3 x = both(uv + vec2(d.x, 0.0)).rgb - both(uv - vec2(d.x, 0.0)).rgb;
  vec3 y = both(uv + vec2(0.0, d.y)).rgb - both(uv - vec2(0.0, d.y)).rgb;
  float line = smoothstep(0.08, 0.5, length(x) + length(y));
  vec3 hue = 0.5 + 0.5 * cos(6.283 * (uv.x * 0.8 + uv.y * 0.4 + t + vec3(0.0, 0.33, 0.67)));
  vec4 color = both(uv);
  float power = smoothstep(0.05, 0.4, t) * smoothstep(0.95, 0.6, t);
  gl_FragColor = vec4(mix(color.rgb, line * hue * 1.8 * color.a, power), color.a);
}`;

/**
 * Ice flowers grow on a window, and melt again.
 */
export const frost = `${header}
void main() {
  float power = arch();
  vec2 q = uv * vec2(aspect, 1.0);
  float edge = max(abs(uv.x - 0.5), abs(uv.y - 0.5)) * 2.0;
  float ice = smoothstep(0.0, 0.4, power * 1.9 - 1.0 + edge * 0.6 + (clouds(q * 9.0) - 0.5) * 0.7);
  vec2 bend = (vec2(random(floor(q * 130.0)), random(floor(q * 130.0) + 4.0)) - 0.5) * 0.09 * ice;
  vec4 color = mix(A(uv + bend), B(uv + bend), smoothstep(0.4, 0.6, t));
  gl_FragColor = mix(color, vec4(0.86, 0.94, 1.0, 1.0) * color.a, ice * (0.25 + clouds(q * 24.0) * 0.4));
}`;

/**
 * The previous slide becomes a planet that turns into the next one.
 */
export const globe = `${header}
void main() {
  vec2 ray = (uv - 0.5) * vec2(aspect, 1.0);
  float shrink = smoothstep(0.0, 0.35, t) * smoothstep(1.0, 0.65, t);
  float size = mix(length(vec2(aspect, 1.0)) * 0.5 + 0.02, 0.42, shrink);
  float radius = length(ray) / size;
  if (radius > 1.0) {
    float star = step(0.9965, random(floor(ray * 190.0)));
    gl_FragColor = vec4(vec3(star * 0.8) + vec3(0.01, 0.015, 0.04), 1.0);
    return;
  }
  float front = sqrt(1.0 - radius * radius);
  vec2 ball = vec2(atan(ray.x / size, front) / 3.14159, asin(clamp(ray.y / size, -1.0, 1.0)) / 3.14159);
  float turn = smoothstep(0.25, 0.75, t) * 2.0 * side;
  vec2 p = mix(uv, ball + 0.5, shrink);
  float x = p.x + turn * shrink;
  // Two slides side by side around the planet.
  float m = shrink > 0.99 ? step(1.0, mod(side > 0.0 ? x : 1.0 - x, 2.0)) : step(0.5, t);
  p.x = shrink > 0.99 ? fract(x) : p.x;
  vec4 color = mix(A(p), B(p), m);
  gl_FragColor = vec4(color.rgb * mix(1.0, 0.15 + front, shrink), color.a);
}`;

/**
 * A corner of the paper is rolled up.
 */
export const curl = `${header}
void main() {
  vec2 space = vec2(aspect, 1.0);
  vec2 p = vec2(side > 0.0 ? uv.x : 1.0 - uv.x, uv.y) * space;
  vec2 n = normalize(vec2(1.0, 0.35));
  float radius = 0.13;
  float roll = mix(dot(space, n) + 0.01, -radius * 3.3, smoothstep(0.0, 1.0, t));
  float u = dot(p, n), d = u - roll;
  float flat_ = 0.0, shadow = 1.0;
  vec2 front = p, back = vec2(-9.0);
  if (d > 0.0 && d < radius) {
    float angle = asin(d / radius);
    front = p + n * (angle * radius - d);
    back = p + n * ((3.14159 - angle) * radius - d);
    flat_ = d / radius;
  } else if (d <= 0.0) {
    back = p + n * (3.14159 * radius - 2.0 * d);
  }
  front /= space;
  back /= space;
  bool isBack = all(greaterThanEqual(back, vec2(0.0))) && all(lessThanEqual(back, vec2(1.0)));
  bool isFront = d < radius && all(lessThanEqual(front, vec2(1.0))) && front.y >= 0.0;
  vec2 s = vec2(side, 1.0), o = vec2(side > 0.0 ? 0.0 : 1.0, 0.0);
  if (isBack) {
    vec4 color = A(o + back * s);
    gl_FragColor = vec4(mix(color.rgb, vec3(0.95) * color.a, 0.72) * (0.72 + 0.28 * sqrt(1.0 - flat_ * flat_)), color.a);
  } else if (isFront) {
    gl_FragColor = A(o + front * s) * (1.0 - flat_ * 0.35) * (1.0 - 0.3 * smoothstep(-0.1, 0.0, d) * step(d, 0.0) * step(0.02, t));
  } else {
    gl_FragColor = B(uv) * mix(0.55, 1.0, smoothstep(0.0, 0.25, d - radius * step(radius, d)));
  }
}`;

/**
 * A scanner goes through the space of a photo, from the front to the back.
 */
export const scan = `${header}
void main() {
  vec2 p = crop(uv);
  vec2 a = look(depthA, p, tilt * (1.0 - t)), b = look(depthB, p, vec2(0.0));
  float gap = mix(texture2D(depthA, a).r, texture2D(depthB, b).r, t) - (1.15 - t * 1.3);
  vec4 color = mix(A(a), B(b), smoothstep(-0.01, 0.01, gap));
  float mesh = step(0.9, max(fract(uv.x * 40.0 * aspect), fract(uv.y * 40.0)));
  float glow = exp(-abs(gap) * 45.0) + exp(-abs(gap) * 12.0) * mesh * 0.8;
  gl_FragColor = color + vec4(vec3(0.15, 0.85, 1.0) * glow * smoothstep(0.0, 0.1, arch()), 0.0) * color.a;
}`;

/**
 * Fog comes from the back, and goes away again.
 */
export const fog = `${header}
void main() {
  vec2 p = crop(uv);
  vec2 a = look(depthA, p, tilt * (1.0 - t) + (p - 0.5) * t * 0.35);
  vec2 b = look(depthB, p, (p - 0.5) * (t - 1.0) * 0.35);
  float m = step(0.5, t);
  float near = mix(texture2D(depthA, a).r, texture2D(depthB, b).r, m);
  float drift = clouds(uv * vec2(aspect, 1.0) * 3.0 + vec2(t * 2.0, 0.0)) - 0.5;
  float thick = smoothstep(near - 0.35, near + 0.25, arch() * 1.6 - 0.35 + drift * 0.5 * arch());
  vec4 color = mix(A(a), B(b), m);
  gl_FragColor = mix(color, vec4(0.82, 0.87, 0.92, 1.0) * color.a, thick);
}`;

/**
 * The photo is a paper theater. Its layers are pulled out one after another.
 */
export const theater = `${header}
void main() {
  vec2 p = crop(uv);
  vec2 b = look(depthB, p, (p - 0.5) * (t - 1.0) * 0.3);
  vec4 color = B(b);
  for (int i = 0; i < 6; i++) {
    float level = float(i) / 6.0;
    float own = smoothstep(0.0, 1.0, clamp((t * 1.5 - (1.0 - level) * 0.6) / 0.8, 0.0, 1.0));
    vec2 q = p + vec2(side * own * 1.2, 0.0) + tilt * (1.0 - t) * (0.4 - level);
    float depth = texture2D(depthA, q).r;
    float isPart = step(level, depth) * step(0.0, q.x) * step(q.x, 1.0);
    vec4 part = A(q) * (1.0 - 0.35 * smoothstep(0.03, 0.0, depth - level) * step(0.01, t) * step(0.1, level));
    color = mix(color, part, isPart * step(own, 0.999));
  }
  gl_FragColor = color;
}`;

/**
 * The camera goes around the things in a photo, and arrives in the next one.
 */
export const orbit = `${header}
void main() {
  vec2 p = 0.5 + (uv - 0.5) * (1.0 - inset - arch() * 0.14);
  vec2 a = look(depthA, p, vec2(-side * 0.55 * t, 0.0) + tilt * (1.0 - t));
  vec2 b = look(depthB, p, vec2(side * 0.55 * (1.0 - t), 0.0));
  gl_FragColor = mix(A(a), B(b), smoothstep(0.3, 0.7, t)) * (1.0 - arch() * 0.15);
}`;

/**
 * The lens changes its focus, from the front to the back.
 */
export const focus = `${header}
vec4 soft(sampler2D image, vec2 p, float size) {
  vec4 color = vec4(0.0);
  for (int i = 0; i < 28; i++) {
    float angle = float(i) * 2.39996;
    vec2 way = vec2(cos(angle), sin(angle) * aspect) * sqrt((float(i) + 0.5) / 28.0);
    vec4 one = texture2D(image, p + way * size);
    color += one * one;
  }
  return sqrt(color / 28.0);
}
void main() {
  vec2 p = crop(uv);
  vec2 a = look(depthA, p, tilt * (1.0 - t)), b = look(depthB, p, vec2(0.0));
  float nearA = texture2D(depthA, a).r, nearB = texture2D(depthB, b).r;
  float sizeA = smoothstep(0.0, 0.45, t) * (0.35 + nearA) * 0.035;
  float sizeB = smoothstep(1.0, 0.55, t) * (0.35 + nearB) * 0.035;
  gl_FragColor = mix(soft(imageA, a, sizeA), soft(imageB, b, sizeB), smoothstep(0.35, 0.65, t));
}`;
