import { useState } from "react";
import "./Shot.css";

// A game screenshot that sharpens in once loaded. If it fails it shows the title on a
// missing-texture checkerboard.
// Width and height reserve the box up front so nothing shifts while images load: 16:9 for
// games, 9:16 with `portrait` for phone screens.
export default function Shot({ src, title, alt = `Screenshot of ${title}`, portrait = false }) {
  const [state, setState] = useState("loading");

  return (
    <div className={`shot shot--${state}${portrait ? " shot--portrait" : ""}`}>
      {state === "error" ? (
        <span className="shot__fallback">
          <span>{title}</span>
        </span>
      ) : (
        <img
          src={src}
          alt={alt}
          width={portrait ? 540 : 1280}
          height={portrait ? 960 : 720}
          loading="lazy"
          decoding="async"
          onLoad={() => setState("loaded")}
          onError={() => setState("error")}
        />
      )}
    </div>
  );
}
