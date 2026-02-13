import { useState } from 'react';
import { Lock, Bell, Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function LockedFeature({ title, description, featureId, children }) {
    const { user, updateProfile } = useAuth();
    const [loading, setLoading] = useState(false);

    // Check if user has already subscribed to this feature
    const isSubscribed = user?.featureInterests?.[featureId];

    const handleNotify = async () => {
        setLoading(true);
        try {
            const currentInterests = user?.featureInterests || {};
            await updateProfile({
                featureInterests: {
                    ...currentInterests,
                    [featureId]: !isSubscribed // Toggle
                }
            });
        } catch (error) {
            console.error("Failed to update interest:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-[400px] w-full rounded-2xl overflow-hidden border border-slate-200 bg-white">
            {/* Background Content (Blurred) */}
            <div className="absolute inset-0 filter blur-sm opacity-50 pointer-events-none select-none p-6">
                {children}
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-white/60 z-10 flex flex-col items-center justify-center p-6 text-center backdrop-blur-[2px]">
                <div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center mb-6 shadow-inner text-slate-400">
                    <Lock size={32} />
                </div>

                <h2 className="text-2xl font-bold text-slate-800 mb-2">{title}</h2>
                <p className="text-slate-500 max-w-md mb-8">
                    {description}
                </p>

                <button
                    onClick={handleNotify}
                    disabled={loading}
                    className={`
                        btn flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95
                        ${isSubscribed
                            ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-none'
                            : 'btn-primary shadow-lg shadow-indigo-200'
                        }
                    `}
                >
                    {loading ? (
                        <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
                    ) : isSubscribed ? (
                        <>
                            <Check size={18} /> You'll be notified
                        </>
                    ) : (
                        <>
                            <Bell size={18} /> Notify me when live
                        </>
                    )}
                </button>

                {isSubscribed && (
                    <p className="text-xs text-emerald-600 font-medium mt-3 animate-fadeIn">
                        Thanks for your interest! We've added you to the waitlist.
                    </p>
                )}
            </div>
        </div>
    );
}
