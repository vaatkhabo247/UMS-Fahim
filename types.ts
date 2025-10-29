export enum UserRole {
  Admin = 'Admin',
  Teacher = 'Teacher',
  Student = 'Student',
  Staff = 'Staff',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Student {
  id: string;
  name: string;
  major: string;
  avatar: string;
  enrollmentDate: string;
  contact: {
    email: string;
    phone: string;
  };
}

export interface Course {
  id: string;
  title: string;
  code: string;
  teacher: string;
  credits: number;
  department: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  dueDate: string;
}

export interface Grade {
  studentId: string;
  courseId:string;
  grade: number;
}

export interface Enrollment {
  studentId: string;
  courseId: string;
  semester: string;
}

export enum FeeStatus {
    Paid = 'Paid',
    Due = 'Due',
    Overdue = 'Overdue',
}

export interface Fee {
    id: string;
    studentId: string;
    description: string;
    amount: number;
    dueDate: string;
    status: FeeStatus;
}