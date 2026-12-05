import { FIGURES } from "../data/figures";

function SubHeading({ children }) {
  return (
    <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">{children}</h3>
  );
}

function List({ items }) {
  return (
    <ol className="max-w-3xl divide-y divide-white/10 border-y border-white/10">
      {items.map((item, i) => (
        <li key={item} className="flex gap-4 py-3.5">
          <span aria-hidden="true" className="mt-1 w-6 shrink-0 font-display text-lg leading-none text-red-600 tabular-nums">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-base leading-relaxed text-gray-200 sm:text-[17px]">{item}</span>
        </li>
      ))}
    </ol>
  );
}

function Figure({ figure, className = "" }) {
  const image = FIGURES[figure.key];
  if (!image) return null;
  return (
    <figure className={`rounded-lg border border-white/10 bg-white p-3 sm:p-4 ${className}`}>
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        alt={figure.alt}
        loading="lazy"
        className="mx-auto h-auto max-w-full"
      />
      <figcaption className="mt-2 text-xs text-neutral-600">{figure.caption}</figcaption>
    </figure>
  );
}

export default function PaperSection({ paper, isEngineer }) {
  const { title, authors, abstract, gap, contributions, lessons, figures } = paper;
  const architecture = figures.find((figure) => figure.key === "fig1");
  const plots = figures.filter((figure) => figure.key !== "fig1");

  return (
    <div className="space-y-8">
      <header className="border-l-2 border-red-600 pl-4">
        <p className="text-lg font-semibold text-white text-balance sm:text-xl">{title}</p>
        <p className="mt-1 text-sm text-gray-400">{authors}</p>
      </header>

      <div>
        <SubHeading>Abstract</SubHeading>
        <p className="max-w-3xl text-base leading-relaxed text-gray-200 sm:text-lg">{abstract}</p>
      </div>

      {isEngineer && gap && (
        <div>
          <SubHeading>Research gap</SubHeading>
          <p className="max-w-3xl text-base leading-relaxed text-gray-200 sm:text-lg">{gap}</p>
        </div>
      )}

      {contributions?.length > 0 && (
        <div>
          <SubHeading>Contributions</SubHeading>
          <List items={contributions} />
        </div>
      )}

      {architecture && <Figure figure={architecture} />}

      {isEngineer && plots.length > 0 && (
        <div className="grid gap-6 lg:grid-cols-2">
          {plots.map((figure) => (
            <Figure key={figure.key} figure={figure} />
          ))}
        </div>
      )}

      {isEngineer && lessons?.length > 0 && (
        <div>
          <SubHeading>Lessons that generalise</SubHeading>
          <List items={lessons} />
        </div>
      )}
    </div>
  );
}
