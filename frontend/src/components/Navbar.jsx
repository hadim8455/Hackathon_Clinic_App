import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    if (!user) return null;

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-10">
            <div className="flex items-center">
                <div className="text-xl font-semibold text-gray-800">Clinic Dashboard</div>
            </div>
            <div className="flex items-center space-x-4">
                {user.plan === "Pro" && (
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                        PRO PLAN
                    </span>
                )}
                <div className="text-right hidden md:block">
                    <div className="text-sm font-medium text-gray-900">{user.name}</div>
                    <div className="text-xs text-gray-500">{user.role}</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                    {user.name.charAt(0)}
                </div>
                <button
                    onClick={handleLogout}
                    className="text-sm text-red-600 font-medium hover:text-red-800 transition-colors"
                >
                    Logout
                </button>
            </div>
        </header>
    );
};

export default Navbar;
