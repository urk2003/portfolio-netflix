export default function ValueCards({ items }) {
  const columns = items.length === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3";

  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${columns}`}>
      {items.map((item) => (
        <li key={`${item.label}-${item.text}`} className="rounded-lg border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--nf-red)]">{item.label}</p>
          <p className="text-base leading-relaxed text-gray-100">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
