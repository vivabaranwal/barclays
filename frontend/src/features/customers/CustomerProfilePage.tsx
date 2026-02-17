import { useParams } from 'react-router-dom';
import { RiskHistoryChart } from '../../components/charts/RiskHistoryChart';
import { SHAPChart } from '../../components/charts/SHAPChart';
import { AlertTriangle, MessageSquare, Phone, Mail, Clock } from 'lucide-react';

export const CustomerProfilePage = () => {
    const { customerId } = useParams();

    // Mock Data
    const customer = {
        id: customerId || 'CUST-1024',
        name: 'Lehan Vats',
        email: 'lehanvats@example.com',
        phone: '+1-202-555-0122',
        riskScore: 92,
        riskTier: 'Critical',
        joinDate: '2021-05-12',
        address: '4517 Washington Ave. Manchester, Kentucky 39495',
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-start">
                <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 rounded-full bg-slate-200 flex items-center justify-center text-2xl font-bold text-slate-500">
                        {customer.name.charAt(0)}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">{customer.name}</h1>
                        <div className="flex items-center text-slate-500 space-x-4 text-sm mt-1">
                            <span className="flex items-center"><Mail className="w-4 h-4 mr-1" /> {customer.email}</span>
                            <span className="flex items-center"><Phone className="w-4 h-4 mr-1" /> {customer.phone}</span>
                        </div>
                    </div>
                </div>
                <div className="flex space-x-3">
                    <button className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50 flex items-center shadow-sm">
                        <MessageSquare className="w-4 h-4 mr-2" /> Log Interaction
                    </button>
                    <button className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 flex items-center shadow-sm">
                        <AlertTriangle className="w-4 h-4 mr-2" /> Intervene
                    </button>
                </div>
            </div>

            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-sm font-medium text-slate-500">Current Risk Score</h3>
                    <div className="mt-4 flex items-end">
                        <span className="text-5xl font-bold text-red-600">{customer.riskScore}</span>
                        <span className="text-slate-400 mb-1 ml-1">/ 100</span>
                    </div>
                    <div className="mt-4">
                        <div className="w-full bg-slate-100 rounded-full h-2.5">
                            <div className="bg-red-600 h-2.5 rounded-full" style={{ width: `${customer.riskScore}%` }}></div>
                        </div>
                        <p className="mt-2 text-sm text-red-600 font-medium">Critical Risk Level</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-sm font-medium text-slate-500">Model Explanation (SHAP)</h3>
                    <p className="text-xs text-slate-400 mb-2">Top contributors to risk score</p>
                    <SHAPChart />
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-sm font-medium text-slate-500">Risk History (90 Days)</h3>
                    <RiskHistoryChart />
                </div>
            </div>

            {/* Detailed Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                    <div className="px-6 py-4 border-b border-slate-200">
                        <h3 className="text-lg font-bold text-slate-900">Recent Transactions</h3>
                    </div>
                    <div className="p-6">
                        <p className="text-center text-slate-500 italic">No recent transactions found.</p>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                    <div className="px-6 py-4 border-b border-slate-200">
                        <h3 className="text-lg font-bold text-slate-900">Intervention History</h3>
                    </div>
                    <div className="p-6 space-y-6">
                        <div className="flex">
                            <div className="flex-shrink-0 mr-4">
                                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                    <Mail className="w-4 h-4" />
                                </div>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-900">Email sent to customer</p>
                                <p className="text-sm text-slate-500">Regarding overdue payment for October.</p>
                                <p className="mt-1 text-xs text-slate-400 flex items-center"><Clock className="w-3 h-3 mr-1" /> 2 days ago</p>
                            </div>
                        </div>
                        <div className="flex">
                            <div className="flex-shrink-0 mr-4">
                                <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                                    <AlertTriangle className="w-4 h-4" />
                                </div>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-900">Risk Score Alert</p>
                                <p className="text-sm text-slate-500">Score increased from 82 to 92.</p>
                                <p className="mt-1 text-xs text-slate-400 flex items-center"><Clock className="w-3 h-3 mr-1" /> 5 days ago</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
