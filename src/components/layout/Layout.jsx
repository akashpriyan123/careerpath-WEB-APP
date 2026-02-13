import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import MobileNav from './MobileNav';
import './Layout.css';

export default function Layout() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    return (
        <div className="layout">
            {/* Desktop Sidebar */}
            <Sidebar className="hide-mobile" />

            {/* Mobile Navigation */}
            <MobileNav isOpen={mobileMenuOpen} onClose={closeMobileMenu} />

            {/* Main Content Area */}
            <div className="layout-main">
                <Header onMenuClick={toggleMobileMenu} />
                <main className="layout-content">
                    <Outlet />
                </main>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="mobile-overlay" onClick={closeMobileMenu} />
            )}
        </div>
    );
}
