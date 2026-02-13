import React from 'react';
import { Play, CheckCircle, Lock } from 'lucide-react';

export default function TopicButton({ topic, index = 0, onClick, isCompleted = false }) {
    const { title, difficulty = 'Medium', timeEstimate = '15 min' } = topic;

    // Difficulty Colors
    const difficultyColor =
        difficulty.toLowerCase() === 'hard' ? 'bg-red-50 text-red-600 border-red-100' :
            difficulty.toLowerCase() === 'medium' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                'bg-emerald-50 text-emerald-600 border-emerald-100';

    return (
        <div
            onClick={onClick}
            role="button"
            tabIndex={0}
            className={`group relative w-full bg-white rounded-2xl border p-4
                       transition-all duration-200 ease-out cursor-pointer 
                       outline-none focus:ring-2 focus:ring-indigo-500 hover:z-10 animate-slideInRight
                       ${isCompleted
                    ? 'border-emerald-200 bg-emerald-50/30'
                    : 'border-slate-200 hover:shadow-lg hover:border-indigo-200 hover:-translate-y-1'}`}
            style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-4 min-w-0">
                    {/* Status Icon */}
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 rounded-full flex items-center justify-center transition-colors
                                  ${isCompleted
                            ? 'bg-emerald-100 text-emerald-600'
                            : 'bg-slate-100 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600'}`}>
                        {isCompleted ? <CheckCircle size={20} /> : <Play size={20} className="ml-1" />}
                    </div>

                    <div className="flex flex-col gap-1 min-w-0">
                        <h3 className={`text-base font-bold transition-colors truncate pr-2
                                      ${isCompleted ? 'text-slate-600 line-through decoration-slate-400' : 'text-slate-900 group-hover:text-indigo-700'}`}>
                            {title}
                        </h3>

                        <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${difficultyColor}`}>
                                {difficulty}
                            </span>
                            <span className="text-[10px] text-slate-500 font-medium border border-slate-200 px-2 py-0.5 rounded-full bg-white">
                                {timeEstimate}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right Action Pill */}
                <div className={`flex-shrink-0 text-xs font-bold px-3 py-1.5 rounded-lg transition-all capitalize
                                ${isCompleted
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-indigo-600 text-white opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0'}`}>
                    {isCompleted ? 'Done' : 'Start'}
                </div>
            </div>
        </div>
    );
}
