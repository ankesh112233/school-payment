function Table({ columns, data }) {
  return (
    <table className="min-w-full border">
      <thead>
        <tr>
          {columns.map(col => (
            <th key={col.key} className="px-2 py-1 border-b">{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} className="hover:bg-gray-100">
            {columns.map(col => (
              <td key={col.key} className="px-2 py-1 border-b">{row[col.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;