import { RiskDistributionChart } from '../../components/charts/RiskDistributionChart';
import { RiskTrendChart } from '../../components/charts/RiskTrendChart';
import { HighRiskCustomersTable } from '../../components/tables/HighRiskCustomersTable';
import { ArrowUpRight, ArrowDownRight, Users, AlertTriangle, ShieldAlert, DollarSign, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

const KPICard = ({ title, value, change, trend, icon: Icon, color }: any) => (
    <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-800/60 shadow-lg relative overflow-hidden group hover:border-slate-700 transition-all duration-300">
        <div className={clsx("absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110", color)}></div>

        <div className="flex justify-between items-start relative z-10">
            <div>
                <p className="text-sm font-medium text-slate-400 tracking-wide">{title}</p>
                <h3 className="mt-2 text-4xl font-bold text-slate-100 tracking-tight">{value}</h3>
            </div>
            <div className={clsx("p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-300")}>
                <Icon className="w-5 h-5" />
            </div>
        </div>
        <div className="mt-4 flex items-center relative z-10">
            <div className={clsx("flex items-center px-2 py-0.5 rounded-full text-xs font-medium border", trend === 'up' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-red-500/10 text-red-400 border-red-500/20")}>
                {trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                {change}
            </div>
            <span className="ml-2 text-xs text-slate-500">vs last month</span>
        </div>
    </div>
);

export const DashboardPage = () => {
    return (
        <div className="space-y-8">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-100 tracking-tight">Portfolio Overview</h1>
                    <p className="text-slate-500 mt-1">Real-time risk monitoring and intervention metrics.</p>
                </div>
                <div className="flex items-center space-x-3 bg-slate-900 p-1 rounded-lg border border-slate-800">
                    <button className="px-4 py-1.5 text-sm font-medium text-slate-100 bg-slate-800 rounded-md shadow-sm border border-slate-700">7 Days</button>
                    <button className="px-4 py-1.5 text-sm font-medium text-slate-400 hover:text-slate-200 rounded-md transition-colors">30 Days</button>
                    <button className="px-4 py-1.5 text-sm font-medium text-slate-400 hover:text-slate-200 rounded-md transition-colors">Quarter</button>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard
                    title="TOTAL CUSTOMERS"
                    value="5,432"
                    change="12.5%"
                    trend="up"
                    icon={Users}
                    color="from-blue-500/20"
                />
                <KPICard
                    title="HIGH RISK ACCOUNTS"
                    value="128"
                    change="2.4%"
                    trend="up"
                    icon={ShieldAlert}
                    color="from-red-500/20"
                />
                <KPICard
                    title="INTERVENTIONS"
                    value="45"
                    change="5.0%"
                    trend="down"
                    icon={AlertTriangle}
                    color="from-amber-500/20"
                />
                <KPICard
                    title="EST. SAVINGS"
                    value="$1.2M"
                    change="8.2%"
                    trend="up"
                    icon={DollarSign}
                    color="from-emerald-500/20"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Risk Distribution - 1 Col */}
                <div className="lg:col-span-1 bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-800/60 shadow-lg">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-slate-100">Risk Distribution</h3>
                        <button className="text-xs text-blue-400 hover:text-blue-300">View Details</button>
                    </div>
                    <RiskDistributionChart />
                </div>

                {/* Risk Trend - 2 Cols */}
                <div className="lg:col-span-2 bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-800/60 shadow-lg">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-slate-100">Risk Trend Analysis</h3>
                        <div className="flex items-center text-xs text-slate-500">
                            <span className="flex items-center mr-3"><div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>Average Score</span>
                        </div>
                    </div>
                    <RiskTrendChart />
                </div>
            </div>

            {/* Recent High Risk Table */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800/60 shadow-lg overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-800/60 flex justify-between items-center bg-slate-900/50">
                    <div className="flex items-center">
                        <div className="p-2 bg-red-500/10 rounded-lg mr-3">
                            <ShieldAlert className="w-4 h-4 text-red-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-100">Priority Attention Needed</h3>
                            <p className="text-xs text-slate-500">Customers with critical risk score increases in last 24h</p>
                        </div>
                    </div>
                    <button className="px-4 py-2 text-sm bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 transition-colors flex items-center">
                        View Full Queue <ArrowRight className="ml-2 w-3 h-3" />
                    </button>
                </div>
                <HighRiskCustomersTable />
            </div>
        </div>
    );
};
