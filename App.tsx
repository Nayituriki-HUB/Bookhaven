import React, { useState, useCallback } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppContext, AppContextType } from './contexts/AppContext';
import type { Book, User, Notification } from './types';
import { INITIAL_BOOKS, INITIAL_USERS, PROMOTION_COST } from './constants';
import Header from './components/Header';
import Footer from './components/Footer';
import Marketplace from './pages/Marketplace';
import UploadBook from './pages/UploadBook';
import AdminDashboard from './pages/AdminDashboard';
import BookDetail from './pages/BookDetail';
import MyBooks from './pages/MyBooks';
import Wishlist from './pages/Wishlist';
import NotificationCenter from './components/NotificationCenter';

const App: React.FC = () => {
    const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
    const [users, setUsers] = useState<User[]>(INITIAL_USERS);
    const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[0]); // Changed to reader for dev
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const addNotification = useCallback((message: string, type: 'success' | 'error' | 'info') => {
        const newNotification: Notification = {
            id: Date.now(),
            message,
            type,
        };
        setNotifications(prev => [...prev, newNotification]);
    }, []);

    const removeNotification = useCallback((id: number) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, []);

    const addBook = (newBook: Omit<Book, 'id'>) => {
        setBooks(prevBooks => [...prevBooks, { ...newBook, id: prevBooks.length + 1 }]);
    };

    const purchaseBook = (bookId: number, paymentMethod: 'wallet' | 'card' = 'wallet') => {
        const book = books.find(b => b.id === bookId);
        if (!book) {
            addNotification('Book not found.', 'error');
            return;
        }

        if (currentUser.purchasedBookIds.includes(bookId)) {
            addNotification('You already own this book.', 'info');
            return;
        }

        const handlePurchaseSuccess = () => {
             setCurrentUser(prev => ({
                ...prev,
                purchasedBookIds: [...prev.purchasedBookIds, bookId],
                wishlistBookIds: prev.wishlistBookIds.filter(id => id !== bookId),
            }));
        };

        if (paymentMethod === 'wallet') {
            if (currentUser.wallet >= book.price) {
                setCurrentUser(prev => ({
                    ...prev,
                    wallet: prev.wallet - book.price,
                }));
                handlePurchaseSuccess();
                addNotification(`Successfully purchased "${book.title}"!`, 'success');
            } else {
                addNotification('Insufficient funds.', 'error');
            }
        } else { // Credit card payment
            handlePurchaseSuccess();
            addNotification(`Successfully purchased "${book.title}" with your credit card!`, 'success');
        }
    };
    
    const promoteBook = (bookId: number) => {
        const book = books.find(b => b.id === bookId);
        if (!book) {
            addNotification('Book not found.', 'error');
            return;
        }
        if (book.isFeatured) {
            addNotification('This book is already featured.', 'info');
            return;
        }
        if (currentUser.wallet < PROMOTION_COST) {
            addNotification(`Insufficient funds. Promotion costs $${PROMOTION_COST.toFixed(2)}.`, 'error');
            return;
        }

        setCurrentUser(prev => ({ ...prev, wallet: prev.wallet - PROMOTION_COST }));
        setBooks(prevBooks => prevBooks.map(b => b.id === bookId ? { ...b, isFeatured: true } : b));
        addNotification(`Successfully promoted "${book.title}"!`, 'success');
    };

    const addToWishlist = (bookId: number) => {
        const book = books.find(b => b.id === bookId);
        if (!book) {
            addNotification('Book not found.', 'error');
            return;
        }
    
        if (currentUser.purchasedBookIds.includes(bookId)) {
            addNotification('You already own this book.', 'info');
            return;
        }
        
        if (currentUser.wishlistBookIds.includes(bookId)) {
            addNotification('This book is already in your wishlist.', 'info');
            return;
        }
    
        setCurrentUser(prev => ({
            ...prev,
            wishlistBookIds: [...prev.wishlistBookIds, bookId],
        }));
        addNotification(`"${book.title}" added to your wishlist!`, 'success');
    };
    
    const removeFromWishlist = (bookId: number) => {
        const book = books.find(b => b.id === bookId);
        if (!book) {
            addNotification('Book not found.', 'error');
            return;
        }
    
        setCurrentUser(prev => ({
            ...prev,
            wishlistBookIds: prev.wishlistBookIds.filter(id => id !== bookId),
        }));
        addNotification(`"${book.title}" removed from your wishlist.`, 'success');
    };

    const appContextValue: AppContextType = {
        books,
        users,
        currentUser,
        addBook,
        purchaseBook,
        promoteBook,
        addToWishlist,
        removeFromWishlist,
        addNotification,
    };

    return (
        <AppContext.Provider value={appContextValue}>
            <HashRouter>
                <div className="flex flex-col min-h-screen font-sans text-gray-800 dark:text-gray-200">
                    <Header />
                    <main className="flex-grow container mx-auto px-4 py-8">
                        <Routes>
                            <Route path="/" element={<Marketplace />} />
                            <Route path="/upload" element={<UploadBook />} />
                            <Route path="/admin" element={<AdminDashboard />} />
                            <Route path="/book/:id" element={<BookDetail />} />
                            <Route path="/my-books" element={<MyBooks />} />
                            <Route path="/wishlist" element={<Wishlist />} />
                        </Routes>
                    </main>
                    <Footer />
                    <NotificationCenter notifications={notifications} removeNotification={removeNotification} />
                </div>
            </HashRouter>
        </AppContext.Provider>
    );
};

export default App;