
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Leaf, ShoppingCart, LayoutDashboard, Search, 
  Menu, LogOut, Heart, Bell, Package, Users, ShieldCheck, Home
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { apiService } from '../services/apiService';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
        apiService.getCart(user.id).then(items => setCartCount(items.length));
        // Real-time update simulation
        const interval = setInterval(() => {
            apiService.getCart(user.id).then(items => setCartCount(items.length));
        }, 30000);
        return () => clearInterval(interval);
    }
  }, [user, location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Explore', path: '/', icon: Home, roles: ['PUBLIC'] },
    { label: 'Shop', path: '/shop', icon: ShoppingCart, roles: ['PUBLIC'] },
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: [UserRole.USER, UserRole.SELLER, UserRole.ADMIN] },
    { label: 'Wishlist', path: '/wishlist', icon: Heart, roles: [UserRole.USER] },
    { label: 'Inventory', path: '/seller/products', icon: Package, roles: [UserRole.SELLER] },
    { label: 'Verifications', path: '/admin/verify', icon: ShieldCheck, roles: [UserRole.ADMIN] },
    { label: 'Manage Users', path: '/admin/users', icon: Users, roles: [UserRole.ADMIN] },
  ];

  const filteredNav = navItems.filter(item => 
    item.roles.includes('PUBLIC') || (user && item.roles.includes(user.role as any))
  );

  return (
    <div className="min-h-screen flex bg-gray-50 font-['Inter']">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-all"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-72 bg-white border-r border-gray-100 z-50 transform transition-all duration-300 ease-in-out shadow-2xl lg:shadow-none
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
      `}>
        <div className="flex flex-col h-full p-6">
          <Link to="/" className="flex items-center gap-3 mb-12" onClick={() => setIsSidebarOpen(false)}>
            <div className="bg-emerald-500 p-2.5 rounded-2xl shadow-lg shadow-emerald-500/20">
              <Leaf className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black text-gray-900 tracking-tight">EcoBazaar</span>
          </Link>

          <nav className="flex-1 space-y-2">
            <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mb-4 px-4">Menu Navigation</p>
            {filteredNav.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${
                  location.pathname === item.path 
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-emerald-600'
                }`}
                onClick={() => setIsSidebarOpen(false)}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-gray-100">
            {user ? (
              <div className="bg-gray-50 p-4 rounded-3xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-black text-lg shadow-inner">
                  {user.fullName[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-black text-gray-900 truncate">{user.fullName}</p>
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">{user.role}</p>
                </div>
                <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 transition-colors p-1" title="Logout">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <Link to="/login" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 text-center block rounded-2xl font-black transition-all">
                    Sign In
                </Link>
                <Link to="/register" className="w-full border-2 border-gray-100 hover:border-emerald-100 text-gray-600 py-4 text-center block rounded-2xl font-bold transition-all text-sm">
                    Create Account
                </Link>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-72">
        {/* Responsive Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 h-20 flex items-center justify-between">
          <button 
            className="lg:hidden p-2 text-gray-500 hover:bg-gray-50 rounded-xl"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex-1 max-w-xl mx-8 hidden md:block">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-emerald-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Search verified sustainable products..." 
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl text-sm font-medium outline-none transition-all shadow-inner"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link to="/cart" className="relative p-3 text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 rounded-2xl transition-all">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-2 right-2 w-5 h-5 bg-emerald-500 text-white text-[10px] font-black rounded-full flex items-center justify-center ring-4 ring-white shadow-lg">
                    {cartCount}
                </span>
              )}
            </Link>
            <button className="p-3 text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 rounded-2xl transition-all relative">
              <Bell className="w-6 h-6" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
            </button>
          </div>
        </header>

        <main className="p-6 md:p-8 max-w-[1400px] mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
};
