import React, { useState, useEffect } from 'react';
import { X, Calendar, Tag, CreditCard, RefreshCw } from 'lucide-react';
import clsx from 'clsx';

export function SubscriptionForm({ isOpen, onClose, onSave, initialData = null }) {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        frequency: 'Monthly',
        category: 'Entertainment',
        paymentDate: new Date().toISOString().split('T')[0], // YYYY-MM-DD
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                ...initialData,
                paymentDate: initialData.paymentDate ? initialData.paymentDate.split('T')[0] : new Date().toISOString().split('T')[0]
            });
        } else {
            setFormData({
                name: '',
                price: '',
                frequency: 'Monthly',
                category: 'Entertainment',
                paymentDate: new Date().toISOString().split('T')[0],
            });
        }
    }, [initialData, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({
            ...formData,
            price: parseFloat(formData.price),
            // Keep full ISO string for storage consistency if needed, but YYYY-MM-DD is often enough. 
            // logic.js expects ISO for some things, but parseISO handles YYYY-MM-DD too.
            // Let's store as full ISO with 00:00 time to be safe? Or just YYYY-MM-DD. 
            // Logic.js uses parseISO which handles YYYY-MM-DD.
            paymentDate: formData.paymentDate
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-md bg-surface border border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="px-6 py-4 border-b border-slate-700 flex items-center justify-between bg-slate-800/50">
                    <h3 className="text-xl font-bold text-white">
                        {initialData ? 'Edit Subscription' : 'New Subscription'}
                    </h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">

                    {/* Name */}
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Service Name</label>
                        <div className="relative">
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                                <span className="font-bold">Aa</span>
                            </div>
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="Netflix, Spotify..."
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-background border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-slate-600 transition-all"
                            />
                        </div>
                    </div>

                    {/* Price & Frequency */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Amount</label>
                            <div className="relative">
                                <CreditCard size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="number"
                                    name="price"
                                    required
                                    min="0"
                                    step="0.01"
                                    placeholder="0.00"
                                    value={formData.price}
                                    onChange={handleChange}
                                    className="w-full bg-background border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Cycle</label>
                            <div className="relative">
                                <RefreshCw size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                <select
                                    name="frequency"
                                    value={formData.frequency}
                                    onChange={handleChange}
                                    className="w-full bg-background border border-slate-700 rounded-xl py-3 pl-10 pr-8 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none transition-all cursor-pointer"
                                >
                                    <option value="Monthly">Monthly</option>
                                    <option value="Yearly">Yearly</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Category & Date */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Category</label>
                            <div className="relative">
                                <Tag size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full bg-background border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none transition-all cursor-pointer"
                                >
                                    <option value="Entertainment">Entertainment</option>
                                    <option value="Utilities">Utilities</option>
                                    <option value="Work">Work</option>
                                    <option value="Social">Social</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Next Payment</label>
                            <div className="relative">
                                <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="date"
                                    name="paymentDate"
                                    required
                                    value={formData.paymentDate}
                                    onChange={handleChange}
                                    className="w-full bg-background border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all [color-scheme:dark]"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-semibold transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 py-3 bg-primary hover:bg-violet-600 text-white rounded-xl font-bold shadow-lg shadow-primary/25 transition-all"
                        >
                            {initialData ? 'Update' : 'Create'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
