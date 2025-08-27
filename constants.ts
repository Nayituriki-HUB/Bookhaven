import type { Book, User, UploadTier } from './types';
import { Genre } from './types';

export const PROMOTION_COST = 20;

export const INITIAL_BOOKS: Book[] = [
    {
        id: 1,
        authorId: 2,
        title: 'The Innovative Leader',
        author: 'Jane Doe',
        coverUrl: 'https://picsum.photos/id/101/400/600',
        price: 50,
        genre: Genre.Leadership,
        description: 'A deep dive into the mindset of today\'s most innovative leaders. Learn how to foster creativity and drive change in your organization.',
        isFeatured: true,
    },
    {
        id: 2,
        authorId: 3,
        title: 'Digital Horizons',
        author: 'John Smith',
        coverUrl: 'https://picsum.photos/id/122/400/600',
        price: 36,
        genre: Genre.Technology,
        description: 'Exploring the future of technology and its impact on society, business, and our daily lives.',
    },
    {
        id: 3,
        authorId: 4,
        title: 'Mindful Productivity',
        author: 'Emily White',
        coverUrl: 'https://picsum.photos/id/211/400/600',
        price: 44,
        genre: Genre.SelfHelp,
        description: 'Achieve more without the stress. This book provides practical techniques for a balanced and productive life.',
        isFeatured: true,
    },
    {
        id: 4,
        authorId: 5,
        title: 'Startup Blueprint',
        author: 'Michael Brown',
        coverUrl: 'https://picsum.photos/id/345/400/600',
        price: 60,
        genre: Genre.Business,
        description: 'The ultimate guide to building a successful business from the ground up, covering everything from idea to exit.',
    },
    {
        id: 5,
        authorId: 6,
        title: 'The Last Cybership',
        author: 'Chris Green',
        coverUrl: 'https://picsum.photos/id/456/400/600',
        price: 30,
        genre: Genre.Fiction,
        description: 'A thrilling science fiction adventure set in a distant galaxy, where humanity\'s last hope lies on a single sentient starship.',
    },
    {
        id: 6,
        authorId: 7,
        title: 'Life of a Visionary',
        author: 'Laura Hill',
        coverUrl: 'https://picsum.photos/id/567/400/600',
        price: 40,
        genre: Genre.Biography,
        description: 'The inspiring story of a tech mogul who changed the world, detailing their triumphs and struggles.',
    },
    {
        id: 7,
        authorId: 2,
        title: 'The Resilient Team',
        author: 'Jane Doe',
        coverUrl: 'https://picsum.photos/id/678/400/600',
        price: 38,
        genre: Genre.Leadership,
        description: 'Build a team that can withstand any challenge. A practical guide to fostering resilience and collaboration.',
        isFeatured: false,
    },
];

export const INITIAL_USERS: User[] = [
    {
        id: 1,
        name: 'Alex Johnson',
        isWriter: false,
        wallet: 10.00, // New reader promotional credit
        purchasedBookIds: [],
        wishlistBookIds: [3, 5],
    },
    {
        id: 2,
        name: 'Jane Doe',
        isWriter: true,
        wallet: 50.00,
        purchasedBookIds: [3],
        wishlistBookIds: [],
    }
];

export const UPLOAD_TIERS: UploadTier[] = [
    {
        name: 'Basic',
        price: 13,
        description: 'Get your book on the platform.',
        features: ['Standard Listing', 'Author Profile Page', 'Basic Analytics'],
    },
    {
        name: 'Standard',
        price: 35,
        description: 'Increased visibility for your work.',
        features: ['Everything in Basic', 'Higher Search Ranking', 'Email Support'],
    },
    {
        name: 'Premium',
        price: 70,
        description: 'Maximize your reach and sales.',
        features: ['Everything in Standard', 'Featured Book Placement (1 week)', 'Social Media Shoutout'],
    }
];