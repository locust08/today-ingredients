/**
 * Water ripple that follows the mouse over a photo, like the Chemlab homepage (BugHerd #5, #7:
 * "when user hover the images will move according to the cursor"). A WebGL canvas is laid over
 * each [data-ripple] box and redraws its photo with a ring distortion around the pointer.
 * Mouse only; off under reduced motion or without WebGL (the plain photo stays).
 */
const VERT = 'attribute vec2 p; varying vec2 v; void main(){ v = p * 0.5 + 0.5; v.y = 1.0 - v.y; gl_Position = vec4(p, 0.0, 1.0); }';
const FRAG = `precision mediump float;
varying vec2 v; uniform sampler2D img; uniform vec2 size, mouse; uniform vec4 rect; uniform float time, power;
void main(){
  vec2 px = v * size;
  vec2 d = px - mouse;
  float dist = length(d) + 0.001;
  float wave = sin(dist * 0.085 - time * 7.0) * exp(-dist / 110.0) * power * 11.0;
  vec2 q = px + d / dist * wave;
  gl_FragColor = texture2D(img, (q - rect.xy) / rect.zw);
}`;

function setup(box: HTMLElement, img: HTMLImageElement): void {
  const canvas = document.createElement('canvas');
  canvas.className = 'ripple-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl', { premultipliedAlpha: false });
  if (!gl) return;

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERT));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(program, n);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) {
    gl.texParameteri(gl.TEXTURE_2D, k, val);
  }
  try {
    // Large photos are scaled down first: textures have a size limit.
    const scale = Math.min(1, 2048 / Math.max(img.naturalWidth, img.naturalHeight));
    const small = document.createElement('canvas');
    small.width = Math.round(img.naturalWidth * scale);
    small.height = Math.round(img.naturalHeight * scale);
    small.getContext('2d')!.drawImage(img, 0, 0, small.width, small.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, small);
  } catch {
    return;
  }
  img.insertAdjacentElement('afterend', canvas);

  let mouse = [0, 0];
  let inside = false;
  let power = 0;
  let frame = 0;

  const draw = (t: number) => {
    power += ((inside ? 1 : 0) - power) * 0.06;
    const w = box.clientWidth;
    const h = box.clientHeight;
    const dpr = Math.min(2, devicePixelRatio || 1);
    if (canvas.width !== Math.round(w * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    gl.viewport(0, 0, canvas.width, canvas.height);
    // Where the photo sits inside the box, honouring object-fit: cover and crop offsets.
    let [x, y, iw, ih] = [img.offsetLeft, img.offsetTop, img.offsetWidth, img.offsetHeight];
    if (getComputedStyle(img).objectFit === 'cover') {
      const s = Math.max(iw / img.naturalWidth, ih / img.naturalHeight);
      const [cw, ch] = [img.naturalWidth * s, img.naturalHeight * s];
      [x, y, iw, ih] = [x + (iw - cw) / 2, y + (ih - ch) / 2, cw, ch];
    }
    gl.uniform2f(u('size'), w, h);
    gl.uniform2f(u('mouse'), mouse[0], mouse[1]);
    gl.uniform4f(u('rect'), x, y, iw, ih);
    gl.uniform1f(u('time'), t / 1000);
    gl.uniform1f(u('power'), power);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    canvas.style.opacity = String(Math.min(1, power * 4));
    if (inside || power > 0.004) frame = requestAnimationFrame(draw);
    else { frame = 0; canvas.style.opacity = '0'; }
  };

  box.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    // offsetX/Y follow the (slightly rotated) photo; add the photo's offset within the box.
    mouse = [e.offsetX + img.offsetLeft, e.offsetY + img.offsetTop];
    inside = true;
    if (!frame) frame = requestAnimationFrame(draw);
  });
  box.addEventListener('pointerleave', () => { inside = false; });
}

export function initRipple(root: ParentNode = document): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover)').matches) return;
  root.querySelectorAll<HTMLElement>('[data-ripple]').forEach((box) => {
    const img = box.querySelector('img');
    if (!img) return;
    // Set up on first hover, once the photo has loaded.
    box.addEventListener('pointerenter', () => {
      if (img.complete && img.naturalWidth) setup(box, img);
      else img.addEventListener('load', () => setup(box, img), { once: true });
    }, { once: true });
  });
}
