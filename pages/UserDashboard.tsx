
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/apiService';
import { UserDashboardData, EcoRating, Achievement } from '../types';
import { ECO_COLORS } from '../constants';
import { 
  Trophy, TrendingUp, ShoppingBag, Leaf, 
  ChevronRight, Award, Info, AlertTriangle,
  LayoutGrid, List, CheckCircle2, Star, Zap
} from 'lucide-react';
import { 
  LineChart, Line, PieChart, Pie, Cell, 
  ResponsiveContainer, XAxis, YAxis, Tooltip, BarChart, Bar, CartesianGrid 
} from 'recharts';

export const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const [data, setData] = useState<UserDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'achievements' | 'tips'>('overview');

  useEffect(() => {
    if (user) {
      loadDashboard();
      const interval = setInterval(loadDashboard, 30000); // 30s polling
      return () => clearInterval(interval);
    }
  }, [user]);

  const loadDashboard = async () => {
    const d = await apiService.getUserDashboard(user!.id);
    setData(d);
    setLoading(false);
  };

  if (loading || !data) return (
    <div className="flex flex-col items-center justify-center h-96">
      <Leaf className="w-12 h-12 text-emerald-500 animate-bounce mb-4" />
      <p className="text-gray-500 font-medium animate-pulse">Calculating your eco-impact...</p>
    </div>
  );

  const groupedAchievements = data.achievements.reduce((acc, ach) => {
    if (!acc[ach.category]) acc[ach.category] = [];
    acc[ach.category].push(ach);
    return acc;
  }, {} as Record<string, Achievement[]>);

  return (
    <div className="space-y-8">
      {/* Header & Role Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-1 tracking-tight">Eco Dashboard</h1>
          <p className="text-gray-500 font-medium">Hello, {user?.fullName}. You've saved {data.carbonSaved.toFixed(1)}kg of CO₂ so far!</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-white px-6 py-3 rounded-2xl border shadow-sm flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Current Badge</p>
              <p className="text-sm font-black text-emerald-700">{data.badge}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Eco Score', value: data.ecoScore, icon: Trophy, color: 'text-amber-500', bg: 'bg-amber-50', sub: 'Points' },
          { label: 'Carbon Saved', value: data.carbonSaved.toFixed(1), icon: Leaf, color: 'text-emerald-500', bg: 'bg-emerald-50', sub: 'kg CO₂e' },
          { label: 'Green Purchases', value: data.greenPurchasesCount, icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-50', sub: 'Verified Items' },
          { label: 'Global Rank', value: '#1,242', icon: Zap, color: 'text-purple-500', bg: 'bg-purple-50', sub: 'of 5,800' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border shadow-sm group hover:shadow-md transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-2xl font-black text-gray-900">{stat.value}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tab Navigation for high-density sections */}
      <div className="flex gap-2 p-1.5 bg-gray-100 rounded-2xl w-fit">
        {[
          { id: 'overview', icon: LayoutGrid, label: 'Overview' },
          { id: 'achievements', icon: Star, label: `Achievements (${data.achievements.filter(a => a.unlocked).length}/18)` },
          { id: 'tips', icon: Info, label: `Carbon Tips (8)` }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === tab.id ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4">
          <div className="lg:col-span-2 space-y-8">
            {/* 12-Month Carbon Trend Chart */}
            <div className="bg-white p-8 rounded-[32px] border shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-emerald-500" />
                  12-Month Carbon Timeline
                </h3>
                <span className="text-xs font-bold bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full uppercase">kg CO₂e / Month</span>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.carbonTrend}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 600 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 600 }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', padding: '12px' }}
                      itemStyle={{ fontWeight: 800, color: '#10b981' }}
                    />
                    <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={4} dot={{ r: 6, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8, strokeWidth: 0 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Pie Chart: Category Breakdown */}
              <div className="bg-white p-8 rounded-[32px] border shadow-sm">
                <h3 className="text-lg font-black text-gray-900 mb-6">Carbon by Category</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={data.categoryBreakdown} innerRadius={70} outerRadius={90} paddingAngle={8} dataKey="value" stroke="none">
                        {data.categoryBreakdown.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={['#10b981', '#0d9488', '#34d399', '#fbbf24', '#f97316'][index % 5]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 flex flex-wrap gap-3 justify-center">
                  {data.categoryBreakdown.map((c, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ['#10b981', '#0d9488', '#34d399', '#fbbf24', '#f97316'][i % 5] }} />
                      <span className="text-[10px] font-bold text-gray-500 uppercase">{c.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bar Chart: Rating Distribution */}
              <div className="bg-white p-8 rounded-[32px] border shadow-sm">
                <h3 className="text-lg font-black text-gray-900 mb-6">Eco Rating Distribution</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.ecoRatingDistribution}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="rating" axisLine={false} tickLine={false} tick={{ fontWeight: 700 }} />
                      <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                        {data.ecoRatingDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={ECO_COLORS[entry.rating]} />
                        ))}
                      </Bar>
                      <Tooltip cursor={{ fill: '#f8fafc' }} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Recent Activity Summary */}
          <div className="space-y-8">
            <div className="bg-white rounded-[32px] border shadow-sm overflow-hidden">
              <div className="p-6 border-b flex justify-between items-center">
                <h3 className="font-black text-gray-900">Recent Orders</h3>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
              <div className="divide-y">
                {data.recentOrders.map(order => (
                  <div key={order.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-sm font-black text-gray-900">{order.id}</p>
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 uppercase">{order.status}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 font-medium">
                      <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                      <span className="text-emerald-700 font-bold">{order.totalCarbon.toFixed(1)}kg Saved</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top 3 Tips Preview */}
            <div className="bg-emerald-600 rounded-[32px] p-8 text-white shadow-xl shadow-emerald-500/20">
              <Zap className="w-10 h-10 mb-6 text-emerald-300" />
              <h3 className="text-xl font-black mb-4">Top Carbon Tip</h3>
              <p className="text-emerald-50 text-sm font-medium leading-relaxed mb-6">
                {data.carbonTips[0].message}
              </p>
              <button 
                onClick={() => setActiveTab('tips')}
                className="w-full bg-white text-emerald-700 py-3 rounded-2xl font-black text-sm hover:bg-emerald-50 transition-colors"
              >
                View 7 More Tips
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'achievements' && (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4">
          {Object.entries(groupedAchievements).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-xl font-black text-gray-900 mb-6 px-2">{category}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map(ach => (
                  <div key={ach.id} className={`bg-white p-6 rounded-3xl border shadow-sm relative overflow-hidden transition-all duration-300 ${ach.unlocked ? 'border-emerald-200' : 'opacity-60 grayscale'}`}>
                    {ach.unlocked && <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-50 rounded-bl-[40px] flex items-center justify-center"><CheckCircle2 className="w-6 h-6 text-emerald-500" /></div>}
                    <div className="text-4xl mb-4">{ach.icon}</div>
                    <h4 className="font-black text-gray-900 mb-1">{ach.name}</h4>
                    <p className="text-xs text-gray-500 font-medium mb-6 leading-relaxed">{ach.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-400">
                        <span>Progress</span>
                        <span>{Math.floor(ach.progress)} / {ach.target}</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-1000 ${ach.unlocked ? 'bg-emerald-500' : 'bg-amber-400'}`}
                          style={{ width: `${Math.min(100, (ach.progress / ach.target) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'tips' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4">
          {data.carbonTips.map((tip, i) => (
            <div key={i} className={`p-8 rounded-[40px] border shadow-sm transition-all hover:scale-[1.02] ${
              tip.priority === 'HIGH' ? 'bg-orange-50/50 border-orange-100' : 
              tip.priority === 'MEDIUM' ? 'bg-blue-50/50 border-blue-100' : 'bg-gray-50/50 border-gray-100'
            }`}>
              <div className="flex justify-between items-start mb-6">
                <div className={`text-4xl p-4 bg-white rounded-3xl shadow-sm`}>
                  {tip.icon}
                </div>
                <div className="flex flex-col items-end gap-2">
                   <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    tip.priority === 'HIGH' ? 'bg-orange-200 text-orange-700' : 
                    tip.priority === 'MEDIUM' ? 'bg-blue-200 text-blue-700' : 'bg-gray-200 text-gray-700'
                  }`}>
                    {tip.priority} Priority
                  </span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{tip.category}</span>
                </div>
              </div>
              <p className="text-lg font-bold text-gray-900 leading-relaxed">
                {tip.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
