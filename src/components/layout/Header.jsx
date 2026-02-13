import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Menu, Bell } from 'lucide-react';

export default function Header({ onMenuClick }) {
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const getPageTitle = () => {
        const path = location.pathname;
        if (path === '/') return 'Dashboard';
        if (path.startsWith('/learn')) {
            if (path === '/learn') return 'Subjects';
            return 'Learn';
        }
        if (path === '/career-path') return 'Career Path';
        if (path === '/ep-ai') return 'EP AI';
        if (path === '/profile') return 'My Profile';
        if (path === '/notifications') return 'Notifications';
        if (path === '/about') return 'About EntrancePath';
        if (path === '/privacy') return 'Privacy Policy';
        return 'EntrancePath';
    };

    return (
        <header className="header">
            <div className="header-left">
                <button className="header-menu-btn" onClick={onMenuClick}>
                    <Menu size={24} />
                </button>
                <h1 className="header-title">{getPageTitle()}</h1>
            </div>

            <div className="header-right">
                <button
                    className="header-notification-btn"
                    onClick={() => navigate('/notifications')}
                >
                    <Bell size={20} />
                    <span className="header-notification-badge" />
                </button>
                <div
                    className="avatar avatar-sm"
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate('/profile')}
                >
                    {user?.avatar || 'U'}
                </div>
            </div>
        </header>
    );
}
