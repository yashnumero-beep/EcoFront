
import { 
  User, UserRole, Product, Order, CartItem, 
  UserDashboardData, SellerDashboardData, AdminDashboardData,
  Achievement, CarbonTip, EcoRating
} from '../types';
import { CATEGORIES, BADGE_HIERARCHY } from '../constants';
import { GoogleGenAI } from "@google/genai";

const DB_KEY = 'ecobazaar_db_final_v1';
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface AppDB {
  users: User[];
  products: Product[];
  orders: Order[];
  cart: Record<string, CartItem[]>;
  wishlist: Record<string, string[]>;
  activityLog: { id: string; action: string; user: string; time: string }[];
}

const getDB = (): AppDB => {
  const data = localStorage.getItem(DB_KEY);
  if (!data) {
    const initialDB: AppDB = {
      users: [
        { id: 'admin-1', email: 'admin@ecobazaar.com', fullName: 'System Admin', role: UserRole.ADMIN, active: true, createdAt: new Date().toISOString() },
        { id: 'seller-1', email: 'seller@ecobazaar.com', fullName: 'Green Leaf Co', role: UserRole.SELLER, active: true, createdAt: new Date().toISOString() }
      ],
      products: [],
      orders: [],
      cart: {},
      wishlist: {},
      activityLog: [{ id: '1', action: 'Platform Launched', user: 'System', time: new Date().toISOString() }]
    };
    // Pre-seed some data
    initialDB.products.push({
      id: 'p-initial-1', name: 'Recycled Glass Bottle', description: 'Sustainable hydration.', price: 25, quantity: 100, category: 'Home & Kitchen',
      imageUrl: 'https://images.unsplash.com/photo-1602143352538-463852033480?auto=format&fit=crop&q=80&w=400',
      carbonFootprint: 0.5, ecoRating: 'A+', verified: true, status: 'verified', averageRating: 4.8, reviewCount: 15, sellerId: 'seller-1', sellerName: 'Green Leaf Co',
      manufacturing: 0.2, transportation: 0.2, packaging: 0.1, usage: 0, disposal: 0, featured: true
    });
    localStorage.setItem(DB_KEY, JSON.stringify(initialDB));
    return initialDB;
  }
  return JSON.parse(data);
};

const saveDB = (db: AppDB) => localStorage.setItem(DB_KEY, JSON.stringify(db));

const addLog = (action: string, user: string) => {
  const db = getDB();
  db.activityLog.unshift({ id: Math.random().toString(36).substr(2, 9), action, user, time: new Date().toISOString() });
  if (db.activityLog.length > 30) db.activityLog.pop();
  saveDB(db);
};

export const apiService = {
  // AUTH
  register: async (data: any): Promise<User> => {
    const db = getDB();
    if (db.users.find(u => u.email === data.email)) throw new Error('Email exists');
    const newUser: User = { id: 'u-' + Date.now(), active: true, createdAt: new Date().toISOString(), ...data };
    db.users.push(newUser);
    saveDB(db);
    addLog(`Registered ${data.role}: ${data.fullName}`, 'System');
    return newUser;
  },

  login: async (creds: any): Promise<User> => {
    const db = getDB();
    const user = db.users.find(u => u.email === creds.email);
    if (!user) throw new Error('User not found');
    if (creds.email === 'admin@ecobazaar.com' && creds.password !== 'admin123') throw new Error('Invalid Admin Pass');
    addLog(`Login: ${user.fullName}`, user.fullName);
    return user;
  },

  // SHOPPING
  getProducts: async (f: any) => {
    const db = getDB();
    let res = db.products.filter(p => p.status === 'verified' || f.sellerId === p.sellerId || f.isAdmin);
    if (f.search) res = res.filter(p => p.name.toLowerCase().includes(f.search.toLowerCase()));
    if (f.category) res = res.filter(p => p.category === f.category);
    if (f.minPrice !== undefined) res = res.filter(p => p.price >= f.minPrice);
    if (f.maxPrice !== undefined) res = res.filter(p => p.price <= f.maxPrice);
    if (f.minCarbon !== undefined) res = res.filter(p => p.carbonFootprint >= f.minCarbon);
    if (f.maxCarbon !== undefined) res = res.filter(p => p.carbonFootprint <= f.maxCarbon);
    if (f.featured) res = res.filter(p => p.featured);
    
    if (f.sortBy === 'price_asc') res.sort((a,b) => a.price - b.price);
    else if (f.sortBy === 'price_desc') res.sort((a,b) => b.price - a.price);
    else if (f.sortBy === 'carbon_asc') res.sort((a,b) => a.carbonFootprint - b.carbonFootprint);
    else if (f.sortBy === 'rating') res.sort((a,b) => b.averageRating - a.averageRating);
    else res.sort((a,b) => b.id.localeCompare(a.id));
    return res;
  },

  getProduct: async (id: string) => getDB().products.find(p => p.id === id),

  addProduct: async (data: any) => {
    const db = getDB();
    const total = (data.manufacturing||0) + (data.transportation||0) + (data.packaging||0) + (data.usage||0) + (data.disposal||0);
    let rating: EcoRating = 'D';
    if (total < 1) rating = 'A+'; else if (total < 2) rating = 'A'; else if (total < 5) rating = 'B'; else if (total < 10) rating = 'C';
    
    const p: Product = {
      id: 'p-' + Date.now(), verified: false, status: 'pending', averageRating: 0, reviewCount: 0,
      carbonFootprint: total, ecoRating: rating, ...data,
      imageUrl: data.imageBase64 || 'https://images.unsplash.com/photo-1542601906-973be30ed35f?w=400'
    };
    db.products.push(p);
    saveDB(db);
    addLog(`New Product: ${p.name}`, data.sellerName || 'Seller');
    return p;
  },

  // CART & ORDERS
  getCart: async (uid: string) => getDB().cart[uid] || [],
  addToCart: async (uid: string, pid: string, qty: number) => {
    const db = getDB();
    const p = db.products.find(x => x.id === pid);
    if (!p) return;
    if (!db.cart[uid]) db.cart[uid] = [];
    const item = db.cart[uid].find(i => i.productId === pid);
    if (item) item.quantity += qty;
    else db.cart[uid].push({ id: 'ci-'+Date.now(), productId: pid, productName: p.name, price: p.price, quantity: qty, imageUrl: p.imageUrl, category: p.category, carbonFootprint: p.carbonFootprint, ecoRating: p.ecoRating });
    saveDB(db);
  },
  
  createOrder: async (uid: string, info: any) => {
    const db = getDB();
    const items = db.cart[uid] || [];
    const order: Order = {
      id: 'ORD-'+Math.random().toString(36).substr(2,6).toUpperCase(),
      userId: uid, items, status: 'PENDING', createdAt: new Date().toISOString(),
      totalPrice: items.reduce((a,b) => a + (b.price * b.quantity), 0),
      totalCarbon: items.reduce((a,b) => a + (b.carbonFootprint * b.quantity), 0),
      ...info
    };
    db.orders.push(order);
    db.cart[uid] = [];
    saveDB(db);
    addLog(`Order Placed: ${order.id}`, uid);
    return order;
  },

  // WISHLIST
  getWishlist: async (uid: string) => {
    const db = getDB();
    const pids = db.wishlist[uid] || [];
    return db.products.filter(p => pids.includes(p.id));
  },
  toggleWishlist: async (uid: string, pid: string) => {
    const db = getDB();
    if (!db.wishlist[uid]) db.wishlist[uid] = [];
    const index = db.wishlist[uid].indexOf(pid);
    if (index > -1) db.wishlist[uid].splice(index, 1);
    else db.wishlist[uid].push(pid);
    saveDB(db);
  },

  // DASHBOARDS
  getUserDashboard: async (uid: string): Promise<UserDashboardData> => {
    const db = getDB();
    const orders = db.orders.filter(o => o.userId === uid);
    const carbonTotal = orders.reduce((a,b) => a + b.totalCarbon, 0);
    const greenCount = orders.reduce((a,b) => a + b.items.filter(i => i.ecoRating.startsWith('A')).length, 0);
    const carbonSaved = (orders.length * 5) - carbonTotal; // Simulated baseline comparison
    const score = Math.floor((greenCount * 50) + (Math.max(0, carbonSaved) * 10));
    const badge = BADGE_HIERARCHY.slice().reverse().find(b => score >= b.min)?.name || 'Green Beginner';

    // Gemini AI Tips
    let tips: CarbonTip[] = [];
    try {
      const prompt = `Sustainable Shopper: Score=${score}, Orders=${orders.length}, Carbon Saved=${carbonSaved.toFixed(1)}kg. Generate exactly 8 short personalized eco-shopping tips. Sort by Priority: HIGH if green rate is low, MEDIUM for wishlist suggestions, LOW for praise. Return valid JSON array with keys: icon, message, category, priority.`;
      const res = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: prompt, config: { responseMimeType: "application/json" }});
      if (res.text) tips = JSON.parse(res.text);
    } catch (e) {
      tips = [{ icon: '🌿', message: "Start by choosing A+ rated items in Food & Beverages.", category: "Shopping", priority: "HIGH" }];
    }

    const achievements: Achievement[] = [
      { id: 'a1', name: 'First Steps', description: 'First order completed', icon: '🏃', progress: orders.length, target: 1, unlocked: orders.length >= 1, category: 'First Steps' },
      { id: 'a2', name: 'Green Shopper I', description: '5 green purchases', icon: '🛍️', progress: greenCount, target: 5, unlocked: greenCount >= 5, category: 'Green Shopping' },
      { id: 'a3', name: 'Carbon Saver I', description: '10kg saved', icon: '🍃', progress: carbonSaved, target: 10, unlocked: carbonSaved >= 10, category: 'Carbon Savings' },
      { id: 'a4', name: 'Eco Legend', description: 'Reach 2000 points', icon: '🏆', progress: score, target: 2000, unlocked: score >= 2000, category: 'Eco Score' }
    ];

    return {
      ecoScore: score, carbonSaved: Math.max(0, carbonSaved), badge, greenPurchasesCount: greenCount,
      recentOrders: orders.slice(-5).reverse(), achievements, carbonTips: tips,
      carbonTrend: Array.from({length: 12}, (_, i) => ({ month: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i], value: Math.random() * 10 })),
      categoryBreakdown: CATEGORIES.map(c => ({ name: c, value: Math.random() * 100 })),
      ecoRatingDistribution: (['A+','A','B','C','D'] as EcoRating[]).map(r => ({ rating: r, count: orders.reduce((a,b) => a + b.items.filter(i => i.ecoRating === r).length, 0) }))
    };
  },

  getSellerDashboard: async (sid: string): Promise<SellerDashboardData> => {
    const db = getDB();
    const prods = db.products.filter(p => p.sellerId === sid);
    const orders = db.orders.filter(o => o.items.some(i => prods.find(p => p.id === i.productId)));
    const revenue = orders.reduce((a,b) => a + b.totalPrice, 0);

    return {
      totalProducts: prods.length, activeProducts: prods.filter(p => p.status === 'verified').length, pendingVerification: prods.filter(p => p.status === 'pending').length,
      verifiedProducts: prods.filter(p => p.verified).length, totalSales: orders.length, totalRevenue: revenue,
      avgCarbon: prods.reduce((a,b) => a + b.carbonFootprint, 0) / (prods.length || 1),
      topProducts: prods.sort((a,b) => b.reviewCount - a.reviewCount).slice(0, 5), recentOrders: orders.slice(-5).reverse(),
      categorySales: CATEGORIES.map(c => ({ name: c, value: Math.random() * 1000 })),
      revenueTimeline: [{ period: 'Today', revenue: revenue * 0.1 }, { period: 'Week', revenue: revenue * 0.3 }, { period: 'Month', revenue: revenue * 0.6 }, { period: 'Total', revenue }]
    };
  },

  getAdminDashboard: async (): Promise<AdminDashboardData> => {
    const db = getDB();
    return {
      totalUsers: db.users.length, totalSellers: db.users.filter(u => u.role === UserRole.SELLER).length,
      totalProducts: db.products.length, totalOrders: db.orders.length, totalRevenue: db.orders.reduce((a,b) => a+b.totalPrice, 0),
      platformCarbonFootprint: db.orders.reduce((a,b) => a+b.totalCarbon, 0), platformCarbonSaved: Math.random() * 1000,
      pendingVerifications: db.products.filter(p => p.status === 'pending'),
      topSellers: db.users.filter(u => u.role === UserRole.SELLER).map(s => ({ name: s.fullName, revenue: Math.random() * 5000 })),
      activityLog: db.activityLog, userDistribution: [{ name: 'Users', value: db.users.filter(u => u.role === UserRole.USER).length }, { name: 'Sellers', value: db.users.filter(u => u.role === UserRole.SELLER).length }, { name: 'Admins', value: db.users.filter(u => u.role === UserRole.ADMIN).length }]
    };
  },

  // ADMIN ACTIONS
  verifyProduct: async (id: string) => {
    const db = getDB();
    const p = db.products.find(x => x.id === id);
    if (p) { p.status = 'verified'; p.verified = true; saveDB(db); addLog(`Verified: ${p.name}`, 'Admin'); }
  },
  getUsers: async () => getDB().users,
  toggleUserActive: async (id: string) => {
    const db = getDB();
    const u = db.users.find(x => x.id === id);
    if (u) { u.active = !u.active; saveDB(db); }
  }
};
