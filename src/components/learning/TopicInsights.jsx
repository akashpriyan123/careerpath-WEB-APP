import { TrendingUp, AlertCircle, Clock, BarChart3, HelpCircle } from 'lucide-react';

export default function TopicInsights({ topic }) {
    // Mock data generation based on topic (would be real DB data in prod)
    // Using simple hashing or random logic for demo
    const randomSeed = topic.id.length + topic.name.length;

    const weightage = Math.min(10, Math.floor(randomSeed % 5) + 3); // 3-8%
    const questions = Math.floor(randomSeed % 3) + 1; // 1-3 questions
    const difficulty = ['Easy', 'Medium', 'Hard'][randomSeed % 3];
    const difficultyColor = {
        'Easy': 'text-emerald-600 bg-emerald-50 border-emerald-200',
        'Medium': 'text-amber-600 bg-amber-50 border-amber-200',
        'Hard': 'text-rose-600 bg-rose-50 border-rose-200'
    }[difficulty];

    return (
        <div className="bg-gradient-to-r from-slate-50 to-white rounded-xl border border-slate-200 p-5 mb-6 shadow-sm relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60 pointer-events-none"></div>

            <div className="flex items-center gap-2 mb-4 relative z-10">
                <div className="p-1.5 bg-indigo-100 text-indigo-700 rounded-lg">
                    <TrendingUp size={18} />
                </div>
                <h3 className="font-bold text-slate-800">Why This Topic Matters</h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                {/* Weightage */}
                <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-500 uppercase font-semibold tracking-wide">Exam Weightage</span>
                    <div className="flex items-center gap-2">
                        <BarChart3 size={16} className="text-indigo-500" />
                        <span className="text-lg font-bold text-slate-800">~{weightage}%</span>
                    </div>
                </div>

                {/* Avg Questions */}
                <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-500 uppercase font-semibold tracking-wide">Avg. Questions</span>
                    <div className="flex items-center gap-2">
                        <HelpCircle size={16} className="text-indigo-500" />
                        <span className="text-lg font-bold text-slate-800">{questions}-{(questions + 1)} per year</span>
                    </div>
                </div>

                {/* Difficulty */}
                <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-500 uppercase font-semibold tracking-wide">Difficulty</span>
                    <div className={`self-start px-2 py-0.5 rounded-full text-sm font-bold border ${difficultyColor}`}>
                        {difficulty}
                    </div>
                </div>

                {/* Recommended Time */}
                <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-500 uppercase font-semibold tracking-wide">Rec. Time</span>
                    <div className="flex items-center gap-2">
                        <Clock size={16} className="text-indigo-500" />
                        <span className="text-lg font-bold text-slate-800">{topic.duration || '60 mins'}</span>
                    </div>
                </div>
            </div>

            {/* Common Mistake Alert */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex gap-3 relative z-10">
                <AlertCircle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                    <span className="text-xs font-bold text-amber-700 uppercase mb-0.5 block">Common Mistake</span>
                    <p className="text-sm text-slate-600 leading-snug">
                        Students often confuse term definitions here. Pay close attention to the units used in formulas.
                    </p>
                </div>
            </div>
        </div>
    );
}
