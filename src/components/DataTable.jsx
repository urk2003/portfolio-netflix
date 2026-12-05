export default function DataTable({ table }) {
  const { title, columns, rows, note } = table;

  return (
    <figure>
      <div className="overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full min-w-[480px] text-left text-sm">
          <caption className="sr-only">{title}</caption>
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-gray-400">
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className="px-4 py-2.5 font-semibold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-gray-200">
            {rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell, index) => (
                  <td key={`${columns[index]}-${cell}`} className={`px-4 py-2.5 ${index === 0 ? "font-medium text-white" : ""}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <figcaption className="mt-3 max-w-3xl text-xs text-gray-500">{note}</figcaption>}
    </figure>
  );
}
