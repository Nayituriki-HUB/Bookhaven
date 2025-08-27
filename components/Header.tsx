import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';

const Header: React.FC = () => {
    const { currentUser } = useAppContext();

    const linkClasses = "px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white transition-colors";
    const activeLinkClasses = "bg-gray-900 text-white";

    return (
        <header className="bg-gray-800 shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <Link to="/" className="text-white text-2xl font-bold flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18M5 18h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                            BookHaven
                        </Link>
                    </div>
                    <nav className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <NavLink to="/" className={({isActive}) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`} end>Marketplace</NavLink>
                            <NavLink to="/wishlist" className={({isActive}) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}>Wishlist</NavLink>
                            {currentUser?.isWriter && (
                                <NavLink to="/my-books" className={({isActive}) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}>My Books</NavLink>
                            )}
                            <NavLink to="/upload" className={({isActive}) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}>Publish Book</NavLink>
                            <NavLink to="/admin" className={({isActive}) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}>Admin</NavLink>
                        </div>
                    </nav>
                    <div className="flex items-center">
                        {currentUser && (
                            <div className="text-white flex items-center bg-gray-700 px-4 py-2 rounded-full">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M8.433 7.418c.158-.103.346-.196.567-.267v1.698a2.5 2.5 0 00-1.134 0v-1.43zM1.166 11.84c.158.103.346.196.567.267v-1.698a2.5 2.5 0 00-1.134 0v1.43zM12 2a1 1 0 011 1v1h1a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1h1V3a1 1 0 011-1h6zM4 9v10h12V9H4zm12-4H4v1h12V5z" />
                                </svg>
                                <span>${currentUser.wallet.toFixed(2)}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;