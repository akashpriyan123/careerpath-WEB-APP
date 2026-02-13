import { createContext, useContext, useState, useEffect } from 'react';

const LearningModeContext = createContext();

export const MODES = {
    CONCEPT: 'concept',
    EXAM: 'exam',
    REVISION: 'revision'
};

export function LearningModeProvider({ children }) {
    const [mode, setMode] = useState(() => {
        const saved = localStorage.getItem('learningMode');
        return saved || MODES.CONCEPT;
    });

    useEffect(() => {
        localStorage.setItem('learningMode', mode);
    }, [mode]);

    const value = {
        mode,
        setMode,
        modes: MODES
    };

    return (
        <LearningModeContext.Provider value={value}>
            {children}
        </LearningModeContext.Provider>
    );
}

export function useLearningMode() {
    const context = useContext(LearningModeContext);
    if (!context) {
        throw new Error('useLearningMode must be used within a LearningModeProvider');
    }
    return context;
}
