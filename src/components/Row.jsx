import Card from "./Card";

export default function Row({ title, items, onSelect }) {
  return (
    <div className="mb-10">
      <h2 className="text-lg sm:text-2xl font-semibold px-4 sm:px-10 mb-3">{title}</h2>
      <div className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar px-4 sm:px-10 pb-2 snap-x">
        {items.map((item) => (
          <Card key={item.id} item={item} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}
