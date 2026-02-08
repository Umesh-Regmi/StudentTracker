import { useEffect, useState } from "react";

function StudentTracker() {
  const [studentName, setStudentName] = useState("");
  const [students, setStudents] = useState([]);

  // 🔹 Load data from localStorage when component mounts
  useEffect(() => {
    const storedStudents = localStorage.getItem("students");
    if (storedStudents) {
      setStudents(JSON.parse(storedStudents));
    }
  }, []);

  // 🔹 Save data to localStorage whenever students list changes
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // 🔹 Add student
  const addStudent = (e) => {
    e.preventDefault();

    if (studentName.trim() === "") return;

    setStudents([...students, studentName]);
    setStudentName("");
  };

  // 🔹 Delete student
  const deleteStudent = (index) => {
    const updatedList = students.filter((_, i) => i !== index);
    setStudents(updatedList);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto" }}>
      <h2>🎓 Student Tracker</h2>

      {/* Add Student Form */}
      <form onSubmit={addStudent}>
        <input
          type="text"
          placeholder="Enter student name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {/* Student List */}
      <ul>
        {students.map((student, index) => (
          <li key={index}>
            {student}
            <button
              onClick={() => deleteStudent(index)}
              style={{ marginLeft: "10px" }}
            ></button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentTracker;
