import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function SyllabusCoverage({ subjects = [] }) {
    const navigate = useNavigate();

    if (!subjects.length) return null;

    // Sort by lowest completion first, then by name
    const sortedSubjects = [...subjects].sort((a, b) => {
        const progressDiff = (a.progress || 0) - (b.progress || 0);
        if (progressDiff !== 0) return progressDiff;
        return a.name.localeCompare(b.name);
    });

    return (
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm mb-8 animate-fadeIn">
            <h3 className="font-bold text-lg text-slate-800 mb-4">Syllabus Coverage</h3>
            <div className="space-y-5">
                {sortedSubjects.map(subject => (
                    <div
                        key={subject.id}
                        onClick={() => navigate(`/learn/subject/${subject.id}`)}
                        className="group cursor-pointer"
                    >
                        <div className="flex justify-between items-end mb-2">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-slate-700 group-hover:text-indigo-600 transition-colors">
                                    {subject.name}
                                </span>
                                <ChevronRight size={14} className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                            </div>
                            <div className="text-right">
                                <span className="text-sm font-bold text-slate-800">{subject.progress || 0}%</span>
                                <span className="text-xs text-slate-500 ml-1">
                                    ({subject.completedCount || 0}/{subject.topicCount || 0} topics)
                                </span>
                            </div>
                        </div>
                        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all duration-500 ease-out bg-${subject.color || 'indigo'}-500`}
                                style={{
                                    width: `${subject.progress || 0}%`,
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
