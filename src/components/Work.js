import { useState } from "react";
import { parseInstalls, installTier, installScale } from "../lib/installs";
import SectionHead from "./SectionHead";
import Shot from "./Shot";
import Icon from "./Icon";
import Platforms from "./Platforms";
import "./Work.css";

// How the first seven games are staged, in the order of data.js. The first and the seventh are
// the ones with a description of what I built, so they get the big frames. The rest go in the
// reel. If the order in data.js changes, revisit this.
const STAGES = ["lead", "left", "right", "wide", "right-low", "left-low", "lead-flip"];

function GameText({ game }) {
  return (
    <div className="game__body">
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
      <div className="game__details">
        {game.description && <p className="game__note">{game.description}</p>}
        <div className="game__installs">
          <p>
            <span className="game__tier">{installTier(game.badge)}</span> <span>installs on Google Play</span>
          </p>
          <span className="installs__track" aria-hidden="true">
            <span className="installs__fill" style={{ "--fill": installScale(parseInstalls(game.badge)) }} />
          </span>
        </div>
        <div className="game__meta">
          <span className="visually-hidden">Genre and platforms: </span>
          <span>{game.genre}</span>
          <Platforms items={game.platforms} />
          {game.playStore ? (
            <span className="game__store" aria-hidden="true">
              Google Play <Icon name="arrow" />
            </span>
          ) : (
            <span>No longer on Google Play</span>
          )}
        </div>
      </div>
    </div>
  );
}

// Tall slices side by side; the one under the pointer, or holding keyboard focus, opens.
// On narrow screens there's no room for that, so CSS lays them out as an ordinary list.
function Reel({ games }) {
  const [open, setOpen] = useState(0);

  return (
    <ol className="reel" data-reveal start={STAGES.length + 1}>
      {games.map((game, i) => (
        <li
          key={game.title}
          className={`game slice${i === open ? " is-open" : ""}`}
          onPointerEnter={() => setOpen(i)}
          onFocus={() => setOpen(i)}
        >
          <Shot src={game.image} title={game.title} />
          <GameText game={game} />
        </li>
      ))}
    </ol>
  );
}

export default function Work({ games }) {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead label="Company games" id="work-title" title="Games I've worked on">
          <p>
            Released by the companies I've worked for, not by me. Where a part was mine, I've
            noted it. Titles link to Google Play. The iOS conversions on the App Store today
            are listed below; other iOS versions are no longer there.
          </p>
        </SectionHead>

        <div className="ledger__rows">
          <ol className="showcase">
            {games.slice(0, STAGES.length).map((game, i) => (
              <li className={`game stage stage--${STAGES[i]}`} key={game.title} data-reveal="wipe">
                <div className="game__media wipe">
                  <Shot src={game.image} title={game.title} />
                </div>
                <GameText game={game} />
              </li>
            ))}
          </ol>
          <Reel games={games.slice(STAGES.length)} />
        </div>
      </div>
    </section>
  );
}
