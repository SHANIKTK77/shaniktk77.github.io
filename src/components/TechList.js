export default function TechList({ items }) {
  return (
    <ul className="tags tech" aria-label="Built with">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
