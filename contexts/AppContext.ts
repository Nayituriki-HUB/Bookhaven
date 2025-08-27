import { createContext } from 'react';
import type { Book, User } from '../types';

export interface AppContextType {
    books: Book[];
    users: User[];
    currentUser: User;
    addBook: (newBook: Omit<Book, 'id'>) => void;
    purchaseBook: (bookId: number, paymentMethod?: 'wallet' | 'card') => void;
    promoteBook: (bookId: number) => void;
    addToWishlist: (bookId: number) => void;
    removeFromWishlist: (bookId: number) => void;
    addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

export const AppContext = createContext<AppContextType | null>(null);