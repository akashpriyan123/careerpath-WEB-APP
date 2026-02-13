import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { subjects } from '../../data/mockData';
import { Play, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

export default function Practice() {
    const { user } = useAuth();
    const [step, setStep] = useState('setup'); // setup, quiz, result
    const [config, setConfig] = useState({
        subjectId: 'physics',
        topicId: '',
        difficulty: 'medium',
        count: 10
    });
    const [quizData, setQuizData] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isAnswerChecked, setIsAnswerChecked] = useState(false);
    const [score, setScore] = useState(0);
    const [attempts, setAttempts] = useState([]);

    // Get available topics for selected subject
    const availableTopics = subjects[config.subjectId]?.topics || [];

    const handleStart = () => {
        // Collect questions based on config
        let questions = [];
        if (config.topicId) {
            const topic = availableTopics.find(t => t.id === config.topicId);
            if (topic) questions = [...topic.quiz];
        } else {
            // All topics for the subject
            availableTopics.forEach(t => {
                questions = [...questions, ...t.quiz];
            });
        }

        // Since mock data is limited, we might not have enough questions for the requested count.
        // In a real app we'd fetch from backend. Here we'll just duplicate or limit.
        // Let's just use what we have, maybe repeating if needed for demo, or better, just use unique ones.
        // To make it feel "full", we'll just take all available unique questions for now, shuffled.

        // Shuffle
        const shuffled = questions.sort(() => 0.5 - Math.random());
        const selectedQuestions = shuffled.slice(0, config.count);

        // If no questions found (e.g. mock data empty), add a dummy one
        if (selectedQuestions.length === 0) {
            selectedQuestions.push({
                id: 'dummy',
                question: 'This is a sample question because no mock questions were found for the selection.',
                options: ['Option A', 'Option B', 'Option C', 'Option D'],
                correctAnswer: 0
            });
        }

        setQuizData(selectedQuestions);
        setStep('quiz');
        setCurrentIndex(0);
        setScore(0);
        setAttempts([]);
        setSelectedOption(null);
        setIsAnswerChecked(false);
    };

    const handleOptionSelect = (index) => {
        if (isAnswerChecked) return;
        setSelectedOption(index);
    };

    const checkAnswer = () => {
        setIsAnswerChecked(true);
        const currentQ = quizData[currentIndex];
        const isCorrect = selectedOption === currentQ.correctAnswer;

        if (isCorrect) {
            setScore(s => s + 1);
        }

        setAttempts([...attempts, {
            questionId: currentQ.id,
            selected: selectedOption,
            correct: currentQ.correctAnswer,
            isCorrect
        }]);
    };

    const nextQuestion = () => {
        if (currentIndex < quizData.length - 1) {
            setCurrentIndex(c => c + 1);
            setSelectedOption(null);
            setIsAnswerChecked(false);
        } else {
            setStep('result');
        }
    };

    if (step === 'setup') {
        return (
            <div className="max-w-3xl mx-auto animate-fadeIn">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-primary mb-2">Practice Mode for {user?.targetExam ? user.targetExam.toUpperCase() : 'Your Exam'}</h1>
                    <p className="text-secondary">Customize your practice session</p>
                </div>

                <div className="card p-6 md:p-8">
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Subject Selector */}
                            <div className="input-group">
                                <label className="input-label">Subject</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {Object.values(subjects).map(sub => (
                                        <button
                                            key={sub.id}
                                            onClick={() => setConfig({ ...config, subjectId: sub.id, topicId: '' })}
                                            className={`
                        p-3 rounded-xl border flex items-center justify-center gap-2 transition-all
                        ${config.subjectId === sub.id
                                                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-medium ring-2 ring-indigo-100'
                                                    : 'border-slate-200 hover:border-indigo-300 text-slate-600'}
                      `}
                                        >
                                            <span>{sub.icon}</span>
                                            <span>{sub.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Topic Selector */}
                            <div className="input-group">
                                <label className="input-label">Topic</label>
                                <select
                                    className="input select"
                                    value={config.topicId}
                                    onChange={(e) => setConfig({ ...config, topicId: e.target.value })}
                                >
                                    <option value="">All Topics (Mixed)</option>
                                    {availableTopics.map(topic => (
                                        <option key={topic.id} value={topic.id}>{topic.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Difficulty Selector */}
                            <div className="input-group">
                                <label className="input-label">Difficulty</label>
                                <div className="flex gap-2">
                                    {['easy', 'medium', 'hard'].map(diff => (
                                        <button
                                            key={diff}
                                            onClick={() => setConfig({ ...config, difficulty: diff })}
                                            className={`
                        flex-1 py-2 rounded-lg border text-sm font-medium capitalize transition-colors
                        ${config.difficulty === diff
                                                    ? 'bg-slate-800 text-white border-slate-800'
                                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}
                      `}
                                        >
                                            {diff}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Question Count */}
                            <div className="input-group">
                                <label className="input-label">Number of Questions</label>
                                <div className="flex gap-2">
                                    {[10, 20, 30].map(count => (
                                        <button
                                            key={count}
                                            onClick={() => setConfig({ ...config, count })}
                                            className={`
                        flex-1 py-2 rounded-lg border text-sm font-medium transition-colors
                        ${config.count === count
                                                    ? 'bg-slate-800 text-white border-slate-800'
                                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}
                      `}
                                        >
                                            {count}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleStart}
                            className="btn btn-primary w-full py-4 text-lg shadow-lg shadow-indigo-200"
                        >
                            <Play size={20} />
                            Start Practice
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (step === 'quiz') {
        const currentQ = quizData[currentIndex];
        return (
            <div className="max-w-3xl mx-auto animate-fadeIn">
                {/* Header Progress */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-secondary">
                            Question {currentIndex + 1} of {quizData.length}
                        </span>
                        <span className={`badge ${config.difficulty === 'hard' ? 'badge-danger' : config.difficulty === 'medium' ? 'badge-warning' : 'badge-success'} capitalize`}>
                            {config.difficulty}
                        </span>
                    </div>
                    <button
                        onClick={() => setStep('setup')}
                        className="text-sm text-red-500 hover:underline"
                    >
                        Exit
                    </button>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-100 h-2 rounded-full mb-8 overflow-hidden">
                    <div
                        className="bg-indigo-600 h-full transition-all duration-300"
                        style={{ width: `${((currentIndex) / quizData.length) * 100}%` }}
                    ></div>
                </div>

                {/* Question Card */}
                <div className="card p-6 md:p-8 mb-6">
                    <h2 className="text-xl font-medium text-primary mb-6 leading-relaxed">
                        {currentQ.question}
                    </h2>

                    <div className="space-y-3">
                        {currentQ.options.map((option, idx) => {
                            // Determine style based on state
                            let optionClass = "p-4 rounded-xl border-2 w-full text-left transition-all flex justify-between items-center ";

                            if (isAnswerChecked) {
                                if (idx === currentQ.correctAnswer) {
                                    optionClass += "border-emerald-500 bg-emerald-50 text-emerald-700 font-medium";
                                } else if (idx === selectedOption) {
                                    optionClass += "border-red-500 bg-red-50 text-red-700 font-medium";
                                } else {
                                    optionClass += "border-slate-100 text-slate-400 opacity-60";
                                }
                            } else {
                                if (idx === selectedOption) {
                                    optionClass += "border-indigo-600 bg-indigo-50 text-indigo-700 font-medium";
                                } else {
                                    optionClass += "border-slate-200 hover:border-indigo-200 text-slate-700 hover:bg-slate-50";
                                }
                            }

                            return (
                                <button
                                    key={idx}
                                    onClick={() => handleOptionSelect(idx)}
                                    className={optionClass}
                                    disabled={isAnswerChecked}
                                >
                                    <span>{option}</span>
                                    {isAnswerChecked && idx === currentQ.correctAnswer && (
                                        <CheckCircle size={20} className="text-emerald-500" />
                                    )}
                                    {isAnswerChecked && idx === selectedOption && idx !== currentQ.correctAnswer && (
                                        <AlertCircle size={20} className="text-red-500" />
                                    )}
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end">
                    {!isAnswerChecked ? (
                        <button
                            onClick={checkAnswer}
                            disabled={selectedOption === null}
                            className="btn btn-primary px-8"
                        >
                            Check Answer
                        </button>
                    ) : (
                        <button
                            onClick={nextQuestion}
                            className="btn btn-primary px-8"
                        >
                            {currentIndex < quizData.length - 1 ? 'Next Question' : 'Finish Quiz'}
                        </button>
                    )}
                </div>
            </div>
        );
    }

    if (step === 'result') {
        const percentage = Math.round((score / quizData.length) * 100);
        return (
            <div className="max-w-2xl mx-auto py-12 animate-fadeIn text-center">
                <div className="card p-10">
                    <div className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl font-bold border-4 border-indigo-100 text-indigo-600">
                        {percentage}%
                    </div>

                    <h2 className="text-2xl font-bold text-primary mb-2">Practice Complete!</h2>
                    <p className="text-secondary mb-8">
                        You scored {score} out of {quizData.length}
                    </p>

                    <div className="grid grid-cols-3 gap-4 mb-8">
                        <div className="p-4 bg-slate-50 rounded-xl">
                            <div className="text-2xl font-bold text-slate-800">{quizData.length}</div>
                            <div className="text-xs text-slate-500 uppercase tracking-tighter">Total</div>
                        </div>
                        <div className="p-4 bg-emerald-50 rounded-xl">
                            <div className="text-2xl font-bold text-emerald-600">{score}</div>
                            <div className="text-xs text-emerald-600 uppercase tracking-tighter">Correct</div>
                        </div>
                        <div className="p-4 bg-red-50 rounded-xl">
                            <div className="text-2xl font-bold text-red-600">{quizData.length - score}</div>
                            <div className="text-xs text-red-600 uppercase tracking-tighter">Incorrect</div>
                        </div>
                    </div>

                    <div className="flex gap-4 justify-center">
                        <button
                            onClick={() => setStep('setup')}
                            className="btn btn-secondary"
                        >
                            <RefreshCw size={18} />
                            Practice Again
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return null;
}
