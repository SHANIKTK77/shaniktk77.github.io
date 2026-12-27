import Shot from "./Shot";
import "./SoloProject.css";

export default function SoloProject({ game }) {
  return (
    <article className="solo" aria-labelledby="solo-title">
      <div className="solo__media" data-reveal="wipe">
        <Shot src={game.image} title={game.title} />
      </div>
      <div className="solo__body" data-reveal>
        <p className="label solo__label">Also built solo, not one of the ten SK_Tech apps</p>
        <h3 id="solo-title">{game.title}</h3>
        <p className="solo__text">{game.description}</p>
        <dl className="solo__facts">
          <div>
            <dt className="label">Genre</dt>
            <dd>{game.genre}</dd>
          </div>
          <div>
            <dt className="label">Platforms</dt>
            <dd>{game.platforms.join(" + ")}</dd>
          </div>
        </dl>
        <p className="solo__status">No longer listed on Google Play.</p>
      </div>
    </article>
  );
}
