import React, { useMemo } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Book } from '../types';
import { PROMOTION_COST } from '../constants';

interface MyBookCardProps {
    book: Book;
    onPromote: (bookId: number) => void;
}

const MyBookCard: React.FC<MyBookCardProps> = ({ book, onPromote }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <div className="flex">
                <img className="w-1/3 h-auto object-cover" src={book.coverUrl} alt={`Cover for ${book.title}`} />
                <div className="p-4 flex flex-col justify-between w-2/3">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">{book.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{book.genre}</p>
                    </div>
                    <div className="mt-4">
                        {book.isFeatured ? (
                             <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                                <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                                Featured
                            </span>
                        ) : (
                            <button 
                                onClick={() => onPromote(book.id)}
                                className="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
                            >
                                Promote for ${PROMOTION_COST.toFixed(2)}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};


const MyBooks: React.FC = () => {
    const { books, currentUser, promoteBook } = useAppContext();

    const myBooks = useMemo(() => {
        return books.filter(book => book.authorId === currentUser.id);
    }, [books, currentUser]);

    if (!currentUser?.isWriter) {
        return (
            <div className="text-center">
                <h1 className="text-2xl font-bold">Access Denied</h1>
                <p>You must be a writer to view this page.</p>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">My Published Books</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">Manage and promote your publications.</p>

            {myBooks.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {myBooks.map(book => (
                        <MyBookCard key={book.id} book={book} onPromote={promoteBook} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    </svg>
                    <h3 className="mt-2 text-xl font-medium text-gray-900 dark:text-white">No books published</h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Get started by publishing your first book.</p>
                </div>
            )}
        </div>
    );
};

export default MyBooks;