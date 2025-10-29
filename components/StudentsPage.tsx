import React, { useState } from 'react';
import { STUDENTS } from '../constants';

export const StudentsPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredStudents = STUDENTS.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.major.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4">
                 <h2 className="text-xl font-semibold text-gray-900 dark:text-white">All Students</h2>
                 <input
                    type="text"
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="p-2 border rounded-lg bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:ring-primary-500 focus:border-primary-500"
                />
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">Name</th>
                            <th scope="col" className="px-6 py-3">Student ID</th>
                            <th scope="col" className="px-6 py-3">Major</th>
                            <th scope="col" className="px-6 py-3">Enrollment Date</th>
                            <th scope="col" className="px-6 py-3">Contact</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.map(student => (
                            <tr key={student.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                <th scope="row" className="flex items-center px-6 py-4 text-gray-900 whitespace-nowrap dark:text-white">
                                    <img className="w-10 h-10 rounded-full" src={student.avatar} alt={`${student.name} avatar`} />
                                    <div className="pl-3">
                                        <div className="text-base font-semibold">{student.name}</div>
                                        <div className="font-normal text-gray-500">{student.contact.email}</div>
                                    </div>
                                </th>
                                <td className="px-6 py-4">{student.id}</td>
                                <td className="px-6 py-4">{student.major}</td>
                                <td className="px-6 py-4">{student.enrollmentDate}</td>
                                <td className="px-6 py-4">{student.contact.phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
