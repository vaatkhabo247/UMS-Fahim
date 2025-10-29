import React, { useState, useEffect } from 'react';
import type { User } from './types';
import { UserRole } from './types';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardContent } from './components/DashboardContent';
import { StudentsPage } from './components/StudentsPage';
import { CoursesPage } from './components/CoursesPage';
import { FinancePage } from './components/FinancePage';
import { LoginPage } from './components/LoginPage';

const PERMITTED_PAGES: Record<UserRole, string[]> = {
    [UserRole.Admin]: ['Dashboard', 'Students', 'Courses', 'Finance'],
    [UserRole.Teacher]: ['Dashboard', 'Students', 'Courses'],
    [UserRole.Student]: ['Dashboard', 'Courses', 'Finance'],
    [UserRole.Staff]: ['Dashboard'],
};

const App: React.FC = () => {
    const [loggedInUser, setLoggedInUser] = useState<User | null>(null);
    const [activePage, setActivePage] = useState('Dashboard');

    // Basic dark mode toggle logic
    useEffect(() => {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = (e: MediaQueryListEvent) => {
            if (e.matches) {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    const handleLoginSuccess = (user: User) => {
        setLoggedInUser(user);
        // Ensure the active page is valid for the new user's role
        const permitted = PERMITTED_PAGES[user.role] || [];
        if (!permitted.includes(activePage)) {
            setActivePage('Dashboard');
        }
    };
    
    const handleLogout = () => {
        setLoggedInUser(null);
    };
    
    const renderContent = () => {
        if (!loggedInUser) return null; // Should not happen if layout is rendered
        switch (activePage) {
            case 'Dashboard':
                return <DashboardContent currentRole={loggedInUser.role} />;
            case 'Students':
                return <StudentsPage />;
            case 'Courses':
                return <CoursesPage user={loggedInUser} />;
            case 'Finance':
                return <FinancePage />;
            default:
                return <DashboardContent currentRole={loggedInUser.role} />;
        }
    };

    const getPageTitle = () => {
        if (!loggedInUser) return 'Login';
        switch (activePage) {
            case 'Students':
                return 'Student Management';
            case 'Courses':
                return 'Course Management';
            case 'Finance':
                return 'Financial Overview';
            case 'Dashboard':
            default:
                return `${loggedInUser.role}'s Dashboard`;
        }
    };

    if (!loggedInUser) {
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
    }

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
            <Sidebar activePage={activePage} setActivePage={setActivePage} user={loggedInUser} />
            <main className="flex-1 p-6 overflow-y-auto">
                <Header title={getPageTitle()} user={loggedInUser} onLogout={handleLogout} />
                {renderContent()}
            </main>
        </div>
    );
};

export default App;