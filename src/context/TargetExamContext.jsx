import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const TargetExamContext = createContext(null);

export function TargetExamProvider({ children }) {
    // Initial state from localStorage or default to empty array
    // We now store an ARRAY of exams: targetExams
    const [targetExams, setTargetExams] = useState(() => {
        const stored = localStorage.getItem('targetExams');
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                return [];
            }
        }
        // Backward compatibility: check old single 'targetExam'
        const oldSingle = localStorage.getItem('targetExam');
        return oldSingle ? [oldSingle] : [];
    });

    // Active exam selected for viewing in Learn tab
    const [selectedExam, setSelectedExam] = useState(() => {
        const stored = localStorage.getItem('selectedExam');
        return stored || null;
    });

    const { user, updateProfile } = useAuth();

    // Default selectedExam to first of targetExams if not set
    useEffect(() => {
        if (targetExams.length > 0 && !selectedExam) {
            setSelectedExam(targetExams[0]);
        }
        // If selected exam is no longer in target exams, reset to first available
        if (targetExams.length > 0 && selectedExam && !targetExams.includes(selectedExam)) {
            setSelectedExam(targetExams[0]);
        }
        // If no exams, selected is null
        if (targetExams.length === 0) {
            setSelectedExam(null);
        }
    }, [targetExams, selectedExam]);

    // Sync with user profile when user logs in or user object changes
    useEffect(() => {
        if (user?.targetExams && Array.isArray(user.targetExams)) {
            // Check if different
            const currentStr = JSON.stringify(targetExams.sort());
            const userStr = JSON.stringify(user.targetExams.sort());

            if (currentStr !== userStr) {
                setTargetExams(user.targetExams);
                localStorage.setItem('targetExams', JSON.stringify(user.targetExams));
            }
        } else if (user?.targetExam && !user.targetExams) {
            // Migration from single to multi if user profile only has single
            // And local doesn't have multi yet
            const arr = [user.targetExam];
            // Only update if current is empty or just migrating
            if (targetExams.length === 0) {
                setTargetExams(arr);
                localStorage.setItem('targetExams', JSON.stringify(arr));
            }
        }
    }, [user, targetExams]);

    // Persist selectedExam
    useEffect(() => {
        if (selectedExam) {
            localStorage.setItem('selectedExam', selectedExam);
        } else {
            localStorage.removeItem('selectedExam');
        }
    }, [selectedExam]);

    const updateTargetExams = async (newExams) => {
        // Ensure it's an array
        const examsArray = Array.isArray(newExams) ? newExams : [newExams];

        // 1. Update local state
        setTargetExams(examsArray);
        localStorage.setItem('targetExams', JSON.stringify(examsArray));

        // 2. Sync with User Profile
        if (user) {
            try {
                await updateProfile({ targetExams: examsArray });
            } catch (error) {
                console.error("Failed to sync target exams with profile:", error);
            }
        }
    };

    const updateSelectedExam = (examId) => {
        if (targetExams.includes(examId)) {
            setSelectedExam(examId);
        }
    };

    return (
        <TargetExamContext.Provider value={{
            targetExams,
            selectedExam,
            updateTargetExams,
            setSelectedExam: updateSelectedExam,
            targetExam: selectedExam // Backward compat alias if needed temporarily
        }}>
            {children}
        </TargetExamContext.Provider>
    );
}

export function useTargetExam() {
    const context = useContext(TargetExamContext);
    if (!context) {
        throw new Error('useTargetExam must be used within a TargetExamProvider');
    }
    return context;
}
