import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BookAppointment.css";

function BookAppointment() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    studentName: "",
    subject: "",
    date: "",
    time: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.studentName || !form.subject || !form.date || !form.time) {
      alert("Please fill all fields");
      return;
    }

    const newAppointment = {
      id: Date.now(),
      ...form,
      status: "Pending"
    };

    const existing =
      JSON.parse(localStorage.getItem("appointments")) || [];

    existing.push(newAppointment);

    localStorage.setItem(
      "appointments",
      JSON.stringify(existing)
    );

    alert("Appointment booked successfully");

    navigate("/student");
  };

  return (
    <div className="book-container">
      <form className="book-card" onSubmit={handleSubmit}>
        <h2>Book Appointment</h2>

        <input
          type="text"
          name="studentName"
          placeholder="Student Name"
          value={form.studentName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
        />

        <button type="submit">Book</button>
      </form>
    </div>
  );
}

export default BookAppointment;




