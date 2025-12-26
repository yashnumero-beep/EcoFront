
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/Layout';
import { Shop } from './pages/Shop';
import { Register } from './pages/Register';
import { UserDashboard } from './pages/UserDashboard';
import { SellerDashboard } from './pages/SellerDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { AddProduct } from './pages/AddProduct';
import { Wishlist } from './pages/Wishlist';
import { LandingPage } from './pages/LandingPage';
import { AdminUsers } from './pages/AdminUsers';
import { SellerProducts } from './pages/SellerProducts';
import { UserRole } from './types';

const Login: React.FC = () => {
  const { login, user } = useAuth();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  
  if (user) return <Navigate to="/dashboard" />;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const u = await import('./services/apiService').then(m => m.apiService.login({email, password}));
      login(u);
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-50 p-4">
      <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl w-full max-w-md border border-emerald-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -z-0 opacity-50" />
        
        <div className="relative z-10">
          <div className="flex justify-center mb-8">
            <div className="bg-emerald-500 p-4 rounded-3xl text-white shadow-xl shadow-emerald-500/20 transform rotate-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C10.9 14.36 12 15 12 18s-1.1 3.64-4.92 4c-3.23.36-5.08-1-5.08-1Z"/></svg>
            </div>
          </div>
          <h1 className="text-4xl font-black text-center text-gray-900 mb-1 tracking-tight">EcoBazaar</h1>
          <p className="text-gray-500 text-center mb-10 text-sm font-medium">Sustainable Commerce Simplified</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
              <input 
                type="email" 
                required
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-100 focus:border-emerald-500 focus:ring-0 outline-none transition-all font-semibold"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Password</label>
              <input 
                type="password" 
                required
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-100 focus:border-emerald-500 focus:ring-0 outline-none transition-all font-semibold"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-emerald-500/20 transform active:scale-[0.98]">
              Sign In
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500 font-medium">
              New here? <Link to="/register" className="text-emerald-600 font-black hover:underline">Create an account</Link>
          </p>

          <div className="mt-12 pt-8 border-t border-gray-100">
              <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] text-center mb-4">Quick Access Profiles</p>
              <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => {setEmail('admin@ecobazaar.com'); setPassword('admin123')}} className="text-[10px] bg-gray-50 hover:bg-emerald-50 py-3 rounded-xl font-black uppercase text-gray-400 hover:text-emerald-600 border border-transparent hover:border-emerald-100 transition-all">Platform Admin</button>
                  <button onClick={() => {setEmail('seller@ecobazaar.com'); setPassword('password123')}} className="text-[10px] bg-gray-50 hover:bg-emerald-50 py-3 rounded-xl font-black uppercase text-gray-400 hover:text-emerald-600 border border-transparent hover:border-emerald-100 transition-all">Sample Seller</button>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DashboardRedirect: React.FC = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (user.role === UserRole.USER) return <UserDashboard />;
  if (user.role === UserRole.SELLER) return <SellerDashboard />;
  if (user.role === UserRole.ADMIN) return <AdminDashboard />;
  return <Navigate to="/shop" />;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Layout><LandingPage /></Layout>} />
          <Route path="/shop" element={<Layout><Shop /></Layout>} />
          <Route path="/cart" element={<Layout><Cart /></Layout>} />
          <Route path="/checkout" element={<Layout><Checkout /></Layout>} />
          <Route path="/wishlist" element={<Layout><Wishlist /></Layout>} />
          <Route path="/dashboard" element={<Layout><DashboardRedirect /></Layout>} />
          
          {/* Seller Routes */}
          <Route path="/seller/add-product" element={<Layout><AddProduct /></Layout>} />
          <Route path="/seller/products" element={<Layout><SellerProducts /></Layout>} />
          
          {/* Admin Routes */}
          <Route path="/admin/users" element={<Layout><AdminUsers /></Layout>} />
          <Route path="/admin/verify" element={<Layout><DashboardRedirect /></Layout>} />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
