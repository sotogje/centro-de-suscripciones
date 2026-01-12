import React from 'react';
import { AlertTriangle } from 'lucide-react';

export function ConfirmationModal({ isOpen, onClose, onConfirm, title, message }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-sm bg-surface border border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-6 text-center space-y-4">
                    <div className="mx-auto w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                        <AlertTriangle size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">{title}</h3>
                        <p className="text-sm text-slate-400 mt-2">{message}</p>
                    </div>
                </div>
                <div className="flex border-t border-slate-700">
                    <button
                        onClick={onClose}
                        className="flex-1 py-4 text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors font-medium text-sm"
                    >
                        Cancel
                    </button>
                    <div className="w-px bg-slate-700"></div>
                    <button
                        onClick={onConfirm}
                        className="flex-1 py-4 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors font-bold text-sm"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
