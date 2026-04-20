import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import Stats from "./components/Stats";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Alex", marks: 78 },
    { id: 2, name: "Harry", marks: 35 },
    { id: 3, name: "Ron", marks: 55 },
  ]);

  // Add Student
  const addStudent = (name, marks) => {
    const newStudent = {
      id: Date.now(),
      name,
      marks: Number(marks),
    };
    setStudents([...students, newStudent]);
  };

  // Update Marks
  const updateMarks = (id, marks) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, marks: Number(marks) } : s
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <Header />

      <Stats students={students} />

      <AddStudentForm addStudent={addStudent} />

      <StudentTable students={students} updateMarks={updateMarks} />
    </div>
  );
}

export default App;