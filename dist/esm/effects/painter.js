const vertex = `
attribute vec2 position;
varying vec2 uv;
void main() {
  uv = vec2(position.x, 1.0 - position.y);
  gl_Position = vec4(position * 2.0 - 1.0, 0.0, 1.0);
}`;
const names = ['imageA', 'imageB', 'depthA', 'depthB'];
const getRatio = () => Math.min(window.devicePixelRatio || 1, 2);
/**
 * Draw on the whole canvas.
 */
const setCorners = (gl, program) => {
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
    constructor() {
        this.canvas = document.createElement('canvas');
        this.programs = new Map();
        this.textures = [];
        this.gl = this.canvas.getContext('webgl');
        Object.assign(this.canvas.style, { position: 'absolute', pointerEvents: 'none' });
    }
    /**
     * Compile a shader once.
     */
    compile(gl, fragment) {
        const program = gl.createProgram();
        [vertex, fragment].forEach((source, index) => {
            const shader = gl.createShader(index === 0 ? gl.VERTEX_SHADER : gl.FRAGMENT_SHADER);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            gl.attachShader(program, shader);
        });
        gl.linkProgram(program);
        this.programs.set(fragment, program);
        return program;
    }
    /**
     * Start with an empty canvas.
     *
     * @param width In CSS pixels.
     * @param height In CSS pixels.
     */
    clear(width, height) {
        const { canvas, gl } = this;
        this.textures.forEach((texture) => gl?.deleteTexture(texture));
        this.textures = [];
        canvas.width = Math.round(width * getRatio());
        canvas.height = Math.round(height * getRatio());
        Object.assign(canvas.style, { width: `${width}px`, height: `${height}px` });
    }
    /**
     * Get ready to draw in a part of the canvas.
     *
     * @param fragment The shader.
     * @param pictures The pictures it uses.
     * @param area The part in CSS pixels.
     * @return A function that draws. Null if it isn't possible, for example if a picture is from
     * another site that doesn't allow it.
     */
    prepare(fragment, pictures, area) {
        const { gl, canvas } = this;
        if (!gl || gl.isContextLost()) {
            return null;
        }
        const program = this.programs.get(fragment) || this.compile(gl, fragment);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            return null;
        }
        const textures = [];
        try {
            names.forEach((name) => textures.push(this.load(gl, pictures[name])));
        }
        catch (err) {
            return null;
        }
        const [left, right, top, bottom] = [
            area.x,
            area.x + area.width,
            area.y,
            area.y + area.height,
        ].map((value) => Math.round(value * getRatio()));
        return (values) => {
            gl.useProgram(program);
            setCorners(gl, program);
            // WebGL counts from the bottom.
            gl.viewport(left, canvas.height - bottom, right - left, bottom - top);
            textures.forEach((texture, unit) => {
                gl.activeTexture(gl.TEXTURE0 + unit);
                gl.bindTexture(gl.TEXTURE_2D, texture);
                gl.uniform1i(gl.getUniformLocation(program, names[unit]), unit);
            });
            const numbers = { ...values, aspect: area.width / area.height };
            Object.keys(numbers).forEach((name) => {
                const value = numbers[name];
                const location = gl.getUniformLocation(program, name);
                if (Array.isArray(value)) {
                    gl.uniform2f(location, ...value);
                }
                else {
                    gl.uniform1f(location, value);
                }
            });
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        };
    }
    load(gl, picture) {
        if (!picture) {
            return null;
        }
        const texture = gl.createTexture();
        this.textures.push(texture);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
        [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((wrap) => gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE));
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        return texture;
    }
    destroy() {
        this.canvas.remove();
        this.gl?.getExtension('WEBGL_lose_context')?.loseContext();
        this.gl = null;
    }
}
