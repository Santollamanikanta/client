
import type { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Milk',
    teluguName: 'పాలు',
    description: 'Fresh and pure cow milk, delivered daily.',
    imageUrl: 'https://picsum.photos/seed/buffalo-milk/400/400',
    variants: [
      { size: '1 Liter', price: 100 },
      { size: 'Half Liter', price: 50 },
    ],
  },
  {
    id: 2,
    name: 'Curd',
    teluguName: 'పెరుగు',
    description: 'Thick and creamy curd, made from pure milk.',
    imageUrl: 'https://picsum.photos/seed/creamy-curd/400/400',
    variants: [
      { size: '1 Liter', price: 80 },
      { size: 'Half Liter', price: 40 },
    ],
  },
  {
    id: 3,
    name: 'Ghee',
    teluguName: 'నెయ్యి',
    description: 'Aromatic and flavorful pure cow ghee.',
    imageUrl: 'https://picsum.photos/seed/golden-ghee/400/400',
    variants: [
      { size: '1 Kg', price: 320 },
      { size: 'Half Kg', price: 160 },
      { size: '250 grams', price: 60 },
    ],
  },
  {
    id: 4,
    name: 'Paneer',
    teluguName: 'పన్నీర్',
    description: 'Soft and fresh paneer, perfect for your favorite dishes.',
    imageUrl: 'https://picsum.photos/seed/fresh-paneer/400/400',
    variants: [
      { size: '1 Kg', price: 360 },
      { size: 'Half Kg', price: 180 },
      { size: '250 grams', price: 90 },
    ],
  },
  {
    id: 5,
    name: 'Khova',
    teluguName: 'కోవా',
    description: 'Rich and delicious khova for traditional sweets.',
    imageUrl: 'https://picsum.photos/seed/rich-khova/400/400',
    variants: [
      { size: '1 Kg', price: 300 },
      { size: 'Half Kg', price: 150 },
      { size: '250 grams', price: 75 },
    ],
  },
];

export const BUSINESS_PHONE = '+919154389481';
export const BUSINESS_EMAIL = 'chapalamadugupavankumar@gmail.com';
export const BUSINESS_NAME = 'London Milk Point';
export const UPI_ID = 'chaplamadugupavankumar-1@oksbi';
export const OWNERS = [
    { name: 'Chapalamadugu Pavankumar', phone: '+91 91543 89481' },
    { name: 'Chapalamadugu Khailash', phone: '+91 83742 70207' },
];