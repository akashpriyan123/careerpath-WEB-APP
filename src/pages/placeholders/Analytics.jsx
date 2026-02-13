import { BarChart3, TrendingUp, Clock, Target, Calendar, Zap } from 'lucide-react';

export default function Analytics() {
    // Mock Data
    const weeklyData = [
        { day: 'M', hours: 2.5, fullDay: 'Monday' },
        { day: 'T', hours: 4.0, fullDay: 'Tuesday' },
        { day: 'W', hours: 3.5, fullDay: 'Wednesday' },
        { day: 'T', hours: 5.0, fullDay: 'Thursday' },
        { day: 'F', hours: 2.0, fullDay: 'Friday' },
        { day: 'S', hours: 6.5, fullDay: 'Saturday' },
        { day: 'S', hours: 3.5, fullDay: 'Sunday' },
    ];

    const subjectPerformance = [
        { subject: 'Physics', score: 72, color: 'bg-blue-500', icon: '⚡' },
        { subject: 'Chemistry', score: 65, color: 'bg-emerald-500', icon: '🧪' },
        { subject: 'Mathematics', score: 88, color: 'bg-violet-500', icon: '📐' },
        { subject: 'Biology', score: 55, color: 'bg-pink-500', icon: '🧬' },
    ];

    const maxHours = Math.max(...weeklyData.map(d => d.hours));

    return (
        <div className="max-w-6xl mx-auto py-8 animate-fadeIn space-y-8">

            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-primary mb-2">Analytics</h1>
                <p className="text-secondary">Track your progress and study habits.</p>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Study Time */}
                <div className="card p-6 flex items-center gap-4 border-l-4 border-l-indigo-500">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-full">
                        <Clock size={24} />
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-slate-800">27.0h</div>
                        <div className="text-xs text-secondary">Study Time (Week)</div>
                    </div>
                </div>

                {/* Tests Taken */}
                <div className="card p-6 flex items-center gap-4 border-l-4 border-l-emerald-500">
                    <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full">
                        <BarChart3 size={24} />
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-slate-800">12</div>
                        <div className="text-xs text-secondary">Tests Attempted</div>
                    </div>
                </div>

                {/* Accuracy */}
                <div className="card p-6 flex items-center gap-4 border-l-4 border-l-amber-500">
                    <div className="p-3 bg-amber-50 text-amber-600 rounded-full">
                        <Target size={24} />
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-slate-800">76%</div>
                        <div className="text-xs text-secondary">Average Accuracy</div>
                    </div>
                </div>

                {/* Streak */}
                <div className="card p-6 flex items-center gap-4 border-l-4 border-l-rose-500">
                    <div className="p-3 bg-rose-50 text-rose-600 rounded-full">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-slate-800">5 Days</div>
                        <div className="text-xs text-secondary">Current Streak</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Weekly Chart */}
                <div className="lg:col-span-2 card p-6 md:p-8">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-bold text-primary flex items-center gap-2">
                            <Calendar size={20} className="text-slate-400" />
                            Weekly Study Activity
                        </h2>
                        <select className="input text-sm py-1 px-3 w-auto">
                            <option>Last 7 Days</option>
                            <option>Last Month</option>
                        </select>
                    </div>

                    <div className="h-64 flex items-end justify-between gap-2 md:gap-4">
                        {weeklyData.map((d, i) => {
                            const heightPct = (d.hours / maxHours) * 100;
                            return (
                                <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                                    <div
                                        className="w-full bg-indigo-100 rounded-t-lg relative group-hover:bg-indigo-200 transition-colors"
                                        style={{ height: `${heightPct}%` }}
                                    >
                                        {/* Tooltip */}
                                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                            {d.hours} hrs
                                        </div>
                                    </div>
                                    <span className="text-xs font-semibold text-slate-400">{d.day}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Breakdown & Weaknesses */}
                <div className="space-y-6">
                    {/* Subject Accuracy */}
                    <div className="card p-6">
                        <h2 className="text-lg font-bold text-primary mb-6">Subject Accuracy</h2>
                        <div className="space-y-4">
                            {subjectPerformance.map(sub => (
                                <div key={sub.subject}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="flex items-center gap-2 text-slate-600">
                                            <span>{sub.icon}</span> {sub.subject}
                                        </span>
                                        <span className="font-bold text-slate-700">{sub.score}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full ${sub.color}`}
                                            style={{ width: `${sub.score}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Strengths & Weaknesses */}
                    <div className="card p-6">
                        <h2 className="text-lg font-bold text-primary mb-4">Insights</h2>

                        <div className="mb-4">
                            <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">Strongest Topics</div>
                            <div className="flex flex-wrap gap-2">
                                <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-100">Calculus</span>
                                <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-100">Electrostatics</span>
                            </div>
                        </div>

                        <div>
                            <div className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-2">Weakest Topics</div>
                            <div className="flex flex-wrap gap-2">
                                <span className="badge bg-rose-50 text-rose-700 border border-rose-100 flex items-center gap-1">
                                    <Zap size={10} /> Rotational Motion
                                </span>
                                <span className="badge bg-rose-50 text-rose-700 border border-rose-100 flex items-center gap-1">
                                    <Zap size={10} /> Genetics
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
