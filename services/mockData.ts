
import { Product, User, UserRole, Order, Achievement } from '../types';

export const MOCK_USERS: User[] = [
  // Fixed: Added missing active and createdAt properties to mock data
  { id: '1', email: 'user@example.com', fullName: 'John Doe', role: UserRole.USER, active: true, createdAt: '2023-01-01T00:00:00Z' },
  { id: '2', email: 'seller@example.com', fullName: 'Eco Farms Inc', role: UserRole.SELLER, active: true, createdAt: '2023-01-01T00:00:00Z' },
  { id: '3', email: 'admin@ecobazaar.com', fullName: 'System Admin', role: UserRole.ADMIN, active: true, createdAt: '2023-01-01T00:00:00Z' }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Organic Bamboo Utensils',
    description: 'Travel-friendly sustainable silverware set.',
    price: 15.99,
    imageUrl: 'https://picsum.photos/seed/utensils/400/300',
    category: 'Home & Kitchen',
    carbonFootprint: 0.8,
    ecoRating: 'A+',
    verified: true,
    status: 'verified',
    averageRating: 4.8,
    reviewCount: 124,
    sellerId: '2',
    sellerName: 'Eco Farms Inc',
    quantity: 50,
    manufacturing: 0.4,
    transportation: 0.2,
    packaging: 0.1,
    usage: 0,
    disposal: 0.1
  },
  {
    id: 'p2',
    name: 'Recycled Polyester T-Shirt',
    description: 'Soft, breathable shirt made from ocean plastics.',
    price: 29.99,
    imageUrl: 'https://picsum.photos/seed/tshirt/400/300',
    category: 'Clothing & Apparel',
    carbonFootprint: 1.5,
    ecoRating: 'A',
    verified: true,
    status: 'verified',
    averageRating: 4.5,
    reviewCount: 89,
    sellerId: '2',
    sellerName: 'Eco Farms Inc',
    quantity: 100,
    manufacturing: 0.8,
    transportation: 0.4,
    packaging: 0.2,
    usage: 0,
    disposal: 0.1
  },
  {
    id: 'p3',
    name: 'Standard Cotton Tote',
    description: 'A simple tote bag.',
    price: 9.99,
    imageUrl: 'https://picsum.photos/seed/tote/400/300',
    category: 'Clothing & Apparel',
    carbonFootprint: 3.2,
    ecoRating: 'B',
    verified: false,
    status: 'pending',
    averageRating: 4.0,
    reviewCount: 20,
    sellerId: '2',
    sellerName: 'Eco Farms Inc',
    quantity: 200,
    manufacturing: 2.0,
    transportation: 0.8,
    packaging: 0.3,
    usage: 0,
    disposal: 0.1
  },
  {
    id: 'p4',
    name: 'Smart Energy Monitor',
    description: 'Monitor your home energy usage in real-time.',
    price: 89.99,
    imageUrl: 'https://picsum.photos/seed/monitor/400/300',
    category: 'Electronics',
    carbonFootprint: 12.5,
    ecoRating: 'D',
    verified: true,
    status: 'verified',
    averageRating: 4.7,
    reviewCount: 56,
    sellerId: '2',
    sellerName: 'Eco Farms Inc',
    quantity: 15,
    manufacturing: 8.0,
    transportation: 2.5,
    packaging: 1.0,
    usage: 0.5,
    disposal: 0.5
  },
  {
    id: 'p5',
    name: 'Organic Fair-Trade Coffee',
    description: 'Delicious beans sourced sustainably.',
    price: 18.50,
    imageUrl: 'https://picsum.photos/seed/coffee/400/300',
    category: 'Food & Beverages',
    carbonFootprint: 2.1,
    ecoRating: 'B',
    verified: true,
    status: 'verified',
    averageRating: 4.9,
    reviewCount: 310,
    sellerId: '2',
    sellerName: 'Eco Farms Inc',
    quantity: 75,
    manufacturing: 1.2,
    transportation: 0.6,
    packaging: 0.2,
    usage: 0.1,
    disposal: 0
  }
];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  { id: '1', name: 'First Steps', description: 'Complete your first eco-order', icon: '🏃', progress: 1, target: 1, unlocked: true, category: 'First Steps' },
  { id: '2', name: 'Green Shopper I', description: 'Make 5 green purchases', icon: '🛍️', progress: 3, target: 5, unlocked: false, category: 'Green Shopping' },
  { id: '3', name: 'Carbon Saver I', description: 'Save 10kg of CO₂', icon: '🍃', progress: 8.5, target: 10, unlocked: false, category: 'Carbon Savings' },
  { id: '4', name: 'Eco Scoring', description: 'Reach an eco score of 100', icon: '📈', progress: 120, target: 100, unlocked: true, category: 'Eco Score' }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'o1',
    userId: '1',
    items: [
      { id: 'i1', productId: 'p1', productName: 'Organic Bamboo Utensils', price: 15.99, quantity: 1, imageUrl: '...', category: 'Home & Kitchen', carbonFootprint: 0.8, ecoRating: 'A+' }
    ],
    totalPrice: 15.99,
    totalCarbon: 0.8,
    status: 'DELIVERED',
    createdAt: '2023-11-15T10:00:00Z',
    address: '123 Green St, Eco City',
    phone: '+1234567890',
    paymentMethod: 'Credit Card'
  }
];
