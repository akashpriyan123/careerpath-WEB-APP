import { notifications } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { useTargetExam } from '../../context/TargetExamContext';
import { Bell, Clock, Info, CheckCircle, AlertTriangle, AlertCircle } from 'lucide-react';

export default function Notifications() {
    const { user } = useAuth();
    const { targetExam } = useTargetExam();
    const getIcon = (type) => {
        switch (type) {
            case 'info': return <Info size={20} className="text-blue-500" />;
            case 'success': return <CheckCircle size={20} className="text-emerald-500" />;
            case 'warning': return <AlertTriangle size={20} className="text-amber-500" />;
            case 'error': return <AlertCircle size={20} className="text-red-500" />;
            default: return <Bell size={20} className="text-indigo-500" />;
        }
    };

    return (
        <div className="max-w-3xl mx-auto animate-fadeIn">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-primary">Notifications</h1>
                <p className="text-secondary">Stay updated with announcements and alerts</p>
            </div>

            <div className="space-y-4">
                {(notifications || []).map((notification) => (
                    <div
                        key={notification.id}
                        className={`card p-4 flex gap-4 ${!notification.read ? 'border-l-4 border-indigo-500' : ''}`}
                    >
                        <div className={`
              w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0
              ${!notification.read ? 'bg-indigo-50' : 'bg-slate-50'}
            `}>
                            {getIcon(notification.type)}
                        </div>

                        <div className="flex-1">
                            <div className="flex justify-between items-start mb-1">
                                <h3 className={`font-semibold ${!notification.read ? 'text-primary' : 'text-secondary'}`}>
                                    {targetExam ? targetExam.toUpperCase() : 'EP'} • {notification.title}
                                </h3>
                                <span className="text-xs text-slate-400 flex items-center gap-1">
                                    <Clock size={12} /> {notification.date}
                                </span>
                            </div>
                            <p className="text-sm text-secondary leading-relaxed">
                                {notification.message}
                            </p>
                        </div>
                    </div>
                ))}

                {notifications.length === 0 && (
                    <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                        <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
                            <Bell size={24} />
                        </div>
                        <p className="text-secondary font-medium">No notifications yet</p>
                    </div>
                )}
            </div>
        </div>
    );
}
