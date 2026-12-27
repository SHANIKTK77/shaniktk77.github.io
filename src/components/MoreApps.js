import { section } from "../sections";
import SectionHead from "./SectionHead";
import AppIcon from "./AppIcon";
import SoloProject from "./SoloProject";
import Icon from "./Icon";
import TechList from "./TechList";
import "./MoreApps.css";

const { index, label } = section("more-apps");

export default function MoreApps({ apps, developerPage, solo }) {
  return (
    <section className="section" id="more-apps" aria-labelledby="more-apps-title">
      <div className="container">
        <SectionHead index={index} label={label} id="more-apps-title" title="More published applications">
          <p>
            The other five SK_Tech apps, also live on Google Play. All ten are on the{" "}
            <a href={developerPage} target="_blank" rel="noreferrer">
              SK_Tech developer page
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </SectionHead>
        <ul className="apps">
          {apps.map((app) => (
            <li className="app" key={app.title} data-reveal>
              <AppIcon src={app.icon} />
              <div className="app__name">
                <h3>
                  <a className="app__link" href={app.playStore} target="_blank" rel="noreferrer">
                    {app.title}
                    <span className="visually-hidden"> on Google Play (opens in a new tab)</span>
                  </a>
                </h3>
                <div className="app__meta">
                  <p>{app.category}</p>
                  <TechList items={app.tech} />
                </div>
              </div>
              <p className="app__text">{app.description}</p>
              <span className="app__store" aria-hidden="true">
                Google Play <Icon name="arrow" />
              </span>
            </li>
          ))}
        </ul>
        <SoloProject game={solo} />
      </div>
    </section>
  );
}
