import { FIGURES } from "../data/figures";

function SubHeading({ children }) {
  return (
    <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-400">{children}</h3>
  );
}

function List({ items }) {
  return (
    <ul className="max-w-3xl list-disc space-y-2 pl-5 text-base sm:text-lg text-gray-200 marker:text-red-600">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Figure({ figure, className = "" }) {
  const image = FIGURES[figure.key];
  if (!image) return null;
  return (
    <figure className={`rounded border border-white/10 bg-white p-3 ${className}`}>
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
      <header>
        <p className="text-lg font-semibold text-white sm:text-xl">{title}</p>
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
