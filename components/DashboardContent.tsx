
import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import type { UserRole } from '../types';
import { UserRole as UserRoleEnum } from '../types';
import { STUDENTS, COURSES, GRADES, ASSIGNMENTS, ENROLLMENT_DATA } from '../constants';
import { SmartAssistant } from './SmartAssistant';

const StatCard = ({ title, value, icon }: { title: string; value: string | number; icon: React.ReactNode }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center">
        <div className="p-3 bg-primary-100 dark:bg-primary-900/50 rounded-full mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
        </div>
    </div>
);

const CourseCard = ({ course }: { course: typeof COURSES[0] }) => (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
        <h4 className="font-bold text-primary-600 dark:text-primary-400">{course.code}</h4>
        <p className="text-gray-800 dark:text-white">{course.title}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">Prof. {course.teacher}</p>
    </div>
);

const AdminDashboard = () => {
    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <StatCard title="Total Students" value={STUDENTS.length} icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-primary-500"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-4.663M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z" /></svg>} />
                <StatCard title="Total Courses" value={COURSES.length} icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-primary-500"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>} />
                <StatCard title="Faculty Members" value="4" icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-primary-500"><path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} />
                <StatCard title="Average Grade" value="87.2" icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-primary-500"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0l-2.172 1.922A59.902 59.902 0 0112 3.493a59.902 59.902 0 016.653 16.575l-2.172-1.922m-1.438-2.493l.01-.011a50.57 50.57 0 013.442-2.165 50.57 50.57 0 013.442 2.165l.01.011m-6.894 0l-2.172 1.922m2.172-1.922l2.172 1.922" /></svg>} />
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Enrollment by Major</h3>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie data={ENROLLMENT_DATA} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                                {ENROLLMENT_DATA.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <SmartAssistant
                title="Admin AI Assistant"
                systemInstruction="You are an AI assistant for a university administrator. Provide concise summaries, data analysis, and administrative suggestions."
                placeholder="e.g., Summarize the key trends in student enrollment this year."
            />
        </div>
    )
};

const TeacherDashboard = () => (
    <div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">My Courses</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {COURSES.slice(0, 3).map(course => <CourseCard key={course.id} course={course} />)}
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Grades (CS101)</h3>
            <ul>
                {GRADES.filter(g => g.courseId === 'C101').map(grade => {
                    const student = STUDENTS.find(s => s.id === grade.studentId);
                    return <li key={grade.studentId} className="flex justify-between items-center p-2 border-b dark:border-gray-700">
                        <span className="dark:text-gray-200">{student?.name}</span>
                        <span className={`font-bold ${grade.grade > 80 ? 'text-green-500' : 'text-yellow-500'}`}>{grade.grade}%</span>
                    </li>
                })}
            </ul>
        </div>
        <SmartAssistant
            title="Teacher AI Assistant"
            systemInstruction="You are an AI assistant for a university teacher. Help create lesson plans, generate quiz questions, and explain concepts."
            placeholder="e.g., Create a 5-question multiple choice quiz on basic algorithms."
        />
    </div>
);

const StudentDashboard = () => {
    const myGrades = GRADES.filter(g => g.studentId === 'S001');
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">My Grades</h3>
                     <ul>
                        {myGrades.map(grade => {
                            const course = COURSES.find(c => c.id === grade.courseId);
                            return <li key={grade.courseId} className="flex justify-between items-center p-2 border-b dark:border-gray-700">
                                <span className="dark:text-gray-200">{course?.title}</span>
                                <span className={`font-bold ${grade.grade > 80 ? 'text-green-500' : 'text-yellow-500'}`}>{grade.grade}%</span>
                            </li>
                        })}
                    </ul>
                </div>
                 <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Upcoming Assignments</h3>
                    <ul>
                        {ASSIGNMENTS.map(assignment => {
                            const course = COURSES.find(c => c.id === assignment.courseId);
                            return <li key={assignment.id} className="p-2 border-b dark:border-gray-700">
                                <p className="font-semibold dark:text-gray-200">{assignment.title} <span className="text-sm font-normal text-gray-500 dark:text-gray-400">({course?.code})</span></p>
                                <p className="text-sm text-red-500">Due: {assignment.dueDate}</p>
                            </li>
                        })}
                    </ul>
                </div>
            </div>
            <SmartAssistant
                title="Student AI Assistant"
                systemInstruction="You are an AI assistant for a university student. Explain complex topics simply, help with homework problems, and provide study tips."
                placeholder="e.g., Explain the concept of recursion in programming with an analogy."
            />
        </div>
    )
};


interface DashboardContentProps {
  currentRole: UserRole;
}

export const DashboardContent: React.FC<DashboardContentProps> = ({ currentRole }) => {
  switch (currentRole) {
    case UserRoleEnum.Admin:
      return <AdminDashboard />;
    case UserRoleEnum.Teacher:
      return <TeacherDashboard />;
    case UserRoleEnum.Student:
      return <StudentDashboard />;
    default:
      return <div>Select a role to begin.</div>;
  }
};
