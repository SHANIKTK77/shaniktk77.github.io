import { useState } from "react";
import SectionHead from "./SectionHead";
import "./Skills.css";

// The groups are laid out like components around a processor, each wired to it. Pointing at
// one (or tabbing to it) lights its wire and names it on the chip; nothing is hidden before
// that, so it reads as a plain list too.
export default function Skills({ skills }) {
  const [active, setActive] = useState(0);
  const half = Math.floor(skills.length / 2);
  const current = skills[active];

  const module = (group, i) => (
    <li
      key={group.group}
      className={`module${i === active ? " is-active" : ""}`}
      onPointerEnter={() => setActive(i)}
    >
      <h3>
        <button type="button" onClick={() => setActive(i)} onFocus={() => setActive(i)}>
          {group.group}
        </button>
      </h3>
      <ul className="module__items">
        {group.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </li>
  );

  return (
    <section className="section skills" id="expertise" aria-labelledby="expertise-title">
      <div className="container">
        <SectionHead id="expertise-title" title="Technical expertise" />
        <div className="board" data-reveal>
          <ul className="board__side">{skills.slice(0, half).map((g, i) => module(g, i))}</ul>
          <div className="board__bus" aria-hidden="true">
            <div className="chip">
              <p className="chip__count">{current.items.length}</p>
              <p className="chip__name">{current.group}</p>
            </div>
          </div>
          <ul className="board__side">{skills.slice(half).map((g, i) => module(g, i + half))}</ul>
        </div>
      </div>
    </section>
  );
}
