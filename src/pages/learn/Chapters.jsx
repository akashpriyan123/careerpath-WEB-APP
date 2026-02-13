import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchChapters, fetchSubjects, fetchTopics } from '../../services/contentService'; // Need subject details too
import { ChevronLeft, Layers, FileText, Clock } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export default function Chapters() {
    const { subjectId } = useParams();
    const navigate = useNavigate();

    const [chapters, setChapters] = useState([]);
    const [subject, setSubject] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            if (!subjectId) return;

            try {
                // 1. Fetch Subject Details
                // We can't use fetchSubjects(examId) efficiently here just for one subject
                // Check if fetchSubjectById exists or fetch manually
                const subRef = doc(db, 'subjects', subjectId);
                const subSnap = await getDoc(subRef);

                if (subSnap.exists()) {
                    setSubject({ id: subSnap.id, ...subSnap.data() });
                }

                // 2. Fetch Chapters
                const chaptersData = await fetchChapters(subjectId);

                // 3. Optional: Fetch topic counts for each chapter
                const chaptersWithStats = await Promise.all(chaptersData.map(async (chap) => {
                    const topics = await fetchTopics(chap.id);
                    return { ...chap, topicCount: topics.length };
                }));

                setChapters(chaptersWithStats);
            } catch (error) {
                console.error("Error loading chapter data:", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [subjectId]);

    if (loading) return <div className="p-8 text-center animate-pulse">Loading chapters...</div>;
    if (!subject) return <div className="p-8 text-center text-red-500">Subject not found</div>;

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate(-1)}
                    className="btn btn-ghost p-2 rounded-full hover:bg-slate-100"
                >
                    <ChevronLeft size={24} />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-primary flex items-center gap-3">
                        <span className="text-3xl">{subject.icon}</span> {subject.name}
                    </h1>
                    <p className="text-secondary">Select a chapter to explore topics</p>
                </div>
            </div>

            {/* Chapters Grid */}
            <div className="grid gap-4">
                {chapters.map((chapter, index) => (
                    <div
                        key={chapter.id}
                        onClick={() => navigate(`/learn/chapter/${chapter.id}`)}
                        className="card p-5 cursor-pointer hover:border-indigo-400 transition-all flex items-center justify-between group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                                {index + 1}
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg text-primary">{chapter.name}</h3>
                                <div className="flex items-center gap-4 text-sm text-secondary mt-1">
                                    <span className="flex items-center gap-1">
                                        <FileText size={14} /> {chapter.topicCount} Topics
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                            Start Learning &rarr;
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
