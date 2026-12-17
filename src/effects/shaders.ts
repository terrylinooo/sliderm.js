const header = `
precision highp float;
varying vec2 uv;
uniform sampler2D imageA, imageB, depthA, depthB;
uniform float t, aspect, side;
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

// A bit larger, so that the borders stay outside.
vec2 crop(vec2 p) { return 0.5 + (p - 0.5) * 0.92; }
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
