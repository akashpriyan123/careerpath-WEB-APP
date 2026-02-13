import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlayCircle, Clock, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTargetExam } from '../../context/TargetExamContext';
import SubjectCard from '../../components/learning/SubjectCard';
import { getSubjectStats } from '../../services/statsService';
import { getTodayPlan, markTaskAsDone } from '../../services/scheduleService';
import UpgradeBanner from '../../components/common/UpgradeBanner';

export default function Home() {
    const { user, loading, isTopicComplete, topicProgress, isProUser, markTopicComplete } = useAuth();
    const { targetExam } = useTargetExam();
    const navigate = useNavigate();

    const [stats, setStats] = useState({});
    const [dailyPlan, setDailyPlan] = useState(null);

    // Settings check
    const [enableTodaysPlan] = useState(() => {
        try {
            const saved = localStorage.getItem('ep_settings');
            if (saved) return JSON.parse(saved).enableTodaysPlan !== false;
        } catch (e) { }
        return true;
    });

    // Get subjects based on exam
    const mySubjects = targetExam === 'neet'
        ? ['neet_physics', 'neet_chemistry', 'neet_biology'] // Ensure these match seeded logic
        : ['jee_physics', 'jee_chemistry', 'jee_mathematics'];
    // Note: Seeder logic needs to match these IDs. 
    // Seeder created IDs like `${examId}_${subjectId}` e.g. 'jee_physics'.

    useEffect(() => {
        const loadStats = async () => {
            const newStats = {};
            for (const subId of mySubjects) {
                const total = await getSubjectStats(subId);
                newStats[subId] = total;
            }
            setStats(newStats);
        };
        if (user) {
            loadStats();
            if (enableTodaysPlan) {
                const plan = getTodayPlan(user, topicProgress);
                setDailyPlan(plan);
            }
        }
    }, [user, mySubjects.join(','), topicProgress, enableTodaysPlan]); // Array dep workaround

    if (loading) return null;

    // Get last watched topic
    const lastWatched = user?.lastWatched;

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const getProgress = (subjectId) => {
        const total = stats[subjectId] || 0;
        if (total === 0) return 0;

        // Count completed topics for this subject
        // We iterate through topicProgress keys (which are topicIds). 
        // But we don't know which subject a topic belongs to easily from just ID unless ID contains subject info.
        // Our topic IDs format: `${chapterId}_${topic.id}` -> `ch_${subjectId}_syllabus_${topicId}`
        // So they DO contain subjectId! e.g. `ch_jee_physics_syllabus_ph-1`

        const completedCount = Object.keys(topicProgress).filter(tid =>
            topicProgress[tid]?.completed && tid.includes(subjectId)
        ).length;

        return Math.round((completedCount / total) * 100);
    };

    const handleMarkDone = (taskId, subjectId, topicId) => {
        // 1. Update Plan
        const newPlan = markTaskAsDone(dailyPlan, taskId);
        setDailyPlan(newPlan);

        // 2. Update Global Progress
        // Note: markTopicComplete from AuthContext handles Firestore & Local State
        // However, we need to access it from useAuth.
        // We already have markTopicComplete from useAuth destructuring? No, let's look at line 11.
    };


    return (
        <div className="space-y-8 animate-fadeIn">
            {/* 1. Welcome Section */}
            <section className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
                <div>
                    <h1 className="text-3xl font-bold text-primary mb-1">
                        {getGreeting()}, {user?.name?.split(' ')[0]}!
                    </h1>
                    <p className="text-secondary">
                        Let's make today productive. You are preparing for <span className="font-semibold text-primary">{targetExam ? targetExam.toUpperCase() : 'your exam'}</span>.
                    </p>
                </div>
                <div className="flex gap-3">
                    {isProUser && (
                        <div className="badge bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-3 py-1.5 text-sm border-none shadow-sm shadow-indigo-100 flex items-center gap-1">
                            <span>Pro Member</span>
                        </div>
                    )}
                    <div className="badge badge-primary px-3 py-1.5 text-sm">
                        {user?.class === 'dropper' ? 'Dropper' : `Class ${user?.class}`}
                    </div>
                    <div className="badge badge-secondary px-3 py-1.5 text-sm">
                        Target {user?.targetYear}
                    </div>
                </div>
            </section>

            {/* 2. Banner & Continue Learning */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-3">
                    {!isProUser && <UpgradeBanner />}
                </div>

                {/* Continue Learning Card */}
                <div className={enableTodaysPlan ? "lg:col-span-2" : "lg:col-span-3"}>
                    <h2 className="text-lg font-bold text-primary mb-4">Continue Learning</h2>
                    {lastWatched ? (
                        <div className="card hover:shadow-lg transition-shadow relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-indigo-500 to-purple-600"></div>
                            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                                <div className="w-full sm:w-auto flex-shrink-0">
                                    <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto sm:mx-0">
                                        <PlayCircle size={32} />
                                    </div>
                                </div>
                                <div className="flex-1 text-center sm:text-left">
                                    <div className="text-xs font-bold text-indigo-600 uppercase tracking-wide mb-1">
                                        {lastWatched.subjectName}
                                    </div>
                                    <h3 className="text-xl font-bold text-primary mb-2">
                                        {lastWatched.topicName}
                                    </h3>
                                    <div className="flex items-center justify-center sm:justify-start gap-4 text-sm text-secondary mb-4 sm:mb-0">
                                        <span className="flex items-center gap-1">
                                            <Clock size={16} /> Resume where you left off
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => navigate(`/learn/topic/${lastWatched.topicId}`)}
                                    className="btn btn-primary w-full sm:w-auto group-hover:scale-105 transition-transform"
                                >
                                    Continue
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="card flex flex-col items-center justify-center py-12 text-center">
                            <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-400 mb-4">
                                <PlayCircle size={32} />
                            </div>
                            <h3 className="text-lg font-semibold text-primary mb-2">Start Your Journey</h3>
                            <p className="text-secondary mb-6 max-w-sm">
                                You haven't started any topics yet. Pick a subject below to begin learning.
                            </p>
                            <button
                                onClick={() => navigate('/learn')}
                                className="btn btn-primary"
                            >
                                Browse Subjects
                            </button>
                        </div>
                    )}
                </div>

                {/* Today's Plan (Dynamic) */}
                {enableTodaysPlan && (
                    <div className="lg:col-span-1">
                        <h2 className="text-lg font-bold text-primary mb-4">Today's Plan</h2>
                        <div className="card h-full flex flex-col justify-between">
                            {dailyPlan && dailyPlan.tasks.filter(t => !t.completed).length > 0 ? (
                                <>
                                    <div className="space-y-4">
                                        {dailyPlan.tasks.filter(t => !t.completed).slice(0, 3).map((task, index) => (
                                            <div key={task.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100 group relative">
                                                <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: task.subjectColor || '#6366f1' }}></div>
                                                <div className="flex-1 min-w-0">
                                                    <h4 className="font-medium text-primary text-sm truncate">{task.title}</h4>
                                                    <p className="text-xs text-secondary mt-1">{task.subtitle}</p>
                                                </div>
                                                {index === 0 && (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleMarkDone(task.id, task.subjectId, task.topicId);
                                                            markTopicComplete(task.subjectId, task.topicId);
                                                        }}
                                                        className="opacity-0 group-hover:opacity-100 absolute right-2 top-2 p-1 text-emerald-600 hover:bg-emerald-50 rounded"
                                                        title="Mark as Done"
                                                    >
                                                        ✓
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-4 flex flex-col gap-2">
                                        <button
                                            onClick={() => {
                                                const firstTask = dailyPlan.tasks.find(t => !t.completed);
                                                if (firstTask) navigate(`/learn/topic/${firstTask.topicId}`);
                                            }}
                                            className="btn btn-primary w-full text-xs"
                                        >
                                            Start Now
                                        </button>
                                        <button onClick={() => navigate('/schedule')} className="btn btn-ghost w-full text-xs">
                                            View Full Schedule
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center py-8">
                                    <p className="text-secondary text-sm mb-4">
                                        {dailyPlan?.tasks?.length > 0 ? "🎉 All tasks done for today!" : "Set your exam date to generate a plan."}
                                    </p>
                                    <button onClick={() => navigate('/schedule')} className="btn btn-outline btn-sm">
                                        {dailyPlan?.tasks?.length > 0 ? "Review Schedule" : "Setup Plan"}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* 3. Subjects Grid */}
            <section>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-primary">Your Subjects</h2>
                    <button
                        onClick={() => navigate('/learn')}
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
                    >
                        View All
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {mySubjects.map(subjectId => {
                        // subjectId is like 'jee_physics'. 'physics' is suffix.
                        // We need display name and icon. Ideally fetch from DB as well but for Dashboard hardcode map for speed or fetch?
                        // Let's use a quick map for display props if we don't want to fetch all subject docs.
                        const name = subjectId.split('_')[1];
                        const display = name.charAt(0).toUpperCase() + name.slice(1);
                        const progress = getProgress(subjectId);

                        return (
                            <SubjectCard
                                key={subjectId}
                                subjectId={subjectId}
                                subjectName={display}
                                icon={name === 'physics' ? '⚡' : name === 'chemistry' ? '🧪' : name === 'biology' ? '🧬' : '📐'}
                                color={name === 'physics' ? '#3B82F6' : name === 'chemistry' ? '#10B981' : name === 'biology' ? '#EC4899' : '#8B5CF6'}
                                description={`Track your ${display} progress`}
                                topicsCount={stats[subjectId] || 0}
                                progress={progress}
                                examBadge={targetExam ? targetExam.toUpperCase() : 'Exam Not Set'}
                            />
                        );
                    })}
                </div>
            </section>

            {/* 4. EP Intro Card */}
            <section className="card bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-none relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-400 opacity-10 rounded-full -ml-16 -mb-16 blur-2xl"></div>

                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 p-2">
                    <div className="max-w-xl">
                        <h2 className="text-2xl font-bold mb-2">About EntrancePath</h2>
                        <p className="text-indigo-100 mb-6 leading-relaxed">
                            EntrancePath helps you prepare for entrance exams with structured learning and tracking.
                        </p>
                        <div className="flex gap-4">
                            <button onClick={() => navigate('/about')} className="btn bg-white text-indigo-700 hover:bg-opacity-90 border-none">
                                Learn More
                            </button>
                            <button onClick={() => navigate('/career-path')} className="btn bg-indigo-700 bg-opacity-40 text-white hover:bg-opacity-50 border-none">
                                Career Path
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
