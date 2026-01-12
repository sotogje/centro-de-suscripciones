import React from 'react';
import { Pencil, Trash2, Search, Filter } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import clsx from 'clsx';

export function SubscriptionList({ subscriptions, onEdit, onDelete }) {
    // We could add client-side search/filter state here if needed.
    // For now, simple list.

    return (
        <div className="space-y-6">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="relative w-full sm:w-96">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search subscriptions..."
                        className="w-full bg-surface border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-slate-600"
                    />
                </div>
                <button className="p-2.5 rounded-xl bg-surface border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700 transition-all flex items-center gap-2">
                    <Filter size={18} />
                    <span className="text-sm font-medium">Filter</span>
                </button>
            </div>

            {/* Table/List */}
            <div className="bg-surface border border-slate-700/50 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-900/30 border-b border-slate-700/50 text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                            <th className="px-6 py-5">Service</th>
                            <th className="px-6 py-5">Price</th>
                            <th className="px-6 py-5 hidden sm:table-cell">Frequency</th>
                            <th className="px-6 py-5 hidden md:table-cell">Category</th>
                            <th className="px-6 py-5 hidden lg:table-cell">Next Payment</th>
                            <th className="px-6 py-5 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/30">
                        {subscriptions.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="px-6 py-16 text-center text-slate-500">
                                    <p className="text-base">No subscriptions yet.</p>
                                    <p className="text-xs mt-1 opacity-70">Click "Add New" to track your first expense.</p>
                                </td>
                            </tr>
                        ) : (
                            subscriptions.map((sub, idx) => (
                                <tr key={sub.id}
                                    className="hover:bg-slate-700/20 transition-all duration-200 group"
                                    style={{ animationDelay: `${idx * 50}ms` }}
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 flex items-center justify-center text-sm font-bold text-white shadow-inner group-hover:scale-110 transition-transform">
                                                {sub.name.charAt(0)}
                                            </div>
                                            <span className="font-medium text-white tracking-tight">{sub.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-white font-semibold">€{sub.price}</td>
                                    <td className="px-6 py-4 hidden sm:table-cell text-slate-400 text-xs font-medium uppercase tracking-wide">
                                        {sub.frequency}
                                    </td>
                                    <td className="px-6 py-4 hidden md:table-cell text-slate-400 text-sm">
                                        <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700/50 text-xs">
                                            {sub.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 hidden lg:table-cell text-slate-400 text-sm font-mono">
                                        {sub.paymentDate ? format(parseISO(sub.paymentDate), 'MMM do, yyyy') : '-'}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                                            <button
                                                onClick={() => onEdit(sub)}
                                                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all"
                                                title="Edit"
                                            >
                                                <Pencil size={16} />
                                            </button>
                                            <button
                                                onClick={() => onDelete(sub.id)}
                                                className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
