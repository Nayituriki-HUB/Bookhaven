import React, { useMemo } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import BookCard from '../components/BookCard';
import { Link } from 'react-router-dom';

const Wishlist: React.FC = () => {
    const { books, currentUser } = useAppContext();

    const wishlistedBooks = useMemo(() => {
        if (!currentUser) return [];
        return books.filter(book => currentUser.wishlistBookIds.includes(book.id));
    }, [books, currentUser]);

    return (
        <div>
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">My Wishlist</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">Books you're interested in reading.</p>

            {wishlistedBooks.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {wishlistedBooks.map(book => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <svg className="mx-auto h-12 w-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <h3 className="mt-2 text-xl font-medium text-gray-900 dark:text-white">Your wishlist is empty</h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Browse the <Link to="/" className="text-blue-500 hover:underline">Marketplace</Link> to find books you'll love.
                    </p>
                </div>
            )}
        </div>
    );
};

export default Wishlist;