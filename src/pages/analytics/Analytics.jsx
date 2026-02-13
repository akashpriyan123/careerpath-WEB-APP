
import { BarChart2, TrendingUp, Clock, Activity, Calendar, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTargetExam } from '../../context/TargetExamContext';
import { useNavigate } from 'react-router-dom';

export default function Analytics() {
    const { user, isProUser } = useAuth();
    const { targetExam } = useTargetExam();
    const navigate = useNavigate();
    // Mock Data
    const weeklyData = [
        { day: 'Mon', hours: 4.5 },
        { day: 'Tue', hours: 3.2 },
        { day: 'Wed', hours: 5.0 },
        { day: 'Thu', hours: 2.1 },
        { day: 'Fri', hours: 0 },
        { day: 'Sat', hours: 6.5 },
        { day: 'Sun', hours: 4.0 },
    ];

    const subjectAccuracy = [
        { subject: 'Physics', accuracy: 72, color: 'text-blue-500', barColor: 'bg-blue-500' },
        { subject: 'Chemistry', accuracy: 65, color: 'text-emerald-500', barColor: 'bg-emerald-500' },
        { subject: 'Mathematics', accuracy: 84, color: 'text-purple-500', barColor: 'bg-purple-500' },
    ];

    const testsAttempted = [
        { id: 1, name: 'Physics - Chapter 1 Mock', score: '45/50', date: '2 days ago' },
        { id: 2, name: 'Full Syllabus Test #3', score: '180/300', date: '5 days ago' },
        { id: 3, name: 'Chemistry Daily Quiz', score: '9/10', date: '1 week ago' },
    ];

    const strengths = ['Mechanics', 'Organic Chemistry', 'Calculus'];
    const weaknesses = ['Optics', 'Thermodynamics', 'Vectors'];

    const maxHours = Math.max(...weeklyData.map(d => d.hours));

    return (
        <div className="space-y-6 animate-fadeIn pb-10">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
                    <BarChart2 className="text-indigo-600" /> Analytics for {targetExam ? targetExam.toUpperCase() : 'Your Exam'}
                </h1>
                <p className="text-secondary">Track your performance and study habits</p>
            </div>

            <div className="relative">
                {/* Pro Lock Overlay */}
                {!isProUser && (
                    <div className="absolute inset-0 z-10 backdrop-blur-sm bg-white/50 flex flex-col items-center justify-center rounded-xl p-8 text-center border border-indigo-100">
                        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mb-4 shadow-lg shadow-indigo-100">
                            <Lock size={32} />
                        </div>
                        <h2 className="text-2xl font-bold text-primary mb-2">Unlock Detailed Analytics</h2>
                        <p className="text-secondary max-w-md mb-6">
                            Upgrade to EntrancePath Pro to access deep insights, subject-wise breakdowns, and performance trends.
                        </p>
                        <button
                            onClick={() => navigate('/upgrade')}
                            className="btn btn-primary shadow-lg shadow-indigo-200"
                        >
                            Upgrade to Pro
                        </button>
                    </div>
                )}

                {/* Content Container - blurred if not pro */}
                <div className={`space-y-6 ${!isProUser ? 'filter blur-md pointer-events-none select-none' : ''}`}>

                    {/* Top Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="card flex items-center gap-4">
                            <div className="p-3 rounded-full bg-indigo-50 text-indigo-600">
                                <Clock size={24} />
                            </div>
                            <div>
                                <p className="text-xs text-secondary font-medium uppercase">Study Time</p>
                                <h3 className="text-2xl font-bold text-primary">25.3h</h3>
                                <p className="text-xs text-emerald-500 flex items-center">
                                    <TrendingUp size={12} className="mr-1" /> +12% this week
                                </p>
                            </div>
                        </div>

                        <div className="card flex items-center gap-4">
                            <div className="p-3 rounded-full bg-emerald-50 text-emerald-600">
                                <Activity size={24} />
                            </div>
                            <div>
                                <p className="text-xs text-secondary font-medium uppercase">Avg. Accuracy</p>
                                <h3 className="text-2xl font-bold text-primary">74%</h3>
                                <p className="text-xs text-slate-400">Consistent performance</p>
                            </div>
                        </div>

                        <div className="card flex items-center gap-4">
                            <div className="p-3 rounded-full bg-purple-50 text-purple-600">
                                <Calendar size={24} />
                            </div>
                            <div>
                                <p className="text-xs text-secondary font-medium uppercase">Tests Taken</p>
                                <h3 className="text-2xl font-bold text-primary">12</h3>
                                <p className="text-xs text-slate-400">Total this month</p>
                            </div>
                        </div>

                        <div className="card flex items-center gap-4">
                            <div className="p-3 rounded-full bg-amber-50 text-amber-600">
                                <TrendingUp size={24} />
                            </div>
                            <div>
                                <p className="text-xs text-secondary font-medium uppercase">Streak</p>
                                <h3 className="text-2xl font-bold text-primary">5 Days</h3>
                                <p className="text-xs text-amber-600">Keep it up!</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Weekly Study Chart */}
                        <div className="card lg:col-span-2">
                            <h3 className="font-bold text-primary mb-6">Weekly Study Activity</h3>
                            <div className="h-64 flex items-end justify-between gap-2 md:gap-4 px-2">
                                {weeklyData.map((d, i) => (
                                    <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                                        <div className="relative w-full flex justify-center">
                                            <span className="absolute -top-8 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                                {d.hours} Hours
                                            </span>
                                            <div
                                                className={`w-full max-w-[40px] rounded-t-lg transition-all duration-1000 ease-out hover:opacity-90 ${d.hours > 0 ? 'bg-indigo-500' : 'bg-slate-100'}`}
                                                style={{ height: `${d.hours > 0 ? (d.hours / maxHours) * 200 : 4}px` }}
                                            ></div>
                                        </div>
                                        <span className="text-xs font-medium text-slate-500">{d.day}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Subject Accuracy */}
                        <div className="card">
                            <h3 className="font-bold text-primary mb-6">Subject Accuracy</h3>
                            <div className="space-y-6">
                                {subjectAccuracy.map((sub, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between mb-2">
                                            <span className="font-medium text-slate-700">{sub.subject}</span>
                                            <span className={`font-bold ${sub.color}`}>{sub.accuracy}%</span>
                                        </div>
                                        <div className="w-full bg-slate-100 rounded-full h-2.5">
                                            <div
                                                className={`h-2.5 rounded-full ${sub.barColor}`}
                                                style={{ width: `${sub.accuracy}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 pt-6 border-t border-slate-100">
                                <h4 className="font-semibold text-primary mb-3 text-sm">Recent Tests</h4>
                                <div className="space-y-3">
                                    {testsAttempted.map(test => (
                                        <div key={test.id} className="flex justify-between items-center text-sm">
                                            <div>
                                                <p className="font-medium text-slate-700 truncate max-w-[150px]">{test.name}</p>
                                                <p className="text-xs text-slate-400">{test.date}</p>
                                            </div>
                                            <span className="px-2 py-1 bg-slate-100 rounded text-slate-600 font-medium text-xs">
                                                {test.score}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Strengths & Weaknesses */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="card border-l-4 border-l-emerald-500">
                            <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                                <span className="p-1 bg-emerald-100 rounded text-emerald-600"><TrendingUp size={16} /></span>
                                Your Strengths
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {strengths.map((str, i) => (
                                    <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium border border-emerald-100">
                                        {str}
                                    </span>
                                ))}
                            </div>
                            <p className="text-xs text-slate-400 mt-4">Topics where you scored above 85% consistently.</p>
                        </div>

                        <div className="card border-l-4 border-l-rose-500">
                            <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                                <span className="p-1 bg-rose-100 rounded text-rose-600"><Activity size={16} /></span>
                                Areas for Improvement
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {weaknesses.map((weak, i) => (
                                    <span key={i} className="px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-sm font-medium border border-rose-100">
                                        {weak}
                                    </span>
                                ))}
                            </div>
                            <p className="text-xs text-slate-400 mt-4">Topics recommended for your revision this week.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}
