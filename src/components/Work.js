import { useEffect, useRef, useState } from "react";
import { parseInstalls, installTier, installScale } from "../lib/installs";
import { section } from "../sections";
import SectionHead from "./SectionHead";
import Shot from "./Shot";
import Icon from "./Icon";
import IosConversion from "./IosConversion";
import "./Work.css";

// Part of the Experience section, so it shares its number
const { index } = section("experience");

const platformText = (platforms) => platforms.join(" + ");
const pad = (n) => String(n).padStart(2, "0");

function InstallBar({ badge }) {
  return (
    <span className="installs__track" aria-hidden="true">
      <span className="installs__fill" style={{ "--fill": installScale(parseInstalls(badge)) }} />
    </span>
  );
}

function GameRow({ game, number, active, onActivate }) {
  const ref = useRef(null);

  // The row crossing the middle of the screen becomes the one shown in the game view
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && onActivate(),
      { rootMargin: "-48% 0px -48% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onActivate]);

  return (
    <li
      ref={ref}
      className={`game${active ? " is-active" : ""}`}
      onMouseEnter={onActivate}
      onFocus={onActivate}
    >
      <span className="game__index" aria-hidden="true">
        {pad(number)}
      </span>
      <div className="game__thumb">
        <Shot src={game.image} title={game.title} />
      </div>
      <div className="game__main">
        <h3 className="game__title">
          {game.playStore ? (
            <a className="game__link" href={game.playStore} target="_blank" rel="noreferrer">
              {game.title}
              <span className="visually-hidden"> on Google Play (opens in a new tab)</span>
            </a>
          ) : (
            game.title
          )}
        </h3>
        <p className="game__meta">
          <span className="visually-hidden">Genre and platforms: </span>
          {game.genre} · {platformText(game.platforms)}
          {!game.playStore && " · No longer on Google Play"}
        </p>
        {game.description && <p className="game__note">{game.description}</p>}
      </div>
      <div className="game__installs">
        <span className="game__tier">
          {installTier(game.badge)}
          <span className="visually-hidden"> installs on Google Play</span>
        </span>
        <InstallBar badge={game.badge} />
      </div>
      <span className="game__arrow" aria-hidden="true">
        {game.playStore && <Icon name="arrow" />}
      </span>
    </li>
  );
}

// The sticky "game view" beside the list on wide screens. It repeats what the active row
// already says, so it's hidden from assistive tech.
function GameView({ games, active }) {
  const game = games[active];

  return (
    <div className="viewport" aria-hidden="true">
      <div className="viewport__bar label">
        <span>
          <span className="viewport__live" /> Game view
        </span>
        <span>1280×720 · 16:9</span>
      </div>
      <div className="viewport__stage ticks">
        {games.map((g, i) => (
          <div key={g.title} className={`viewport__shot${i === active ? " is-active" : ""}`}>
            <Shot src={g.image} title={g.title} />
          </div>
        ))}
        <span className="viewport__count">
          {pad(active + 1)} / {pad(games.length)}
        </span>
      </div>
      <div className="viewport__info" key={game.title}>
        <p className="viewport__title">{game.title}</p>
        <div className="viewport__installs">
          <span className="viewport__tier">{installTier(game.badge)}</span>
          <span className="label">Google Play installs</span>
          <InstallBar badge={game.badge} />
        </div>
        <p className="viewport__meta label">
          {game.genre} · {platformText(game.platforms)}
        </p>
        {game.description && <p className="viewport__note">{game.description}</p>}
      </div>
    </div>
  );
}

export default function Work({ games, iosConversion }) {
  const [active, setActive] = useState(0);
  // Stable callbacks per row so their observers aren't recreated on every render
  const activators = useRef([]);
  const activate = (i) => (activators.current[i] ||= () => setActive(i));

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead index={index} label="Company games" id="work-title" title="Games I've worked on">
          <p>
            Released by the companies I've worked for, not by me. Where a part was mine, I've
            noted it. Titles link to Google Play. The iOS conversions on the App Store today
            are listed below; other iOS versions are no longer there.
          </p>
        </SectionHead>

        <div className="ledger">
          <GameView games={games} active={active} />
          <ol className="ledger__rows">
            {games.map((g, i) => (
              <GameRow
                game={g}
                number={i + 1}
                key={g.title}
                active={i === active}
                onActivate={activate(i)}
              />
            ))}
          </ol>
        </div>

        <IosConversion {...iosConversion} />
      </div>
    </section>
  );
}
