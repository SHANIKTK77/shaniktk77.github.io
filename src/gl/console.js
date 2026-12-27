// The hero's handheld: a small WebGL 1 renderer with no libraries. One mesh, one draw call.
// It shows real game screenshots on its screen, turns toward the pointer, and watches its own
// frame time so it can lower the render resolution on a slow device, the same trick a game
// uses on a cheap phone. Those numbers are published for the hero's readout.
import { buildConsole, STRIDE } from "./mesh";

const VERTEX = `
attribute vec3 a_pos;
attribute vec3 a_normal;
attribute vec2 a_extra;
attribute float a_material;

uniform mat3 u_turn;
uniform vec4 u_view;            // offset x, y (clip space), scale x, y
uniform float u_time;
uniform float u_press;

varying vec3 v_normal;
varying vec3 v_pos;
varying vec3 v_local;
varying vec2 v_extra;
varying float v_material;

const float CAMERA = 9.0;
// Standard perspective depth with the near plane at 4 and the far one at 14
const float DEPTH_A = 1.8;
const float DEPTH_B = 11.2;

void main() {
  vec3 p = a_pos;
  if (a_material > 6.5) p.z -= u_press * 0.07;                       // the action button
  else if (a_material > 5.5) p.y += sin(u_time * 0.7 + a_extra.x) * 0.09;  // loose pixels
  v_local = p;
  p = u_turn * p;
  v_normal = u_turn * a_normal;
  v_pos = p;
  v_extra = a_extra;
  v_material = a_material;
  float w = CAMERA - p.z;
  // Offset is multiplied by w so it survives the perspective divide
  gl_Position = vec4(p.xy * u_view.zw * CAMERA + u_view.xy * w, DEPTH_A * w - DEPTH_B, w);
}
`;

const FRAGMENT = `
precision mediump float;

uniform sampler2D u_from;
uniform sampler2D u_to;
uniform float u_mix;
uniform vec3 u_shell;
uniform vec3 u_dark;
uniform vec3 u_lime;

varying vec3 v_normal;
varying vec3 v_pos;
varying vec3 v_local;
varying vec2 v_extra;
varying float v_material;

// A photo studio in a function: dark navy room, a softbox overhead, a cold strip on the left
// and a faint lime bounce from below right
vec3 studio(vec3 d) {
  vec3 room = mix(vec3(0.04, 0.05, 0.08), vec3(0.24, 0.27, 0.35), smoothstep(-0.6, 1.0, d.y));
  float top = smoothstep(0.35, 0.75, d.y) * smoothstep(-0.5, 0.1, d.z) * smoothstep(0.85, 0.3, abs(d.x));
  float strip = smoothstep(0.55, 0.85, -d.x) * smoothstep(0.8, 0.2, abs(d.y));
  float bounce = smoothstep(0.35, 0.95, d.x) * smoothstep(0.3, -0.5, d.y);
  return room + vec3(1.0, 1.02, 1.08) * top + vec3(0.45, 0.58, 0.85) * strip + u_lime * bounce * 0.35;
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec3 n = normalize(v_normal);
  vec3 view = normalize(vec3(0.0, 0.0, 9.0) - v_pos);
  vec3 bounce = reflect(-view, n);
  float fresnel = pow(1.0 - max(dot(n, view), 0.0), 4.0);

  vec3 base = u_shell;
  float gloss = 0.16;
  float glow = 0.0;
  if (v_material > 6.5) { base = u_lime; gloss = 0.2; glow = 0.35; }
  else if (v_material > 5.5) { base = mix(u_dark * 2.2, u_lime, v_extra.y); gloss = 0.15; glow = v_extra.y * 0.25; }
  else if (v_material > 4.5) { base = u_dark * 1.5; gloss = 0.3; }
  else if (v_material > 3.5) {
    // Screenshots change over in blocks, like tiles streaming in
    float block = hash(floor(v_extra * vec2(32.0, 18.0)));
    vec3 a = texture2D(u_from, v_extra).rgb;
    vec3 b = texture2D(u_to, v_extra).rgb;
    vec3 color = mix(a, b, step(block, u_mix * 1.001 - 0.0005));
    vec2 edge = abs(v_extra - 0.5) * 2.0;
    color *= 1.0 - 0.25 * pow(max(edge.x, edge.y), 8.0);
    gl_FragColor = vec4(color + studio(bounce) * (0.05 + fresnel * 0.5), 1.0);
    return;
  }
  else if (v_material > 2.5) { base = u_lime; gloss = 0.1; glow = 0.6; }
  else if (v_material > 1.5) { base = u_dark * 1.15; gloss = 0.08; }
  else if (v_material > 0.5) { base = u_dark; gloss = 0.28; }

  float key = max(dot(n, normalize(vec3(-0.45, 0.4, 0.8))), 0.0);
  float cold = max(dot(n, normalize(vec3(-1.0, 0.1, -0.1))), 0.0);
  vec3 light = vec3(0.20, 0.22, 0.27) + vec3(0.95, 0.94, 0.92) * key + vec3(0.14, 0.22, 0.42) * cold;
  // Falls off toward the lower right, so the pale front isn't one flat tone
  light *= 0.55 + 0.45 * smoothstep(3.0, -2.4, v_local.x - v_local.y);

  vec3 color = base * mix(light, vec3(1.0), glow) + studio(bounce) * (gloss + fresnel * 0.6);
  gl_FragColor = vec4(color, 1.0);
}
`;

const MAX_DPR = 2;
const MIN_FRAMES = 40; // frames averaged before the frame rate is worth showing
const MIN_SCALE = 0.5;
const STEP = 0.8;
const POSE = { yaw: -0.42, pitch: 0.2, roll: 0.13 };
const WIDTH = 5.0; // the device plus a little air, in model units

export function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec((hex || "").trim());
  if (!m) return [0.5, 0.5, 0.5];
  const n = parseInt(m[1], 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

// Column-major rotation: roll, then pitch, then yaw
export function rotation(yaw, pitch, roll) {
  const [cy, sy, cp, sp, cr, sr] = [yaw, pitch, roll].flatMap((a) => [Math.cos(a), Math.sin(a)]);
  return new Float32Array([
    cy * cr + sy * sp * sr, cp * sr, -sy * cr + cy * sp * sr,
    -cy * sr + sy * sp * cr, cp * cr, sy * sr + cy * sp * cr,
    sy * cp, -sp, cy * cp,
  ]);
}

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
    throw new Error(gl.getShaderInfoLog(shader) || "Shader failed to compile");
  }
  return shader;
}

// `anchor` is an ordinary element the layout positions; the device is drawn over it, on a
// canvas that covers the whole hero so nothing is ever cut off at an edge.
// Returns null when WebGL isn't available; the hero then shows the screenshot on its own.
// Dynamic resolution: drop the render scale when frames run long, win it back slowly.
// `slowest` is the longest frame seen while dropping. If the lowest scale is barely faster than
// that, pixels aren't the problem (the browser is capping the frame rate, say), so go back to
// full resolution and stay there (Infinity) until frames are comfortable again.
export function nextScale(scale, slowest, avg, sinceLast) {
  if (avg < 1000 / 57) {
    const climb = scale < 1 && sinceLast > 6000;
    return { scale: climb ? Math.min(1, scale / STEP) : scale, slowest: 0 };
  }
  if (avg <= 1000 / 45 || sinceLast < 1500 || slowest === Infinity) return { scale, slowest };
  if (scale > MIN_SCALE) return { scale: Math.max(MIN_SCALE, scale * STEP), slowest: Math.max(slowest, avg) };
  return avg > slowest * 0.9 ? { scale: 1, slowest: Infinity } : { scale, slowest };
}

export function createConsole(canvas, anchor, { animate = true, onStats } = {}) {
  let gl = null;
  try {
    gl = canvas.getContext("webgl", { antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    gl = null;
  }
  if (!gl) return null;

  const mesh = buildConsole();
  const vertexCount = mesh.length / STRIDE;
  let uniforms = {};
  let textures = [];
  let images = [null, null]; // kept so a restored context can upload them again
  let colors = { shell: [0.7, 0.7, 0.7], dark: [0.1, 0.1, 0.1], lime: [0.6, 1, 0] };

  let raf = 0;
  let running = false;
  let lost = false;
  let last = 0;
  let clock = 0;
  let mix = 1;
  let press = 0;
  let entrance = animate ? 1 : 0; // 1 -> 0 as the device turns in to face you
  let scroll = 0;
  let scale = 1;
  let slowest = 0;
  let avg = 16.7; // a starting guess, so nothing is reported from it until MIN_FRAMES are in
  let frames = 0;
  let lastPublish = 0;
  let lastAdjust = 0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  function upload(slot) {
    gl.activeTexture(gl.TEXTURE0 + slot);
    gl.bindTexture(gl.TEXTURE_2D, textures[slot]);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    if (images[slot]) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, images[slot]);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([8, 13, 28]));
    gl.generateMipmap(gl.TEXTURE_2D);
  }

  function init() {
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
    let offset = 0;
    [["a_pos", 3], ["a_normal", 3], ["a_extra", 2], ["a_material", 1]].forEach(([name, size]) => {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, STRIDE * 4, offset * 4);
      offset += size;
    });
    uniforms = {};
    ["turn", "view", "time", "press", "from", "to", "mix", "shell", "dark", "lime"].forEach(
      (name) => (uniforms[name] = gl.getUniformLocation(program, `u_${name}`))
    );
    gl.uniform1i(uniforms.from, 0);
    gl.uniform1i(uniforms.to, 1);

    const sharp = gl.getExtension("EXT_texture_filter_anisotropic");
    textures = [0, 1].map((slot) => {
      const texture = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + slot);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 4);
      return texture;
    });
    upload(0);
    upload(1);

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.clearColor(0, 0, 0, 0);
  }

  // Where the anchor sits on the canvas, in clip space. Measured on resize, not per frame.
  let view = [0, 0, 1, 1];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR) * scale;
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);

    const box = canvas.getBoundingClientRect();
    const spot = anchor.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const unit = spot.width / WIDTH; // CSS pixels per model unit
    view = [
      ((spot.left + spot.width / 2 - box.left) / box.width) * 2 - 1,
      1 - ((spot.top + spot.height / 2 - box.top) / box.height) * 2,
      (unit * 2) / box.width,
      (unit * 2) / box.height,
    ];
  }

  function draw(dt) {
    if (lost) return;
    const ease = (rate) => 1 - Math.pow(rate, dt); // frame-rate independent
    pointer.x += (pointer.tx - pointer.x) * ease(0.02);
    pointer.y += (pointer.ty - pointer.y) * ease(0.02);
    entrance += (0 - entrance) * ease(0.04);
    press += (0 - press) * ease(0.0005);
    mix = animate ? Math.min(1, mix + dt * 2.2) : 1;

    const yaw = POSE.yaw + pointer.x * 0.34 + Math.sin(clock * 0.5) * 0.04 - entrance * 1.5 + scroll * 0.7;
    const pitch = POSE.pitch + pointer.y * 0.2 + Math.sin(clock * 0.7) * 0.03 + entrance * 0.3 - scroll * 0.25;
    const lift = Math.sin(clock * 0.9) * 0.05;

    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix3fv(uniforms.turn, false, rotation(yaw, pitch, POSE.roll));
    gl.uniform4f(uniforms.view, view[0], view[1] + lift * view[3], view[2], view[3]);
    gl.uniform1f(uniforms.time, clock);
    gl.uniform1f(uniforms.press, press);
    gl.uniform1f(uniforms.mix, mix);
    gl.uniform3fv(uniforms.shell, colors.shell);
    gl.uniform3fv(uniforms.dark, colors.dark);
    gl.uniform3fv(uniforms.lime, colors.lime);
    gl.drawArrays(gl.TRIANGLES, 0, vertexCount);
  }

  const report = (timing) =>
    onStats?.({ ...timing, drawCalls: 1, vertices: vertexCount, scale, width: canvas.width, height: canvas.height });

  function adapt(now) {
    const next = nextScale(scale, slowest, avg, now - lastAdjust);
    slowest = next.slowest;
    if (next.scale === scale) return;
    scale = next.scale;
    lastAdjust = now;
    resize();
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const delta = Math.min(100, Math.max(0, now - last) || 16.7);
    last = now;
    avg += (delta - avg) * 0.08;
    frames += 1;
    clock += delta / 1000;
    adapt(now); // before drawing: resizing a canvas clears it
    draw(delta / 1000);
    if (now - lastPublish >= 500) {
      lastPublish = now;
      report(frames < MIN_FRAMES ? { fps: null, frameMs: null } : { fps: Math.round(1000 / avg), frameMs: avg });
    }
  }

  const still = () => !running && draw(0);

  const onLost = (e) => {
    e.preventDefault();
    lost = true;
    cancelAnimationFrame(raf);
  };
  const onRestored = () => {
    lost = false;
    init();
    resize();
    if (running) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    } else {
      draw(0);
    }
  };
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);

  init();
  resize();

  return {
    start() {
      if (lost) return;
      if (!animate) {
        // Reduced motion: one still frame, and no frame rate to report
        draw(0);
        report({ fps: null, frameMs: null, still: true });
        return;
      }
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    resize() {
      resize();
      draw(0); // even while running: this is called after the frame was drawn, and resizing cleared it
    },
    setColors({ shell, dark, lime }) {
      colors = { shell: hexToRgb(shell), dark: hexToRgb(dark), lime: hexToRgb(lime) };
      still();
    },
    // Puts a loaded image on the screen. The one showing now becomes the one it changes from.
    show(image) {
      // Power-of-two copy: WebGL 1 only builds mipmaps for those, and without them the
      // screenshot shimmers as the device turns
      const square = document.createElement("canvas");
      square.width = 1024;
      square.height = 512;
      square.getContext("2d").drawImage(image, 0, 0, 1024, 512);
      const first = !images[1];
      images = [images[1], square];
      if (!lost) {
        upload(0);
        upload(1);
      }
      mix = 0;
      if (!first) press = 1;
      still();
    },
    // Both in [-1, 1] across the window
    setPointer(x, y) {
      pointer.tx = x;
      pointer.ty = y;
    },
    // 0 with the hero in place, 1 once it has scrolled away
    setScroll(progress) {
      scroll = progress;
    },
    destroy() {
      running = false;
      cancelAnimationFrame(raf);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
