import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { subjects } from '../../data/mockData';
import { Play, Clock, CheckCircle, AlertCircle, Timer, Award, ChevronRight, ChevronLeft, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Hardcoded test definitions
const AVAILABLE_TESTS = [
    { id: 'jee-1', name: 'JEE Main Full Test 1', type: 'full', exam: 'jee', duration: 180, questions: 15, difficulty: 'Hard' },
    { id: 'neet-1', name: 'NEET Full Test 1', type: 'full', exam: 'neet', duration: 180, questions: 15, difficulty: 'Hard' },
    { id: 'phy-1', name: 'Physics Chapter Test', type: 'subject', subject: 'physics', duration: 45, questions: 10, difficulty: 'Medium' },
    { id: 'chem-1', name: 'Chemistry Chapter Test', type: 'subject', subject: 'chemistry', duration: 45, questions: 10, difficulty: 'Medium' }
];

export default function Tests() {
    const { user, isProUser } = useAuth();
    const navigate = useNavigate();
    const [view, setView] = useState('list'); // list, taking, result
    const [currentTest, setCurrentTest] = useState(null); // Metadata of active test
    const [testQuestions, setTestQuestions] = useState([]); // Array of question objects
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState({}); // { questionId: selectedOptionIndex }
    const [timeLeft, setTimeLeft] = useState(0); // in seconds
    const [result, setResult] = useState(null);

    // Timer Effect
    useEffect(() => {
        let timer;
        if (view === 'taking' && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        handleSubmit(); // Auto submit
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [view, timeLeft]);

    // Helper to format time
    const formatTime = (seconds) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hrs > 0 ? `${hrs}:` : ''}${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const generateQuestions = (test) => {
        let pool = [];

        if (test.type === 'full') {
            // Collect from valid subjects for the exam
            const targetSubjects = test.exam === 'jee'
                ? ['physics', 'chemistry', 'mathematics']
                : ['physics', 'chemistry', 'biology'];

            targetSubjects.forEach(subId => {
                if (subjects[subId]) {
                    subjects[subId].topics.forEach(t => pool.push(...t.quiz.map(q => ({ ...q, subject: subId }))));
                }
            });
        } else if (test.type === 'subject') {
            if (subjects[test.subject]) {
                subjects[test.subject].topics.forEach(t => pool.push(...t.quiz.map(q => ({ ...q, subject: test.subject }))));
            }
        }

        // Shuffle and slice
        const shuffled = pool.sort(() => 0.5 - Math.random()).slice(0, test.questions);

        // Fallback if empty
        if (shuffled.length === 0) {
            return [{
                id: 'dummy',
                question: 'Sample Question: What is 2 + 2?',
                options: ['3', '4', '5', '6'],
                correctAnswer: 1,
                subject: 'general'
            }];
        }
        return shuffled;
    };

    const handleStartTest = (test) => {
        const questions = generateQuestions(test);
        setTestQuestions(questions);
        setCurrentTest(test);
        setTimeLeft(test.duration * 60); // Convert mins to seconds
        setUserAnswers({});
        setCurrentQuestionIndex(0);
        setView('taking');
    };

    const handleAnswer = (optionIndex) => {
        const currentQ = testQuestions[currentQuestionIndex];
        setUserAnswers({
            ...userAnswers,
            [currentQ.id]: optionIndex
        });
    };

    const handleSubmit = () => {
        // Calculate Score
        let score = 0;
        let correct = 0;
        let incorrect = 0;
        let unattempted = 0;

        testQuestions.forEach(q => {
            const selected = userAnswers[q.id];
            if (selected === undefined) {
                unattempted++;
            } else if (selected === q.correctAnswer) {
                score += 4; // JEE/NEET standard (+4)
                correct++;
            } else {
                score -= 1; // Negative marking (-1)
                incorrect++;
            }
        });

        setResult({
            score,
            totalPossible: testQuestions.length * 4,
            correct,
            incorrect,
            unattempted,
            totalQuestions: testQuestions.length
        });
        setView('result');
    };

    // --- RENDERERS ---

    if (view === 'list') {
        return (
            <div className="max-w-5xl mx-auto py-8 animate-fadeIn">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-primary mb-2">Mock Tests for {user?.targetExam ? user.targetExam.toUpperCase() : 'Entry'}</h1>
                    <p className="text-secondary">Full-length and chapter-wise tests to evaluate your preparation.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {AVAILABLE_TESTS.map(test => (
                        <div key={test.id} className="card p-6 flex flex-col justify-between hover:shadow-lg transition-shadow border-l-4 border-l-indigo-500">
                            <div>
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-primary">{test.name}</h3>
                                        <div className="flex gap-2 mt-2">
                                            <span className="badge badge-secondary">{test.questions} Qs</span>
                                            <span className="badge bg-slate-100 text-slate-600">{test.difficulty}</span>
                                        </div>
                                    </div>
                                    <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                                        <Timer size={24} />
                                    </div>
                                </div>
                                <div className="text-sm text-secondary mb-6 flex items-center gap-4">
                                    <span className="flex items-center gap-1"><Clock size={16} /> {test.duration} mins</span>
                                    <span>•</span>
                                    <span>+4 / -1 Marking</span>
                                </div>
                            </div>

                            {
                                test.type === 'full' && !isProUser ? (
                                    <button
                                        onClick={() => navigate('/upgrade')}
                                        className="btn bg-slate-100 text-slate-500 w-full justify-between group hover:bg-slate-200"
                                    >
                                        <span>Unlock Pro Test</span>
                                        <Lock size={18} />
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => handleStartTest(test)}
                                        className="btn btn-primary w-full justify-between group"
                                    >
                                        <span>Start Test</span>
                                        <Play size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                )
                            }
                        </div>
                    ))}
                </div>
            </div >
        );
    }

    if (view === 'taking' && currentTest) {
        const currentQ = testQuestions[currentQuestionIndex];
        const isAnswered = userAnswers[currentQ.id] !== undefined;

        return (
            <div className="h-[calc(100vh-100px)] flex flex-col md:flex-row gap-6 animate-fadeIn pb-6">
                {/* Main Section */}
                <div className="flex-1 flex flex-col">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                        <div>
                            <h2 className="font-bold text-primary">{currentTest.name}</h2>
                            <p className="text-xs text-secondary">Question {currentQuestionIndex + 1} of {testQuestions.length}</p>
                        </div>
                        <div className={`font-mono text-xl font-bold px-4 py-2 rounded-lg ${timeLeft < 300 ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-700'}`}>
                            {formatTime(timeLeft)}
                        </div>
                    </div>

                    {/* Question Area */}
                    <div className="flex-1 card overflow-y-auto mb-4 relative">
                        <div className="absolute top-4 right-4">
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                {currentQ.subject || 'General'}
                            </span>
                        </div>
                        <h3 className="text-lg font-medium text-primary mb-6 pr-12 leading-relaxed">
                            {currentQ.question}
                        </h3>

                        <div className="space-y-3">
                            {currentQ.options.map((opt, idx) => (
                                <label
                                    key={idx}
                                    className={`
                    flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all
                    ${userAnswers[currentQ.id] === idx
                                            ? 'border-indigo-600 bg-indigo-50'
                                            : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'}
                  `}
                                >
                                    <div className={`
                     w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0
                     ${userAnswers[currentQ.id] === idx ? 'border-indigo-600' : 'border-slate-300'}
                   `}>
                                        {userAnswers[currentQ.id] === idx && <div className="w-3 h-3 rounded-full bg-indigo-600" />}
                                    </div>
                                    <input
                                        type="radio"
                                        name={`q-${currentQ.id}`}
                                        className="hidden"
                                        checked={userAnswers[currentQ.id] === idx}
                                        onChange={() => handleAnswer(idx)}
                                    />
                                    <span className={userAnswers[currentQ.id] === idx ? 'text-indigo-900 font-medium' : 'text-slate-600'}>
                                        {opt}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Footer Navigation */}
                    <div className="flex justify-between gap-4">
                        <button
                            onClick={() => setCurrentQuestionIndex(c => Math.max(0, c - 1))}
                            disabled={currentQuestionIndex === 0}
                            className="btn btn-secondary"
                        >
                            <ChevronLeft size={18} /> Previous
                        </button>

                        {currentQuestionIndex === testQuestions.length - 1 ? (
                            <button
                                onClick={handleSubmit}
                                className="btn bg-emerald-600 text-white hover:bg-emerald-700 border-none"
                            >
                                Submit Test
                            </button>
                        ) : (
                            <button
                                onClick={() => setCurrentQuestionIndex(c => Math.min(testQuestions.length - 1, c + 1))}
                                className="btn btn-primary"
                            >
                                Next <ChevronRight size={18} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Sidebar (Question Palette) */}
                <div className="w-full md:w-72 card flex flex-col h-auto md:h-full">
                    <h3 className="font-bold text-primary mb-4 border-b pb-2">Question Palette</h3>
                    <div className="grid grid-cols-5 gap-2 content-start flex-1 overflow-y-auto">
                        {testQuestions.map((_, idx) => {
                            const status = userAnswers[testQuestions[idx].id] !== undefined ? 'answered' : 'unanswered';
                            const isCurrent = currentQuestionIndex === idx;
                            return (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentQuestionIndex(idx)}
                                    className={`
                     aspect-square rounded-lg font-medium text-sm border flex items-center justify-center transition-colors
                     ${isCurrent ? 'ring-2 ring-indigo-400 border-transparent' : ''}
                     ${status === 'answered'
                                            ? 'bg-emerald-500 text-white border-emerald-600'
                                            : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'}
                   `}
                                >
                                    {idx + 1}
                                </button>
                            )
                        })}
                    </div>

                    <div className="mt-4 pt-4 border-t space-y-2 text-xs text-secondary">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded bg-emerald-500"></div> Answered
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded bg-slate-100 border border-slate-300"></div> Not Answered
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (view === 'result' && result) {
        return (
            <div className="max-w-3xl mx-auto py-8 animate-fadeIn">
                <div className="card text-center p-10 mb-8">
                    <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-orange-100">
                        <Award size={48} />
                    </div>
                    <h1 className="text-3xl font-bold text-primary mb-2">Test Submitted!</h1>
                    <p className="text-secondary mb-8">You have successfully completed {currentTest?.name}</p>

                    <div className="text-5xl font-bold text-indigo-600 mb-2">
                        {result.score} <span className="text-2xl text-slate-400 font-normal">/ {result.totalPossible}</span>
                    </div>
                    <div className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-8">Total Score</div>

                    <div className="grid grid-cols-3 gap-6">
                        <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                            <div className="text-2xl font-bold text-emerald-600">{result.correct}</div>
                            <div className="text-xs text-emerald-700 font-medium mt-1">Correct</div>
                        </div>
                        <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                            <div className="text-2xl font-bold text-red-600">{result.incorrect}</div>
                            <div className="text-xs text-red-700 font-medium mt-1">Incorrect</div>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                            <div className="text-2xl font-bold text-slate-600">{result.unattempted}</div>
                            <div className="text-xs text-slate-500 font-medium mt-1">Unattempted</div>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4 justify-center">
                    <button onClick={() => setView('list')} className="btn btn-secondary">
                        Back to Tests
                    </button>
                    <button onClick={() => window.print()} className="btn btn-primary">
                        Download Report
                    </button>
                </div>
            </div>
        );
    }

    return null;
}
