import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Check, Star, Shield, Zap, BookOpen } from 'lucide-react';
import { useState } from 'react';

export default function Upgrade() {
    const { upgradeToPro, isProUser } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState('');

    const handleUpgrade = async () => {
        setLoading(true);
        try {
            // Simulate API latency
            await new Promise(resolve => setTimeout(resolve, 1500));

            await upgradeToPro();
            setToast('Welcome to EntrancePath Pro! 🎉');

            // Redirect after short delay
            setTimeout(() => {
                navigate('/');
            }, 1000);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    if (isProUser) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fadeIn">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white mb-6 shadow-xl shadow-indigo-200">
                    <Star size={40} fill="currentColor" />
                </div>
                <h1 className="text-3xl font-bold text-primary mb-4">You are a Pro Member!</h1>
                <p className="text-secondary max-w-md mx-auto mb-8">
                    You have full access to all premium features, including unlimited tests, advanced analytics, and detailed notes.
                </p>
                <button onClick={() => navigate('/')} className="btn btn-primary">
                    Go to Dashboard
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-10 animate-fadeIn relative">
            {toast && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-12 bg-emerald-600 text-white px-6 py-3 rounded-full shadow-xl font-medium flex items-center gap-2 animate-bounce">
                    <Check size={20} /> {toast}
                </div>
            )}

            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-primary mb-4">Upgrade to EntrancePath Pro</h1>
                <p className="text-xl text-secondary">Unlock your full potential with premium tools and resources.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                {/* Benefits List */}
                <div className="space-y-6">
                    <div className="flex gap-4 items-start">
                        <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                            <BookOpen size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-primary">Unlimited Content</h3>
                            <p className="text-secondary">Access all video lectures, detailed functional notes, and chapter-wise resources.</p>
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="p-3 bg-purple-50 rounded-xl text-purple-600">
                            <Shield size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-primary">Full Mock Tests</h3>
                            <p className="text-secondary">Practice with full-syllabus mock tests based on real exam patterns.</p>
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
                            <Zap size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-primary">Advanced Analytics</h3>
                            <p className="text-secondary">Get deep insights into your strengths, weaknesses, and performance trends.</p>
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
                            <Star size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-primary">Priority Support</h3>
                            <p className="text-secondary">Get your doubts resolved faster with priority support from mentors.</p>
                        </div>
                    </div>
                </div>

                {/* Pricing Card */}
                <div className="card border-2 border-indigo-100 relative overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
                    <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                        POPULAR
                    </div>

                    <div className="text-center mb-8">
                        <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2">Pro Membership</p>
                        <div className="flex items-center justify-center gap-1">
                            <span className="text-4xl font-bold text-primary">₹499</span>
                            <span className="text-secondary self-end mb-1">/ month</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-2">Billed annually as ₹3,999</p>
                    </div>

                    <div className="space-y-3 mb-8 px-4">
                        {['Unlimited Practice Tests', 'Detailed Performance Analysis', 'All Subject Notes', 'Ad-free Experience'].map((feat, i) => (
                            <div key={i} className="flex items-center gap-3 text-sm text-slate-600">
                                <Check size={16} className="text-emerald-500" /> {feat}
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={handleUpgrade}
                        disabled={loading}
                        className="btn btn-primary w-full py-4 text-lg shadow-lg shadow-indigo-200 relative overflow-hidden"
                    >
                        {loading ? (
                            <div className="flex items-center justify-center gap-2">
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                Activating...
                            </div>
                        ) : (
                            'Activate Pro (Demo)'
                        )}
                    </button>
                    <p className="text-xxs text-center text-slate-400 mt-4">
                        Secure payment powered by DemoPay. Cancel anytime.
                    </p>
                </div>
            </div>
        </div>
    );
}
