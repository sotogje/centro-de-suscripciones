import React from 'react';
import { LayoutDashboard, List, Plus, Bell, Settings } from 'lucide-react';
import clsx from 'clsx';

export function Layout({ children, currentView, onViewChange, onAddClick }) {
    const navItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'subscriptions', icon: List, label: 'Subscriptions' },
    ];

    return (
        <div className="flex h-screen bg-background text-white font-sans overflow-hidden">
            {/* Sidebar */}
            <aside className="w-20 lg:w-64 bg-surface border-r border-slate-700 flex flex-col items-center lg:items-stretch py-6 transition-all duration-300">
                <div className="mb-10 px-4 flex items-center justify-center lg:justify-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center shrink-0">
                        <span className="font-bold text-lg">S</span>
                    </div>
                    <h1 className="hidden lg:block text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        SubsManage
                    </h1>
                </div>

                <nav className="flex-1 w-full px-2 space-y-2">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => onViewChange(item.id)}
                            className={clsx(
                                "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group",
                                currentView === item.id
                                    ? "bg-primary/20 text-primary"
                                    : "text-slate-400 hover:bg-slate-700/50 hover:text-white"
                            )}
                        >
                            <item.icon size={22} className={clsx("shrink-0", currentView === item.id && "animate-pulse")} />
                            <span className="hidden lg:block font-medium">{item.label}</span>
                            {currentView === item.id && (
                                <div className="ml-auto hidden lg:block w-1.5 h-1.5 rounded-full bg-primary box-shadow-glow" />
                            )}
                        </button>
                    ))}
                </nav>

                <div className="px-2 mt-auto space-y-2">
                    <button
                        onClick={onAddClick}
                        className="w-full flex items-center justify-center lg:justify-start gap-3 px-3 py-3 rounded-xl bg-primary hover:bg-violet-600 text-white shadow-lg shadow-violet-900/20 transition-all duration-200"
                    >
                        <Plus size={22} />
                        <span className="hidden lg:block font-bold">Add New</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto relative">
                <header className="h-20 flex items-center justify-between px-8 sticky top-0 bg-background/80 backdrop-blur-md z-10">
                    <h2 className="text-2xl font-semibold text-white capitalize">{currentView}</h2>
                    <div className="flex items-center gap-4">
                        {/* Profile Switcher */}
                        <div className="hidden md:flex items-center bg-surface border border-slate-700 rounded-lg p-1">
                            <button
                                className="px-3 py-1.5 text-xs font-medium rounded-md bg-slate-700 text-white shadow-sm"
                            >
                                Personal
                            </button>
                            <button
                                className="px-3 py-1.5 text-xs font-medium rounded-md text-slate-400 hover:text-white transition-colors"
                            >
                                Business
                            </button>
                        </div>

                        <button className="p-2 text-slate-400 hover:text-white relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        <div className="w-10 h-10 rounded-full bg-slate-700 border border-slate-600 overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Lalo" alt="User" />
                        </div>
                    </div>
                </header>
                <div className="p-8 max-w-7xl mx-auto pb-24">
                    {children}
                </div>
            </main>
        </div>
    );
}
