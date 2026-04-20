function Stats({ students }) {
  const total = students.reduce((sum, s) => sum + s.marks, 0);
  const avg = (total / students.length).toFixed(2);
  const passed = students.filter(s => s.marks >= 40).length;
  const failed = students.filter(s => s.marks < 40).length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-white p-4 rounded shadow">Total: {total}</div>
      <div className="bg-white p-4 rounded shadow">Average: {avg}</div>
      <div className="bg-green-100 p-4 rounded shadow">Passed: {passed}</div>
      <div className="bg-red-100 p-4 rounded shadow">Failed: {failed}</div>
    </div>
  );
}

export default Stats;