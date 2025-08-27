
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';

const AdminDashboard: React.FC = () => {
    const { books, users } = useAppContext();
    
    const tableHeaderClass = "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300";
    const tableCellClass = "px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200";
    const tableRowClass = "bg-white dark:bg-gray-800";
    const tableRowAltClass = "bg-gray-50 dark:bg-gray-700";

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Admin Dashboard</h1>

            {/* Books Table */}
            <div className="mb-12">
                <h2 className="text-2xl font-semibold mb-4">Books Management ({books.length})</h2>
                <div className="shadow overflow-hidden border-b border-gray-200 dark:border-gray-700 sm:rounded-lg">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th scope="col" className={tableHeaderClass}>ID</th>
                                <th scope="col" className={tableHeaderClass}>Title</th>
                                <th scope="col" className={tableHeaderClass}>Author</th>
                                <th scope="col" className={tableHeaderClass}>Genre</th>
                                <th scope="col" className={tableHeaderClass}>Price</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                            {books.map((book, index) => (
                                <tr key={book.id} className={index % 2 === 0 ? tableRowClass : tableRowAltClass}>
                                    <td className={tableCellClass}>{book.id}</td>
                                    <td className={tableCellClass}>{book.title}</td>
                                    <td className={tableCellClass}>{book.author}</td>
                                    <td className={tableCellClass}>{book.genre}</td>
                                    <td className={tableCellClass}>${book.price.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Users Table */}
            <div>
                <h2 className="text-2xl font-semibold mb-4">User Management ({users.length})</h2>
                 <div className="shadow overflow-hidden border-b border-gray-200 dark:border-gray-700 sm:rounded-lg">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th scope="col" className={tableHeaderClass}>ID</th>
                                <th scope="col" className={tableHeaderClass}>Name</th>
                                <th scope="col" className={tableHeaderClass}>Role</th>
                                <th scope="col" className={tableHeaderClass}>Wallet Balance</th>
                                <th scope="col" className={tableHeaderClass}>Books Purchased</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                            {users.map((user, index) => (
                                <tr key={user.id} className={index % 2 === 0 ? tableRowClass : tableRowAltClass}>
                                    <td className={tableCellClass}>{user.id}</td>
                                    <td className={tableCellClass}>{user.name}</td>
                                    <td className={tableCellClass}>
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.isWriter ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'}`}>
                                            {user.isWriter ? 'Writer' : 'Reader'}
                                        </span>
                                    </td>
                                    <td className={tableCellClass}>${user.wallet.toFixed(2)}</td>
                                    <td className={tableCellClass}>{user.purchasedBookIds.length}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
