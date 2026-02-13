import { Crown, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function UpgradeBanner() {
    const navigate = useNavigate();

    return (
        <div className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl p-6 text-white shadow-lg relative overflow-hidden mb-6">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                        <Crown size={32} className="text-amber-300" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold">Unlock EntrancePath Pro</h3>
                        <p className="text-indigo-100 max-w-md">
                            Get unlimited access to premium video lectures, detailed notes, and advanced mock tests.
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => navigate('/upgrade')}
                    className="btn bg-white text-indigo-600 hover:bg-indigo-50 border-none px-6 py-2.5 shadow-md flex items-center gap-2 font-semibold"
                >
                    Upgrade Now <ArrowRight size={18} />
                </button>
            </div>
        </div>
    );
}
