import React from 'react';
import { Link } from 'react-router-dom';
import type { Book } from '../types';
import { useAppContext } from '../hooks/useAppContext';

interface BookCardProps {
    book: Book;
}

const WishlistButton: React.FC<{ book: Book }> = ({ book }) => {
    const { currentUser, addToWishlist, removeFromWishlist } = useAppContext();

    if (!currentUser || currentUser.purchasedBookIds.includes(book.id)) {
        return null; // Don't show button if not logged in or book is purchased
    }
    
    const isInWishlist = currentUser.wishlistBookIds.includes(book.id);

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigating when clicking the button
        e.stopPropagation();
        if (isInWishlist) {
            removeFromWishlist(book.id);
        } else {
            addToWishlist(book.id);
        }
    };

    return (
        <button
            onClick={handleClick}
            aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            className="absolute top-2 left-2 z-20 p-2 rounded-full bg-black bg-opacity-30 hover:bg-opacity-50 text-white transition-all duration-200"
        >
            {isInWishlist ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            )}
        </button>
    );
};

const BookCard: React.FC<BookCardProps> = ({ book }) => {
    const cardContent = (
        <Link to={`/book/${book.id}`} className="block group">
            <div className="relative">
                <WishlistButton book={book} />
                <img className="w-full h-64 object-cover" src={book.coverUrl} alt={`Cover for ${book.title}`} />
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-40 transition-opacity duration-300"></div>
                {book.isFeatured && (
                    <div className="absolute top-2 right-2 flex items-center bg-black bg-opacity-50 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm z-10">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-yellow-300" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        FEATURED
                    </div>
                )}
            </div>
            <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate">{book.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">by {book.author}</p>
                <div className="flex justify-between items-center mt-4">
                    <span className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 font-semibold px-2.5 py-0.5 rounded-full">{book.genre}</span>
                    <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">${book.price.toFixed(2)}</p>
                </div>
            </div>
        </Link>
    );

    if (book.isFeatured) {
        return (
            <div className="p-0.5 rounded-xl bg-gradient-to-tr from-yellow-300 via-pink-500 to-purple-600 shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
                <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden h-full">
                    {cardContent}
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300 ease-in-out">
            {cardContent}
        </div>
    );
};

export default BookCard;