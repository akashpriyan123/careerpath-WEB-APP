import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ChevronLeft, PlayCircle, CheckCircle, Circle, Clock, Lock, Target, AlertTriangle, Zap } from 'lucide-react';

export default function BundleTopics() {
    const { bundleId } = useParams();
    const navigate = useNavigate();
    const { isTopicComplete, user } = useAuth();

    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [bundleInfo, setBundleInfo] = useState(null);

    useEffect(() => {
        // Mock Bundle Info
        const bundles = {
            'high-weightage': {
                title: 'High Weightage',
                description: 'Focus on these topics to maximize your score.',
                icon: Target,
                color: 'emerald',
                theme: 'bg-emerald-50 text-emerald-800'
            },
            'weak-areas': {
                title: 'Weak Areas',
                description: 'Strengthen your understanding in these challenging topics.',
                icon: AlertTriangle,
                color: 'amber',
                theme: 'bg-amber-50 text-amber-800'
            },
            'must-do': {
                title: 'Must Do Before Exam',
                description: 'Essential topics that you cannot afford to skip.',
                icon: Zap,
                color: 'indigo',
                theme: 'bg-indigo-50 text-indigo-800'
            }
        };

        const info = bundles[bundleId] || bundles['high-weightage'];
        setBundleInfo(info);

        const loadContent = async () => {
            // Mock fetching "bundle" topics by fetching some real topics and mixing them
            try {
                const { fetchSubjects, fetchChapters, fetchTopics } = await import('../../services/contentService');

                // Get a few subjects
                const allSubjects = await fetchSubjects();
                let bundleTopics = [];

                // Naive approach: get first chapter of first 2 subjects
                for (let i = 0; i < Math.min(allSubjects.length, 2); i++) {
                    const chapters = await fetchChapters(allSubjects[i].id);
                    if (chapters.length > 0) {
                        const topicsData = await fetchTopics(chapters[0].id);
                        bundleTopics = [...bundleTopics, ...topicsData];
                    }
                }

                // Slice to mock count
                const count = bundleId === 'high-weightage' ? 12 : bundleId === 'weak-areas' ? 8 : 15;
                setTopics(bundleTopics.slice(0, count));

            } catch (err) {
                console.error("Error loading bundle topics:", err);
            } finally {
                setLoading(false);
            }
        };
        loadContent();
    }, [bundleId]);

    if (loading) return <div className="p-8 text-center">Loading bundle...</div>;
    if (!bundleInfo) return <div className="p-8 text-center">Bundle not found</div>;

    const Icon = bundleInfo.icon;

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Header */}
            <div className={`p-6 rounded-2xl ${bundleInfo.theme} flex items-center justify-between`}>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 rounded-full bg-white/50 hover:bg-white text-inherit transition-colors"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <Icon size={24} />
                            {bundleInfo.title}
                        </h1>
                        <p className="opacity-80">{bundleInfo.description}</p>
                    </div>
                </div>
                <div className="hidden md:block text-4xl font-black opacity-10">
                    {bundleId === 'high-weightage' ? 'SCORE' : bundleId === 'weak-areas' ? 'FOCUS' : 'DO IT'}
                </div>
            </div>

            {/* Topics List */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-primary">Your Personalized List</h2>
                    <span className="text-sm text-secondary">{topics.length} Topics</span>
                </div>

                <div className="grid gap-4">
                    {topics.length === 0 && <p className="text-slate-500 italic">No topics found for this bundle.</p>}
                    {topics.map((topic, index) => {
                        const completed = isTopicComplete(topic.id);
                        // Assume bundles might have premium content
                        const isLocked = topic.isPaid && user?.subscriptionStatus !== 'pro';

                        return (
                            <div
                                key={topic.id}
                                className={`card p-4 transition-colors group ${completed ? 'bg-slate-50' : 'bg-white'} ${isLocked ? 'opacity-75' : 'hover:border-indigo-300 cursor-pointer'}`}
                                onClick={() => !isLocked && navigate(`/learn/topic/${topic.id}`)}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="mt-1">
                                        {completed ? (
                                            <CheckCircle className="text-emerald-500" size={24} />
                                        ) : isLocked ? (
                                            <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
                                                <div className="w-3 h-3"><Lock size={12} /></div>
                                            </div>
                                        ) : (
                                            <Circle className="text-slate-300 group-hover:text-indigo-400" size={24} />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <h3 className={`font-semibold text-lg ${completed ? 'text-slate-600' : 'text-primary'}`}>
                                                    {index + 1}. {topic.name}
                                                </h3>
                                                {/* Mock badges for bundles */}
                                                {bundleId === 'high-weightage' && index < 3 && (
                                                    <span className="text-[10px] font-bold bg-rose-100 text-rose-600 px-2 py-0.5 rounded uppercase">High Yield</span>
                                                )}
                                                {bundleId === 'weak-areas' && (
                                                    <span className="text-[10px] font-bold bg-amber-100 text-amber-600 px-2 py-0.5 rounded uppercase">Weak</span>
                                                )}
                                                {topic.isPaid && (
                                                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-bold border border-amber-200">
                                                        PRO
                                                    </span>
                                                )}
                                            </div>
                                            {!isLocked && (
                                                <button className="btn btn-sm btn-ghost text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    Start
                                                </button>
                                            )}
                                        </div>
                                        <p className="text-secondary text-sm mb-2">{topic.description}</p>
                                        <div className="flex items-center gap-4 text-xs text-slate-500">
                                            <span className="flex items-center gap-1">
                                                <Clock size={14} /> {topic.duration}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <PlayCircle size={14} /> Video & Notes
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
