import { header } from "./glsl";

const vertex = `#version 300 es
uniform vec2 uSize;
out vec2 vPx;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); // one triangle over the canvas
  vPx = vec2(p.x, 1.0 - p.y) * uSize;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

export interface StripOptions {
  canvas: HTMLCanvasElement;
  img: HTMLImageElement;
  heroEl: HTMLElement;
  seamEl: HTMLElement;
  above: () => number;
  below: () => number;
  fragment: string;
  bleed?: boolean;
  dpr?: number;
}

export default class Strip {
  canvas: HTMLCanvasElement;
  gl: WebGL2RenderingContext;
  program: WebGLProgram;
  img: HTMLImageElement;
  heroEl: HTMLElement;
  seamEl: HTMLElement;
  above: () => number;
  below: () => number;
  bleed: boolean;
  maxDpr: number;
  locations: Record<string, WebGLUniformLocation | null> = {};
  uniforms: Record<string, number | number[]> = {};
  size: [number, number] = [0, 0];
  heroTexture: WebGLTexture | null = null;
  veil: [number, number, number, number] = [0.5, 0.38, 0.62, 0.12];

  constructor({
    canvas,
    img,
    heroEl,
    seamEl,
    above,
    below,
    fragment,
    bleed = true,
    dpr = 1.5,
  }: StripOptions) {
    this.canvas = canvas;
    this.img = img;
    this.heroEl = heroEl;
    this.seamEl = seamEl;
    this.above = above;
    this.below = below;
    this.bleed = bleed;
    this.maxDpr = dpr;

    const gl = canvas.getContext("webgl2", {
      premultipliedAlpha: true,
      antialias: false,
    });
    if (!gl) throw new Error("WebGL 2 is not available");
    this.gl = gl;

    this.program = this.compile(vertex, header + fragment);
    gl.useProgram(this.program);

    this.uniforms = {
      uTravel: 0,
      uProgress: 0,
      uVelocity: 0,
      uPaper: [1, 1, 1], // Pure white paper
    };

    this.initTexture();
    gl.disable(gl.DEPTH_TEST);
    this.resize();
  }

  initTexture() {
    const gl = this.gl;
    this.heroTexture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.heroTexture);

    if (this.img.complete && this.img.naturalWidth > 0) {
      this.uploadImage();
    } else {
      // Placeholder 1x1 white pixel while image loads
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([255, 255, 255, 255])
      );
      this.img.onload = () => {
        this.uploadImage();
        this.resize();
      };
    }

    const loc = gl.getUniformLocation(this.program, "uHero");
    gl.uniform1i(loc, 0);
  }

  uploadImage() {
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.heroTexture);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      this.img
    );
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  compile(vs: string, fs: string): WebGLProgram {
    const gl = this.gl;
    const shader = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(s) || "Shader compile error");
      }
      return s;
    };

    const program = gl.createProgram()!;
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vs));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) || "Program link error");
    }
    return program;
  }

  box() {
    const w = this.heroEl.offsetWidth;
    const h = this.heroEl.offsetHeight;
    const iw = this.img.naturalWidth || w;
    const ih = this.img.naturalHeight || h;
    const scale = Math.max(w / iw, h / ih);
    return {
      x: (w - iw * scale) / 2,
      y: (h - ih * scale) / 2,
      width: iw * scale,
      height: ih * scale,
    };
  }

  resize() {
    const above = Math.round(this.above());
    const below = Math.round(this.below());
    this.seamEl.style.setProperty("--above", `${above}px`);
    this.seamEl.style.setProperty("--below", `${below}px`);

    const width = this.seamEl.clientWidth || window.innerWidth;
    const height = above + below;
    const dpr = Math.min(this.maxDpr, window.devicePixelRatio || 1);

    this.canvas.width = Math.max(1, Math.round(width * dpr));
    this.canvas.height = Math.max(1, Math.round(height * dpr));
    this.size = [width, height];

    if (this.bleed) {
      this.heroEl.style.setProperty("--bleed", `${below}px`);
    }

    const heroHeight = this.heroEl.offsetHeight || window.innerHeight;
    const box = this.box();

    this.uniforms.uHeroBox = [
      box.x,
      box.y - (heroHeight - above),
      box.width,
      box.height,
    ];
    this.uniforms.uHeroSpan = [above - heroHeight, heroHeight];
    this.uniforms.uVeil = [...this.veil];
    this.uniforms.uSize = this.size;
    this.uniforms.uEdge = above;
  }

  render(travel: number, progress: number, velocity: number) {
    const gl = this.gl;
    this.uniforms.uTravel = travel;
    this.uniforms.uProgress = progress;
    this.uniforms.uVelocity = velocity;

    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.useProgram(this.program);

    for (const [name, value] of Object.entries(this.uniforms)) {
      const at = (this.locations[name] ??= gl.getUniformLocation(
        this.program,
        name
      ));
      if (!at) continue;
      if (typeof value === "number") {
        gl.uniform1f(at, value);
      } else if (Array.isArray(value)) {
        if (value.length === 2) gl.uniform2fv(at, value);
        else if (value.length === 3) gl.uniform3fv(at, value);
        else if (value.length === 4) gl.uniform4fv(at, value);
      }
    }

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  dispose() {
    const gl = this.gl;
    if (this.heroTexture) {
      gl.deleteTexture(this.heroTexture);
      this.heroTexture = null;
    }
    if (this.program) {
      gl.deleteProgram(this.program);
    }
  }
}
