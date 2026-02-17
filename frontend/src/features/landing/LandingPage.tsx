import { Link } from 'react-router-dom';

export const LandingPage = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-slate-900">System Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <h3 className="text-lg font-medium text-slate-900">Total Customers</h3>
                    <p className="mt-2 text-3xl font-bold text-blue-600">5,432</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <h3 className="text-lg font-medium text-slate-900">High Risk</h3>
                    <p className="mt-2 text-3xl font-bold text-red-600">128</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <h3 className="text-lg font-medium text-slate-900">Alerts Today</h3>
                    <p className="mt-2 text-3xl font-bold text-amber-500">24</p>
                </div>
            </div>

            <div className="flex space-x-4">
                <Link to="/dashboard" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Go to Dashboard</Link>
                <Link to="/alerts" className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50">View Alerts</Link>
            </div>
        </div>
    );
};
