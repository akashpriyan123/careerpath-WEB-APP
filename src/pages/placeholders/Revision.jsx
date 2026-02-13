import { useState, useEffect } from 'react';
import { subjects } from '../../data/mockData';
import { Bookmark, RotateCcw, Clock, Zap, BookOpen, ChevronRight, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Revision() {
    const navigate = useNavigate();
    const [filter, setFilter] = useState('all'); // all, physics, chemistry, mathematics, biology
    const [bookmarks, setBookmarks] = useState(new Set()); // Set of topic IDs
    const [needsRevision, setNeedsRevision] = useState(new Set(['ph-1', 'ch-2'])); // Mock initial weak topics
    const [recentTopics, setRecentTopics] = useState(['ma-1', 'bi-1', 'ph-3']); // Mock recent

    // Flatten all topics for easier filtering
    const allTopics = Object.values(subjects).flatMap(sub =>
        sub.units.flatMap(unit =>
            (unit.topics || []).map(t => ({
                ...t,
                subjectId: sub.id,
                subjectName: sub.name,
                subjectColor: sub.color
            }))
        )
    );

    const toggleBookmark = (id) => {
        const newBookmarks = new Set(bookmarks);
        if (newBookmarks.has(id)) {
            newBookmarks.delete(id);
        } else {
            newBookmarks.add(id);
        }
        setBookmarks(newBookmarks);
    };

    const toggleRevision = (id) => {
        const newRevision = new Set(needsRevision);
        if (newRevision.has(id)) {
            newRevision.delete(id);
        } else {
            newRevision.add(id);
        }
        setNeedsRevision(newRevision);
    };

    const filteredTopics = allTopics.filter(t => filter === 'all' || t.subjectId === filter);

    // Derived lists based on filter
    const weakTopicsList = filteredTopics.filter(t => needsRevision.has(t.id));
    const bookmarkedList = filteredTopics.filter(t => bookmarks.has(t.id));
    const recentList = filteredTopics.filter(t => recentTopics.includes(t.id));

    // Quick Notes: First 150 chars of notes
    const getSummary = (notes) => {
        return notes.replace(/[#*`]/g, '').slice(0, 120) + '...';
    };

    const TopicCard = ({ topic, isWeak }) => (
        <div key={topic.id} className="card p-4 hover:shadow-md transition-all border-l-4" style={{ borderLeftColor: topic.subjectColor }}>
            <div className="flex justify-between items-start mb-2">
                <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 block">
                        {topic.subjectName}
                        {isWeak && <span className="ml-2 text-rose-500 font-bold flex inline-flex items-center gap-1"><Zap size={10} /> Weak Area</span>}
                    </span>
                    <h3 className="font-bold text-primary text-lg">{topic.name}</h3>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={(e) => { e.stopPropagation(); toggleBookmark(topic.id); }}
                        className={`p-2 rounded-full transition-colors ${bookmarks.has(topic.id) ? 'bg-indigo-100 text-indigo-600' : 'text-slate-400 hover:bg-slate-50'}`}
                        title="Bookmark"
                    >
                        <Bookmark size={16} fill={bookmarks.has(topic.id) ? "currentColor" : "none"} />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); toggleRevision(topic.id); }}
                        className={`p-2 rounded-full transition-colors ${needsRevision.has(topic.id) ? 'bg-rose-100 text-rose-600' : 'text-slate-400 hover:bg-slate-50'}`}
                        title="Mark for Revision"
                    >
                        <RotateCcw size={16} />
                    </button>
                </div>
            </div>

            <p className="text-sm text-secondary mb-4 line-clamp-2">
                {getSummary(topic.notes)}
            </p>

            <div className="flex mt-auto pt-3 border-t border-slate-50 gap-2">
                <button
                    onClick={() => navigate(`/learn/topic/${topic.id}`)}
                    className="flex-1 btn btn-sm btn-ghost text-xs justify-between group"
                >
                    View Notes <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto py-8 animate-fadeIn space-y-10">

            {/* Header & Filter */}
            <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-primary mb-2">Revision Center</h1>
                    <p className="text-secondary">Track your weak areas and quick summaries.</p>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                    {['all', 'physics', 'chemistry', 'mathematics', 'biology'].map(sub => (
                        <button
                            key={sub}
                            onClick={() => setFilter(sub)}
                            className={`
                px-4 py-2 rounded-lg text-sm font-medium capitalize whitespace-nowrap transition-colors
                ${filter === sub
                                    ? 'bg-slate-800 text-white'
                                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}
              `}
                        >
                            {sub}
                        </button>
                    ))}
                </div>
            </div>

            {/* 1. Weak Topics Priority */}
            {weakTopicsList.length > 0 && (
                <section>
                    <div className="flex items-center gap-2 mb-4">
                        <div className="p-2 bg-rose-100 text-rose-600 rounded-lg">
                            <Zap size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-primary">Needs Attention</h2>
                        <span className="badge bg-rose-100 text-rose-600 ml-2">{weakTopicsList.length}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {weakTopicsList.map(topic => <TopicCard key={topic.id} topic={topic} isWeak={true} />)}
                    </div>
                </section>
            )}

            {/* 2. Bookmarked Topics */}
            <section>
                <div className="flex items-center gap-2 mb-4">
                    <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                        <Bookmark size={20} />
                    </div>
                    <h2 className="text-xl font-bold text-primary">Bookmarked Topics</h2>
                    <span className="badge badge-secondary ml-2">{bookmarkedList.length}</span>
                </div>
                {bookmarkedList.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {bookmarkedList.map(topic => <TopicCard key={topic.id} topic={topic} />)}
                    </div>
                ) : (
                    <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50">
                        <Bookmark size={32} className="mx-auto text-slate-300 mb-2" />
                        <p className="text-slate-500">No bookmarks yet. Bookmark topics to revise them later.</p>
                    </div>
                )}
            </section>

            {/* 3. Recently Studied */}
            <section>
                <div className="flex items-center gap-2 mb-4">
                    <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                        <Clock size={20} />
                    </div>
                    <h2 className="text-xl font-bold text-primary">Recently Studied</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recentList.map(topic => <TopicCard key={topic.id} topic={topic} />)}
                </div>
            </section>

        </div>
    );
}
