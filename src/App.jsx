import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TargetExamProvider } from './context/TargetExamContext';
import { LearningModeProvider } from './context/LearningModeContext';
import Layout from './components/layout/Layout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Home from './pages/dashboard/Home';
import Schedule from './pages/dashboard/Schedule';
import Exams from './pages/learn/Exams';
import Subjects from './pages/learn/Subjects';
import Units from './pages/learn/Units';
import Topics from './pages/learn/Topics';
import BundleTopics from './pages/learn/BundleTopics';
import TopicView from './pages/learn/TopicView';
import Syllabus from './pages/learn/Syllabus'; // Import the new component
import CareerPath from './pages/career/CareerPath';
import EpAi from './pages/ai/EpAi';
import Profile from './pages/profile/Profile';
import Notifications from './pages/notifications/Notifications';
import About from './pages/support/About';
import Privacy from './pages/support/Privacy';
import Practice from './pages/placeholders/Practice';
import Tests from './pages/placeholders/Tests';
import Revision from './pages/placeholders/Revision';
import Analytics from './pages/analytics/Analytics';
import Settings from './pages/settings/Settings';
import Upgrade from './pages/payment/Upgrade';
import Seeder from './components/admin/Seeder';

// Protected Route Component
function ProtectedRoute({ children }) {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div className="loading-screen">
                <div className="loading-spinner"></div>
                <p>Loading EntrancePath...</p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

// Public Route Component (redirects to home if logged in)
function PublicRoute({ children }) {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div className="loading-screen">
                <div className="loading-spinner"></div>
            </div>
        );
    }

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return children;
}

function AppRoutes() {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/login" element={
                <PublicRoute>
                    <Login />
                </PublicRoute>
            } />
            <Route path="/register" element={
                <PublicRoute>
                    <Register />
                </PublicRoute>
            } />

            <Route path="/seed" element={
                <ProtectedRoute>
                    <div className="p-8">
                        <Seeder />
                    </div>
                </ProtectedRoute>
            } />

            {/* Protected Routes */}
            <Route path="/" element={
                <ProtectedRoute>
                    <Layout />
                </ProtectedRoute>
            }>
                <Route index element={<Home />} />
                <Route path="schedule" element={<Schedule />} />
                <Route path="learn" element={<Exams />} />
                <Route path="learn/:examId" element={<Subjects />} />
                <Route path="learn/syllabus/:examId" element={<Syllabus />} />
                <Route path="learn/subject/:subjectId" element={<Units />} />
                <Route path="learn/unit/:unitId" element={<Topics />} />
                <Route path="learn/bundle/:bundleId" element={<BundleTopics />} />
                <Route path="learn/topic/:topicId" element={<TopicView />} />
                <Route path="practice" element={<Practice />} />
                <Route path="tests" element={<Tests />} />
                <Route path="revision" element={<Revision />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="settings" element={<Settings />} />
                <Route path="career-path" element={<CareerPath />} />
                <Route path="ep-ai" element={<EpAi />} />
                <Route path="profile" element={<Profile />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="about" element={<About />} />
                <Route path="privacy" element={<Privacy />} />
                <Route path="upgrade" element={<Upgrade />} />
            </Route>

            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

import ErrorBoundary from './components/common/ErrorBoundary';

function App() {
    return (
        <ErrorBoundary>
            <AuthProvider>
                <LearningModeProvider>
                    <TargetExamProvider>
                        <BrowserRouter>
                            <AppRoutes />
                        </BrowserRouter>
                    </TargetExamProvider>
                </LearningModeProvider>
            </AuthProvider>
        </ErrorBoundary>
    );
}

export default App;
