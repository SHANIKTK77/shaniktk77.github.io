import { parseInstalls, installTier } from "../lib/installs";
import { section } from "../sections";
import SectionHead from "./SectionHead";
import Meter from "./Meter";
import "./Achievements.css";

const { index, label } = section("achievements");

// Each shipped game's share of the combined installs, from its Play Store tier
function InstallSplit({ games }) {
  const shipped = games
    .map((g) => ({ ...g, installs: parseInstalls(g.badge) }))
    .filter((g) => g.installs)
    .sort((a, b) => b.installs - a.installs);

  return (
    <figure className="split">
      <div className="split__bar" aria-hidden="true">
        {shipped.map((g, i) => (
          <span
            key={g.title}
            className="split__segment"
            style={{ flexGrow: g.installs, "--i": i }}
            title={`${g.title}: ${installTier(g.badge)}`}
          />
        ))}
      </div>
      <figcaption className="split__caption">
        {shipped.length} shipped games, sized by Google Play install tier
      </figcaption>
      <ul className="visually-hidden">
        {shipped.map((g) => (
          <li key={g.title}>
            {g.title}: {installTier(g.badge)} installs
          </li>
        ))}
      </ul>
    </figure>
  );
}

export default function Achievements({ stats, games }) {
  const [downloads, ...rest] = stats;

  return (
    <section className="section section--alt" id="achievements" aria-labelledby="achievements-title">
      <div className="container">
        <SectionHead index={index} label={label} id="achievements-title" title="Achievements">
          <p>From the games I've worked on professionally, and the apps I publish myself.</p>
        </SectionHead>

        <div className="readouts" data-reveal>
          <div className="readout readout--wide">
            <div>
              <p className="readout__name label">Downloads</p>
              <p className="readout__value">{downloads.value}</p>
              <p className="readout__label">{downloads.label}</p>
            </div>
            <InstallSplit games={games} />
          </div>
          {rest.map((s) => (
            <div className="readout" key={s.name}>
              <p className="readout__name label">{s.name}</p>
              <p className="readout__value">{s.value}</p>
              <p className="readout__label">{s.label}</p>
              {s.before && <Meter name={s.name} before={s.before} after={s.after} unit={s.unit} />}
              {s.note && <p className="readout__note">{s.note}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
