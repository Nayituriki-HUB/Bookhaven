
import React from 'react';
import { Genre } from '../types';

interface SearchBarProps {
    onSearchChange: (query: string) => void;
    onGenreChange: (genre: Genre | 'all') => void;
    currentGenre: Genre | 'all';
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearchChange, onGenreChange, currentGenre }) => {
    return (
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md mb-8 flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-grow w-full md:w-auto">
                <input
                    type="text"
                    placeholder="Search by title or author..."
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border dark:border-gray-600 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </div>
            <div className="flex-shrink-0">
                <select
                    value={currentGenre}
                    onChange={(e) => onGenreChange(e.target.value as Genre | 'all')}
                    className="w-full md:w-auto px-4 py-2 border dark:border-gray-600 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="all">All Genres</option>
                    {Object.values(Genre).map(g => (
                        <option key={g} value={g}>{g}</option>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default SearchBar;
