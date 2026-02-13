import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTargetExam } from '../../context/TargetExamContext';
import {
    ChevronLeft, FileText, Play, CheckCircle,
    ChevronRight, AlertCircle, Book, Lightbulb, BarChart3, Lock
} from 'lucide-react';
import TopicInsights from '../../components/learning/TopicInsights';

import { fetchTopicById, fetchUnitById, fetchSubjects, fetchUnits, fetchTopics } from '../../services/contentService';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export default function TopicView() {
    const { topicId } = useParams();
    const navigate = useNavigate();
    const { isTopicComplete, updateLastWatched } = useAuth();
    const { selectedExam } = useTargetExam(); // Note: context might expose this as targetExam or selectedExam, checking usage

    const [topic, setTopic] = useState(null);
    const [subject, setSubject] = useState(null);
    const [chapters, setChapters] = useState([]);
    const [error, setError] = useState(null);

    // Tab State
    const [activeTab, setActiveTab] = useState('video'); // video, notes, textbook, keypoints, insights

    useEffect(() => {
        const loadData = async () => {
            if (topicId) {
                try {
                    // 1. Fetch Topic
                    let topicData = await fetchTopicById(topicId);

                    // Fallback search if direct lookup fails (missing index)
                    if (!topicData && selectedExam) {
                        try {
                            const subjects = await fetchSubjects(selectedExam);
                            // We need to find the topic across all subjects/units
                            // This is expensive but necessary as fallback
                            outerLoop:
                            for (const sub of subjects) {
                                // Optimization: If we had unitId in URL we could skip this deep search
                                const units = await fetchUnits(selectedExam, sub.id);
                                for (const unit of units) {
                                    const unitTopics = await fetchTopics(selectedExam, sub.id, unit.id);
                                    const found = unitTopics.find(t => t.id === topicId);
                                    if (found) {
                                        topicData = { ...found, examId: selectedExam, subjectId: sub.id, unitId: unit.id };
                                        break outerLoop;
                                    }
                                }
                            }
                        } catch (e) {
                            console.warn("Fallback topic search failed", e);
                        }
                    }

                    if (!topicData) {
                        setError("Topic content not found. If you recently seeded data, wait a moment or check your network.");
                        return;
                    }

                    setTopic(topicData);

                    // 2. Fetch Context (Subject)
                    let currentSubjectId = topicData.subjectId;

                    // Legacy/Mock data handling to find subject
                    if (!currentSubjectId && topicData.chapterId) {
                        const ch = await fetchUnitById(topicData.chapterId);
                        if (ch) currentSubjectId = ch.subjectId;
                    }

                    if (currentSubjectId) {
                        const subRef = doc(db, 'subjects', currentSubjectId);
                        const subSnap = await getDoc(subRef);
                        if (subSnap.exists()) setSubject({ id: subSnap.id, ...subSnap.data() });
                    }
                } catch (e) {
                    console.error(e);
                    setError("Failed to load topic content: " + e.message);
                }
            }
        };
        loadData();
    }, [topicId, selectedExam]);

    // Update last watched
    useEffect(() => {
        if (topic && subject) {
            updateLastWatched(subject ? subject.id : 'general', topicId, topic.name, subject?.name || 'General');
        }
    }, [topic, subject, topicId, updateLastWatched]);

    if (error) return (
        <div className="p-12 text-center text-red-500">
            <AlertCircle size={48} className="mx-auto mb-4 opacity-50" />
            <h2 className="text-xl font-bold mb-2">Content Unavailable</h2>
            <p>{error}</p>
            <button onClick={() => navigate(-1)} className="btn btn-outline mt-6">Go Back</button>
        </div>
    );

    if (!topic) return <div className="p-12 text-center animate-pulse text-indigo-600">Loading topic content...</div>;

    const tabs = [
        { id: 'video', label: 'Video Class', icon: <Play size={16} /> },
        { id: 'notes', label: 'Smart Notes', icon: <FileText size={16} /> },
        { id: 'textbook', label: 'Text Book', icon: <Book size={16} /> },
        { id: 'keypoints', label: 'Key Points', icon: <Lightbulb size={16} /> },
        { id: 'insights', label: 'Prev. Year Stats', icon: <BarChart3 size={16} /> },
    ];

    return (
        <div className="h-[calc(100vh-80px)] flex flex-col md:flex-row gap-6 animate-fadeIn p-4 md:p-6 max-w-[1600px] mx-auto">

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-h-0 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

                {/* Header */}
                <div className="flex items-center gap-4 p-4 border-b border-slate-100 bg-white z-10">
                    <button
                        onClick={() => navigate(-1)}
                        className="btn btn-ghost p-2 rounded-full hover:bg-slate-50 text-slate-500"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                            {topic.name}
                            {isTopicComplete(topicId) && <CheckCircle size={18} className="text-emerald-500" />}
                        </h1>
                        <p className="text-xs text-slate-500 font-medium">
                            {subject?.name || 'Subject'} • {topic.duration || '45m'} • High Yield Topic
                        </p>
                    </div>
                </div>

                {/* Tab Navigation */}
                <div className="flex items-center gap-1 p-2 bg-slate-50/50 border-b border-slate-100 overflow-x-auto">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`
                                flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all
                                ${activeTab === tab.id
                                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                                }
                            `}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Viewport */}
                <div className="flex-1 bg-slate-50 relative overflow-y-auto">

                    {activeTab === 'video' && (
                        <div className="w-full h-full flex flex-col">
                            <div className="aspect-video w-full max-h-[70vh] bg-black relative">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                                    title="Video player"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="w-full h-full"
                                ></iframe>
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-bold text-slate-900 mb-2">In this class</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    Learn the fundamental concepts of {topic.name}. This lecture covers all the critical aspects required for your exams, including solved examples and problem-solving techniques.
                                </p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notes' && (
                        <div className="p-8 max-w-4xl mx-auto prose prose-indigo prose-lg bg-white min-h-full shadow-sm">
                            {topic.notesPdfUrl ? (
                                <div className="w-full h-[80vh]">
                                    <iframe
                                        src={topic.notesPdfUrl}
                                        className="w-full h-full rounded-xl border border-slate-200"
                                        title="Topic Notes"
                                    ></iframe>
                                </div>
                            ) : (
                                <pre className="whitespace-pre-wrap font-sans text-base text-slate-700">{topic.notes || "No notes available for this topic."}</pre>
                            )}
                        </div>
                    )}

                    {activeTab === 'textbook' && (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 p-8 text-center">
                            <Book size={64} className="mb-4 text-slate-300" />
                            <h3 className="text-lg font-bold text-slate-600">NCERT / Standard Textbook</h3>
                            <p className="max-w-md mt-2">Access the digital version of the standard textbook chapter here. Highlight and annotate directly.</p>
                            <button className="mt-6 btn btn-outline border-slate-300 text-slate-600">Open Reader (Mock)</button>
                        </div>
                    )}

                    {activeTab === 'keypoints' && (
                        <div className="p-8 max-w-3xl mx-auto space-y-4">
                            <h3 className="text-lg font-bold text-slate-900 mb-4">Key Formulae & Definitions</h3>
                            {[1, 2, 3].map(i => (
                                <div key={i} className="bg-white p-4 rounded-xl border border-l-4 border-l-amber-400 border-slate-100 shadow-sm">
                                    <div className="font-bold text-slate-800 mb-1">Important Concept {i}</div>
                                    <p className="text-slate-500 text-sm">Critical definition or formula goes here with specific emphasis on exam patterns.</p>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'insights' && (
                        <div className="p-6">
                            <TopicInsights topic={topic} />
                            {/* Reusing the topic insights component we built earlier if available, or mock it */}
                        </div>
                    )}

                </div>
            </div>

            {/* Right Sidebar: Actions & Progress */}
            <div className="w-full md:w-80 flex-shrink-0 flex flex-col gap-6">

                {/* Completion Status */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center justify-between">
                        Topic Status
                        {isTopicComplete(topicId)
                            ? <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full border border-emerald-200">Completed</span>
                            : <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded-full">In Progress</span>
                        }
                    </h3>

                    {isTopicComplete(topicId) ? (
                        <div className="text-center py-6">
                            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-3 text-emerald-500">
                                <CheckCircle size={32} />
                            </div>
                            <p className="text-emerald-700 font-bold mb-1">Great Job!</p>
                            <p className="text-slate-500 text-xs">You have mastered this topic.</p>
                        </div>
                    ) : (
                        <div className="text-center py-6 bg-slate-50 rounded-xl border border-slate-100 border-dashed">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm text-indigo-500">
                                <Lock size={20} />
                            </div>
                            <p className="text-slate-900 font-bold text-sm mb-1">Topic Not Completed</p>
                            <p className="text-slate-500 text-xs px-2">To mark this topic as complete, you must pass the quiz in the Practice tab.</p>
                        </div>
                    )}

                    <div className="mt-4 pt-4 border-t border-slate-100">
                        <button
                            onClick={() => navigate('/practice')}
                            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all active:scale-95 flex items-center justify-center gap-2"
                        >
                            <AlertCircle size={18} />
                            {isTopicComplete(topicId) ? 'Retake Quiz' : 'Go to Practice Quiz'}
                        </button>
                    </div>
                </div>

                {/* Related / Next */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex-1">
                    <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wide text-slate-400">Up Next</h3>
                    <div className="text-center text-slate-400 py-8 italic text-sm">
                        Next topic data loading...
                    </div>
                </div>

            </div>

        </div>
    );
}
