import React from "react";

export function DataTable({ data, children }) {
  const columns = React.Children.toArray(children).filter(
    (child) => child.type.displayName === "DataTableColumn"
  );

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th
              key={col.props.field}
              style={{ borderBottom: "1px solid #e5e7eb", textAlign: "left" }}
            >
              {col.props.header}
            </th>
          ))}
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id}>
            {columns.map((col) => (
              <td
                key={col.props.field}
                style={{ borderBottom: "1px solid #f3f4f6", padding: "4px 0" }}
              >
                {row[col.props.field]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Column() {
  return null;
}
Column.displayName = "DataTableColumn";

DataTable.Column = Column;
