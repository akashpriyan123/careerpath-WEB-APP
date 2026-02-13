import { useNavigate } from 'react-router-dom';
import { Play, FileText, ChevronRight } from 'lucide-react';
export default function SubjectCard({
    subjectId,
    subjectName,
    icon,
    color,
    description,
    topicsCount = 0,
    progress = 0
}) {
    const navigate = useNavigate();

    // Fallback if we still use old usage somewhere (optional, but safer to just use props)
    // const subject = subjects[subjectId]; 


    return (
        <div
            className="card hover:cursor-pointer group"
            onClick={() => navigate(`/learn/subject/${subjectId}`)}
            style={{ borderTop: `4px solid ${color}` }}
        >
            <div className="flex items-center justify-between mb-4">
                <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: `${color}20` }}
                >
                    {icon}
                </div>
                <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{progress}%</div>
                    <div className="text-xs text-secondary font-medium uppercase tracking-wider">Complete</div>
                </div>
            </div>

            <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-primary group-hover:text-indigo-600 transition-colors">
                    {subjectName}
                </h3>
            </div>
            <p className="text-sm text-secondary mb-4 line-clamp-2">
                {description}
            </p>

            <div className="progress-bar mb-4">
                <div
                    className="progress-bar-fill"
                    style={{ width: `${progress}%`, background: color }}
                />
            </div>

            <div className="flex items-center justify-between text-xs text-secondary">
                <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                        <Play size={14} />
                        {topicsCount} Topics
                    </span>
                </div>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform text-indigo-600 font-medium">
                    View <ChevronRight size={14} />
                </span>
            </div>
        </div>
    );
}
