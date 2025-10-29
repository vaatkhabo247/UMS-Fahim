import React from 'react';
import { COURSES, ENROLLMENTS } from '../constants';
import type { Course, User } from '../types';
import { UserRole } from '../types';

const CourseCard = ({ course }: { course: Course }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
        <div className="flex justify-between items-start">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{course.title}</h3>
            <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-primary-900 dark:text-primary-300">{course.code}</span>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mt-1">{course.department}</p>
        <div className="mt-4 border-t dark:border-gray-700 pt-4 flex justify-between text-sm text-gray-500 dark:text-gray-300">
            <span>Taught by: <span className="font-semibold">{course.teacher}</span></span>
            <span>Credits: <span className="font-semibold">{course.credits}</span></span>
        </div>
    </div>
);

const StudentCoursesView: React.FC<{ user: User }> = ({ user }) => {
    const studentEnrollments = ENROLLMENTS.filter(e => e.studentId === user.id);

    const enrolledCoursesWithSemester = studentEnrollments.map(enrollment => {
        const courseDetails = COURSES.find(c => c.id === enrollment.courseId);
        if (!courseDetails) return null;
        return { ...courseDetails, semester: enrollment.semester };
    }).filter((c): c is Course & { semester: string } => c !== null);

    const coursesBySemester = enrolledCoursesWithSemester.reduce<Record<string, Course[]>>((acc, course) => {
        const { semester } = course;
        if (!acc[semester]) {
            acc[semester] = [];
        }
        acc[semester].push(course);
        return acc;
    }, {});

    const semesters = Object.keys(coursesBySemester).sort((a, b) => b.localeCompare(a));

    if (semesters.length === 0) {
        return (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
                <p>You are not enrolled in any courses.</p>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {semesters.map(semester => (
                <div key={semester}>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 border-b pb-2 border-gray-200 dark:border-gray-700">{semester}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {coursesBySemester[semester].map(course => (
                            <CourseCard key={`${semester}-${course.id}`} course={course} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export const CoursesPage: React.FC<{ user: User }> = ({ user }) => {
    if (user.role === UserRole.Student) {
        return <StudentCoursesView user={user} />;
    }

    // Default view for Admin, Teacher, etc.
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {COURSES.map(course => (
                    <CourseCard key={course.id} course={course} />
                ))}
            </div>
        </div>
    );
};