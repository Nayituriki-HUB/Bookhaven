import React, { useState } from 'react';
import type { Book } from '../types';
import { useAppContext } from '../hooks/useAppContext';

interface PaymentModalProps {
    book: Book;
    onClose: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ book, onClose }) => {
    const { currentUser, purchaseBook, addNotification } = useAppContext();
    const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'card'>('wallet');
    const [isLoading, setIsLoading] = useState(false);
    const [cardInfo, setCardInfo] = useState({ number: '', name: '', expiry: '', cvc: '' });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCardInfo(prev => ({ ...prev, [name]: value }));
    };

    const handlePayment = () => {
        setIsLoading(true);

        const process = (method: 'wallet' | 'card') => {
            setTimeout(() => {
                purchaseBook(book.id, method);
                setIsLoading(false);
                onClose();
            }, 1500);
        };

        if (paymentMethod === 'wallet') {
            if (currentUser.wallet < book.price) {
                addNotification('Insufficient wallet funds.', 'error');
                setIsLoading(false);
                return;
            }
            process('wallet');
        } else {
            const { number, name, expiry, cvc } = cardInfo;
            if (!number || !name || !expiry || !cvc) {
                addNotification('Please fill all card details.', 'error');
                setIsLoading(false);
                return;
            }
            // Basic validation simulation
            if (number.length < 16 || expiry.length < 5 || cvc.length < 3) {
                 addNotification('Please enter valid card details.', 'error');
                 setIsLoading(false);
                 return;
            }
            process('card');
        }
    };

    const inputClass = "w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition";

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl p-8 w-full max-w-md transform transition-all" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Complete Purchase</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">&times;</button>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg mb-6 flex items-center">
                    <img src={book.coverUrl} alt={book.title} className="w-16 h-24 object-cover rounded-md mr-4" />
                    <div>
                        <h3 className="font-bold">{book.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">by {book.author}</p>
                        <p className="text-lg font-semibold text-blue-600 dark:text-blue-400 mt-1">${book.price.toFixed(2)}</p>
                    </div>
                </div>

                <div className="mb-6">
                    <h3 className="font-semibold mb-3">Select Payment Method</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <button onClick={() => setPaymentMethod('wallet')} className={`p-4 rounded-lg border-2 transition-colors text-left ${paymentMethod === 'wallet' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-300 dark:border-gray-600'}`}>
                            <p className="font-bold">Wallet</p>
                            <p className="text-sm">Balance: ${currentUser.wallet.toFixed(2)}</p>
                        </button>
                        <button onClick={() => setPaymentMethod('card')} className={`p-4 rounded-lg border-2 transition-colors text-left ${paymentMethod === 'card' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-300 dark:border-gray-600'}`}>
                            <p className="font-bold">Credit Card</p>
                            <p className="text-sm">Visa, Mastercard, etc.</p>
                        </button>
                    </div>
                </div>

                {paymentMethod === 'card' && (
                    <div className="space-y-4 mb-6">
                        <input type="text" name="name" placeholder="Name on Card" className={inputClass} value={cardInfo.name} onChange={handleInputChange} />
                        <input type="text" name="number" placeholder="Card Number" className={inputClass} maxLength={16} value={cardInfo.number} onChange={handleInputChange} />
                        <div className="flex gap-4">
                            <input type="text" name="expiry" placeholder="MM/YY" className={inputClass} maxLength={5} value={cardInfo.expiry} onChange={handleInputChange} />
                            <input type="text" name="cvc" placeholder="CVC" className={inputClass} maxLength={3} value={cardInfo.cvc} onChange={handleInputChange} />
                        </div>
                    </div>
                )}
                
                <button 
                    onClick={handlePayment} 
                    disabled={isLoading}
                    className="w-full px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex justify-center items-center"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing...
                        </>
                    ) : (
                        `Pay $${book.price.toFixed(2)}`
                    )}
                </button>
            </div>
        </div>
    );
};

export default PaymentModal;