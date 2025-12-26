
export enum UserRole {
  USER = 'USER',
  SELLER = 'SELLER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  active: boolean;
  createdAt: string;
}

export type EcoRating = 'A+' | 'A' | 'B' | 'C' | 'D';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  carbonFootprint: number;
  ecoRating: EcoRating;
  verified: boolean;
  status: 'active' | 'pending' | 'verified';
  averageRating: number;
  reviewCount: number;
  sellerId: string;
  sellerName: string;
  quantity: number;
  // Lifecycle Metrics
  manufacturing: number;
  transportation: number;
  packaging: number;
  usage: number;
  disposal: number;
  featured?: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  imageUrl: string;
  category: string;
  carbonFootprint: number;
  ecoRating: EcoRating;
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
  totalCarbon: number;
  status: OrderStatus;
  createdAt: string;
  address: string;
  phone: string;
  paymentMethod: 'Credit Card' | 'COD';
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  progress: number;
  target: number;
  unlocked: boolean;
  category: 'First Steps' | 'Green Shopping' | 'Carbon Savings' | 'Eco Score' | 'Order Milestones' | 'Spending';
}

export type TipPriority = 'HIGH' | 'MEDIUM' | 'LOW';

export interface CarbonTip {
  icon: string;
  message: string;
  category: string;
  priority: TipPriority;
}

export interface UserDashboardData {
  ecoScore: number;
  carbonSaved: number;
  badge: string;
  greenPurchasesCount: number;
  recentOrders: Order[];
  achievements: Achievement[];
  carbonTips: CarbonTip[];
  carbonTrend: { month: string; value: number }[];
  categoryBreakdown: { name: string; value: number }[];
  ecoRatingDistribution: { rating: EcoRating; count: number }[];
}

export interface SellerDashboardData {
  totalProducts: number;
  activeProducts: number;
  pendingVerification: number;
  verifiedProducts: number;
  totalSales: number;
  totalRevenue: number;
  avgCarbon: number;
  topProducts: Product[];
  recentOrders: Order[];
  categorySales: { name: string; value: number }[];
  revenueTimeline: { period: string; revenue: number }[];
}

export interface AdminDashboardData {
  totalUsers: number;
  totalSellers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  platformCarbonFootprint: number;
  platformCarbonSaved: number;
  pendingVerifications: Product[];
  topSellers: { name: string; revenue: number }[];
  activityLog: { id: string; action: string; user: string; time: string }[];
  userDistribution: { name: string; value: number }[];
}
