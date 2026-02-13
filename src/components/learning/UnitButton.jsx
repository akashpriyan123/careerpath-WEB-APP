import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function UnitButton({ unit, index = 0, onClick }) {
    const { name, topics = [] } = unit;

    return (
        <div
            onClick={onClick}
            role="button"
            tabIndex={0}
            className="group relative w-full bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 
                       hover:shadow-lg hover:border-indigo-200 hover:-translate-y-1 
                       active:scale-[0.99] transition-all duration-200 ease-out cursor-pointer 
                       outline-none focus:ring-2 focus:ring-indigo-500 hover:z-10 animate-slideInRight"
            style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                    {/* Unit Number / Icon */}
                    <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 rounded-xl bg-indigo-50 text-indigo-600 
                                  border border-indigo-100 flex items-center justify-center font-bold text-lg sm:text-xl
                                  group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                        {index + 1}
                    </div>

                    <div className="flex flex-col min-w-0">
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors truncate pr-2">
                            {name}
                        </h3>
                        <span className="text-xs sm:text-sm text-slate-500 font-medium">
                            {topics.length} Topics
                        </span>
                    </div>
                </div>

                <div className="flex-shrink-0">
                    <ChevronRight
                        size={20}
                        className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-transform duration-200 sm:w-6 sm:h-6"
                    />
                </div>
            </div>
        </div>
    );
}
