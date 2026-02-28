import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
    const data = [
        { name: 'Jan', revenue: 4000, appointments: 240, patients: 200 },
        { name: 'Feb', revenue: 3000, appointments: 139, patients: 156 },
        { name: 'Mar', revenue: 2000, appointments: 980, patients: 400 },
        { name: 'Apr', revenue: 2780, appointments: 390, patients: 200 },
        { name: 'May', revenue: 1890, appointments: 480, patients: 218 },
        { name: 'Jun', revenue: 2390, appointments: 380, patients: 250 },
        { name: 'Jul', revenue: 3490, appointments: 430, patients: 300 },
    ];

    return (
        <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Admin Dashboard</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-sm font-medium text-gray-500">Total Patients</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">1,248</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-sm font-medium text-gray-500">Total Doctors</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">42</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-sm font-medium text-gray-500">Appointments Today</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">89</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-sm font-medium text-gray-500">Revenue (Simulated)</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">$24,500</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-800">Growth Analytics</h3>
                    <div className="bg-primary-50 px-3 py-1 rounded text-primary-700 text-sm font-medium">Monthly</div>
                </div>
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" opacity={0.5} />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="revenue" stroke="#06b6d4" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                            <Line type="monotone" dataKey="appointments" stroke="#10b981" strokeWidth={2} />
                            <Line type="monotone" dataKey="patients" stroke="#6366f1" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="mt-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-primary-500">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">AI Insight: Most Common Diagnosis</h3>
                <p className="text-gray-600">Based on recent data, <strong>Viral Infection (Upper Respiratory)</strong> accounts for 42% of cases this month. Expected to decrease next month based on predictive analytics trend.</p>
            </div>
        </div>
    );
};

export default AdminDashboard;
