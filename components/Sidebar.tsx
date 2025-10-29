import React from 'react';
import { DashboardIcon } from './icons/DashboardIcon';
import { CoursesIcon } from './icons/CoursesIcon';
import { StudentsIcon } from './icons/StudentsIcon';
import { FinanceIcon } from './icons/FinanceIcon';
import type { User } from '../types';
import { UserRole } from '../types';

interface NavLinkProps {
    icon: React.ReactNode;
    text: string;
    active?: boolean;
    onClick: () => void;
}

const NavLink = ({ icon, text, active, onClick }: NavLinkProps) => (
    <button onClick={onClick} className={`flex items-center p-2 text-base font-normal rounded-lg transition duration-75 group w-full text-left ${active ? 'bg-primary-600 text-white' : 'text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
        {icon}
        <span className="ml-3">{text}</span>
    </button>
);

interface SidebarProps {
    activePage: string;
    setActivePage: (page: string) => void;
    user: User;
}

const navConfig = {
    [UserRole.Admin]: ['Dashboard', 'Students', 'Courses', 'Finance'],
    [UserRole.Teacher]: ['Dashboard', 'Students', 'Courses'],
    [UserRole.Student]: ['Dashboard', 'Courses', 'Finance'],
    [UserRole.Staff]: ['Dashboard'],
};

const navLinksMap = {
    'Dashboard': { icon: <DashboardIcon />, text: 'Dashboard' },
    'Students': { icon: <StudentsIcon />, text: 'Students' },
    'Courses': { icon: <CoursesIcon />, text: 'Courses' },
    'Finance': { icon: <FinanceIcon />, text: 'Finance' },
};

export const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, user }) => {
    const availableLinks = navConfig[user.role] || navConfig[UserRole.Staff];
    
    return (
        <aside className="w-64" aria-label="Sidebar">
            <div className="h-full px-3 py-4 overflow-y-auto bg-white dark:bg-gray-800 shadow-lg">
                <div className="flex items-center pl-2.5 mb-5">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 mr-3 text-primary-500">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0l-2.172 1.922A59.902 59.902 0 0112 3.493a59.902 59.902 0 016.653 16.575l-2.172-1.922m-1.438-2.493l.01-.011a50.57 50.57 0 013.442-2.165 50.57 50.57 0 013.442 2.165l.01.011m-6.894 0l-2.172 1.922m2.172-1.922l2.172 1.922" />
                    </svg>
                    <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">UniAI</span>
                </div>
                <ul className="space-y-2">
                   {availableLinks.map(page => {
                       const link = navLinksMap[page as keyof typeof navLinksMap];
                       if (!link) return null;
                       return (
                           <li key={page}>
                               <NavLink 
                                   icon={link.icon} 
                                   text={link.text} 
                                   active={activePage === page} 
                                   onClick={() => setActivePage(page)} 
                               />
                           </li>
                       )
                   })}
                </ul>
            </div>
        </aside>
    );
};