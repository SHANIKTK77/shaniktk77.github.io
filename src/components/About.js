import { section } from "../sections";
import SectionHead from "./SectionHead";
import "./About.css";

const { index, label } = section("about");

export default function About({ about }) {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHead index={index} label={label} id="about-title" title="About me" />
        <div className="about">
          <p className="about__lede" data-reveal>
            {about.lede}
          </p>
          <div className="about__areas" data-reveal>
            {about.areas.map((area) => (
              <div className="about__area" key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
