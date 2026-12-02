export default function ValueCards({ items }) {
  const columns = items.length === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3";

  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${columns}`}>
      {items.map((item) => (
        <li key={`${item.label}-${item.text}`} className="rounded border border-white/10 bg-white/5 p-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-500">{item.label}</p>
          <p className="text-base leading-relaxed text-gray-100">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
