import AppIcon from "./AppIcon";
import Shot from "./Shot";
import Icon from "./Icon";
import "./ProjectCard.css";

// The screenshots stand on a stage in the app's own color, cropped at its lower edge. Without
// a `tint` the one wide screenshot fills the stage. `children` is the left side of the foot.
export default function ProjectCard({ app, titleId, meta, links, heading: Heading = "h3", children }) {
  const wide = !app.tint;

  return (
    <article className="project" aria-labelledby={titleId} data-reveal>
      <div className={`project__stage${wide ? " project__stage--wide" : ""}`} style={{ "--tint": app.tint }}>
        {app.shots.map((src, i) => (
          <div className="project__shot" key={src} style={{ "--i": i }}>
            <Shot src={src} title={app.title} alt={`${app.title}, screenshot ${i + 1}`} portrait={!wide} />
          </div>
        ))}
      </div>
      <div className="project__body">
        <div className="project__head">
          <AppIcon src={app.icon} />
          <div>
            <Heading className="project__title" id={titleId}>
              {app.title}
            </Heading>
            <div className="project__category">{meta}</div>
          </div>
        </div>
        <p className="project__text">{app.description}</p>
        <div className="project__foot">
          {children}
          <div className="project__links">
            {links.map(({ store, href }) => (
              <a className="button" href={href} target="_blank" rel="noreferrer" key={store}>
                {store}
                <span className="visually-hidden">: {app.title} (opens in a new tab)</span>
                <Icon name="arrow" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
