import { useEffect, useRef, useState } from "react";
import SectionHead from "./SectionHead";
import AppIcon from "./AppIcon";
import Shot from "./Shot";
import Icon from "./Icon";
import Platforms from "./Platforms";
import "./IosConversion.css";

// The screenshots in the kind of device they were taken for: three phones for a portrait game,
// one on its side for a landscape one, a screen on a stand where the game is also on tvOS and
// the artwork is 16:9
function Devices({ game }) {
  const portrait = Boolean(game.tint);
  const kind = portrait ? "phones" : game.platforms.includes("tvOS") ? "display" : "landscape";

  return (
    <div className={`devices devices--${kind}`}>
      {game.shots.map((src, i) => (
        <div className="device" key={src}>
          <Shot src={src} title={game.title} alt={`${game.title}, screenshot ${i + 1}`} portrait={portrait} />
        </div>
      ))}
    </div>
  );
}

function Conversion({ game, index }) {
  const links = [
    { store: "App Store", href: game.appStore },
    ...(game.android?.playStore ? [{ store: "Google Play", href: game.android.playStore }] : []),
  ];

  return (
    <li className="conversion" aria-labelledby={`conversion-${index}`}>
      <Devices game={game} />
      <div className="conversion__body">
        <AppIcon src={game.icon} />
        <h3 id={`conversion-${index}`}>{game.title}</h3>
        <p className="conversion__text">{game.description}</p>
        <div className="conversion__meta">
          <Platforms items={game.platforms} />
          {game.android && <span className="label">Android, {game.android.badge} downloads</span>}
          <span className="label">Converted at Terafort</span>
        </div>
        <div className="conversion__links">
          {links.map(({ store, href }) => (
            <a className="button" href={href} target="_blank" rel="noreferrer" key={store}>
              {store}
              <span className="visually-hidden">: {game.title} (opens in a new tab)</span>
              <Icon name="arrow" />
            </a>
          ))}
        </div>
      </div>
    </li>
  );
}

// All ten games on one sideways track, with their icons in a dock above it to jump between them.
// The track is an ordinary scroller, so touch, trackpad and keyboard work by themselves.
function Track({ games }) {
  const trackRef = useRef(null);
  const dockRef = useRef(null);
  const [active, setActive] = useState(0);

  const goTo = (i) => {
    const track = trackRef.current;
    const slide = track.children[i];
    track.scrollTo?.({ left: slide.offsetLeft - track.children[0].offsetLeft });
  };

  const onScroll = () => {
    const track = trackRef.current;
    const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    // The last one may not be able to reach the left edge
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    setActive(atEnd ? games.length - 1 : Math.round(track.scrollLeft / step));
  };

  // Keep the current icon in view where the dock itself scrolls (phones)
  useEffect(() => {
    const dock = dockRef.current;
    const icon = dock.children[active];
    dock.scrollTo?.({ left: icon.offsetLeft - dock.offsetLeft - (dock.clientWidth - icon.offsetWidth) / 2 });
  }, [active]);

  return (
    <div className="track" data-reveal>
      <div className="track__controls">
        <p className="track__count label" aria-hidden="true">
          <span>{active + 1}</span> / {games.length}
        </p>
        <div className="dock" ref={dockRef} role="group" aria-label="Jump to a game">
          {games.map((game, i) => (
            <button
              type="button"
              key={game.title}
              aria-label={game.title}
              title={game.title}
              aria-current={i === active ? "true" : undefined}
              onClick={() => goTo(i)}
            >
              <img src={game.icon} alt="" width="256" height="256" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
        <div className="track__steps">
          <button type="button" aria-label="Previous game" disabled={active === 0} onClick={() => goTo(active - 1)}>
            <Icon name="left" />
          </button>
          <button
            type="button"
            aria-label="Next game"
            disabled={active === games.length - 1}
            onClick={() => goTo(active + 1)}
          >
            <Icon name="right" />
          </button>
        </div>
      </div>
      <ul className="port__games" ref={trackRef} onScroll={onScroll}>
        {games.map((game, i) => (
          <Conversion game={game} index={i} key={game.title} />
        ))}
      </ul>
    </div>
  );
}

// The stages are a real sequence, so they're numbered; the work that runs alongside all of
// them sits on a line under the lot. The games it was done for follow.
export default function IosConversion({ title, text, count, achievement, scope, steps, throughout, games, note }) {
  return (
    <section className="section port" id="ios" aria-labelledby="ios-title">
      <div className="container">
        <SectionHead id="ios-title" title={title}>
          <p>{text}</p>
        </SectionHead>

        <div className="port__intro" data-reveal>
          <p className="port__achievement">
            <span className="port__count">{count}</span> <span>{achievement}</span>
          </p>
          <p className="port__scope">{scope}</p>
        </div>

        <div className="pipeline" data-reveal>
          <ol className="pipeline__steps">
            {steps.map((step, i) => (
              <li key={step.title} style={{ "--i": i }}>
                <span className="pipeline__index" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="pipeline__throughout">
            <span className="label">Throughout</span>
            {throughout.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </p>
        </div>
      </div>

      <Track games={games} />

      <div className="container">
        <p className="port__note">{note}</p>
      </div>
    </section>
  );
}
