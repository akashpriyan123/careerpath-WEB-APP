import { useNavigate } from 'react-router-dom';
import { ChevronRight, Layers } from 'lucide-react';

export default function UnitCard({
    unitId,
    unitName,
    icon,
    topicsCount = 0,
    progress = 0,
    locked = false,
    difficulty = 'Medium', // Easy | Medium | Hard
    weightage = 0 // Percentage
}) {
    const navigate = useNavigate();

    // Difficulty Color Logic
    const getDiffColor = (d) => {
        switch (d?.toLowerCase()) {
            case 'easy': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            case 'hard': return 'bg-red-100 text-red-700 border-red-200'; // Changed to Red as per request
            default: return 'bg-amber-100 text-amber-700 border-amber-200'; // Medium (Yellow)
        }
    };

    return (
        <div
            className={`card group hover:border-indigo-400 transition-all relative overflow-hidden flex flex-col justify-between h-full ${locked ? 'opacity-75 bg-slate-50' : 'cursor-pointer hover:shadow-md'}`}
            onClick={() => !locked && navigate(`/learn/unit/${unitId}`)}
        >
            {/* Header Section */}
            <div className="relative z-10 flex-1">
                <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl">
                            {icon || <Layers size={20} />}
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                                {unitName}
                            </h3>
                            <p className="text-xs text-slate-500 font-medium">
                                {topicsCount} Topics
                            </p>
                        </div>
                    </div>
                </div>

                {/* Badges Row */}
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border ${getDiffColor(difficulty)}`}>
                        {difficulty}
                    </span>

                    <span className="text-[10px] font-bold text-slate-600 border border-slate-200 px-2.5 py-1 rounded-md bg-white">
                        {weightage}% Weightage
                    </span>
                </div>
            </div>

            {/* Footer / Progress */}
            <div className="relative z-10 mt-auto pt-4 border-t border-slate-100">
                {/* 
                   Request: Progress Bar -> Arrow Icon 
                   The previous design had "Progress 32%" text.
                   The prompt says:
                   (progress bar)
                   ->
                   It doesn't explicitly say "Remove progress text", but the layout example shows just bar and arrow. 
                   However, keeping the text is usually good UX. The prompt visual example is simple.
                   Let's stick to the prompt's layout example which implies a cleaner look.
                   "Each unit card should display: ... Progress bar, Arrow icon"
                   Let's try to keep it clean.
                */}
                <div className="flex items-center gap-3">
                    <div className="h-1.5 flex-1 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-indigo-500 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <ChevronRight size={18} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
                </div>
            </div>
        </div>
    );
}
