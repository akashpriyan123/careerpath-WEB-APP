import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { fetchExams } from '../../services/contentService';
import { useTargetExam } from '../../context/TargetExamContext';
import { BookOpen, Award, Target, Settings } from 'lucide-react';

export default function Exams() {
    const navigate = useNavigate();
    const { targetExams, setSelectedExam } = useTargetExam();
    const [exams, setExams] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadExams = async () => {
            const data = await fetchExams();
            setExams(data);
            setLoading(false);
        };
        loadExams();
    }, []);

    if (loading) {
        return <div className="p-8 text-center animate-pulse text-indigo-600 font-medium">Loading exams...</div>;
    }

    // FILTER logic: only show exams that are in the user's targetExams list
    const visibleExams = exams.filter(exam =>
        targetExams?.some(tId => tId.toLowerCase() === exam.id.toLowerCase())
    );

    // EMPTY STATE
    if (!targetExams || targetExams.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fadeIn p-4">
                <div className="card max-w-md w-full text-center p-8 space-y-6">
                    <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto text-indigo-600">
                        <Target size={40} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">No Target Exam Selected</h2>
                        <p className="text-slate-500 mt-2">Please select your target exam in Settings to start your personalized learning journey.</p>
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
        <div className="space-y-6 animate-fadeIn">
            <div>
                <h1 className="text-2xl font-bold text-primary">Choose your Goal</h1>
                <p className="text-secondary">Select an exam to view its syllabus and subjects.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleExams.map(exam => (
                    <div
                        key={exam.id}
                        onClick={() => {
                            setSelectedExam(exam.id);
                            navigate(`/learn/${exam.id}`);
                        }}
                        className="card p-6 cursor-pointer hover:shadow-lg transition-all hover:scale-105 group border-t-4 border-indigo-500"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                <Award size={28} />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-primary mb-2">{exam.name}</h3>
                        <p className="text-secondary text-sm mb-4">{exam.fullName}</p>
                        <div className="flex items-center text-indigo-600 font-medium text-sm">
                            <span>View Subjects</span>
                            <BookOpen size={16} className="ml-2" />
                        </div>
                    </div>
                ))}
            </div>

            {visibleExams.length === 0 && targetExams.length > 0 && (
                <div className="text-center py-12 text-slate-400">
                    <p>Selected exams not found in our database.</p>
                    <Link to="/settings" className="text-indigo-600 hover:underline mt-2 inline-block">Check Settings</Link>
                </div>
            )}
        </div>
    );
}
