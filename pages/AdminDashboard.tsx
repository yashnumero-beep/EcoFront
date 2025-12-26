
import React, { useState, useEffect } from 'react';
import { apiService } from '../services/apiService';
import { AdminDashboardData, Product } from '../types';
import { Users, Store, Package, DollarSign, ShieldCheck, Activity, Leaf, TrendingUp, Search, Eye } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis } from 'recharts';

export const AdminDashboard: React.FC = () => {
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    const d = await apiService.getAdminDashboard();
    setData(d);
    setLoading(false);
  };

  const handleVerify = async (id: string) => {
    await apiService.verifyProduct(id);
    loadData();
  };

  if (loading || !data) return (
    <div className="h-96 flex flex-col items-center justify-center">
      <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-gray-500 font-bold uppercase text-xs tracking-widest">Loading Analytics...</p>
    </div>
  );

  return (
    <div className="space-y-10 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Platform Command</h1>
          <p className="text-gray-500 font-medium">Monitoring EcoBazaar's global metrics and sustainability growth.</p>
        </div>
        <div className="bg-emerald-50 px-6 py-2 rounded-full flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">Live Updates Active</span>
        </div>
      </div>

      {/* 8 Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: data.totalUsers, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Active Sellers', value: data.totalSellers, icon: Store, color: 'text-teal-500', bg: 'bg-teal-50' },
          { label: 'Verified Prods', value: data.totalProducts, icon: ShieldCheck, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Total Orders', value: data.totalOrders, icon: Package, color: 'text-purple-500', bg: 'bg-purple-50' },
          { label: 'Platform Revenue', value: `$${(data.totalRevenue/1000).toFixed(1)}k`, icon: DollarSign, color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'Carbon Saved', value: `${data.platformCarbonSaved.toFixed(0)}kg`, icon: Leaf, color: 'text-emerald-600', bg: 'bg-emerald-100' },
          { label: 'Net Footprint', value: `${data.platformCarbonFootprint.toFixed(0)}kg`, icon: Activity, color: 'text-orange-500', bg: 'bg-orange-50' },
          { label: 'Avg Order Value', value: `$${(data.totalRevenue / (data.totalOrders || 1)).toFixed(2)}`, icon: TrendingUp, color: 'text-indigo-500', bg: 'bg-indigo-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
            <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-2xl font-black text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Verification Queue */}
          <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-gray-50 flex items-center justify-between">
              <h2 className="text-xl font-black text-gray-900 flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-emerald-500" />
                Product Verification Queue
              </h2>
              <span className="px-4 py-1 bg-amber-50 text-amber-600 text-[10px] font-black rounded-full uppercase">{data.pendingVerifications.length} Pending</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                  <tr>
                    <th className="px-8 py-4">Product Info</th>
                    <th className="px-8 py-4 text-center">Carbon</th>
                    <th className="px-8 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {data.pendingVerifications.length === 0 ? (
                    <tr><td colSpan={3} className="px-8 py-12 text-center text-gray-400 font-medium italic">Queue is currently clear. Excellent.</td></tr>
                  ) : (
                    data.pendingVerifications.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <img src={p.imageUrl} className="w-14 h-14 rounded-2xl object-cover" />
                            <div>
                              <p className="font-black text-gray-900">{p.name}</p>
                              <p className="text-xs text-gray-400 font-bold uppercase">by {p.sellerName}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-center">
                          <span className="text-sm font-black text-orange-600">{p.carbonFootprint}kg</span>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex justify-end gap-2">
                            <button className="p-2 text-gray-400 hover:text-emerald-500 transition-colors"><Eye className="w-5 h-5" /></button>
                            <button onClick={() => handleVerify(p.id)} className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-xl text-xs font-black transition-all">Approve</button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Activity Log */}
          <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm p-8">
            <h2 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
              <Activity className="w-6 h-6 text-indigo-500" />
              Platform Activity Log
            </h2>
            <div className="space-y-6">
              {data.activityLog.slice(0, 10).map((log, i) => (
                <div key={log.id} className="flex gap-4 group">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center font-black text-gray-400 text-xs group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">{log.user[0]}</div>
                    {i !== 9 && <div className="absolute top-10 left-1/2 w-px h-6 bg-gray-100"></div>}
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="text-sm font-black text-gray-800">{log.action}</p>
                    <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase mt-1">
                      <span>{log.user}</span>
                      <span>•</span>
                      <span>{new Date(log.time).toLocaleTimeString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Charts */}
          <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
            <h2 className="text-lg font-black text-gray-900 mb-8">User Segments</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={data.userDistribution} innerRadius={60} outerRadius={85} paddingAngle={8} dataKey="value" stroke="none">
                    {data.userDistribution.map((_, i) => <Cell key={i} fill={['#10b981', '#6366f1', '#f59e0b'][i % 3]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-8 flex flex-col gap-3">
               {data.userDistribution.map((seg, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ['#10b981', '#6366f1', '#f59e0b'][i] }}></div>
                    <span className="text-[10px] font-black text-gray-500 uppercase">{seg.name}</span>
                  </div>
                  <span className="font-black text-gray-900">{seg.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
            <h2 className="text-lg font-black text-gray-900 mb-8">Revenue Leaderboard</h2>
            <div className="space-y-4">
              {data.topSellers.map((s, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl group hover:bg-emerald-50 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-black text-gray-300 group-hover:text-emerald-400">#{(i+1).toString().padStart(2,'0')}</span>
                    <span className="text-sm font-black text-gray-700">{s.name}</span>
                  </div>
                  <span className="text-sm font-black text-emerald-600">${s.revenue.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
