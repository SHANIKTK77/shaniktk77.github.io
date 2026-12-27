import "./SectionHead.css";

// The heading a section opens with: a big title on the left, the intro, when there is one,
// hanging from the right. `label` says what the title alone doesn't.
export default function SectionHead({ label, title, id, children }) {
  return (
    <div className="section-head" data-reveal>
      <h2 id={id}>{title}</h2>
      {(label || children) && (
        <div className="section-head__side">
          {label && <p className="section-head__label label">{label}</p>}
          {children}
        </div>
      )}
    </div>
  );
}
