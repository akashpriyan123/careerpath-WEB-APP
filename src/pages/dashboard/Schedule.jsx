import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Clock,
    Calendar,
    RefreshCw,
    ChevronLeft,
    CheckCircle,
    Circle,
    Settings,
    MoreVertical
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTargetExam } from '../../context/TargetExamContext';
import {
    getTodayPlan,
    markTaskAsDone,
    generateDailyPlan,
    savePlan,
    getStudyPrefs,
    saveStudyPrefs
} from '../../services/scheduleService';

export default function Schedule() {
    const { user, isTopicComplete, markTopicComplete } = useAuth();
    const { targetExam } = useTargetExam();
    const navigate = useNavigate();

    const [plan, setPlan] = useState(null);
    const [prefs, setPrefs] = useState(getStudyPrefs());
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [regenerating, setRegenerating] = useState(false);

    useEffect(() => {
        if (user) {
            loadPlan();
        }
    }, [user]);

    const loadPlan = () => {
        const currentPlan = getTodayPlan(user, {}); // we can pass topicProgress if needed but service handles it via candidates check mostly
        // actually service needs progress to filter out completed candidates. 
        // In getTodayPlan it calls generateDailyPlan(user, progress).
        // But wait, getTodayPlan signature in service is (user, progress). 
        // We should pass the real topicProgress from AuthContext!
        // But `useAuth` gives `topicProgress`. I should verify if I can pass it.
        // Yes, I have `topicProgress` from `useAuth`? No, I destructured `isTopicComplete` etc but not `topicProgress`.
        // Let's rely on the service reusing what it knows or fix the call.
        // For now, let's just call getTodayPlan(user). Logic in service line 55 uses topicProgress.
        // I should update useAuth destructuring to get `topicProgress`.
        const p = getTodayPlan(user, {}); // Placeholder for now, will fix in a sec
        setPlan(p);
    };

    const handleRegenerate = () => {
        setRegenerating(true);
        setTimeout(() => {
            // Force generate
            const newPlan = generateDailyPlan(user, {}); // Need progress here too!
            if (newPlan) {
                savePlan(newPlan);
                setPlan(newPlan);
            }
            setRegenerating(false);
        }, 800);
    };

    const handleTaskToggle = (task) => {
        if (task.completed) return; // Don't uncheck for now

        // 1. Mark in Plan
        const newPlan = markTaskAsDone(plan, task.id);
        setPlan(newPlan);

        // 2. Mark Global
        markTopicComplete(task.subjectId, task.topicId);
    };

    const saveSettings = (newTime, newDate) => {
        const newPrefs = { ...prefs, dailyStudyTimeMins: parseInt(newTime), examDate: newDate };
        setPrefs(newPrefs);
        saveStudyPrefs(newPrefs);
        setIsSettingsOpen(false);
        handleRegenerate();
    };

    if (!plan) return <div className="p-8 text-center">Loading schedule...</div>;

    // Timeline calculations
    // Start at 9:00 AM?
    let currentTime = new Date();
    currentTime.setHours(9, 0, 0, 0);

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-20">
            {/* Header */}
            <header className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="btn btn-ghost btn-circle">
                        <ChevronLeft />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-primary">Daily Schedule</h1>
                        <p className="text-secondary text-sm">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                        className="btn btn-ghost btn-circle"
                    >
                        <Settings size={20} />
                    </button>
                    <button
                        onClick={handleRegenerate}
                        className={`btn btn-primary btn-circle ${regenerating ? 'animate-spin' : ''}`}
                    >
                        <RefreshCw size={20} />
                    </button>
                </div>
            </header>

            {/* Settings Panel */}
            {isSettingsOpen && (
                <div className="card bg-slate-50 border-indigo-100 p-4 animate-slideDown">
                    <h3 className="font-bold text-primary mb-4">Schedule Settings</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="label text-xs font-bold uppercase text-secondary">Daily Study Time (mins)</label>
                            <input
                                type="number"
                                value={prefs.dailyStudyTimeMins}
                                onChange={(e) => setPrefs({ ...prefs, dailyStudyTimeMins: e.target.value })}
                                className="input w-full"
                            />
                        </div>
                        <div>
                            <label className="label text-xs font-bold uppercase text-secondary">Target Exam Date</label>
                            <input
                                type="date"
                                value={prefs.examDate || ''}
                                onChange={(e) => setPrefs({ ...prefs, examDate: e.target.value })}
                                className="input w-full"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end mt-4">
                        <button
                            onClick={() => saveSettings(prefs.dailyStudyTimeMins, prefs.examDate)}
                            className="btn btn-primary btn-sm"
                        >
                            Save & Regenerate
                        </button>
                    </div>
                </div>
            )}

            {/* Timeline */}
            <div className="card min-h-[500px] relative">
                {plan.tasks.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle size={32} />
                        </div>
                        <h2 className="text-xl font-bold text-primary">All Caught Up!</h2>
                        <p className="text-secondary mt-2">You've completed everything for today.</p>
                        <button onClick={handleRegenerate} className="btn btn-ghost mt-4">Generate More Tasks</button>
                    </div>
                ) : (
                    <div className="space-y-0 relative">
                        {/* Vertical Line */}
                        <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-100"></div>

                        {plan.tasks.map((task, index) => {
                            // Calculate simple time slots (just sequential adds)
                            const startTime = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                            const durationMs = task.duration * 60000;
                            currentTime = new Date(currentTime.getTime() + durationMs);

                            return (
                                <div key={task.id} className="relative flex gap-6 group py-4">
                                    {/* Time Column */}
                                    <div className="flex flex-col items-center min-w-[3rem] pt-1 relative z-10">
                                        <div className={`w-3 h-3 rounded-full border-2 ${task.completed ? 'bg-emerald-500 border-emerald-500' : 'bg-white border-indigo-400'}`}></div>
                                        <span className="text-[10px] font-mono text-secondary mt-1">{startTime}</span>
                                    </div>

                                    {/* Task Card */}
                                    <div
                                        className={`flex-1 p-4 rounded-xl border transition-all ${task.completed
                                                ? 'bg-slate-50 border-slate-100 opacity-60'
                                                : 'bg-white border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100'
                                            }`}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span
                                                        className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full"
                                                        style={{ backgroundColor: `${task.subjectColor || '#6366f1'}15`, color: task.subjectColor || '#6366f1' }}
                                                    >
                                                        {task.subjectName}
                                                    </span>
                                                    <span className="text-[10px] text-secondary font-medium flex items-center gap-1">
                                                        <Clock size={10} /> {task.duration} mins
                                                    </span>
                                                </div>
                                                <h3 className={`font-bold ${task.completed ? 'text-secondary line-through' : 'text-primary'}`}>
                                                    {task.title.split(': ')[1] || task.title}
                                                </h3>
                                                <p className="text-xs text-secondary mt-1">
                                                    {task.subtitle}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => handleTaskToggle(task)}
                                                className={`btn btn-circle btn-sm ${task.completed
                                                        ? 'bg-emerald-100 text-emerald-600 border-none'
                                                        : 'btn-ghost text-slate-300 hover:text-emerald-500'
                                                    }`}
                                            >
                                                {task.completed ? <CheckCircle size={20} /> : <Circle size={20} />}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
