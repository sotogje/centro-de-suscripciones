import React, { useMemo } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { AlertCircle, TrendingUp, Calendar, CheckCircle2 } from 'lucide-react';
import { logic } from '../lib/logic';
import clsx from 'clsx';
import { format, parseISO } from 'date-fns';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

export function Dashboard({ subscriptions, onAdd }) {
    const totals = useMemo(() => logic.calculateTotals(subscriptions), [subscriptions]);
    const renewalAlerts = useMemo(() => logic.checkRenewalAlerts(subscriptions), [subscriptions]);
    const upcomingParams = useMemo(() => logic.getUpcomingPayments(subscriptions), [subscriptions]);
    const duplicates = useMemo(() => logic.detectDuplicates(subscriptions), [subscriptions]);
    const forgotten = useMemo(() => logic.findForgotten(subscriptions), [subscriptions]);

    const allAlerts = [...renewalAlerts, ...duplicates, ...forgotten];

    // Chart Data: Spend by Category
    const categoryData = useMemo(() => {
        const categories = {};
        subscriptions.forEach(sub => {
            const cost = sub.frequency === 'Monthly' ? parseFloat(sub.price) : parseFloat(sub.price) / 12;
            categories[sub.category] = (categories[sub.category] || 0) + cost;
        });

        return {
            labels: Object.keys(categories),
            datasets: [
                {
                    label: 'Monthly Cost',
                    data: Object.values(categories),
                    backgroundColor: [
                        '#8b5cf6', // primary
                        '#c084fc', // accent
                        '#22c55e', // success
                        '#f59e0b', // amber
                        '#ef4444', // danger
                    ],
                    borderRadius: 6,
                    borderWidth: 0,
                },
            ],
        };
    }, [subscriptions]);

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#1e293b',
                titleColor: '#fff',
                bodyColor: '#cbd5e1',
                padding: 12,
                cornerRadius: 8,
            }
        },
        scales: {
            x: {
                grid: { display: false, drawBorder: false },
                ticks: { color: '#94a3b8' }
            },
            y: {
                grid: { color: '#334155', drawBorder: false },
                ticks: { color: '#94a3b8' }
            }
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl bg-surface border border-slate-700 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 shadow-lg shadow-black/20">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <TrendingUp size={64} className="text-primary" />
                    </div>
                    <p className="text-slate-400 font-medium text-xs uppercase tracking-wider">Monthly Spend</p>
                    <h3 className="text-4xl font-bold text-white mt-1 tracking-tight">€{totals.monthly}</h3>
                    <p className="text-emerald-400 text-xs mt-3 font-medium flex items-center gap-1.5 bg-emerald-500/10 w-fit px-2 py-1 rounded-full border border-emerald-500/20">
                        <CheckCircle2 size={12} /> Active
                    </p>
                </div>

                <div className="p-6 rounded-2xl bg-surface border border-slate-700 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 shadow-lg shadow-black/20">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Calendar size={64} className="text-accent" />
                    </div>
                    <p className="text-slate-400 font-medium text-xs uppercase tracking-wider">Yearly Spend</p>
                    <h3 className="text-4xl font-bold text-white mt-1 tracking-tight">€{totals.yearly}</h3>
                    <p className="text-slate-500 text-xs mt-3">Projected total</p>
                </div>

                <div className="p-6 rounded-2xl bg-surface border border-slate-700 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 shadow-lg shadow-black/20">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <AlertCircle size={64} className="text-orange-500" />
                    </div>
                    <p className="text-slate-400 font-medium text-xs uppercase tracking-wider">Active Subs</p>
                    <h3 className="text-4xl font-bold text-white mt-1 tracking-tight">{subscriptions.length}</h3>
                </div>

                <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 relative overflow-hidden text-white shadow-xl shadow-violet-900/20 hover:scale-[1.02] transition-transform duration-300">
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <p className="font-medium text-violet-100 text-xs uppercase tracking-wider">Projected Savings</p>
                    {/* Placeholder Logic: Assume 10% potential savings */}
                    <h3 className="text-4xl font-bold mt-1 tracking-tight">€{(totals.monthly * 0.1).toFixed(2)}</h3>
                    <p className="text-violet-200 text-xs mt-3 opacity-90">Potential monthly save</p>
                </div>
            </div>

            {/* Quick Actions & Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Quick Actions (Making it span 1 col on LG) */}
                <div className="lg:col-span-1 space-y-4">
                    <div className="p-5 rounded-2xl bg-surface border border-slate-700 h-full flex flex-col justify-center gap-3">
                        <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Quick Actions</h4>
                        <button 
                            onClick={onAdd}
                            className="w-full py-3 px-4 bg-primary/10 hover:bg-primary/20 border border-primary/20 rounded-xl text-primary font-semibold text-sm transition-all flex items-center justify-center gap-2 group"
                        >
                            <span className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white group-hover:scale-110 transition-transform">+</span>
                            Add New
                        </button>
                        <button className="w-full py-3 px-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-slate-300 font-medium text-sm transition-all flex items-center justify-center gap-2">
                            Review Alerts ({allAlerts.length})
                        </button>
                    </div>
                </div>

                {/* Chart Section */}
                <div className="lg:col-span-3 p-6 rounded-2xl bg-surface border border-slate-700 min-h-[350px]">
                    <h3 className="text-lg font-bold text-white mb-6">Spend by Category</h3>
                    <div className="h-[280px] w-full">
                        {subscriptions.length > 0 ? (
                            <Bar data={categoryData} options={chartOptions} />
                        ) : (
                            <div className="h-full flex items-center justify-center text-slate-500">
                                No data available
                            </div>
                        )}
                    </div>
                </div>
            </div>


            {/* Alerts & Renewals Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Alerts Box */}
                <div className={clsx("p-6 rounded-2xl border transition-colors", allAlerts.length > 0 ? "bg-slate-900/50 border-slate-800" : "bg-surface border-slate-700 opacity-50")}>
                    <h4 className="text-slate-400 text-xs font-bold uppercase mb-4 tracking-wider flex items-center gap-2">
                        Attention Needed
                        {allAlerts.length > 0 && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>}
                    </h4>

                    {allAlerts.length === 0 ? (
                        <p className="text-sm text-slate-500 italic">All good! No alerts.</p>
                    ) : (
                        <div className="space-y-3">
                            {allAlerts.map((alert, idx) => (
                                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-background border border-slate-800/50 hover:border-slate-700 transition-colors">
                                    <div className={clsx("mt-1.5 w-2 h-2 rounded-full shrink-0 shadow-glow",
                                        alert.type === 'renewal' ? 'bg-orange-500 shadow-orange-500/50' :
                                            alert.type === 'forgotten' ? 'bg-blue-500 shadow-blue-500/50' : 'bg-red-500 shadow-red-500/50'
                                    )} />
                                    <div>
                                        <p className="text-sm font-semibold text-white">{alert.name}</p>
                                        <p className="text-xs text-slate-400">{alert.message}</p>
                                        {alert.date && <p className="text-xs text-orange-400 mt-1 font-mono">{format(alert.date, 'MMM do')}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Upcoming Renewals */}
                <div className="p-6 rounded-2xl bg-surface border border-slate-700">
                    <h3 className="text-lg font-bold text-white mb-4">Upcoming (30d)</h3>
                    <div className="space-y-3">
                        {upcomingParams.length === 0 && (
                            <p className="text-sm text-slate-500">No upcoming payments.</p>
                        )}
                        {upcomingParams.map((sub, i) => (
                            <div key={sub.id}
                                style={{ animationDelay: `${i * 100}ms` }}
                                className="flex items-center justify-between group cursor-pointer hover:bg-slate-700/30 p-3 rounded-xl -mx-3 transition-colors animate-in slide-in-from-bottom-2 fade-in duration-500 fill-mode-backwards"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-background border border-slate-700 flex items-center justify-center text-xs font-bold text-primary shadow-sm group-hover:border-primary/30 transition-colors">
                                        {sub.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-white">{sub.name}</p>
                                        <p className="text-xs text-slate-400 group-hover:text-slate-300">{format(parseISO(sub.nextPaymentDate), 'MMM do')}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-white">€{sub.price}</p>
                                    <p className="text-[10px] text-slate-500 uppercase font-medium">{sub.frequency}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
