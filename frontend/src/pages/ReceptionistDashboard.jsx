import { useState } from 'react';

const ReceptionistDashboard = () => {
    return (
        <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Receptionist Dashboard</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Register New Patient</h3>
                    <form className="space-y-4">
                        <input type="text" placeholder="First Name" className="w-full px-4 py-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500" />
                        <input type="text" placeholder="Last Name" className="w-full px-4 py-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500" />
                        <input type="text" placeholder="Age" className="w-full px-4 py-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500" />
                        <button type="button" className="w-full py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700">
                            Register Patient
                        </button>
                    </form>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Book Appointment</h3>
                    <div className="text-gray-500 text-center py-12 bg-gray-50 rounded-lg">
                        Calendar view will be implemented here
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReceptionistDashboard;
