import { section } from "../sections";
import SectionHead from "./SectionHead";
import "./Skills.css";

const { index, label } = section("expertise");

export default function Skills({ skills }) {
  return (
    <section className="section skills" id="expertise" aria-labelledby="expertise-title">
      <div className="container">
        <SectionHead index={index} label={label} id="expertise-title" title="Technical expertise" />
        <dl className="spec">
          {skills.map((group) => (
            <div className="spec__row" key={group.group} data-reveal>
              <dt className="label">
                <span>{group.group}</span>
                <span className="spec__count" aria-hidden="true">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </dt>
              <dd>
                <ul className="spec__items">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
