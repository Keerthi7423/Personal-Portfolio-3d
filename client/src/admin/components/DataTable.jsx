const DataTable = ({ columns, data, emptyMessage = 'No records found.' }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-bg-card border border-border/60 rounded-xl p-10 text-center text-sm text-text-secondary">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="bg-bg-card border border-border/60 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border/50 bg-bg-secondary/60">
              {columns.map((col) => (
                <th
                  key={col.header}
                  className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-secondary whitespace-nowrap"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40">
            {data.map((row, rowIndex) => (
              <tr
                key={row._id || row.id || rowIndex}
                className="hover:bg-bg-secondary/40 transition-colors"
              >
                {columns.map((col) => (
                  <td
                    key={col.header}
                    className="px-5 py-4 text-sm text-text-primary align-middle"
                  >
                    {col.render ? col.render(row) : row[col.accessor]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;