import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentDashboard.css";

function StudentDashboard() {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  const loadAppointments = () => {
    const data = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(data);
  };

  useEffect(() => {
    loadAppointments();
    window.addEventListener("storage", loadAppointments);

    return () => {
      window.removeEventListener("storage", loadAppointments);
    };
  }, []);

  const deleteAppointment = (id) => {
    const updatedAppointments = appointments.filter(
      (a) => a.id !== id
    );
    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedAppointments)
    );
    setAppointments(updatedAppointments);
  };

  return (
    <div className="student-dashboard">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>

        <button
          className="book-btn"
          onClick={() => navigate("/student/book")}
        >
          Book Appointment
        </button>
      </div>

      <div className="appointments-box">
        <h3>Your Appointments</h3>

        {appointments.length === 0 ? (
          <p>No appointments booked</p>
        ) : (
          appointments.map((a) => (
            <div key={a.id} className="appointment-item">
              <p><strong>Student Name:</strong> {a.studentName}</p>
              <p><strong>Subject:</strong> {a.subject}</p>
              <p><strong>Date:</strong> {a.date}</p>
              <p><strong>Time:</strong> {a.time}</p>

              <p className={`status ${a.status?.toLowerCase()}`}>
                <strong>Status:</strong> {a.status}
              </p>

              <button
                className="delete-btn"
                onClick={() => deleteAppointment(a.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;














