import { buildConsole, outline, STRIDE } from "./mesh";
import { hexToRgb, rotation, createConsole, nextScale } from "./console";

test("the mesh is whole triangles with unit normals", () => {
  const mesh = buildConsole();
  expect(mesh.length % (STRIDE * 3)).toBe(0);
  for (let i = 0; i < mesh.length; i += STRIDE) {
    const length = Math.hypot(mesh[i + 3], mesh[i + 4], mesh[i + 5]);
    if (!(Math.abs(length - 1) < 1e-3)) throw new Error(`Vertex ${i / STRIDE} has a normal of length ${length}`);
  }
});

test("rounding a corner keeps it inside the original shape", () => {
  const square = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  outline(square, 0.2).forEach(([x, y]) => {
    expect(Math.abs(x)).toBeLessThanOrEqual(1 + 1e-9);
    expect(Math.abs(y)).toBeLessThanOrEqual(1 + 1e-9);
  });
});

test("no rotation is the identity", () => {
  expect([...rotation(0, 0, 0)].map((n) => n + 0)).toEqual([1, 0, 0, 0, 1, 0, 0, 0, 1]);
});

test("parses hex colours into 0-1 channels", () => {
  expect(hexToRgb("#ff8000")).toEqual([1, 128 / 255, 0]);
  expect(hexToRgb(" #000000 ")).toEqual([0, 0, 0]);
  expect(hexToRgb("tomato")).toEqual([0.5, 0.5, 0.5]);
});

// Runs the controller for a minute against a device whose frame time depends on the scale
function settle(frameTime) {
  let state = { scale: 1, slowest: 0 };
  for (let i = 0; i < 30; i++) state = nextScale(state.scale, state.slowest, frameTime(state.scale), 2000);
  return state.scale;
}

test("lowers the resolution only when that makes frames faster", () => {
  expect(settle(() => 16.7)).toBe(1);
  expect(settle((scale) => 60 * scale * scale)).toBeLessThan(1);
  expect(settle((scale) => 200 * scale * scale)).toBe(0.5);
  expect(settle(() => 33.3)).toBe(1); // capped at 30 fps by the browser
});

test("returns null when WebGL isn't available", () => {
  expect(createConsole(document.createElement("canvas"), document.createElement("div"))).toBeNull();
});
