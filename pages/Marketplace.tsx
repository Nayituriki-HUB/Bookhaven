
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import { Genre } from '../types';

const Marketplace: React.FC = () => {
    const { books } = useAppContext();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedGenre, setSelectedGenre] = useState<Genre | 'all'>('all');

    const featuredBooks = useMemo(() => books.filter(b => b.isFeatured), [books]);
    
    const filteredBooks = useMemo(() => {
        return books
            .filter(book => !book.isFeatured)
            .filter(book => {
                const query = searchQuery.toLowerCase();
                return book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query);
            })
            .filter(book => {
                return selectedGenre === 'all' || book.genre === selectedGenre;
            });
    }, [books, searchQuery, selectedGenre]);

    return (
        <div>
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">Book Marketplace</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">Discover your next great read.</p>
            
            <SearchBar 
                onSearchChange={setSearchQuery} 
                onGenreChange={setSelectedGenre}
                currentGenre={selectedGenre}
            />
            
            {featuredBooks.length > 0 && (
                <section className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 border-b-2 border-blue-500 pb-2 mb-6">Featured Books</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {featuredBooks.map(book => (
                            <BookCard key={book.id} book={book} />
                        ))}
                    </div>
                </section>
            )}

            <section>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 border-b-2 border-blue-500 pb-2 mb-6">All Books</h2>
                 {filteredBooks.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {filteredBooks.map(book => (
                            <BookCard key={book.id} book={book} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <p className="text-xl text-gray-500">No books match your criteria.</p>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Marketplace;
