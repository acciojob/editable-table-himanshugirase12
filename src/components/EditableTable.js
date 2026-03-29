import React, { useState, useRef } from "react";

const EditableTable = () => {
  const [rows, setRows] = useState([
    { id: 1, name: "John", age: 25 },
    { id: 2, name: "Jane", age: 30 },
  ]);

  // useRef to track edited rows
  const editedRows = useRef({});

  const handleChange = (id, field, value) => {
    // Update visible table data
    setRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      )
    );

    // Store changes in ref (no re-render)
    editedRows.current[id] = {
      ...editedRows.current[id],
      [field]: value,
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Edited rows:", editedRows.current);

    // You can send this to backend
    // Example:
    // fetch('/api/save', { method: 'POST', body: JSON.stringify(editedRows.current) })
  };

  return (
    <form onSubmit={handleSubmit}>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <input
                  type="text"
                  value={row.name}
                  onChange={(e) =>
                    handleChange(row.id, "name", e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  type="number"
                  value={row.age}
                  onChange={(e) =>
                    handleChange(row.id, "age", Number(e.target.value))
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button type="submit">Save</button>
    </form>
  );
};

export default EditableTable;