import { section } from "../sections";
import SectionHead from "./SectionHead";
import AppIcon from "./AppIcon";
import Shot from "./Shot";
import Icon from "./Icon";
import "./Projects.css";

const { index, label } = section("projects");

// The screenshots stand on a stage in the app's own color, cropped at its lower edge
function Project({ app, titleId }) {
  return (
    <article className="project" aria-labelledby={titleId} data-reveal>
      <div className="project__stage" style={{ "--tint": app.tint }}>
        {app.shots.map((src, i) => (
          <div className="project__shot" key={src} style={{ "--i": i }}>
            <Shot src={src} title={app.title} alt={`${app.title}, screenshot ${i + 1}`} portrait />
          </div>
        ))}
      </div>
      <div className="project__body">
        <div className="project__head">
          <AppIcon src={app.icon} />
          <div>
            <h3 id={titleId}>{app.title}</h3>
            <p className="project__category">{app.category}</p>
          </div>
        </div>
        <p className="project__text">{app.description}</p>
        <div className="project__foot">
          <ul className="project__tech" aria-label="Built with">
            {app.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <a className="button" href={app.playStore} target="_blank" rel="noreferrer">
            Google Play
            <span className="visually-hidden">: {app.title} (opens in a new tab)</span>
            <Icon name="arrow" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects({ apps }) {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead index={index} label={label} id="projects-title" title="Featured personal projects">
          <p>
            Built and published on my own, as SK_Tech. Two are Unity games and three are Flutter
            apps. All of them are live on Google Play.
          </p>
        </SectionHead>
        <div className="projects">
          {apps.map((app, i) => (
            <Project app={app} key={app.title} titleId={`project-${i}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
