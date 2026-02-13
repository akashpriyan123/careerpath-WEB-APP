import { useState } from 'react';
import { Compass, Send, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { examTypes, indianStates } from '../../data/mockData';
import LockedFeature from '../../components/common/LockedFeature';

export default function CareerPath() {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        targetExam: user?.targetExam || '',
        currentScore: '',
        preferredLocation: '',
        preferredDegree: 'B.Tech'
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (user?.uid) {
                await setDoc(doc(db, 'cp_inputs', user.uid), {
                    userId: user.uid,
                    ...formData,
                    submittedAt: new Date().toISOString()
                });
                setSubmitted(true);
            }
        } catch (error) {
            console.error("Error saving CP input:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto py-8 animate-fadeIn">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-primary mb-3">Career Path</h1>
                <p className="text-secondary max-w-xl mx-auto">
                    Coming Soon: An intelligent recommendation engine to help you choose the right college based on your profile.
                </p>
            </div>

            {/* Locked Feature Section */}
            <LockedFeature
                title="Career Path Engine"
                description="Our AI-driven recommendation engine analyzes your potential to suggest the best colleges and courses. Currently in private beta."
                featureId="career_path"
            >
                <div className="p-8 opacity-50 space-y-6">
                    <div className="h-4 bg-slate-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/2 mb-8"></div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="h-32 bg-slate-100 rounded-xl"></div>
                        <div className="h-32 bg-slate-100 rounded-xl"></div>
                    </div>
                </div>
            </LockedFeature>

            {/* Roadmap Preview Section */}
            <div className="mt-12">
                <h2 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                    <Compass className="text-indigo-600" /> How it Works
                </h2>

                <div className="relative">
                    {/* Connecting Line */}
                    <div className="absolute top-8 left-8 right-8 h-1 bg-slate-100 z-0 hidden md:block"></div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                        <div className="card text-center hover:translate-y-[-4px] transition-transform">
                            <div className="w-16 h-16 bg-white border-4 border-indigo-50 rounded-full flex items-center justify-center text-xl font-bold text-indigo-600 mx-auto mb-4 shadow-sm">
                                1
                            </div>
                            <h3 className="font-bold text-slate-800 mb-2">Profile Analysis</h3>
                            <p className="text-sm text-slate-500">We analyze your exam scores (JEE/NEET) and academic history.</p>
                        </div>

                        <div className="card text-center hover:translate-y-[-4px] transition-transform">
                            <div className="w-16 h-16 bg-white border-4 border-indigo-50 rounded-full flex items-center justify-center text-xl font-bold text-indigo-600 mx-auto mb-4 shadow-sm">
                                2
                            </div>
                            <h3 className="font-bold text-slate-800 mb-2">College Matching</h3>
                            <p className="text-sm text-slate-500">Our algorithm matches you with 500+ top colleges based on cutoffs.</p>
                        </div>

                        <div className="card text-center hover:translate-y-[-4px] transition-transform">
                            <div className="w-16 h-16 bg-white border-4 border-indigo-50 rounded-full flex items-center justify-center text-xl font-bold text-indigo-600 mx-auto mb-4 shadow-sm">
                                3
                            </div>
                            <h3 className="font-bold text-slate-800 mb-2">Admission Roadmap</h3>
                            <p className="text-sm text-slate-500">Get a step-by-step guide for counseling and admission procedures.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
