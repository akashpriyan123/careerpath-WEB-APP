import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchUnits, fetchSubjects } from '../../services/contentService';
import { ChevronLeft, Layers, ArrowUpDown, Clock } from 'lucide-react';
import UnitCard from '../../components/learning/UnitCard';
import { useAuth } from '../../context/AuthContext';
import { useTargetExam } from '../../context/TargetExamContext';

export default function Units() {
    const { subjectId } = useParams();
    const navigate = useNavigate();
    const { isTopicComplete } = useAuth();

    const [units, setUnits] = useState([]);
    const [subject, setSubject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState('weightage'); // 'weightage' | 'remaining'

    const { selectedExam } = useTargetExam();

    useEffect(() => {
        const loadData = async () => {
            if (!subjectId || !selectedExam) return;

            try {
                // 1. Fetch Subject
                const allSubjects = await fetchSubjects(selectedExam);
                const foundSubject = allSubjects.find(s => s.id === subjectId);
                if (foundSubject) setSubject(foundSubject);

                // 2. Fetch Units
                const unitsData = await fetchUnits(selectedExam, subjectId);

                // 3. Process Stats
                const unitsWithStats = unitsData.map(unit => {
                    const topics = unit.topics || [];
                    const totalTopics = topics.length;
                    const completedCount = topics.filter(t => isTopicComplete(t.id)).length;
                    const progress = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

                    return {
                        ...unit,
                        topicsCount: totalTopics,
                        completedCount,
                        remainingCount: totalTopics - completedCount,
                        progress
                    };
                });

                setUnits(unitsWithStats);
            } catch (error) {
                console.error("Error loading units:", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [subjectId, selectedExam, isTopicComplete]);

    // Sorting Logic
    const sortedUnits = [...units].sort((a, b) => {
        if (sortBy === 'weightage') {
            return (b.weightage || 0) - (a.weightage || 0); // High to Low
        } else if (sortBy === 'remaining') {
            return (b.remainingCount || 0) - (a.remainingCount || 0); // Most remaining first
        } else if (sortBy === 'difficulty') {
            const diffOrder = { 'hard': 3, 'medium': 2, 'easy': 1 };
            const dA = diffOrder[a.difficulty?.toLowerCase()] || 0;
            const dB = diffOrder[b.difficulty?.toLowerCase()] || 0;
            return dB - dA; // Hard to Easy
        }
        return 0;
    });



    if (loading) return <div className="p-8 text-center animate-pulse text-indigo-600">Loading units...</div>;
    if (!subject) return <div className="p-8 text-center text-red-500">Subject not found</div>;

    return (
        <div className="space-y-6 animate-slideInRight max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header with Back Button */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate(-1)} // Or strict navigate(`/learn/${subject.examId}`)
                        className="btn btn-ghost p-2 rounded-full hover:bg-slate-100 transition-colors"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                            <span className="text-4xl filter drop-shadow-sm" style={{ color: subject.color }}>{subject.icon}</span>
                            {subject.name}
                        </h1>
                        <p className="text-slate-500 mt-1 flex items-center gap-2">
                            <Layers size={14} /> {units.length} Units
                            <span className="w-1 h-1 rounded-full bg-slate-300"></span>

                        </p>
                    </div>
                </div>


            </div>

            {/* Units Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {sortedUnits.map((unit) => (
                    <UnitCard
                        key={unit.id}
                        unitId={unit.id}
                        unitName={unit.name}
                        icon={unit.icon}
                        topicsCount={unit.topicsCount}
                        progress={unit.progress}
                        difficulty={unit.difficulty}
                        weightage={unit.weightage}
                    />
                ))}
            </div>

            {sortedUnits.length === 0 && (
                <div className="text-center py-12 text-slate-400 italic">
                    No units found for this subject yet.
                </div>
            )}
        </div>
    );
}
