import { Fragment } from "react";
import useLocalTime from "../hooks/useLocalTime";
import useFrameStats from "../hooks/useFrameStats";
import Icon from "./Icon";
import "./Hero.css";

const number = new Intl.NumberFormat("en-US");

// What the WebGL scene behind this section is doing on the visitor's device, right now.
// Every value is measured by the renderer (src/gl/terrain.js); nothing here is a figure of speech.
function FrameReadout() {
  const stats = useFrameStats();
  if (!stats) return null;

  const rows = [
    ["fps", stats.fps == null ? "—" : stats.fps],
    ["frame", stats.frameMs == null ? "—" : `${stats.frameMs.toFixed(1)} ms`],
    ["draw calls", stats.drawCalls],
    ["vertices", number.format(stats.vertices)],
    ["render", `${stats.width}×${stats.height}`],
    ["res scale", `${Math.round(stats.scale * 100)}%`],
  ];

  return (
    <div className="frame" aria-hidden="true">
      <p className="frame__title">
        <span className="frame__dot" />
        Live render · your device
      </p>
      <dl className="frame__grid">
        {rows.map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="frame__note">
        {stats.fps == null
          ? "One still frame, since you prefer reduced motion."
          : "Resolution drops on its own if your device can't hold the frame rate. Move the pointer to move the light."}
      </p>
    </div>
  );
}

export default function Hero({ profile, stats, resume, resumeName }) {
  const time = useLocalTime(profile.timeZone);
  const years = stats.find((s) => s.name === "Experience");
  const [downloads] = stats;

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__stage">
        <div className="hero__meta">
          <p className="label">{profile.location}</p>
          <p className="hero__status label">
            <span className="hero__dot" aria-hidden="true" />
            {profile.status}
            {time && (
              <span className="hero__time">
                {" "}· {time} there ({profile.utcOffset})
              </span>
            )}
          </p>
        </div>

        {/* Each word rises out of its own mask, one after the other */}
        <h1 id="hero-title" className="hero__title">
          {profile.name.split(" ").map((word, i) => (
            <Fragment key={word}>
              {i > 0 && " "}
              <span className="hero__word">
                <span style={{ "--i": i }}>{word}</span>
              </span>
            </Fragment>
          ))}
        </h1>

        <div className="hero__grid">
          <div className="hero__body">
            <p className="hero__roles">
              {profile.roles.map((role) => (
                <span key={role}>{role}</span>
              ))}
            </p>
            <p className="hero__tagline">{profile.tagline}</p>
            <div className="hero__actions">
              <a className="button button--solid" href="#contact">
                Contact me
              </a>
              <a className="button" href="#projects">
                View projects
              </a>
              <a className="button" href={resume} download={resumeName}>
                Resume
                <Icon name="down" />
              </a>
            </div>
          </div>

          <div className="hero__side">
            <dl className="hero__facts">
              {[years, downloads].map((s) => (
                <div key={s.value}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            <FrameReadout />
          </div>
        </div>
      </div>
    </section>
  );
}
