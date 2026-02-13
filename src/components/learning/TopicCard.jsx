import { useNavigate } from 'react-router-dom';
import { ChevronRight, PlayCircle } from 'lucide-react';

export default function TopicCard({
    topicId,
    name,
    difficulty = 'Medium',
    weightage = 0
}) {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/learn/topic/${topicId}`);
    };

    // Copied from UnitCard for consistency
    const getDiffColor = (d) => {
        switch (d?.toLowerCase()) {
            case 'easy': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            case 'hard': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-amber-100 text-amber-700 border-amber-200';
        }
    };

    return (
        <div
            onClick={handleClick}
            className="group relative w-full bg-white border border-slate-100 rounded-2xl p-4 flex items-center justify-between transition-all duration-200 hover:border-indigo-400 hover:shadow-md cursor-pointer mb-3"
        >
            <div className="flex items-center gap-4">
                {/* Icon Box */}
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
                    <PlayCircle size={24} className="fill-current bg-white rounded-full" />
                </div>

                {/* Content */}
                <div className="flex flex-col gap-1">
                    <h3 className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {name}
                    </h3>

                    <div className="flex items-center gap-2">
                        {/* Difficulty Badge */}
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${getDiffColor(difficulty)}`}>
                            {difficulty}
                        </span>

                        {/* Weightage Badge */}
                        {weightage > 0 && (
                            <span className="text-[10px] font-bold text-slate-600 border border-slate-200 px-2 py-0.5 rounded-md bg-slate-50">
                                {weightage}% Weightage
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Right Arrow */}
            <div className="pl-4">
                <ChevronRight className="text-slate-400 group-hover:text-indigo-600 transition-colors" size={20} />
            </div>
        </div>
    );
}
