import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, AlertTriangle, MessageSquare, BarChart3, ShieldCheck, Home, Activity } from 'lucide-react';
import clsx from 'clsx';

const Navigation = () => {
    const location = useLocation();

    const navItems = [
        { name: 'Overview', path: '/', icon: Home },
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Customers', path: '/customers', icon: Users },
        { name: 'Risk Analysis', path: '/risk', icon: ShieldCheck },
        { name: 'Alerts Queue', path: '/alerts', icon: AlertTriangle },
        { name: 'Interventions', path: '/interventions', icon: MessageSquare },
        { name: 'Analytics', path: '/analytics', icon: BarChart3 },
        { name: 'Monitoring', path: '/monitoring', icon: Activity },
    ];

    return (
        <nav className="space-y-1.5 px-3">
            {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                    <Link
                        key={item.name}
                        to={item.path}
                        className={clsx(
                            'group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ease-in-out',
                            isActive
                                ? 'bg-blue-600/10 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.15)] border border-blue-500/20'
                                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 hover:translate-x-1'
                        )}
                    >
                        <item.icon
                            className={clsx(
                                'mr-3 h-5 w-5 transition-colors',
                                isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'
                            )}
                        />
                        {item.name}
                    </Link>
                );
            })}
        </nav>
    );
};

export const MainLayout = () => {
    return (
        <div className="min-h-screen bg-slate-950 flex font-sans selection:bg-blue-500/30">
            {/* Sidebar */}
            <div className="hidden md:flex w-72 flex-col fixed inset-y-0 bg-slate-950 border-r border-slate-800/60 z-50">
                <div className="flex-1 flex flex-col pt-8 pb-4 overflow-y-auto">
                    <div className="flex items-center flex-shrink-0 px-6 mb-10">
                        <div className="p-2 bg-blue-600/20 rounded-lg border border-blue-500/30">
                            <ShieldCheck className="h-6 w-6 text-blue-400" />
                        </div>
                        <span className="ml-3 text-xl font-bold text-slate-100 tracking-tight">Pre-Delinquency</span>
                    </div>
                    <div className="flex-1">
                        <h3 className="px-6 mb-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Menu</h3>
                        <Navigation />
                    </div>
                    {/* User Profile Snippet */}
                    <div className="px-6 py-4 border-t border-slate-800/60">
                        <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 font-medium">
                                JS
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-slate-200">Jane Smith</p>
                                <p className="text-xs text-slate-500">Risk Analyst</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col md:pl-72 bg-slate-950 min-h-screen relative overflow-hidden">
                {/* Background gradient effects */}
                <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none" />

                <main className="flex-1 relative z-10">
                    <div className="py-8">
                        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8">
                            <Outlet />
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};
