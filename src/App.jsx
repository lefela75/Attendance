import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

// Generate 100 students
const students = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  name: `Student ${i + 1}`,
}));

export default function App() {
  const [date, setDate] = useState(new Date());
  const [attendance, setAttendance] = useState({});

  // ✅ Format date as YYYY-MM-DD (local, no UTC shift)
  const formatDate = (d) => d.toLocaleDateString("en-CA");

  const today = formatDate(new Date());
  const selectedDate = formatDate(date);

  const handleMark = (studentId, status) => {
    const day = date.getDay(); // 0 = Sunday, 6 = Saturday

    // Block future dates
    if (date > new Date()) {
      alert("❌ You cannot mark attendance in advance!");
      return;
    }

    // Block weekends
    if (day === 0 || day === 6) {
      alert("🚫 Attendance can only be marked from Monday to Friday!");
      return;
    }

    // Mark attendance
    setAttendance((prev) => ({
      ...prev,
      [selectedDate]: {
        ...prev[selectedDate],
        [studentId]: status,
      },
    }));
  };

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-center">📅 Student Attendance</h1>

      {/* Calendar */}
      <div className="flex justify-center">
        <Calendar onChange={setDate} value={date} />
      </div>

      {/* Weekend warning */}
      {(date.getDay() === 0 || date.getDay() === 6) && (
        <p className="text-red-600 text-center mt-2">
          🚫 Attendance cannot be marked on weekends!
        </p>
      )}

      <h2 className="text-xl font-semibold text-center">
        Attendance for {selectedDate}
      </h2>

      {/* Attendance Table */}
      <div className="overflow-y-auto max-h-[500px] border rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 sticky top-0 w-full h-full">
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => {
              const status = attendance[selectedDate]?.[student.id] || "-";
              return (
                <tr key={student.id} className="odd:bg-gray-50">
                  <td className="p-2 border text-center">{student.id}</td>
                  <td className="p-2 border">{student.name}</td>
                  <td className="p-2 border text-center">{status}</td>
                  <td className="p-2 border text-center space-x-2">
                    <button
                      onClick={() => handleMark(student.id, "Present")}
                      className="px-3 py-1 bg-green-500 text-white rounded"
                    >
                      Present
                    </button>
                    <button
                      onClick={() => handleMark(student.id, "Absent")}
                      className="px-3 py-1 bg-red-500 text-white rounded"
                    >
                      Absent
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
