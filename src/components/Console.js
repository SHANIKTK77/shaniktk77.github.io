import { useEffect, useRef, useState } from "react";
import { createConsole } from "../gl/console";
import { publishStats } from "../gl/stats";
import useReducedMotion from "../hooks/useReducedMotion";
import "./Console.css";

function readColors() {
  const css = getComputedStyle(document.documentElement);
  const get = (name) => css.getPropertyValue(name).trim();
  return { shell: get("--scene-shell"), dark: get("--scene-dark"), lime: get("--scene-lime") };
}

// The 3D handheld in the hero, with `image` on its screen. Clicking it asks for the next game.
// Decorative for assistive tech: the list beside it has real buttons for the same thing.
// Without WebGL the screenshot is shown flat instead.
export default function Console({ image, onNext }) {
  const canvasRef = useRef(null);
  const anchorRef = useRef(null);
  const sceneRef = useRef(null);
  const reduced = useReducedMotion();
  const [state, setState] = useState("loading");

  useEffect(() => {
    const anchor = anchorRef.current;
    let scene = null;
    try {
      scene = createConsole(canvasRef.current, anchor, { animate: !reduced, onStats: publishStats });
    } catch {
      scene = null;
    }
    sceneRef.current = scene;
    if (!scene) {
      setState("flat");
      return undefined;
    }

    const root = document.documentElement;
    const applyColors = () => scene.setColors(readColors());
    applyColors();
    const themeObserver = new MutationObserver(applyColors);
    themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    const onPointer = (e) => {
      if (e.pointerType === "touch") return;
      scene.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    const onLeave = () => scene.setPointer(0, 0);
    const onScroll = () => scene.setScroll(Math.min(1, window.scrollY / window.innerHeight));
    if (!reduced) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      root.addEventListener("pointerleave", onLeave);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // The anchor moves when fonts load or the window changes size
    const sizes = "ResizeObserver" in window ? new ResizeObserver(() => scene.resize()) : null;
    sizes?.observe(canvasRef.current);
    sizes?.observe(anchor);
    window.addEventListener("resize", scene.resize);
    document.fonts?.ready.then(() => sceneRef.current === scene && scene.resize());

    // Only spend GPU time while the console can actually be seen
    const seen =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => (entry.isIntersecting ? scene.start() : scene.stop()))
        : null;
    if (seen) seen.observe(canvasRef.current);
    else scene.start();

    return () => {
      seen?.disconnect();
      sizes?.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", scene.resize);
      sceneRef.current = null;
      scene.destroy();
      publishStats(null);
      setState("loading");
    };
  }, [reduced]);

  // Put the chosen screenshot on the screen once it has loaded; a quicker second choice wins
  useEffect(() => {
    let current = true;
    const img = new Image();
    img.onload = () => {
      if (!current || !sceneRef.current) return;
      sceneRef.current.show(img);
      setState("ready");
    };
    // Still show the device if the picture can't load; its screen is just dark
    img.onerror = () => current && sceneRef.current && setState("ready");
    img.src = image;
    return () => {
      current = false;
    };
  }, [image, reduced]);

  return (
    <div className={`scene is-${state}`} aria-hidden="true">
      <canvas ref={canvasRef} key={String(reduced)} className="scene__canvas" />
      <div ref={anchorRef} className="scene__anchor" onClick={onNext}>
        {state === "flat" && <img className="cut" src={image} alt="" width="1280" height="720" />}
      </div>
    </div>
  );
}
