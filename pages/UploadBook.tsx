import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { Genre, UploadTier } from '../types';
import { UPLOAD_TIERS } from '../constants';

const UploadBook: React.FC = () => {
    const { addBook, addNotification, currentUser } = useAppContext();
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState(currentUser.name);
    const [genre, setGenre] = useState<Genre>(Genre.Leadership);
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState<number>(10);
    const [coverImage, setCoverImage] = useState<string | null>(null);
    const [selectedTier, setSelectedTier] = useState<UploadTier>(UPLOAD_TIERS[0]);
    const [step, setStep] = useState(1);

    const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                setCoverImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            setCoverImage(null);
        }
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!coverImage) {
            addNotification('Please upload a cover image.', 'error');
            return;
        }
        setStep(2);
    };

    const handlePayment = () => {
        if (!coverImage) {
            addNotification('Cover image is missing. Please go back and upload one.', 'error');
            return;
        }
        // Simulate payment success
        addBook({
            authorId: currentUser.id,
            title,
            author,
            coverUrl: coverImage,
            price,
            genre,
            description,
            isFeatured: selectedTier.name === 'Premium',
        });
        addNotification(`Successfully published "${title}" with the ${selectedTier.name} plan!`, 'success');
        navigate('/');
    };
    
    const inputClass = "w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition";
    const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

    return (
        <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
            <h1 className="text-3xl font-bold text-center mb-2 text-gray-900 dark:text-white">Publish Your Book</h1>
            <p className="text-center text-gray-500 dark:text-gray-400 mb-8">Share your knowledge with the world.</p>
            
            {step === 1 && (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="title" className={labelClass}>Book Title</label>
                        <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} required />
                    </div>
                    <div>
                        <label htmlFor="author" className={labelClass}>Author Name</label>
                        <input id="author" type="text" value={author} onChange={(e) => setAuthor(e.target.value)} className={inputClass} required />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                             <label htmlFor="genre" className={labelClass}>Genre</label>
                             <select id="genre" value={genre} onChange={(e) => setGenre(e.target.value as Genre)} className={inputClass}>
                                {Object.values(Genre).map(g => <option key={g} value={g}>{g}</option>)}
                            </select>
                        </div>
                         <div>
                            <label htmlFor="price" className={labelClass}>Price ($)</label>
                            <input id="price" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className={inputClass} min="0" step="0.01" required />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="description" className={labelClass}>Description</label>
                        <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className={inputClass} rows={4} required></textarea>
                    </div>
                    <div>
                        <label htmlFor="coverImage" className={labelClass}>Cover Image</label>
                        <input
                            id="coverImage"
                            type="file"
                            accept="image/*"
                            onChange={handleCoverImageChange}
                            className="w-full text-sm text-gray-500 dark:text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-gray-700 dark:file:text-gray-100 dark:hover:file:bg-gray-600 cursor-pointer"
                            required
                        />
                    </div>
                    {coverImage && (
                        <div>
                            <p className={labelClass}>Image Preview:</p>
                            <img src={coverImage} alt="Cover preview" className="w-32 h-48 object-cover rounded-md shadow-md border dark:border-gray-600" />
                        </div>
                    )}
                    <div className="flex items-center justify-end pt-4">
                        <button type="submit" className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
                            Next: Choose Plan
                        </button>
                    </div>
                </form>
            )}

            {step === 2 && (
                <div>
                    <h2 className="text-2xl font-bold text-center mb-6">Choose Your Publishing Plan</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-center">
                        {UPLOAD_TIERS.map(tier => (
                            <div key={tier.name} onClick={() => setSelectedTier(tier)} className={`p-6 border-2 rounded-lg cursor-pointer transition ${selectedTier.name === tier.name ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-300 dark:border-gray-600 hover:border-blue-400'}`}>
                                <h3 className="text-xl font-bold">{tier.name}</h3>
                                <p className="text-3xl font-extrabold my-4">${tier.price}</p>
                                <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{tier.description}</p>
                                <ul className="text-left space-y-2 text-sm">
                                    {tier.features.map(feature => <li key={feature} className="flex items-start"><span className="text-green-500 mr-2">&#10003;</span>{feature}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                     <div className="flex justify-between items-center mt-8 border-t dark:border-gray-600 pt-6">
                         <button onClick={() => setStep(1)} className="px-6 py-2 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition">Back</button>
                        <button onClick={handlePayment} className="px-8 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition">
                            Pay ${selectedTier.price} & Publish
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UploadBook;