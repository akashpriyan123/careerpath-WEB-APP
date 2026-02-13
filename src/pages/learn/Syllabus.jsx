import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronRight, ArrowLeft, BookOpen, Layers, FileText, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTargetExam } from '../../context/TargetExamContext';
import { fetchExams, fetchSubjects, fetchUnits, fetchTopics } from '../../services/contentService';
import SubjectButton from '../../components/learning/SubjectButton';
import UnitButton from '../../components/learning/UnitButton';
import TopicButton from '../../components/learning/TopicButton';

export default function Syllabus() {
    const { examId } = useParams();
    const navigate = useNavigate();
    const { isTopicComplete } = useAuth();
    const { targetExams } = useTargetExam();

    // Navigation State
    const [level, setLevel] = useState('subjects'); // subjects | units | topics
    const [history, setHistory] = useState([]); // Stack to track navigation for back button

    // Data State
    const [exam, setExam] = useState(null);
    const [subjects, setSubjects] = useState([]);
    const [units, setUnits] = useState([]);
    const [topics, setTopics] = useState([]);

    // Selection State
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [selectedUnit, setSelectedUnit] = useState(null);

    const [loading, setLoading] = useState(true);

    // Initial Load
    useEffect(() => {
        const loadExamData = async () => {
            if (!examId) return;
            setLoading(true);
            try {
                // Validate Access
                if (targetExams && !targetExams.includes(examId)) {
                    navigate('/learn');
                    return;
                }

                const allExams = await fetchExams();
                const currentExam = allExams.find(e => e.id === examId);
                setExam(currentExam || { name: examId.toUpperCase() });

                const subData = await fetchSubjects(examId);

                // Calculate Stats for Subjects
                const subjectsWithStats = await Promise.all(subData.map(async (sub) => {
                    const units = await fetchUnits(examId, sub.id);
                    const topicPromises = units.map(u => fetchTopics(examId, sub.id, u.id));
                    const topicsArrays = await Promise.all(topicPromises);
                    const allTopics = topicsArrays.flat();

                    const tCount = allTopics.length;
                    const cCount = allTopics.filter(t => isTopicComplete(t.id)).length;
                    const progress = tCount > 0 ? Math.round((cCount / tCount) * 100) : 0;

                    return { ...sub, topicCount: tCount, progress };
                }));

                setSubjects(subjectsWithStats);
            } catch (err) {
                console.error("Error loading syllabus:", err);
            } finally {
                setLoading(false);
            }
        };
        loadExamData();
    }, [examId, targetExams, navigate, isTopicComplete]);

    // Handlers
    const handleSubjectClick = async (subject) => {
        setLoading(true);
        try {
            const unitData = await fetchUnits(examId, subject.id);
            setUnits(unitData);
            setSelectedSubject(subject);
            setHistory(prev => [...prev, { level: 'subjects', title: 'All Subjects' }]);
            setLevel('units');
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleUnitClick = async (unit) => {
        setLoading(true);
        try {
            const topicData = await fetchTopics(examId, selectedSubject.id, unit.id);
            setTopics(topicData);
            setSelectedUnit(unit);
            setHistory(prev => [...prev, { level: 'units', title: selectedSubject.name }]);
            setLevel('topics');
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleTopicClick = (topicId) => {
        navigate(`/learn/topic/${topicId}`);
    };

    const handleBack = () => {
        if (history.length === 0) {
            navigate(`/learn/${examId}`);
            return;
        }

        const newHistory = [...history];
        const lastState = newHistory.pop();
        setHistory(newHistory);

        // Restore level based on what we popped FROM
        // If we are at 'topics', we popped 'units' state pushed when entering topics?
        // Let's simpler logic:
        if (level === 'topics') {
            setLevel('units');
            setSelectedUnit(null);
            // We need units data? It's already in state `units` because we didn't clear it.
            // But if we want to be safe or support deep linking later, we might re-fetch.
            // For now, state preservation is fine.
        } else if (level === 'units') {
            setLevel('subjects');
            setSelectedSubject(null);
        }
    };

    // Breadcrumb / Header Title
    const getScreenTitle = () => {
        if (level === 'subjects') return "Full Syllabus";
        if (level === 'units') return selectedSubject?.name;
        if (level === 'topics') return selectedUnit?.name;
    };

    if (loading && level === 'subjects' && subjects.length === 0) {
        return (
            <div className="p-8 max-w-3xl mx-auto space-y-4 animate-pulse">
                <div className="h-8 bg-slate-200 rounded w-1/3"></div>
                <div className="space-y-3">
                    {[1, 2, 3].map(i => <div key={i} className="h-20 bg-slate-100 rounded-xl"></div>)}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-6 min-h-screen animate-fadeIn">
            {/* Header */}
            <div className="sticky top-0 bg-white/80 backdrop-blur-md z-10 py-4 border-b border-slate-100 mb-6">
                <div className="flex items-center gap-4">
                    <button
                        onClick={handleBack}
                        className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 leading-tight">
                            {getScreenTitle()}
                        </h1>
                        <p className="text-xs text-slate-500 font-medium">
                            {exam?.name} {level !== 'subjects' && '• Syllabus'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Content List */}
            <div className="space-y-3">
                {level === 'subjects' && subjects.map((subject, idx) => (
                    <SubjectButton
                        key={subject.id}
                        subject={subject}
                        index={idx}
                        onClick={() => handleSubjectClick(subject)}
                    />
                ))}

                {level === 'units' && units.map((unit, index) => (
                    <UnitButton
                        key={unit.id}
                        unit={unit}
                        index={index}
                        onClick={() => handleUnitClick(unit)}
                    />
                ))}

                {level === 'topics' && topics.map((topic, index) => (
                    <TopicButton
                        key={topic.id}
                        topic={topic}
                        index={index}
                        isCompleted={isTopicComplete(topic.id)}
                        onClick={() => handleTopicClick(topic.id)}
                    />
                ))}

                {/* Empty States */}
                {level === 'units' && units.length === 0 && !loading && (
                    <div className="text-center py-12 text-slate-400">No units found for this subject.</div>
                )}
                {level === 'topics' && topics.length === 0 && !loading && (
                    <div className="text-center py-12 text-slate-400">No topics found for this unit.</div>
                )}
            </div>
        </div>
    );
}
