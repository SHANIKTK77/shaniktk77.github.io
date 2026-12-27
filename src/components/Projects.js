import SectionHead from "./SectionHead";
import AppIcon from "./AppIcon";
import Shot from "./Shot";
import Icon from "./Icon";
import TechList from "./TechList";
import "./Projects.css";

// `tint` is the app's own color; it lights the panel behind the screenshots
function StoreApp({ app, titleId }) {
  return (
    <article className="store-app" aria-labelledby={titleId} style={{ "--tint": app.tint }} data-reveal>
      <div className="store-app__shots">
        {app.shots.map((src, i) => (
          <Shot key={src} src={src} title={app.title} alt={`${app.title}, screenshot ${i + 1}`} portrait />
        ))}
      </div>
      <div className="store-app__body">
        <div className="store-app__head">
          <AppIcon src={app.icon} />
          <div>
            <h3 id={titleId}>{app.title}</h3>
            <p className="label">{app.category}</p>
          </div>
        </div>
        <p className="store-app__text">{app.description}</p>
        <div className="store-app__foot">
          <a className="button button--solid" href={app.playStore} target="_blank" rel="noreferrer">
            Google Play
            <span className="visually-hidden">: {app.title} (opens in a new tab)</span>
            <Icon name="arrow" />
          </a>
          <TechList items={app.tech} />
        </div>
      </div>
    </article>
  );
}

export default function Projects({ apps }) {
  return (
    <section className="section store" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead id="projects-title" title="Independent Development & Published Applications">
          <p>Independently developed and published mobile applications under SK_Tech.</p>
        </SectionHead>
        <div className="store__grid">
          {apps.map((app, i) => (
            <StoreApp app={app} key={app.title} titleId={`project-${i}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
