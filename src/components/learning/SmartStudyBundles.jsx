import { useNavigate } from 'react-router-dom';
import { Target, Zap, AlertTriangle, ArrowRight } from 'lucide-react';

export default function SmartStudyBundles() {
    const navigate = useNavigate();

    const bundles = [
        {
            id: 'high-weightage',
            title: 'High Weightage',
            description: 'Topics that appear most frequently in exams',
            count: 12,
            icon: Target,
            className: 'bg-emerald-50 border-emerald-200 text-emerald-800',
            iconClass: 'bg-emerald-100 text-emerald-600',
            badge: 'HIGH SCORE'
        },
        {
            id: 'weak-areas',
            title: 'Weak Areas',
            description: 'Topics where you need more practice',
            count: 8,
            icon: AlertTriangle,
            className: 'bg-amber-50 border-amber-200 text-amber-800',
            iconClass: 'bg-amber-100 text-amber-600',
            badge: 'PRIORITY'
        },
        {
            id: 'must-do',
            title: 'Must Do',
            description: 'Critical topics to cover before the exam',
            count: 15,
            icon: Zap,
            className: 'bg-indigo-50 border-indigo-200 text-indigo-800',
            iconClass: 'bg-indigo-100 text-indigo-600',
            badge: 'ESSENTIAL'
        }
    ];

    return (
        <div className="mb-8 animate-fadeIn">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                Smart Study Bundles
                <span className="text-xs font-normal bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-200">
                    Calculated for You
                </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {bundles.map((bundle) => {
                    const Icon = bundle.icon;
                    return (
                        <div
                            key={bundle.id}
                            className={`rounded-xl p-5 border shadow-sm hover:shadow-md transition-all cursor-pointer group ${bundle.className}`}
                            onClick={() => navigate(`/learn/bundle/${bundle.id}`)}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-lg ${bundle.iconClass}`}>
                                    <Icon size={24} />
                                </div>
                                <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-1 bg-white/60 rounded-full border border-black/5">
                                    {bundle.badge}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold mb-1">{bundle.title}</h3>
                            <p className="text-sm opacity-80 mb-4 h-10">{bundle.description}</p>

                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-sm font-medium opacity-75">
                                    {bundle.count} Topics
                                </span>
                                <button className="flex items-center gap-1 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-300">
                                    Start <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
