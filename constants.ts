import type { Product } from './types';

export const OWNERS = [
    { name: 'Chapalamadugu Pavankumar', phone: '+91 91543 89481' },
    { name: 'Chapalamadugu Khailash', phone: '+91 83742 70207' },
];

export const BUSINESS_PHONE = '+91 91543 89481';
export const UPI_ID = 'chaplamadugupavankumar-1@oksbi';

export const PRODUCTS: Product[] = [
    {
        id: 1,
        name: 'Milk',
        teluguName: 'పాలు',
        description: 'Pure and fresh cow milk delivered daily',
        imageUrl: '/milk.png',
        variants: [
            { size: 'Half Liter', price: 50 },
            { size: 'Liter', price: 100 },
        ]
    },
    {
        id: 2,
        name: 'Curd',
        teluguName: 'పెరుగు',
        description: 'Thick and creamy homemade curd',
        imageUrl: '/curd.png',
        variants: [
            { size: 'Half Liter', price: 40 },
            { size: 'Liter', price: 80 },
        ]
    },
    {
        id: 3,
        name: 'Ghee',
        teluguName: 'నెయ్యి',
        description: 'Pure cow ghee made traditionally',
        imageUrl: '/ghee.png',
        variants: [
            { size: '250 grams', price: 60 },
            { size: 'Half Kg', price: 160 },
            { size: 'Kg', price: 320 },
        ]
    },
    {
        id: 4,
        name: 'Paneer',
        teluguName: 'పన్నీర్',
        description: 'Fresh cottage cheese',
        imageUrl: '/paneer.png',
        variants: [
            { size: '250 grams', price: 90 },
            { size: 'Half Kg', price: 180 },
            { size: 'Kg', price: 360 },
        ]
    },
    {
        id: 5,
        name: 'Kova',
        teluguName: 'కోవా',
        description: 'Traditional milk sweet',
        imageUrl: '/kova.png',
        variants: [
            { size: '250 grams', price: 75 },
            { size: 'Half Kg', price: 150 },
            { size: 'Kg', price: 300 },
        ]
    },
];