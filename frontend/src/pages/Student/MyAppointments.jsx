import { useEffect, useState } from "react";
import "./MyAppointments.css";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(data);
  }, []);

  return (
    <div className="appointments-container">
      <h2>My Appointments</h2>

      {appointments.length === 0 ? (
        <p className="empty">No appointments booked</p>
      ) : (
        <table className="appointments-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Teacher</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td>{a.subject}</td>
                <td>{a.teacher}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td className={`status ${a.status.toLowerCase()}`}>
                  {a.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MyAppointments;




