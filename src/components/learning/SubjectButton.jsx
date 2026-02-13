import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function SubjectButton({ subject, onClick, index = 0 }) {
    // Destructure properties with defaults
    const { name, icon, topicCount = 0, progress = 0 } = subject;

    return (
        <div
            onClick={onClick}
            role="button"
            tabIndex={0}
            className="group relative w-full bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 
                       hover:shadow-lg hover:border-indigo-200 hover:-translate-y-1 
                       active:scale-[0.99] transition-all duration-200 ease-out cursor-pointer 
                       outline-none focus:ring-2 focus:ring-indigo-500 hover:z-10 animate-slideIn"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            <div className="flex items-center justify-between gap-3 sm:gap-4">
                {/* LEFT: Icon & Subject Info */}
                <div className="flex items-center gap-3 sm:gap-5 min-w-0">
                    {/* Subject Icon - Circular Container - Responsive Size */}
                    <div className="w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0 rounded-full bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-100 
                                  flex items-center justify-center text-xl sm:text-3xl shadow-sm
                                  group-hover:scale-110 group-hover:from-indigo-50 group-hover:to-white group-hover:border-indigo-100 
                                  transition-all duration-300 ease-out">
                        {icon}
                    </div>

                    {/* Text Details */}
                    <div className="flex flex-col gap-0.5 sm:gap-1 min-w-0">
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors truncate pr-2">
                            {name}
                        </h3>
                        <span className="text-xs sm:text-sm text-slate-500 font-medium truncate">
                            {topicCount} Topics
                        </span>
                    </div>
                </div>

                {/* RIGHT: Progress & Navigation */}
                <div className="flex items-center gap-2 sm:gap-6 lg:gap-8 flex-shrink-0">
                    {/* Progress Stats */}
                    <div className="flex flex-col items-end">
                        <span className="text-sm sm:text-xl font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                            {progress}%
                        </span>
                        <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider hidden xs:block">
                            Complete
                        </span>
                    </div>

                    {/* Chevron */}
                    <ChevronRight
                        size={20}
                        className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-transform duration-200 ease-out sm:w-6 sm:h-6"
                    />
                </div>
            </div>
        </div>
    );
}
