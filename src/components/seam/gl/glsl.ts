export const header = /* glsl */ `#version 300 es
precision highp float;

uniform vec2 uSize;
uniform float uEdge;
uniform float uTravel;
uniform float uProgress;
uniform float uVelocity;
uniform sampler2D uHero;
uniform vec4 uHeroBox;
uniform vec4 uVeil;
uniform vec2 uHeroSpan;
uniform vec3 uPaper;

in vec2 vPx; // this pixel, in CSS px from the canvas's top-left, y down
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Smooth value noise, 0 to 1.
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

// Layered noise, 0 to 1, finer detail at each octave.
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return v / 0.97;
}

// How dark the veil over the photograph is at a height in the canvas
float veil(float y) {
  float t = clamp((y - uHeroSpan.x) / uHeroSpan.y, 0.0, 1.0);
  return t < uVeil.z ? mix(uVeil.x, uVeil.y, t / uVeil.z) : mix(uVeil.y, uVeil.w, (t - uVeil.z) / (1.0 - uVeil.z));
}

// The hero's photograph at a point, as the page draws it (cover, under its veil)
vec3 photo(vec2 px) {
  vec2 uv = clamp((px - uHeroBox.xy) / uHeroBox.zw, 0.0, 1.0);
  return texture(uHero, uv).rgb * (1.0 - veil(px.y));
}

// The seam's colour at a pixel, from how much of it belongs to the photograph (h, 0 to 1)
vec4 paint(vec2 px, float h, vec3 dark) {
  float page = step(px.y, uEdge);
  float a = abs(h - page);
  float near = 1.0 - step(1.0, abs(px.y - uEdge));
  return mix(vec4(mix(dark, uPaper, page) * a, a), vec4(mix(uPaper, dark, h), 1.0), near);
}
`;

export const inkFragment = /* glsl */ `
void main() {
  // Before the page moves, the plain edge.
  if (uProgress <= 0.0) {
    outColor = vec4(0.0);
    return;
  }
  vec2 px = vPx;
  float d = px.y - uEdge; // below the hero's edge, positive
  float down = uSize.y - uEdge; // the room below the edge, px
  float up = uEdge; // the room above it

  // A warped noise field for the lobes, a fine one for the frayed
  // edge, and a few thin runs along the paper's fibres.
  vec2 q = (px + uTravel * vec2(0.08, 0.47)) / 300.0;
  vec2 w = vec2(fbm(q), fbm(q + vec2(5.2, 1.3)));
  float lobes = fbm(q * 1.2 + 2.2 * w);
  float fray = fbm(px / 24.0 + 3.0 * w);
  float runs = pow(fbm(vec2(px.x / 26.0, (px.y - uTravel * 0.16) / 140.0)), 3.0);
  float g = (lobes - 0.42) * 2.8 + (fray - 0.5) * 0.35 + runs * 0.9;

  // How far it has spread
  float spread = smoothstep(0.0, 0.35, uProgress) + min(abs(uVelocity) / 3000.0, 0.35);
  float reach = g > 0.0 ? down * tanh(g * spread * 0.9) : -up * tanh(-g * spread * 0.5);

  float s = d - reach; // in the ink where negative
  float soft = max((0.8 + min(abs(uVelocity) * 0.004, 8.0)) * smoothstep(0.0, 0.03, uProgress), 0.001);
  float h = 1.0 - smoothstep(-soft, soft, s);

  float rim = 1.0 - smoothstep(0.0, 14.0, -s);
  // The ink is the photograph itself
  vec3 dark = photo(px) * (1.0 - 0.45 * rim * step(0.0, d));
  outColor = paint(px, h, dark);
}
`;
