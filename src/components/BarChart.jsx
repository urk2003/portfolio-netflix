export default function BarChart({ chart }) {
  const { caption, unit, items } = chart;
  const max = Math.max(...items.map((item) => item.value), 1);

  return (
    <figure>
      {caption && <figcaption className="mb-4 max-w-3xl text-sm text-gray-400">{caption}</figcaption>}
      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item.label}
            className="grid grid-cols-[6.5rem_1fr_auto] items-center gap-3 text-sm sm:grid-cols-[9rem_1fr_auto]"
          >
            <span className="text-gray-300">
              {item.label}
              {item.detail && <span className="block text-xs text-gray-500">{item.detail}</span>}
            </span>
            <span className="h-3 rounded bg-white/10" aria-hidden="true">
              <span
                className="block h-full origin-left rounded bg-[var(--nf-red)]"
                style={{ width: `${(item.value / max) * 100}%` }}
              />
            </span>
            <span className="tabular-nums text-gray-200">
              {item.value}
              {unit && <span className="ml-1 text-xs text-gray-500">{unit}</span>}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
