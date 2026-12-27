import ProjectCard from "./ProjectCard";
import Platforms from "./Platforms";
import "./IosConversion.css";

// The stages are a real sequence, so they're numbered; the work that runs alongside all of
// them sits on a bar spanning the lot. The games it was done for follow.
export default function IosConversion({ title, text, count, achievement, scope, steps, throughout, games, note }) {
  return (
    <div className="port">
      <div className="port__intro" data-reveal>
        <div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
        <div>
          <p className="port__achievement">
            <span className="port__count">{count}</span> <span>{achievement}</span>
          </p>
          <p>{scope}</p>
        </div>
      </div>
      <div className="port__stages" data-reveal>
        <ol className="port__steps">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span className="port__index" aria-hidden="true">
                {i + 1}
              </span>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="port__throughout">
          <span className="label">Throughout</span>
          {throughout.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </p>
      </div>
      <div className="port__games">
        {games.map((game, i) => (
          <ProjectCard
            app={game}
            key={game.title}
            titleId={`conversion-${i}`}
            heading="h4"
            meta={
              <>
                <Platforms items={game.platforms} />
                {game.android && <span>Android, {game.android.badge} downloads</span>}
              </>
            }
            links={[
              { store: "App Store", href: game.appStore },
              ...(game.android?.playStore ? [{ store: "Google Play", href: game.android.playStore }] : []),
            ]}
          >
            <p className="port__label label">Converted at Terafort</p>
          </ProjectCard>
        ))}
      </div>
      <p className="port__note">{note}</p>
    </div>
  );
}
