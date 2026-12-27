import { SECTIONS } from "../sections";
import "./SectionHead.css";

// The heading every section opens with: its number and name above a wide title, with the
// intro, when there is one, set beside it.
export default function SectionHead({ index, label, title, id, children }) {
  return (
    <div className="section-head" data-reveal>
      <p className="section-head__index label">
        <span className="section-head__number">{index}</span>
        <span aria-hidden="true">/ {String(SECTIONS.length).padStart(2, "0")}</span>
        <span>{label}</span>
      </p>
      <h2 id={id}>{title}</h2>
      {children && <div className="section-head__intro">{children}</div>}
    </div>
  );
}
