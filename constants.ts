import type { Student, Course, Assignment, Grade, Fee, User, Enrollment } from './types';
import { FeeStatus, UserRole } from './types';

export const STUDENTS: Student[] = [
  { id: 'S001', name: 'Alice Johnson', major: 'Computer Science', avatar: 'https://i.pravatar.cc/150?u=S001', enrollmentDate: '2023-09-01', contact: { email: 'alice@university.edu', phone: '123-456-7890' } },
  { id: 'S002', name: 'Bob Williams', major: 'Mechanical Engineering', avatar: 'https://i.pravatar.cc/150?u=S002', enrollmentDate: '2023-09-01', contact: { email: 'bob@university.edu', phone: '123-456-7891' } },
  { id: 'S003', name: 'Charlie Brown', major: 'Physics', avatar: 'https://i.pravatar.cc/150?u=S003', enrollmentDate: '2022-09-01', contact: { email: 'charlie@university.edu', phone: '123-456-7892' } },
  { id: 'S004', name: 'Diana Miller', major: 'Computer Science', avatar: 'https://i.pravatar.cc/150?u=S004', enrollmentDate: '2023-09-01', contact: { email: 'diana@university.edu', phone: '123-456-7893' } },
  { id: 'S005', name: 'Eve Davis', major: 'Biology', avatar: 'https://i.pravatar.cc/150?u=S005', enrollmentDate: '2021-09-01', contact: { email: 'eve@university.edu', phone: '123-456-7894' } },
  { id: 'S006', name: 'Frank White', major: 'Physics', avatar: 'https://i.pravatar.cc/150?u=S006', enrollmentDate: '2022-09-01', contact: { email: 'frank@university.edu', phone: '123-456-7895' } },
];

export const COURSES: Course[] = [
  { id: 'C101', title: 'Introduction to Programming', code: 'CS101', teacher: 'Dr. Smith', credits: 3, department: 'Computer Science' },
  { id: 'C102', title: 'Calculus I', code: 'MATH101', teacher: 'Dr. Jones', credits: 4, department: 'Mathematics' },
  { id: 'C103', title: 'Classical Mechanics', code: 'PHY101', teacher: 'Dr. Rodriguez', credits: 4, department: 'Physics' },
  { id: 'C104', title: 'Organic Chemistry', code: 'CHEM101', teacher: 'Dr. Lee', credits: 3, department: 'Chemistry' },
];

export const ENROLLMENTS: Enrollment[] = [
    { studentId: 'S001', courseId: 'C101', semester: 'Fall 2023' },
    { studentId: 'S001', courseId: 'C102', semester: 'Fall 2023' },
    { studentId: 'S002', courseId: 'C103', semester: 'Fall 2023' },
    { studentId: 'S003', courseId: 'C103', semester: 'Fall 2023' },
    { studentId: 'S004', courseId: 'C101', semester: 'Fall 2023' },
    { studentId: 'S001', courseId: 'C103', semester: 'Spring 2024' },
    { studentId: 'S001', courseId: 'C104', semester: 'Spring 2024' },
];

export const ASSIGNMENTS: Assignment[] = [
    { id: 'A01', courseId: 'C101', title: 'Algorithm Design', dueDate: '2024-10-25' },
    { id: 'A02', courseId: 'C102', title: 'Derivative Problems', dueDate: '2024-10-28' },
    { id: 'A03', courseId: 'C103', title: 'Newtonian Motion Lab', dueDate: '2024-11-02' },
];

export const GRADES: Grade[] = [
    { studentId: 'S001', courseId: 'C101', grade: 92 },
    { studentId: 'S001', courseId: 'C102', grade: 88 },
    { studentId: 'S002', courseId: 'C103', grade: 76 },
    { studentId: 'S003', courseId: 'C103', grade: 95 },
    { studentId: 'S004', courseId: 'C101', grade: 85 },
];

export const ENROLLMENT_DATA = [
    { name: 'Computer Science', value: 2 },
    { name: 'Mechanical Engineering', value: 1 },
    { name: 'Physics', value: 2 },
    { name: 'Biology', value: 1 },
];

export const FEES: Fee[] = [
    { id: 'F001', studentId: 'S001', description: 'Fall 2024 Tuition', amount: 5000, dueDate: '2024-09-15', status: FeeStatus.Paid },
    { id: 'F002', studentId: 'S002', description: 'Fall 2024 Tuition', amount: 5500, dueDate: '2024-09-15', status: FeeStatus.Paid },
    { id: 'F003', studentId: 'S003', description: 'Fall 2024 Tuition', amount: 5200, dueDate: '2024-09-15', status: FeeStatus.Due },
    { id: 'F004', studentId: 'S004', description: 'Fall 2024 Tuition', amount: 5000, dueDate: '2024-09-15', status: FeeStatus.Paid },
    { id: 'F005', studentId: 'S005', description: 'Fall 2024 Tuition', amount: 4800, dueDate: '2024-09-15', status: FeeStatus.Overdue },
    { id: 'F006', studentId: 'S006', description: 'Fall 2024 Tuition', amount: 5200, dueDate: '2024-09-15', status: FeeStatus.Due },
];

export const USERS: User[] = [
  { id: 'S001', name: 'Alice Johnson', email: 'alice@university.edu', role: UserRole.Student },
  { id: 'T01', name: 'Dr. Smith', email: 'smith@university.edu', role: UserRole.Teacher },
  { id: 'A01', name: 'Admin User', email: 'admin@university.edu', role: UserRole.Admin },
  { id: 'STF01', name: 'Staff Member', email: 'staff@university.edu', role: UserRole.Staff },
];

// In a real app, passwords would be hashed and stored securely in a database.
export const USER_PASSWORDS: Record<string, string> = {
    'alice@university.edu': 'studentpass',
    'smith@university.edu': 'teacherpass',
    'admin@university.edu': 'adminpass',
    'staff@university.edu': 'staffpass',
};