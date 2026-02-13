import { createContext, useContext, useState, useEffect } from 'react';
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    signInWithPopup
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '../lib/firebase';


const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [topicProgress, setTopicProgress] = useState({});
    const [configError, setConfigError] = useState(false);

    // Derived state for easier access
    const isProUser = user?.subscriptionStatus === 'pro';

    useEffect(() => {
        if (!auth) {
            setConfigError(true);
            setLoading(false);
            return;
        }

        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                try {
                    if (db) {
                        const userDocRef = doc(db, 'users', firebaseUser.uid);
                        const userDoc = await getDoc(userDocRef);

                        let userData = firebaseUser;
                        if (userDoc.exists()) {
                            userData = { ...firebaseUser, ...userDoc.data() };
                            setUser(userData);
                        } else {
                            setUser(firebaseUser);
                        }

                        // Load Progress
                        const { getUserProgress } = await import('../services/contentService');
                        const progressMap = await getUserProgress(firebaseUser.uid);
                        // Store full progress map: { topicId: { completed: true, score: 80, ... } }
                        setTopicProgress(progressMap);

                    }
                } catch (error) {
                    console.error("Error fetching user data:", error);
                    setUser(firebaseUser);
                }
            } else {
                setUser(null);
                setTopicProgress({});
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const login = async (email, password) => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
            return { success: true };
        } catch (error) {
            console.error("Login error:", error);
            throw error;
        }
    };

    const register = async (userData) => {
        try {
            // 1. Create User in Auth
            const userCredential = await createUserWithEmailAndPassword(auth, userData.email, userData.password);
            const firebaseUser = userCredential.user;

            // 2. Create User Document in Firestore
            const newUserDoc = {
                uid: firebaseUser.uid,
                email: userData.email,
                displayName: userData.name,
                createdAt: new Date().toISOString(),
                targetExam: userData.targetExam || null,
                classLevel: userData.class || null,
                subscriptionStatus: 'free',
                // Initialize with default progress structure if needed
                progress: {},
                lastWatched: null
            };

            await setDoc(doc(db, 'users', firebaseUser.uid), newUserDoc);

            // Update local state is handled by onAuthStateChanged
            return { success: true };
        } catch (error) {
            console.error("Registration error:", error);
            throw error;
        }
    };

    const loginWithGoogle = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const firebaseUser = result.user;

            // Check if user doc exists, if not create it
            const userDocRef = doc(db, 'users', firebaseUser.uid);
            const userDoc = await getDoc(userDocRef);

            if (!userDoc.exists()) {
                const newUserDoc = {
                    uid: firebaseUser.uid,
                    email: firebaseUser.email,
                    displayName: firebaseUser.displayName,
                    createdAt: new Date().toISOString(),
                    targetExam: null, // Can be updated later
                    classLevel: null,
                    subscriptionStatus: 'free',
                    progress: {},
                    lastWatched: null
                };
                await setDoc(userDocRef, newUserDoc);
            }

            return { success: true };
        } catch (error) {
            console.error("Google login error:", error);
            throw error;
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Logout error:", error);
            throw error;
        }
    };

    const updateProfile = async (updates) => {
        if (!user) return;

        try {
            const userDocRef = doc(db, 'users', user.uid);
            await setDoc(userDocRef, updates, { merge: true });

            // Optimistically update local state
            setUser(prev => ({ ...prev, ...updates }));
            return { success: true };
        } catch (error) {
            console.error("Update profile error:", error);
            throw error;
        }
    };

    const upgradeToPro = async () => {
        if (!user) return;
        try {
            const updates = { subscriptionStatus: 'pro' };
            const userDocRef = doc(db, 'users', user.uid);
            await setDoc(userDocRef, updates, { merge: true });

            // Optimistically update local state
            setUser(prev => ({ ...prev, ...updates }));
            return { success: true };
        } catch (error) {
            console.error("Upgrade error:", error);
            throw error;
        }
    };

    const markTopicComplete = async (subjectId, topicId, data = {}) => {
        if (!user) return;

        // Optimistic update
        setTopicProgress(prev => ({
            ...prev,
            [topicId]: { ...prev[topicId], completed: true, ...data }
        }));

        try {
            const { saveUserProgress } = await import('../services/contentService');
            await saveUserProgress(user.uid, topicId, { completed: true, subjectId, ...data });
        } catch (error) {
            console.error("Error saving progress:", error);
            // Rollback if needed
        }
    };

    const updateLastWatched = async (subjectId, topicId, topicName, subjectName) => {
        if (!user) return;
        try {
            const lastWatchedData = {
                subjectId,
                topicId,
                topicName,
                subjectName,
                updatedAt: new Date().toISOString()
            };
            const userDocRef = doc(db, 'users', user.uid);
            await setDoc(userDocRef, { lastWatched: lastWatchedData }, { merge: true });
        } catch (error) {
            console.error("Error updating last watched:", error);
        }
    };

    const isTopicComplete = (topicId) => {
        return !!topicProgress[topicId]?.completed;
    };

    const getTopicScore = (topicId) => {
        return topicProgress[topicId]?.quizScore || null;
    };

    // Removed getSubjectProgress helper as it requires full subject data which context doesn't have.
    // Components should calculate this locally.

    const value = {
        isAuthenticated: !!user,
        user,
        loading,
        configError,
        login,
        register,
        loginWithGoogle,
        logout,
        updateProfile,
        upgradeToPro,
        isProUser,
        markTopicComplete,
        updateLastWatched,
        isTopicComplete,
        getTopicScore,
        topicProgress
    };

    if (configError) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center', fontFamily: 'sans-serif' }}>
                <h1 style={{ color: '#ef4444' }}>Configuration Error</h1>
                <p>Firebase configuration is missing.</p>
                <p>Please create a <code>.env</code> file in the project root with your Firebase credentials.</p>
                <p>See <code>walkthrough.md</code> for details.</p>
            </div>
        );
    }

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
