import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchTopics, fetchUnitById, fetchSubjects, fetchUnits } from '../../services/contentService'; // Need fetchTopics
import { ChevronLeft, Filter, CheckCircle, Circle, PlayCircle } from 'lucide-react';
import TopicCard from '../../components/learning/TopicCard';
import { useAuth } from '../../context/AuthContext';
import { useTargetExam } from '../../context/TargetExamContext';

export default function Topics() {
    const { unitId } = useParams();
    const navigate = useNavigate();
    const { isTopicComplete, getTopicScore, user } = useAuth();

    const { selectedExam } = useTargetExam(); // Get context

    const [topics, setTopics] = useState([]);
    const [unit, setUnit] = useState(null);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // 'all', 'incomplete', 'completed'

    useEffect(() => {
        const loadContent = async () => {
            if (unitId) {
                try {
                    // 1. Try Efficient Lookup (Unit Context)
                    let unitData = await fetchUnitById(unitId);

                    // 2. Fallback: Search within selectedExam if global lookup failed (likely due to missing index)
                    if (!unitData && selectedExam) {
                        try {
                            const subjects = await fetchSubjects(selectedExam);
                            for (const sub of subjects) {
                                const units = await fetchUnits(selectedExam, sub.id);
                                const found = units.find(u => u.id === unitId);
                                if (found) {
                                    unitData = { ...found, examId: selectedExam, subjectId: sub.id };
                                    break;
                                }
                            }
                        } catch (e) {
                            console.warn("Fallback search failed:", e);
                        }
                    }

                    if (!unitData) {
                        console.error("Unit not found");
                        setLoading(false);
                        return;
                    }

                    setUnit(unitData);

                    // 3. Fetch Topics using the correct path components
                    const topicsData = await fetchTopics(unitData.examId, unitData.subjectId, unitId);
                    setTopics(topicsData);

                } catch (err) {
                    console.error("Error loading topics", err);
                } finally {
                    setLoading(false);
                }
            }
        };
        loadContent();
    }, [unitId, selectedExam, isTopicComplete]);

    const filteredTopics = topics.filter(t => {
        if (filter === 'completed') return isTopicComplete(t.id);
        if (filter === 'incomplete') return !isTopicComplete(t.id);
        return true;
    });

    const total = topics.length;
    const completedCount = topics.filter(t => isTopicComplete(t.id)).length;
    const progress = total > 0 ? Math.round((completedCount / total) * 100) : 0;

    if (loading) return <div className="p-12 text-center animate-pulse text-indigo-600">Loading topics...</div>;

    return (
        <div className="space-y-6 animate-slideInRight max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="btn btn-ghost p-2 rounded-full hover:bg-slate-100 transition-colors"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">
                            {unit?.name || 'Topics'}
                        </h1>
                        <p className="text-slate-500 text-sm">
                            Master these topics to complete the unit.
                        </p>
                    </div>
                </div>

                {/* Progress Widget */}
                <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm">
                    <div className="text-right">
                        <div className="text-xs text-slate-500 font-semibold uppercase">Unit Progress</div>
                        <div className="text-lg font-bold text-indigo-600">{progress}%</div>
                    </div>
                    <div className="w-12 h-12 relative flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="24" cy="24" r="20" className="stroke-slate-200 fill-none" strokeWidth="4" />
                            <circle
                                cx="24" cy="24" r="20"
                                className="stroke-indigo-600 fill-none transition-all duration-1000 ease-out"
                                strokeWidth="4"
                                strokeDasharray={126} // 2*pi*20
                                strokeDashoffset={126 - (126 * progress) / 100}
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 border-b border-slate-200 pb-1">
                <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 text-sm font-bold rounded-t-lg transition-colors border-b-2 ${filter === 'all' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                    All Topics
                </button>
                <button
                    onClick={() => setFilter('incomplete')}
                    className={`px-4 py-2 text-sm font-bold rounded-t-lg transition-colors border-b-2 ${filter === 'incomplete' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                    To Do
                </button>
                <button
                    onClick={() => setFilter('completed')}
                    className={`px-4 py-2 text-sm font-bold rounded-t-lg transition-colors border-b-2 ${filter === 'completed' ? 'border-emerald-600 text-emerald-600 bg-emerald-50/50' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                    Completed
                </button>
            </div>

            {/* Topics List */}
            <div className="space-y-4">
                {filteredTopics.map((topic, index) => {
                    const completed = isTopicComplete(topic.id);
                    const score = getTopicScore(topic.id);

                    return (
                        <TopicCard
                            key={topic.id}
                            topicId={topic.id}
                            name={topic.name}
                            difficulty={topic.difficulty}
                            weightage={topic.weightage}
                        />
                    );
                })}

                {filteredTopics.length === 0 && (
                    <div className="text-center py-12 text-slate-400">
                        No topics found for this filter.
                    </div>
                )}
            </div>
        </div>
    );
}
