const vertex = `
attribute vec2 position;
varying vec2 uv;
void main() {
  uv = vec2(position.x, 1.0 - position.y);
  gl_Position = vec4(position * 2.0 - 1.0, 0.0, 1.0);
}`;

const names = ['imageA', 'imageB', 'depthA', 'depthB'] as const;

export type Textures = Partial<Record<typeof names[number], HTMLCanvasElement>>;

/**
 * Draw on the whole canvas.
 */
const setCorners = (gl: WebGLRenderingContext, program: WebGLProgram) => {
  if (!gl.getParameter(gl.ARRAY_BUFFER_BINDING)) {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  }
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
};

/**
 * Draws pictures with WebGL. A slider has only one, because browsers limit their number.
 */
export default class Painter {
  canvas = document.createElement('canvas');

  private gl: WebGLRenderingContext | null;

  private programs = new Map<string, WebGLProgram>();

  private program: WebGLProgram | null = null;

  private textures: WebGLTexture[] = [];

  constructor() {
    this.gl = this.canvas.getContext('webgl');
    Object.assign(this.canvas.style, { position: 'absolute', pointerEvents: 'none' });
  }

  /**
   * Compile a shader once.
   */
  private compile(gl: WebGLRenderingContext, fragment: string) {
    const program = gl.createProgram() as WebGLProgram;
    [vertex, fragment].forEach((source, index) => {
      const shader = gl.createShader(
        index === 0 ? gl.VERTEX_SHADER : gl.FRAGMENT_SHADER,
      ) as WebGLShader;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.linkProgram(program);
    this.programs.set(fragment, program);
    return program;
  }

  /**
   * Get ready to draw.
   *
   * @param fragment The shader.
   * @param textures The pictures it uses.
   * @param width In CSS pixels.
   * @param height In CSS pixels.
   * @return Whether it's possible. Not if a picture is from another site that doesn't allow it.
   */
  prepare(fragment: string, textures: Textures, width: number, height: number) {
    const { gl, canvas } = this;
    if (!gl || gl.isContextLost()) {
      return false;
    }
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    Object.assign(canvas.style, { width: `${width}px`, height: `${height}px` });
    gl.viewport(0, 0, canvas.width, canvas.height);

    const program = this.programs.get(fragment) || this.compile(gl, fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      return false;
    }
    this.program = program;
    gl.useProgram(program);
    setCorners(gl, program);
    gl.uniform1f(gl.getUniformLocation(program, 'aspect'), width / height);
    try {
      names.forEach((name, unit) => this.load(gl, program, name, unit, textures[name]));
    } catch (err) {
      return false;
    }
    return true;
  }

  private load(
    gl: WebGLRenderingContext,
    program: WebGLProgram,
    name: string,
    unit: number,
    picture?: HTMLCanvasElement,
  ) {
    if (!picture) {
      return;
    }
    this.textures[unit] = this.textures[unit] || gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, this.textures[unit]);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((wrap) =>
      gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE),
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
  }

  /**
   * Draw with the prepared shader.
   *
   * @param values The numbers it uses.
   */
  draw(values: Record<string, number | [number, number]>) {
    const { gl, program } = this;
    if (!gl || !program) {
      return;
    }
    Object.keys(values).forEach((name) => {
      const value = values[name];
      const location = gl.getUniformLocation(program, name);
      if (Array.isArray(value)) {
        gl.uniform2f(location, ...value);
      } else {
        gl.uniform1f(location, value);
      }
    });
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  destroy() {
    this.canvas.remove();
    this.gl?.getExtension('WEBGL_lose_context')?.loseContext();
    this.gl = null;
  }
}
