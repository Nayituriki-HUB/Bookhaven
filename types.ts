export enum Genre {
    Leadership = 'Leadership',
    Fiction = 'Fiction',
    SelfHelp = 'Self-Help',
    Business = 'Business',
    Technology = 'Technology',
    Biography = 'Biography'
}

export interface Book {
    id: number;
    authorId: number;
    title: string;
    author: string;
    coverUrl: string;
    price: number;
    genre: Genre;
    description: string;
    isFeatured?: boolean;
}

export interface User {
    id: number;
    name: string;
    isWriter: boolean;
    wallet: number;
    purchasedBookIds: number[];
    wishlistBookIds: number[];
}

export interface UploadTier {
    name: string;
    price: number;
    description: string;
    features: string[];
}

export interface Notification {
    id: number;
    message: string;
    type: 'success' | 'error' | 'info';
}