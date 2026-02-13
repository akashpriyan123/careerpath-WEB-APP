import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTargetExam } from '../../context/TargetExamContext';
import {
    Settings as SettingsIcon,
    Moon,
    Sun,
    Bell,
    BookOpen,
    User,
    Check,
    Save,
    Smartphone,
    Mail,
    Calendar
} from 'lucide-react';
import { examTypes } from '../../data/mockData';

export default function Settings() {
    const { user } = useAuth(); // removed updateProfile usage here if only used for exam? No, might be used for others? No, Settings only updates local or exam.
    // Wait, Settings DOES NOT use updateProfile for anything else in the file provided?
    // Let's check handleThemeToggle -> local. handleGoalChange -> local.
    // So distinct updateProfile is mostly for exam.
    const { targetExams, updateTargetExams } = useTargetExam();

    // Local Settings State
    const [settings, setSettings] = useState({
        theme: 'light',
        dailyGoal: 120, // minutes
        enableTodaysPlan: true, // Auto-generate study plan
        notifications: {
            email: true,
            push: true,
            reminders: true,
            updates: false
        }
    });

    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');

    // Load from LocalStorage on mount
    useEffect(() => {
        const savedSettings = localStorage.getItem('ep_settings');
        if (savedSettings) {
            try {
                const parsed = JSON.parse(savedSettings);
                setSettings(prev => ({ ...prev, ...parsed }));

                // Apply theme immediately
                if (parsed.theme === 'dark') {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            } catch (e) {
                console.error("Failed to parse settings", e);
            }
        }
    }, []);

    // Save to LocalStorage whenever settings change
    useEffect(() => {
        localStorage.setItem('ep_settings', JSON.stringify(settings));

        // Apply theme
        if (settings.theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [settings]);

    const handleToggle = (category, key) => {
        setSettings(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [key]: !prev[category][key]
            }
        }));
    };

    const handleThemeToggle = () => {
        setSettings(prev => ({
            ...prev,
            theme: prev.theme === 'light' ? 'dark' : 'light'
        }));
    };

    const handlePlanToggle = () => {
        setSettings(prev => ({
            ...prev,
            enableTodaysPlan: !prev.enableTodaysPlan
        }));
    };

    const handleExamChange = async (newExams) => {
        // newExams is now an array passed directly from the checkbox handler
        setSaveMessage('Updating exam preferences...');
        try {
            await updateTargetExams(newExams);
            setSaveMessage('Exam preferences updated!');
            setTimeout(() => setSaveMessage(''), 3000);
        } catch (error) {
            setSaveMessage('Failed to update exams.');
        }
    };

    const handleGoalChange = (e) => {
        setSettings(prev => ({
            ...prev,
            dailyGoal: parseInt(e.target.value) || 0
        }));
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn pb-10">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
                    <SettingsIcon className="text-indigo-600" /> Settings
                </h1>
                <p className="text-secondary">Customize your learning experience</p>
            </div>

            {/* Account Preferences */}
            <div className="card">
                <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                    <User size={20} className="text-slate-400" /> Account Preferences
                </h2>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl mb-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                            {user?.avatar || user?.name?.charAt(0) || 'U'}
                        </div>
                        <div>
                            <p className="font-semibold text-primary">{user?.name}</p>
                            <p className="text-sm text-secondary">{user?.email}</p>
                        </div>
                    </div>
                    <button className="btn btn-sm btn-secondary">
                        Manage Account
                    </button>
                </div>
            </div>

            {/* Exam Preference */}
            <div className="card">
                <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                    <BookOpen size={20} className="text-slate-400" /> Exam Preference
                </h2>
                <div className="space-y-4">
                    <p className="text-sm text-slate-500">
                        Select one or more target exams to customize your learning path.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {examTypes.map((exam) => {
                            const isSelected = targetExams?.includes(exam.id);
                            return (
                                <label
                                    key={exam.id}
                                    className={`
                                        flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all relative
                                        ${isSelected
                                            ? 'border-indigo-600 bg-indigo-50'
                                            : 'border-slate-100 hover:border-slate-200'}
                                    `}
                                >
                                    <input
                                        type="checkbox"
                                        value={exam.id}
                                        checked={isSelected || false}
                                        onChange={(e) => {
                                            const clickedId = e.target.value;
                                            let newExams = [...(targetExams || [])];
                                            if (newExams.includes(clickedId)) {
                                                newExams = newExams.filter(id => id !== clickedId);
                                            } else {
                                                newExams.push(clickedId);
                                            }
                                            handleExamChange(newExams);
                                        }}
                                        className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300"
                                    />
                                    <span className={`font-medium ${isSelected ? 'text-indigo-700' : 'text-slate-700'}`}>
                                        {exam.name}
                                    </span>
                                    {isSelected && <div className="absolute top-2 right-2 w-2 h-2 bg-indigo-600 rounded-full"></div>}
                                </label>
                            );
                        })}
                    </div>
                    {saveMessage && <p className="text-sm text-emerald-600 font-medium animate-fadeIn">{saveMessage}</p>}
                </div>
            </div>

            {/* Study Plan Preferences */}
            <div className="card">
                <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                    <Calendar size={20} className="text-slate-400" /> Study Plan Preferences
                </h2>
                <div className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                            <Calendar size={18} />
                        </div>
                        <div>
                            <p className="font-medium text-slate-700">Enable Today's Study Plan</p>
                            <p className="text-xs text-slate-400">Automatically generate and show daily study plan based on syllabus and progress.</p>
                        </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={settings.enableTodaysPlan !== false} // Default true
                            onChange={handlePlanToggle}
                            className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                </div>
            </div>

            {/* Appearance & Goals */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Theme */}
                <div className="card">
                    <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                        {settings.theme === 'light' ? <Sun size={20} className="text-amber-500" /> : <Moon size={20} className="text-indigo-400" />}
                        Appearance
                    </h2>
                    <div className="flex items-center justify-between">
                        <span className="text-slate-700 font-medium">Dark Mode</span>
                        <button
                            onClick={handleThemeToggle}
                            className={`
                                relative w-12 h-6 rounded-full transition-colors duration-300
                                ${settings.theme === 'dark' ? 'bg-indigo-600' : 'bg-slate-300'}
                            `}
                        >
                            <span
                                className={`
                                    absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300
                                    ${settings.theme === 'dark' ? 'translate-x-6' : 'translate-x-0'}
                                `}
                            />
                        </button>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">
                        Switch between light and dark themes for better visibility.
                    </p>
                </div>

                {/* Daily Goal */}
                <div className="card">
                    <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                        <SettingsIcon size={20} className="text-slate-400" /> Daily Study Goal
                    </h2>
                    <div className="space-y-4">
                        <div className="flex justify-between text-sm mb-1">
                            <span className="text-slate-700">Minutes per day</span>
                            <span className="font-bold text-indigo-600">{settings.dailyGoal} min</span>
                        </div>
                        <input
                            type="range"
                            min="30"
                            max="300"
                            step="30"
                            value={settings.dailyGoal}
                            onChange={handleGoalChange}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                        <div className="flex justify-between text-xs text-slate-400">
                            <span>30m</span>
                            <span>5h</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Notification Preferences */}
            <div className="card">
                <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                    <Bell size={20} className="text-slate-400" /> Notifications
                </h2>
                <div className="space-y-4">
                    {[
                        { id: 'email', label: 'Email Notifications', icon: Mail, desc: 'Weekly progress reports and updates' },
                        { id: 'reminders', label: 'Study Reminders', icon: Smartphone, desc: 'Daily nudges to meet your goals' },
                        { id: 'updates', label: 'Product Updates', icon: Bell, desc: 'New features and content additions' }
                    ].map((item) => (
                        <div key={item.id} className="flex items-center justify-between py-2">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                                    <item.icon size={18} />
                                </div>
                                <div>
                                    <p className="font-medium text-slate-700">{item.label}</p>
                                    <p className="text-xs text-slate-400">{item.desc}</p>
                                </div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={settings.notifications[item.id]}
                                    onChange={() => handleToggle('notifications', item.id)}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex justify-end">
                <p className="text-xs text-slate-400">Settings are automatically saved to your device.</p>
            </div>
        </div>
    );
}
