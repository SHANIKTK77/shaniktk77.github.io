import "./TechList.css";

export default function TechList({ items }) {
  return (
    <ul className="tech" aria-label="Built with">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
