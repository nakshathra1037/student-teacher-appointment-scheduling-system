import { Routes, Route, Navigate } from "react-router-dom";

// Auth
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

// Student
import StudentDashboard from "./pages/Student/StudentDashboard";
import BookAppointment from "./pages/Student/BookAppointment";
import MyAppointments from "./pages/Student/MyAppointments";

// Teacher
import TeacherDashboard from "./pages/Teacher/TeacherDashboard";
import TeacherAppointments from "./pages/Teacher/TeacherAppointments";

// Protected Route
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/student"
        element={
          <ProtectedRoute role="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/book"
        element={
          <ProtectedRoute role="student">
            <BookAppointment />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/appointments"
        element={
          <ProtectedRoute role="student">
            <MyAppointments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/teacher"
        element={
          <ProtectedRoute role="teacher">
            <TeacherDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/appointments"
        element={
          <ProtectedRoute role="teacher">
            <TeacherAppointments />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;







