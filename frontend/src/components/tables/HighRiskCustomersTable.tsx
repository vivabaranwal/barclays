import { useNavigate } from 'react-router-dom';
import type { Customer } from '../../types';
import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';

const customers: Customer[] = [
    {
        id: 'CUST-1024',
        name: 'Robert Fox',
        email: 'robert@example.com',
        phone: '+1-202-555-0122',
        riskScore: 92,
        riskTier: 'Critical',
        lastTransactionDate: '2023-10-24',
        outstandingBalance: 4500
    },
    {
        id: 'CUST-1045',
        name: 'Cody Fisher',
        email: 'cody@example.com',
        phone: '+1-202-555-0136',
        riskScore: 88,
        riskTier: 'High',
        lastTransactionDate: '2023-10-22',
        outstandingBalance: 3200
    },
    {
        id: 'CUST-2011',
        name: 'Esther Howard',
        email: 'esther@example.com',
        phone: '+1-202-555-0199',
        riskScore: 85,
        riskTier: 'High',
        lastTransactionDate: '2023-10-25',
        outstandingBalance: 2800
    },
    {
        id: 'CUST-3022',
        name: 'Jenny Wilson',
        email: 'jenny@example.com',
        phone: '+1-202-555-0144',
        riskScore: 79,
        riskTier: 'Medium', // Just to show variety
        lastTransactionDate: '2023-10-20',
        outstandingBalance: 1500
    },
];

export const HighRiskCustomersTable = () => {
    const navigate = useNavigate();

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-800">
                <thead className="bg-slate-900/50">
                    <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Customer</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Risk Score</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Balance</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Last Activity</th>
                        <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-transparent">
                    {customers.map((customer) => (
                        <tr key={customer.id} className="hover:bg-slate-800/30 transition-colors group">
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 h-10 w-10">
                                        <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center text-blue-400 font-bold border border-slate-700">
                                            {customer.name.charAt(0)}
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <div className="text-sm font-medium text-slate-200">{customer.name}</div>
                                        <div className="text-sm text-slate-500">{customer.email}</div>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                    <div className={clsx(
                                        "flex-shrink-0 h-2.5 w-2.5 rounded-full mr-2",
                                        customer.riskScore > 90 ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" : customer.riskScore > 80 ? "bg-orange-500" : "bg-yellow-500"
                                    )}></div>
                                    <span className="text-sm font-bold text-slate-200">{customer.riskScore}</span>
                                    <span className="ml-3 px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                                        {customer.riskTier}
                                    </span>
                                </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400 font-mono">
                                ${customer.outstandingBalance.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                {customer.lastTransactionDate}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <button
                                    onClick={() => navigate(`/customers/${customer.id}`)}
                                    className="text-blue-400 hover:text-blue-300 flex items-center justify-end opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    View <ArrowRight className="ml-1 h-3 w-3" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
