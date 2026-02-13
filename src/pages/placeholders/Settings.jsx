import React from 'react';
import { Settings as SettingsIcon } from 'lucide-react';

export default function Settings() {
    return (
        <div className="max-w-4xl mx-auto py-8 animate-fadeIn">
            <div className="text-center mb-10">
                <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mx-auto mb-6">
                    <SettingsIcon size={40} />
                </div>
                <h1 className="text-3xl font-bold text-primary mb-3">Settings</h1>
                <p className="text-secondary max-w-xl mx-auto">
                    Manage your application preferences and account settings.
                </p>
            </div>
            <div className="space-y-4">
                <div className="card flex items-center justify-between opacity-60">
                    <span>Appearance</span>
                    <span className="text-sm text-slate-400">Default</span>
                </div>
                <div className="card flex items-center justify-between opacity-60">
                    <span>Notifications</span>
                    <span className="text-sm text-slate-400">On</span>
                </div>
                <div className="card flex items-center justify-between opacity-60">
                    <span>Language</span>
                    <span className="text-sm text-slate-400">English</span>
                </div>
                <p className="text-center text-sm text-slate-400 mt-8">More settings coming soon...</p>
            </div>
        </div>
    );
}
