import "./AppIcon.css";

// The app's Google Play icon. Decorative: the app's name is always next to it.
export default function AppIcon({ src }) {
  return (
    <img className="app-icon" src={src} alt="" width="256" height="256" loading="lazy" decoding="async" />
  );
}
