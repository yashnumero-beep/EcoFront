
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/apiService';
import { SellerDashboardData } from '../types';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, CartesianGrid } from 'recharts';
import { Package, DollarSign, BarChart3, Clock, CheckCircle, Plus, ArrowUpRight, ShoppingBag, Leaf, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const SellerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [data, setData] = useState<SellerDashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadData();
      const interval = setInterval(loadData, 30000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const loadData = async () => {
    const d = await apiService.getSellerDashboard(user!.id);
    setData(d);
    setLoading(false);
  };

  if (loading || !data) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
    </div>
  );

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Business Dashboard</h1>
          <p className="text-gray-500 font-medium">Monitoring {user?.fullName}'s environmental impact and sales.</p>
        </div>
        <Link 
          to="/seller/add-product" 
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-[20px] font-black flex items-center gap-2 transition-all shadow-xl shadow-emerald-500/20 transform hover:-translate-y-1"
        >
          <Plus className="w-5 h-5" />
          List New Product
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Sales', value: data.totalSales, icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Total Revenue', value: `$${data.totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Avg Carbon/Prod', value: `${data.avgCarbon.toFixed(1)}kg`, icon: Leaf, color: 'text-orange-500', bg: 'bg-orange-50' },
          { label: 'Inventory Size', value: data.totalProducts, icon: Package, color: 'text-purple-500', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[32px] border shadow-sm group hover:shadow-md transition-all">
            <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-3xl font-black text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Revenue Timeline: Today, Week, Month, Total */}
          <div className="bg-white p-8 rounded-[32px] border shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black text-gray-900">Revenue Growth</h3>
              <div className="flex gap-2">
                <span className="text-[10px] font-black bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full uppercase">Today</span>
                <span className="text-[10px] font-black bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full uppercase">Week</span>
                <span className="text-[10px] font-black bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full uppercase">Month</span>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.revenueTimeline}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{ fontWeight: 700, fill: '#94a3b8' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontWeight: 700, fill: '#94a3b8' }} />
                  <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                  <Bar dataKey="revenue" fill="#10b981" radius={[12, 12, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Products Table */}
          <div className="bg-white rounded-[32px] border shadow-sm overflow-hidden">
            <div className="p-8 border-b flex justify-between items-center bg-gray-50/50">
              <h3 className="text-xl font-black text-gray-900">Best-Selling Products</h3>
              <ArrowUpRight className="w-5 h-5 text-gray-400" />
            </div>
            <div className="divide-y">
              {data.topProducts.map(p => (
                <div key={p.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-6">
                    <img src={p.imageUrl} alt="" className="w-16 h-16 rounded-2xl object-cover shadow-sm" />
                    <div>
                      <p className="font-black text-gray-900">{p.name}</p>
                      <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">{p.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black text-emerald-600">${p.price.toFixed(2)}</p>
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-tighter">{p.reviewCount} Reviews</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar: Status and Categories */}
        <div className="space-y-8">
          {/* Product Verification Queue Preview */}
          <div className="bg-white p-8 rounded-[32px] border shadow-sm">
            <h3 className="text-lg font-black text-gray-900 mb-6">Verification Status</h3>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-emerald-50 rounded-2xl text-center">
                <p className="text-2xl font-black text-emerald-600">{data.verifiedProducts}</p>
                <p className="text-[10px] font-black text-emerald-700 uppercase">Verified</p>
              </div>
              <div className="p-4 bg-amber-50 rounded-2xl text-center">
                <p className="text-2xl font-black text-amber-600">{data.pendingVerification}</p>
                <p className="text-[10px] font-black text-amber-700 uppercase">Pending</p>
              </div>
            </div>
            <div className="space-y-4">
              {data.recentOrders.slice(0, 5).map((o, i) => (
                <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-emerald-100 transition-colors">
                  <Clock className="w-5 h-5 text-amber-500 shrink-0" />
                  <div>
                    <p className="text-sm font-black text-gray-900">Order {o.id}</p>
                    <p className="text-[10px] text-gray-500 font-bold uppercase">{o.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category Sales Breakdown */}
          <div className="bg-white p-8 rounded-[32px] border shadow-sm">
            <h3 className="text-lg font-black text-gray-900 mb-6">Sales by Category</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={data.categorySales} innerRadius={60} outerRadius={85} paddingAngle={8} dataKey="value" stroke="none">
                    {data.categorySales.map((_, i) => <Cell key={i} fill={['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'][i % 4]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 justify-center">
              {data.categorySales.map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'][i % 4] }} />
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{c.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
