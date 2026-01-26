import { useEffect, useState } from "react";
import "./TeacherDashboard.css";

function TeacherDashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(stored);
  }, []);

  const updateStatus = (id, newStatus) => {
    const updated = appointments.map((a) =>
      a.id === id ? { ...a, status: newStatus } : a
    );

    setAppointments(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));
  };

  return (
    <div className="teacher-container">
      <h2>Teacher Dashboard</h2>

      {appointments.length === 0 ? (
        <p>No appointment requests</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Subject</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td>{a.studentName}</td>
                <td>{a.subject}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>{a.status}</td>

                <td>
                  {a.status === "Pending" ? (
                    <>
                      <button
                        className="accept-btn"
                        onClick={() => updateStatus(a.id, "Accepted")}
                      >
                        Accept
                      </button>

                      <button
                        className="reject-btn"
                        onClick={() => updateStatus(a.id, "Rejected")}
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span>-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TeacherDashboard;








