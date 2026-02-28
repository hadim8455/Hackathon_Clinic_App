import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const PatientDashboard = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Welcome, {user?.name || "Patient"}</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Appointments</h3>
                    <div className="border rounded-lg p-4 bg-primary-50 border-primary-100">
                        <p className="font-medium text-primary-900">Dr. Smith (Cardiology)</p>
                        <p className="text-sm text-primary-700 mt-1">Tomorrow at 10:30 AM</p>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Prescriptions</h3>
                    <div className="flex justify-between items-center border-b pb-3 mb-3">
                        <div>
                            <p className="font-medium">Amoxicillin & Rest</p>
                            <p className="text-xs text-gray-500">Oct 12, 2026 - Dr. Adams</p>
                        </div>
                        <button className="text-primary-600 hover:text-primary-800 text-sm font-medium">
                            View PDF
                        </button>
                    </div>
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="font-medium">Annual Checkup Notes</p>
                            <p className="text-xs text-gray-500">Jun 05, 2026 - Dr. Smith</p>
                        </div>
                        <button className="text-primary-600 hover:text-primary-800 text-sm font-medium">
                            View PDF
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
