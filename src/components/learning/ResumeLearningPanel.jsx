import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Play, Clock, BookOpen, AlertCircle } from 'lucide-react';

export default function ResumeLearningPanel() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const lastWatched = user?.lastWatched;

    if (!lastWatched) {
        return (
            <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm mb-8 animate-fadeIn flex items-center gap-4 text-slate-500">
                <div className="p-3 bg-slate-50 rounded-full">
                    <AlertCircle size={24} />
                </div>
                <div>
                    <h3 className="font-semibold text-slate-700">Not Started Yet</h3>
                    <p className="text-sm">You have not started any topic yet. Pick a subject below!</p>
                </div>
            </div>
        );
    }

    const { topicId, topicName, subjectName, updatedAt } = lastWatched;

    // Mock progress for now as per requirements
    // In a real app, this would come from a granular progress tracker
    const mockProgress = 45;

    // Format date relative or absolute
    const activeDate = new Date(updatedAt);
    const dateString = activeDate.toLocaleDateString() + ' ' + activeDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <div className="bg-white rounded-xl p-6 border border-indigo-100 shadow-sm mb-8 animate-fadeIn relative overflow-hidden group">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-10 -mt-10 opacity-50 pointer-events-none" />

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-indigo-100 text-indigo-600 rounded-2xl">
                        <BookOpen size={28} />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase bg-indigo-50 px-2 py-0.5 rounded-full">
                                {subjectName || 'Subject'}
                            </span>
                            <span className="text-xs text-slate-400 flex items-center gap-1">
                                <Clock size={12} /> {dateString}
                            </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-1">{topicName || 'Unknown Topic'}</h3>
                        <div className="flex items-center gap-3">
                            <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-indigo-500 rounded-full"
                                    style={{ width: `${mockProgress}%` }}
                                />
                            </div>
                            <span className="text-xs text-slate-500 font-medium">{mockProgress}% Complete</span>
                        </div>
                    </div>
                </div>

                <button
                    onClick={() => navigate(`/learn/topic/${topicId}`)}
                    className="w-full md:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg active:scale-95"
                >
                    <Play size={18} fill="currentColor" />
                    Continue Learning
                </button>
            </div>
        </div>
    );
}
