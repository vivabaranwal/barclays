import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const data = [
    { name: 'Low Risk', value: 3500, color: '#10B981' }, // emerald-500
    { name: 'Medium Risk', value: 1200, color: '#F59E0B' }, // amber-500
    { name: 'High Risk', value: 200, color: '#F97316' }, // orange-500
    { name: 'Critical', value: 50, color: '#EF4444' }, // red-500
];

export const RiskDistributionChart = () => {
    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', border: '1px solid #1e293b', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.5)' }}
                        itemStyle={{ color: '#e2e8f0' }}
                    />
                    <Legend verticalAlign="bottom" height={36} formatter={(value) => <span className="text-slate-400 text-sm ml-1">{value}</span>} />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};
