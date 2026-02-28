import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthContext } from "./context/AuthContext";

import AdminDashboard from "./pages/AdminDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import ReceptionistDashboard from "./pages/ReceptionistDashboard";
import PatientDashboard from "./pages/PatientDashboard";

const RootRedirect = () => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return null;
  if (!user) return <Navigate to="/login" />;

  // Redirect based on role
  if (user.role === "Admin") return <Navigate to="/admin" />;
  if (user.role === "Doctor") return <Navigate to="/doctor" />;
  if (user.role === "Receptionist") return <Navigate to="/receptionist" />;
  return <Navigate to="/patient" />;
};

function App() {
  // Simple layout wrapper for authenticated routes
  const Layout = ({ children }) => (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50">
          {children}
        </main>
      </div>
    </div>
  );

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route path="/admin/*" element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <Layout><AdminDashboard /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/doctor/*" element={
          <ProtectedRoute allowedRoles={["Doctor", "Admin"]}>
            <Layout><DoctorDashboard /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/receptionist/*" element={
          <ProtectedRoute allowedRoles={["Receptionist", "Admin"]}>
            <Layout><ReceptionistDashboard /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/patient/*" element={
          <ProtectedRoute allowedRoles={["Patient", "Admin"]}>
            <Layout><PatientDashboard /></Layout>
          </ProtectedRoute>
        } />

        <Route path="/" element={<RootRedirect />} />
      </Routes>
    </Router>
  );
}

export default App;
