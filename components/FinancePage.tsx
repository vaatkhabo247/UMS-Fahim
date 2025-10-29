import React from 'react';
import { FEES, STUDENTS } from '../constants';
import { FeeStatus } from '../types';

const getStatusChip = (status: FeeStatus) => {
    switch(status) {
        case FeeStatus.Paid:
            return <span className="bg-green-100 text-green-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full dark:bg-green-900 dark:text-green-300">Paid</span>;
        case FeeStatus.Due:
            return <span className="bg-yellow-100 text-yellow-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full dark:bg-yellow-900 dark:text-yellow-300">Due</span>;
        case FeeStatus.Overdue:
            return <span className="bg-red-100 text-red-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full dark:bg-red-900 dark:text-red-300">Overdue</span>;
    }
}

export const FinancePage: React.FC = () => {
    const totalCollected = FEES.filter(f => f.status === FeeStatus.Paid).reduce((sum, f) => sum + f.amount, 0);
    const totalDue = FEES.filter(f => f.status !== FeeStatus.Paid).reduce((sum, f) => sum + f.amount, 0);

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h3 className="text-gray-500 dark:text-gray-400">Total Collected</h3>
                    <p className="text-3xl font-bold text-green-500">${totalCollected.toLocaleString()}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h3 className="text-gray-500 dark:text-gray-400">Total Outstanding</h3>
                    <p className="text-3xl font-bold text-red-500">${totalDue.toLocaleString()}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                     <h3 className="text-gray-500 dark:text-gray-400">Total Transactions</h3>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{FEES.length}</p>
                </div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Fee Status</h2>
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">Student</th>
                                <th scope="col" className="px-6 py-3">Description</th>
                                <th scope="col" className="px-6 py-3">Amount</th>
                                <th scope="col" className="px-6 py-3">Due Date</th>
                                <th scope="col" className="px-6 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {FEES.map(fee => {
                                const student = STUDENTS.find(s => s.id === fee.studentId);
                                return (
                                <tr key={fee.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{student?.name}</td>
                                    <td className="px-6 py-4">{fee.description}</td>
                                    <td className="px-6 py-4">${fee.amount.toLocaleString()}</td>
                                    <td className="px-6 py-4">{fee.dueDate}</td>
                                    <td className="px-6 py-4">{getStatusChip(fee.status)}</td>
                                </tr>
                            )})}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
