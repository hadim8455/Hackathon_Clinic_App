import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { FiHome, FiUsers, FiCalendar, FiFileText, FiSettings, FiActivity } from "react-icons/fi";

const Sidebar = () => {
    const location = useLocation();
    const { user } = useContext(AuthContext);

    if (!user) return null;

    const role = user.role.toLowerCase();

    const getNavItems = () => {
        switch (user.role) {
            case "Admin":
                return [
                    { name: "Dashboard", path: "/admin", icon: <FiHome /> },
                    { name: "Users", path: "/admin/users", icon: <FiUsers /> },
                    { name: "Analytics", path: "/admin/analytics", icon: <FiActivity /> },
                ];
            case "Doctor":
                return [
                    { name: "Dashboard", path: "/doctor", icon: <FiHome /> },
                    { name: "Appointments", path: "/doctor/appointments", icon: <FiCalendar /> },
                    { name: "Patients", path: "/doctor/patients", icon: <FiUsers /> },
                    { name: "AI AI Symptom Checker", path: "/doctor/ai-symptom-checker", icon: <FiActivity /> },
                ];
            case "Receptionist":
                return [
                    { name: "Dashboard", path: "/receptionist", icon: <FiHome /> },
                    { name: "Appointments", path: "/receptionist/appointments", icon: <FiCalendar /> },
                    { name: "Patients", path: "/receptionist/patients", icon: <FiUsers /> },
                ];
            case "Patient":
                return [
                    { name: "Dashboard", path: "/patient", icon: <FiHome /> },
                    { name: "My Appointments", path: "/patient/appointments", icon: <FiCalendar /> },
                    { name: "My Prescriptions", path: "/patient/prescriptions", icon: <FiFileText /> },
                ];
            default:
                return [];
        }
    };

    const navItems = getNavItems();

    return (
        <div className="w-64 bg-primary-700 text-white flex flex-col transition-all duration-300">
            <div className="h-16 flex items-center justify-center border-b border-primary-600">
                <h1 className="text-xl font-bold tracking-wider">AI CLINIC</h1>
            </div>
            <nav className="flex-1 py-4 overflow-y-auto">
                <ul className="space-y-1">
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <Link
                                to={item.path}
                                className={`flex items-center px-6 py-3 text-sm font-medium transition-colors ${location.pathname === item.path
                                        ? "bg-primary-600 text-white border-l-4 border-accent"
                                        : "text-primary-100 hover:bg-primary-600 hover:text-white border-l-4 border-transparent"
                                    }`}
                            >
                                <span className="mr-3 text-lg">{item.icon}</span>
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="p-4 border-t border-primary-600 text-sm flex justify-between items-center text-primary-200">
                <p>SaaS v1.0</p>
                {user.plan === "Free" && (
                    <p className="text-xs bg-primary-800 px-2 py-1 rounded">Free Plan</p>
                )}
            </div>
        </div>
    );
};

export default Sidebar;
