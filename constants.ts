
import { EcoRating } from './types';

export const CATEGORIES = [
  'Clothing & Apparel',
  'Home & Kitchen',
  'Electronics',
  'Beauty & Personal Care',
  'Food & Beverages',
  'Books & Stationery',
  'Fitness & Sports',
  'Toys & Games'
];

export const ECO_COLORS: Record<EcoRating, string> = {
  'A+': '#10B981',
  'A': '#34D399',
  'B': '#FBBF24',
  'C': '#F97316',
  'D': '#EF4444'
};

export const BADGE_HIERARCHY = [
  { name: 'Green Beginner', min: 0, icon: '🔰' },
  { name: 'Eco Starter', min: 100, icon: '🌿' },
  { name: 'Eco Enthusiast', min: 250, icon: '💚' },
  { name: 'Low Carbon Leader', min: 500, icon: '🌱' },
  { name: 'Eco Warrior', min: 750, icon: '🦸' },
  { name: 'Sustainability Master', min: 1000, icon: '⭐' },
  { name: 'Planet Hero', min: 1500, icon: '🌟' },
  { name: 'Eco Legend', min: 2000, icon: '🏆' }
];

export const CARBON_LEVELS = [
  { rating: 'A+', max: 1 },
  { rating: 'A', max: 2 },
  { rating: 'B', max: 5 },
  { rating: 'C', max: 10 },
  { rating: 'D', max: Infinity }
];
