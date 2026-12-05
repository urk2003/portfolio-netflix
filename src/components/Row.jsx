import Card from "./Card";
import Rail, { SectionHead } from "./Rail";

export default function Row({ title, items, onSelect, index }) {
  return (
    <div className="mb-14 sm:mb-16">
      <SectionHead index={index} title={title} />
      <Rail label={title}>
        {items.map((item) => (
          <Card key={item.id} item={item} onSelect={onSelect} />
        ))}
      </Rail>
    </div>
  );
}
