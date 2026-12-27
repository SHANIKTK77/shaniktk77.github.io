export default function Platforms({ items }) {
  return (
    <ul className="tags platforms" aria-label="Platforms">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
