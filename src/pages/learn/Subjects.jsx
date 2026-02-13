import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTargetExam } from '../../context/TargetExamContext';
import SubjectCard from '../../components/learning/SubjectCard';
import { CheckCircle, BookOpen, Target, Calendar, ArrowLeft, Settings, BarChart2 } from 'lucide-react';
import { fetchSubjects, fetchChapters, fetchTopics, fetchExams } from '../../services/contentService';

export default function Subjects() {
    const { isTopicComplete } = useAuth();
    const { examId } = useParams();
    const { targetExams, selectedExam, setSelectedExam } = useTargetExam();
    const navigate = useNavigate();

    const [viewMode, setViewMode] = useState('syllabus'); // 'plan' | 'syllabus'
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [examStats, setExamStats] = useState({ totalTopics: 0, completedTopics: 0, progress: 0, totalSubjects: 0 });
    const [currentExam, setCurrentExam] = useState(null);

    // Settings check
    const [enableTodaysPlan] = useState(() => {
        try {
            const saved = localStorage.getItem('ep_settings');
            if (saved) return JSON.parse(saved).enableTodaysPlan !== false;
        } catch (e) { }
        return true;
    });

    // Sync context with URL param
    useEffect(() => {
        if (examId && targetExams?.includes(examId)) {
            if (selectedExam !== examId) {
                setSelectedExam(examId);
            }
        } else if (examId && targetExams && !targetExams.includes(examId)) {
            navigate('/learn');
        }
    }, [examId, targetExams, selectedExam, navigate, setSelectedExam]);

    // Load Data
    useEffect(() => {
        const loadContent = async () => {
            if (!examId) return;

            setLoading(true);
            try {
                const allExams = await fetchExams();
                const examDetails = allExams.find(e => e.id === examId);
                setCurrentExam(examDetails || { name: examId.toUpperCase(), fullName: 'Target Exam' });

                const subjectsData = await fetchSubjects(examId);

                let totalT = 0;
                let completedT = 0;

                const subjectsWithStats = await Promise.all(subjectsData.map(async (sub) => {
                    const chapters = await fetchChapters(examId, sub.id);
                    const topicPromises = chapters.map(ch => fetchTopics(examId, sub.id, ch.id));
                    const topicsArrays = await Promise.all(topicPromises);
                    const allTopics = topicsArrays.flat();

                    const tCount = allTopics.length;
                    const cCount = allTopics.filter(t => isTopicComplete(t.id)).length;

                    totalT += tCount;
                    completedT += cCount;

                    return {
                        ...sub,
                        topicCount: tCount,
                        completedCount: cCount,
                        progress: tCount > 0 ? Math.round((cCount / tCount) * 100) : 0,
                    };
                }));

                setSubjects(subjectsWithStats);
                setExamStats({
                    totalSubjects: subjectsData.length,
                    totalTopics: totalT,
                    completedTopics: completedT,
                    progress: totalT > 0 ? Math.round((completedT / totalT) * 100) : 0
                });

            } catch (err) {
                console.error("Error loading subjects:", err);
            } finally {
                setLoading(false);
            }
        };

        loadContent();
    }, [examId, isTopicComplete]);

    if (loading) return <div className="p-12 text-center animate-pulse text-indigo-600 font-medium">Loading your learning path...</div>;

    // EMPTY STATE (Fallback if navigated directly without setting up)
    if (!targetExams || targetExams.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fadeIn p-4">
                <div className="card max-w-md w-full text-center p-8 space-y-6">
                    <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto text-indigo-600">
                        <Target size={40} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">No Target Exam Selected</h2>
                        <p className="text-slate-500 mt-2">Please select your target exams in Settings to start your personalized learning journey.</p>
                    </div>
                    <Link to="/settings" className="btn btn-primary w-full justify-center gap-2">
                        <Settings size={18} />
                        Go to Settings
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

            {/* BACK BUTTON */}
            <Link to="/learn" className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors font-medium text-sm">
                <ArrowLeft size={16} />
                <span>Back to Exam Selection</span>
            </Link>

            {/* HEADER BLOCK */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 md:p-8 space-y-8">

                    {/* TOP ROW: TITLE & BADGE & ACTION */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <h1 className="text-4xl font-bold text-slate-900 tracking-tight">{currentExam?.name}</h1>
                                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full border border-slate-200 uppercase tracking-wide">
                                    Target Exam
                                </span>
                            </div>
                            <p className="text-lg text-slate-500 font-medium">{currentExam?.fullName}</p>
                        </div>

                        {/* Syllabus Button */}
                        <button
                            onClick={() => navigate(`/learn/syllabus/${examId}`)}
                            className="btn btn-primary shadow-lg shadow-indigo-100 w-full sm:w-auto mt-4 md:mt-0"
                        >
                            <BookOpen size={18} />
                            Syllabus
                        </button>
                    </div>

                    <div className="h-px bg-slate-100 w-full"></div>

                    {/* STATS ROW */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="space-y-1">
                            <p className="text-sm text-slate-500 font-medium flex items-center gap-2">
                                <BarChart2 size={16} /> Coverage
                            </p>
                            <p className="text-2xl font-bold text-slate-900">{examStats.progress}%</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm text-slate-500 font-medium flex items-center gap-2">
                                <BookOpen size={16} /> Subjects
                            </p>
                            <p className="text-2xl font-bold text-slate-900">{examStats.totalSubjects}</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm text-slate-500 font-medium flex items-center gap-2">
                                <Target size={16} /> Topics
                            </p>
                            <p className="text-2xl font-bold text-slate-900">{examStats.totalTopics}</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm text-slate-500 font-medium flex items-center gap-2">
                                <CheckCircle size={16} /> Completed
                            </p>
                            <p className="text-2xl font-bold text-slate-900">{examStats.completedTopics}</p>
                        </div>
                    </div>

                    {/* ACTIONS ROW (Conditional) */}
                    {enableTodaysPlan && (
                        <>
                            <div className="h-px bg-slate-100 w-full"></div>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={() => setViewMode('plan')}
                                    className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all flex-1 sm:flex-none ${viewMode === 'plan'
                                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                        }`}
                                >
                                    <Calendar size={18} />
                                    Study Today's Plan
                                </button>
                                {viewMode === 'plan' && (
                                    <button
                                        onClick={() => setViewMode('syllabus')}
                                        className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold bg-white border-2 border-slate-100 text-slate-600 hover:border-slate-200 hover:bg-slate-50 transition-all flex-1 sm:flex-none"
                                    >
                                        <BookOpen size={18} />
                                        Browse Subjects
                                    </button>
                                )}
                            </div>
                        </>
                    )}

                </div>
            </div>

            {/* CONTENT AREA */}
            {viewMode === 'plan' ? (
                <div className="animate-slideUp fade-in">
                    <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center max-w-2xl mx-auto shadow-sm">
                        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle size={32} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 mb-2">You're up to date!</h2>
                        <p className="text-slate-500 mb-6">
                            You have completed your daily goals. Browse subjects below to explore more topics or revise previous ones.
                        </p>
                        <button
                            onClick={() => setViewMode('syllabus')}
                            className="text-indigo-600 font-semibold hover:underline"
                        >
                            Browse Subjects
                        </button>
                    </div>
                </div>
            ) : (
                <div className="animate-slideUp fade-in space-y-6">
                    <div className="flex items-center gap-2">
                        <BookOpen size={24} className="text-indigo-600" />
                        <h2 className="text-2xl font-bold text-slate-900">Subjects</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {subjects.map(subject => (
                            <SubjectCard
                                key={subject.id}
                                subjectId={subject.id}
                                subjectName={subject.name}
                                icon={subject.icon}
                                color={subject.color}
                                description={subject.description}
                                topicsCount={subject.topicCount}
                                progress={subject.progress}
                                examBadge={examId ? examId.toUpperCase() : 'EXAM'}
                            />
                        ))}
                    </div>
                    {subjects.length === 0 && (
                        <div className="text-center py-12 text-slate-400">
                            No subjects found for this exam.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
