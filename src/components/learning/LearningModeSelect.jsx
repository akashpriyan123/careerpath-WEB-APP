import { BookOpen, Target, Zap } from 'lucide-react';
import { useLearningMode, MODES } from '../../context/LearningModeContext';

export default function LearningModeSelect() {
    const { mode, setMode } = useLearningMode();

    const options = [
        {
            id: MODES.CONCEPT,
            label: 'Concept Learning',
            icon: BookOpen,
            description: 'Deep concept-first learning with full explanations',
            color: 'blue'
        },
        {
            id: MODES.EXAM,
            label: 'Exam-Oriented',
            icon: Target,
            description: 'Topics ordered by exam weightage and scoring priority',
            color: 'purple'
        },
        {
            id: MODES.REVISION,
            label: 'Fast Revision',
            icon: Zap,
            description: 'Quick revision flow with summaries and key formulas',
            color: 'amber'
        }
    ];

    return (
        <div className="space-y-4 mb-8 animate-fadeIn">
            <h2 className="text-xl font-bold text-primary">Learning Mode</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {options.map((option) => {
                    const isSelected = mode === option.id;
                    const Icon = option.icon;

                    // Dynamic classes based on selection
                    const containerClasses = `
                        relative p-4 rounded-xl border-2 transition-all cursor-pointer select-none
                        ${isSelected
                            ? `border-${option.color}-500 bg-${option.color}-50 shadow-md transform scale-[1.02]`
                            : 'border-slate-100 bg-white hover:border-slate-200 hover:shadow-sm'
                        }
                    `;

                    const iconClasses = `
                        p-2 rounded-lg mb-3 inline-block transition-colors
                        ${isSelected
                            ? `bg-${option.color}-100 text-${option.color}-600`
                            : 'bg-slate-50 text-slate-500 group-hover:bg-slate-100'
                        }
                    `;

                    return (
                        <div
                            key={option.id}
                            onClick={() => setMode(option.id)}
                            className={containerClasses}
                            role="radio"
                            aria-checked={isSelected}
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    setMode(option.id);
                                }
                            }}
                        >
                            <div className={iconClasses}>
                                <Icon size={24} />
                            </div>
                            <h3 className={`font-bold mb-1 ${isSelected ? `text-${option.color}-900` : 'text-slate-700'}`}>
                                {option.label}
                            </h3>
                            <p className={`text-sm leading-relaxed ${isSelected ? `text-${option.color}-700` : 'text-slate-500'}`}>
                                {option.description}
                            </p>

                            {isSelected && (
                                <div className={`absolute top-4 right-4 w-3 h-3 rounded-full bg-${option.color}-500 animate-pulse`} />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
