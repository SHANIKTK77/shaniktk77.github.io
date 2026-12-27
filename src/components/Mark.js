// "SK" drawn on a 7 x 5 pixel grid
const PIXELS = ["1110101", "1000101", "1110110", "0010101", "1110101"];

export default function Mark() {
  return (
    <svg className="mark" viewBox="0 0 7 5" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d={PIXELS.flatMap((row, y) => [...row].map((on, x) => (on === "1" ? `M${x} ${y}h1v1h-1z` : ""))).join("")}
      />
    </svg>
  );
}
