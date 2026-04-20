import { useState } from "react";

function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !marks) return;

    addStudent(name, marks);

    setName("");
    setMarks("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow flex gap-2 mb-4"
    >
      <input
        type="text"
        placeholder="Name"
        className="border p-2 flex-1"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Marks"
        className="border p-2 w-24"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      <button className="bg-blue-500 text-white px-4 rounded">
        Add
      </button>
    </form>
  );
}

export default AddStudentForm;