import { useState } from 'react';

const DoctorDashboard = () => {
    return (
        <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Doctor Dashboard</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Today's Appointments</h3>
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg bg-gray-50">
                                    <div>
                                        <p className="font-medium text-gray-900">Patient Name {i}</p>
                                        <p className="text-sm text-gray-500">10:00 AM - Checkup</p>
                                    </div>
                                    <button className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
                                        View & Diagnose
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Stats</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600">Pending</span>
                                <span className="font-bold text-gray-900">5</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600">Completed</span>
                                <span className="font-bold text-gray-900">8</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl shadow-sm p-6 text-white cursor-pointer hover:shadow-md transition-shadow">
                        <h3 className="text-lg font-bold mb-2">AI Symptom Checker ✨</h3>
                        <p className="text-sm text-primary-100 mb-4">Analyze patient symptoms using Gemini AI model to get condition probabilities.</p>
                        <button className="w-full bg-white text-primary-700 py-2 rounded font-medium text-sm">
                            Launch Tool
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
