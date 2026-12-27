import { parseInstalls, installTier, installScale } from "../lib/installs";
import { section } from "../sections";
import SectionHead from "./SectionHead";
import Shot from "./Shot";
import Icon from "./Icon";
import Platforms from "./Platforms";
import IosConversion from "./IosConversion";
import "./Work.css";

// Part of the Experience section, so it shares its number
const { index } = section("experience");

function Game({ game }) {
  return (
    <li className="game" data-reveal>
      <div className="game__media">
        <Shot src={game.image} title={game.title} />
      </div>
      <div className="game__body">
        <div className="game__head">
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
          {game.playStore && (
            <span className="game__arrow" aria-hidden="true">
              <Icon name="arrow" />
            </span>
          )}
        </div>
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
          {!game.playStore && <span>No longer on Google Play</span>}
        </div>
      </div>
    </li>
  );
}

export default function Work({ games, iosConversion }) {
  return (
    <section className="section section--alt work" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead index={index} label="Company games" id="work-title" title="Games I've worked on">
          <p>
            Released by the companies I've worked for, not by me. Where a part was mine, I've
            noted it. Titles link to Google Play. The iOS conversions on the App Store today
            are listed below; other iOS versions are no longer there.
          </p>
        </SectionHead>

        <ol className="ledger__rows">
          {games.map((g) => (
            <Game game={g} key={g.title} />
          ))}
        </ol>

        <IosConversion {...iosConversion} />
      </div>
    </section>
  );
}
