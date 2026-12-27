// Geometry for the hero's handheld console, built from code instead of a downloaded model.
// Every part is one operation: take a 2D outline, round its corners, push it out along z and
// bevel the front edge. The parts end up in a single vertex buffer, so the whole device is
// one draw call.

// What a triangle is made of. The fragment shader in console.js switches on these.
export const MATERIAL = { shell: 0, dark: 1, rubber: 2, lime: 3, screen: 4, key: 5, pixel: 6, action: 7 };

// position (3), normal (3), extra (2: screen uv, or a floating pixel's phase), material (1)
export const STRIDE = 9;

// Rounds each corner of a counter-clockwise polygon. Returns [x, y, normalX, normalY] points.
export function outline(points, radius, steps = 5) {
  const out = [];
  points.forEach((p, i) => {
    const a = points[(i + points.length - 1) % points.length];
    const b = points[(i + 1) % points.length];
    const unit = (from, to) => {
      const l = Math.hypot(to[0] - from[0], to[1] - from[1]);
      return [(to[0] - from[0]) / l, (to[1] - from[1]) / l];
    };
    const into = unit(a, p);
    const away = unit(p, b);
    const turn = Math.atan2(into[0] * away[1] - into[1] * away[0], into[0] * away[0] + into[1] * away[1]);
    const side = Math.sign(turn) || 1; // -1 on an inside corner, like the four in a d-pad
    const cut = radius * Math.tan(Math.abs(turn) / 2);
    const n0 = [into[1], -into[0]];
    const centre = [p[0] - into[0] * cut - n0[0] * radius * side, p[1] - into[1] * cut - n0[1] * radius * side];
    for (let s = 0; s <= steps; s++) {
      const t = (turn * s) / steps;
      const n = [n0[0] * Math.cos(t) - n0[1] * Math.sin(t), n0[0] * Math.sin(t) + n0[1] * Math.cos(t)];
      out.push([centre[0] + n[0] * radius * side, centre[1] + n[1] * radius * side, n[0], n[1]]);
    }
  });
  return out;
}

const rect = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];

// A rectangle with its corners cut off, the shape the whole site is built on
const chamfer = (w, h, c) => {
  const x = w / 2;
  const y = h / 2;
  return [[-x + c, -y], [x - c, -y], [x, -y + c], [x, y - c], [x - c, y], [-x + c, y], [-x, y - c], [-x, -y + c]];
};

const cross = (size, arm) => {
  const s = size / 2;
  const a = arm / 2;
  return [[-a, -s], [a, -s], [a, -a], [s, -a], [s, a], [a, a], [a, s], [-a, s], [-a, a], [-s, a], [-s, -a], [-a, -a]];
};

const circle = (r, n = 36) =>
  Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    return [Math.cos(t) * r, Math.sin(t) * r, Math.cos(t), Math.sin(t)];
  });

export function buildConsole() {
  const data = [];
  const vertex = (p, n, extra, material) => data.push(p[0], p[1], p[2], n[0], n[1], n[2], extra[0], extra[1], material);

  // Pushes a shape out from z0 to z1. `back` bevels and closes the far side too.
  function solid(shape, [x, y], z0, z1, bevel, material, { back = false, extra = [0, 0] } = {}) {
    const rings = [];
    const steps = 4;
    if (back) {
      for (let i = steps; i > 0; i--) {
        const a = (i / steps) * (Math.PI / 2);
        rings.push([bevel * (1 - Math.cos(a)), z0 + bevel - bevel * Math.sin(a), Math.cos(a), -Math.sin(a)]);
      }
    }
    rings.push([0, back ? z0 + bevel : z0, 1, 0]);
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * (Math.PI / 2);
      rings.push([bevel * (1 - Math.cos(a)), z1 - bevel + bevel * Math.sin(a), Math.cos(a), Math.sin(a)]);
    }
    const at = (ring, p) => [
      [x + p[0] - p[2] * ring[0], y + p[1] - p[3] * ring[0], ring[1]],
      [p[2] * ring[2], p[3] * ring[2], ring[3]],
    ];
    const tri = (...corners) => corners.forEach(([p, n]) => vertex(p, n, extra, material));

    shape.forEach((p, i) => {
      const q = shape[(i + 1) % shape.length];
      for (let r = 0; r < rings.length - 1; r++) {
        const [a, b, c, d] = [at(rings[r], p), at(rings[r], q), at(rings[r + 1], q), at(rings[r + 1], p)];
        tri(a, b, c);
        tri(a, c, d);
      }
      const last = rings[rings.length - 1];
      tri([[x, y, z1], [0, 0, 1]], [at(last, p)[0], [0, 0, 1]], [at(last, q)[0], [0, 0, 1]]);
      if (back) tri([[x, y, z0], [0, 0, -1]], [at(rings[0], q)[0], [0, 0, -1]], [at(rings[0], p)[0], [0, 0, -1]]);
    });
  }

  const { shell, dark, rubber, lime, screen, key, pixel, action } = MATERIAL;

  // Body: a dark back half, a pale front half, a thin lime seam between them, and two grips
  solid(outline(chamfer(4.72, 2.06, 0.44), 0.1), [0, 0], -0.3, -0.02, 0.1, dark, { back: true });
  solid(outline(chamfer(4.68, 2.02, 0.43), 0.1), [0, 0], -0.03, 0.02, 0.005, lime);
  solid(outline(chamfer(4.72, 2.06, 0.44), 0.1), [0, 0], 0.01, 0.2, 0.08, shell);
  [-1, 1].forEach((s) => {
    solid(outline(chamfer(0.8, 1.5, 0.2), 0.08), [s * 1.8, -0.12], -0.56, -0.2, 0.12, dark, { back: true });
    // Shoulder buttons
    solid(outline(rect(1.0, 0.2), 0.06), [s * 1.62, 1.03], -0.24, 0.06, 0.04, rubber, { back: true });
    // Speaker slots
    for (let i = 0; i < 5; i++) {
      solid(outline(rect(0.03, 0.12), 0.012, 2), [s * (1.72 + i * 0.075), -0.83], 0.19, 0.203, 0.002, dark);
    }
  });

  // Screen
  solid(outline(chamfer(2.86, 1.76, 0.16), 0.04), [0, 0], 0.18, 0.235, 0.02, dark);
  const w = 1.29;
  const h = 0.7256; // 16:9, like the screenshots
  [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(([u, v]) =>
    vertex([u * w, v * h, 0.238], [0, 0, 1], [(u + 1) / 2, (1 - v) / 2], screen)
  );

  // Left: stick and d-pad. Right: four buttons and a stick. Each sits in a dark well.
  const stick = (x, y) => {
    solid(circle(0.33), [x, y], 0.18, 0.212, 0.012, dark);
    solid(circle(0.17), [x, y], 0.2, 0.36, 0.02, rubber);
    solid(circle(0.255), [x, y], 0.34, 0.43, 0.035, rubber);
    solid(circle(0.17), [x, y], 0.42, 0.436, 0.006, dark);
  };
  stick(-1.88, 0.4);
  stick(1.88, -0.4);
  solid(circle(0.36), [-1.88, -0.36], 0.18, 0.208, 0.01, dark);
  solid(outline(cross(0.58, 0.2), 0.025, 3), [-1.88, -0.36], 0.2, 0.31, 0.03, key);
  [[0.21, 0], [0, 0.21], [-0.21, 0]].forEach(([x, y]) => {
    solid(circle(0.12, 28), [1.88 + x, 0.4 + y], 0.18, 0.206, 0.008, dark);
    solid(circle(0.1, 28), [1.88 + x, 0.4 + y], 0.2, 0.3, 0.03, key);
  });
  // The one that changes the game
  solid(circle(0.12, 28), [1.88, 0.19], 0.18, 0.206, 0.008, dark);
  solid(circle(0.1, 28), [1.88, 0.19], 0.2, 0.31, 0.03, action);
  [-1, 1].forEach((s) => solid(outline(rect(0.2, 0.06), 0.025, 3), [s * 1.6, 0.83], 0.19, 0.23, 0.012, key));

  // Loose pixels drifting around the device: x, y, z, size, lime or not
  [
    [-2.75, 1.15, -0.5, 0.2, 1], [-2.45, 1.42, -1.1, 0.12, 0], [2.7, 1.3, -1.4, 0.26, 0],
    [-2.7, -1.2, 0.7, 0.14, 0], [1.1, 1.75, -1.2, 0.15, 1], [0.9, -1.55, 0.6, 0.11, 1],
  ].forEach(([x, y, z, size, lit], i) =>
    solid(outline(rect(size, size), size * 0.08, 2), [x, y], z, z + size, size * 0.08, pixel, { back: true, extra: [i * 1.7, lit] })
  );

  return new Float32Array(data);
}
