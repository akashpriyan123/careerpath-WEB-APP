import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { examTypes } from '../../data/mockData';
import {
    X,
    Home,
    BookOpen,
    Compass,
    Bot,
    User,
    Settings,
    PenTool,
    ClipboardList,
    RotateCcw,
    BarChart2,
    HelpCircle,
    Shield,
    LogOut
} from 'lucide-react';

const navItems = [
    // Primary
    { path: '/', icon: Home, label: 'Home', section: 'primary' },
    { path: '/learn', icon: BookOpen, label: 'Learn', section: 'primary' },
    { path: '/practice', icon: PenTool, label: 'Practice', section: 'primary' },
    { path: '/tests', icon: ClipboardList, label: 'Tests', section: 'primary' },
    { path: '/revision', icon: RotateCcw, label: 'Revision', section: 'primary' },
    { path: '/analytics', icon: BarChart2, label: 'Analytics', section: 'primary' },
    { path: '/profile', icon: User, label: 'Profile', section: 'primary' },
    { path: '/settings', icon: Settings, label: 'Settings', section: 'primary' },

    // Secondary (Coming Soon)
    { path: '/ep-ai', icon: Bot, label: 'EP AI', section: 'secondary', comingSoon: true },
    { path: '/career-path', icon: Compass, label: 'Career Path', section: 'secondary', comingSoon: true },

    // Support (Bottom)
    { path: '/about', icon: HelpCircle, label: 'About EP', section: 'support' },
    { path: '/privacy', icon: Shield, label: 'Privacy Policy', section: 'support' },
];

export default function MobileNav({ isOpen, onClose }) {
    const { user, logout } = useAuth();
    const location = useLocation();

    const examName = examTypes.find(e => e.id === user?.targetExam)?.name || 'JEE';

    const primaryItems = navItems.filter(item => item.section === 'primary');
    const secondaryItems = navItems.filter(item => item.section === 'secondary');
    const supportItems = navItems.filter(item => item.section === 'support');

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    const handleNavClick = () => {
        onClose();
    };

    const handleLogout = () => {
        logout();
        onClose();
    };

    return (
        <nav className={`mobile-nav ${isOpen ? 'open' : ''}`}>
            <div className="mobile-nav-header">
                <div className="sidebar-logo">
                    <div className="sidebar-logo-icon">EP</div>
                    <div>
                        <div className="sidebar-logo-text">EntrancePath</div>
                    </div>
                </div>
                <button className="mobile-nav-close" onClick={onClose}>
                    <X size={24} />
                </button>
            </div>

            <div className="mobile-nav-content">
                <div className="sidebar-section">
                    <ul className="sidebar-nav-list">
                        {primaryItems.map((item) => (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    className={`sidebar-nav-item ${isActive(item.path) ? 'active' : ''}`}
                                    onClick={handleNavClick}
                                >
                                    <item.icon />
                                    <span>{item.label}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="my-2 border-t border-slate-100 mx-4"></div>

                <div className="sidebar-section">
                    <ul className="sidebar-nav-list">
                        {secondaryItems.map((item) => (
                            <li key={item.path}>
                                <div className="relative group">
                                    <div className="sidebar-nav-item text-slate-400 cursor-not-allowed opacity-70 hover:bg-transparent">
                                        <item.icon />
                                        <span>{item.label}</span>
                                        <span className="coming-soon-tag">Coming Soon</span>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-auto sidebar-section">
                    <div className="sidebar-section-title mt-4">Support</div>
                    <ul className="sidebar-nav-list">
                        {supportItems.map((item) => (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    className={`sidebar-nav-item ${isActive(item.path) ? 'active' : ''}`}
                                    onClick={handleNavClick}
                                >
                                    <item.icon />
                                    <span>{item.label}</span>
                                </NavLink>
                            </li>
                        ))}
                        <li>
                            <button onClick={handleLogout} className="sidebar-nav-item">
                                <LogOut />
                                <span>Sign Out</span>
                            </button>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="sidebar-footer">
                <div className="sidebar-user">
                    <div className="avatar">{user?.avatar || 'U'}</div>
                    <div className="sidebar-user-info">
                        <div className="sidebar-user-name">{user?.name || 'Student'}</div>
                        <div className="sidebar-user-exam">{examName} Aspirant</div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
