import { useState } from "react";
import useLocalTime from "../hooks/useLocalTime";
import useFrameStats from "../hooks/useFrameStats";
import { installTier } from "../lib/installs";
import Console from "./Console";
import Icon from "./Icon";
import "./Hero.css";

const number = new Intl.NumberFormat("en-US");

// What the renderer behind the console is doing on the visitor's device, right now. Every
// value is measured (src/gl/console.js); nothing here is a figure of speech.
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
    <div
      className="frame"
      aria-hidden="true"
      title="Resolution drops on its own if your device can't hold the frame rate."
    >
      <p className="frame__title">Live render · your device</p>
      <dl className="frame__grid">
        {rows.map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {stats.still && <p>One still frame, since you prefer reduced motion.</p>}
    </div>
  );
}

// Picks what the console is showing. The chosen game slides out toward it.
function GamePicker({ games, active, onPick }) {
  return (
    <ul className="picker" aria-label="Game on the console">
      {games.map((game, i) => (
        <li key={game.title}>
          <button type="button" className="picker__game" aria-pressed={i === active} onClick={() => onPick(i)}>
            <span className="picker__title">{game.title}</span>
            <span className="picker__meta">
              <span>{installTier(game.badge)}</span> {game.genre}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function Hero({ profile, stats, games, resume, resumeName }) {
  const [active, setActive] = useState(0);
  const time = useLocalTime(profile.timeZone);
  const facts = ["Experience", "iOS conversions"].map((name) => stats.find((s) => s.name === name));

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <Console image={games[active].image} onNext={() => setActive((active + 1) % games.length)} />
      <div className="container hero__stage">
        <div className="hero__head">
          <p className="hero__status label">
            <span className="hero__dot" aria-hidden="true" />
            {profile.status}
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__first">{profile.fullName.split(" ")[0]}</span>{" "}
            <span className="hero__last">{profile.fullName.split(" ").slice(1).join(" ")}</span>
          </h1>
        </div>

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
          <p className="hero__social">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </p>
        </div>

        <aside className="hero__panel" aria-label="Highlights">
          <GamePicker games={games} active={active} onPick={setActive} />
          <dl className="hero__facts">
            {facts.map((s) => (
              <div key={s.name}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className="hero__foot">
          <p className="label">
            {profile.location}
            {time && (
              <span>
                {time} there ({profile.utcOffset})
              </span>
            )}
          </p>
          <FrameReadout />
        </div>
      </div>
    </section>
  );
}
