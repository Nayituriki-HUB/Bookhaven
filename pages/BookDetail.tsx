import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import PaymentModal from '../components/PaymentModal';

const BookDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { books, currentUser, addToWishlist, removeFromWishlist } = useAppContext();
    const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
    
    const book = books.find(b => b.id === Number(id));

    if (!book) {
        return <div className="text-center text-xl">Book not found.</div>;
    }

    const hasPurchased = currentUser?.purchasedBookIds.includes(book.id);
    const isInWishlist = currentUser?.wishlistBookIds.includes(book.id);

    return (
        <>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-1/3 flex-shrink-0">
                        <img src={book.coverUrl} alt={book.title} className="w-full rounded-lg shadow-md" />
                    </div>
                    <div className="md:w-2/3">
                        <span className="text-sm bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 font-semibold px-3 py-1 rounded-full">{book.genre}</span>
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mt-3">{book.title}</h1>
                        <p className="text-xl text-gray-500 dark:text-gray-400 mt-1">by {book.author}</p>
                        <p className="text-gray-700 dark:text-gray-300 mt-6 text-base leading-relaxed">{book.description}</p>
                        
                        <div className="mt-8 flex items-center justify-between bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                            <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">${book.price.toFixed(2)}</span>
                            <div className="flex items-center gap-4">
                                {!hasPurchased && (
                                    <button
                                        onClick={() => isInWishlist ? removeFromWishlist(book.id) : addToWishlist(book.id)}
                                        className="p-3 bg-gray-200 dark:bg-gray-600 rounded-full hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                                        aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                                    >
                                        {isInWishlist ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                                            </svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                            </svg>
                                        )}
                                    </button>
                                )}
                                {hasPurchased ? (
                                    <button disabled className="px-8 py-3 bg-green-500 text-white font-bold rounded-lg cursor-not-allowed flex items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        Owned
                                    </button>
                                ) : (
                                    <button 
                                        onClick={() => setPaymentModalOpen(true)}
                                        className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors duration-300"
                                    >
                                        Buy Now
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {isPaymentModalOpen && book && (
                <PaymentModal
                    book={book}
                    onClose={() => setPaymentModalOpen(false)}
                />
            )}
        </>
    );
};

export default BookDetail;