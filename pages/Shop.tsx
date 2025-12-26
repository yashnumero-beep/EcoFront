
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { apiService } from '../services/apiService';
import { useAuth } from '../context/AuthContext';
import { Product, EcoRating } from '../types';
import { CATEGORIES, ECO_COLORS } from '../constants';
import { Filter, SlidersHorizontal, ShoppingCart, Heart, ShieldCheck, Info, X, Leaf, Box, Truck, Recycle, Trash2 } from 'lucide-react';

export const Shop: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filters = {
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    minPrice: Number(searchParams.get('minPrice')) || 0,
    maxPrice: Number(searchParams.get('maxPrice')) || 500,
    minCarbon: Number(searchParams.get('minCarbon')) || 0,
    maxCarbon: Number(searchParams.get('maxCarbon')) || 50,
    sortBy: searchParams.get('sortBy') || 'newest',
    featured: searchParams.get('featured') === 'true'
  };

  useEffect(() => {
    loadProducts();
  }, [searchParams]);

  const loadProducts = async () => {
    setLoading(true);
    const data = await apiService.getProducts(filters);
    setProducts(data);
    setLoading(false);
  };

  const updateFilters = (updates: any) => {
    const nextParams = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (v === '' || v === undefined) nextParams.delete(k);
      else nextParams.set(k, String(v));
    });
    setSearchParams(nextParams);
  };

  const handleAddToCart = async (p: Product) => {
    if (!user) return navigate('/login');
    await apiService.addToCart(user.id, p.id, 1);
    alert(`Added ${p.name} to cart!`);
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 min-h-screen">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-72 space-y-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm sticky top-24">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-emerald-600" />
              <h2 className="font-black text-gray-800 uppercase text-xs tracking-widest">Filters</h2>
            </div>
            <button onClick={() => setSearchParams({})} className="text-[10px] font-black text-gray-400 hover:text-emerald-600 uppercase">Clear</button>
          </div>

          <div className="space-y-8">
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 block">Category</label>
              <select 
                className="w-full p-3 bg-gray-50 border border-transparent focus:border-emerald-500 rounded-2xl text-sm font-bold outline-none transition-all"
                value={filters.category}
                onChange={(e) => updateFilters({ category: e.target.value })}
              >
                <option value="">All Categories</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 block">Price Range (${filters.maxPrice})</label>
              <input type="range" min="0" max="500" step="10" className="w-full accent-emerald-500" value={filters.maxPrice} onChange={(e) => updateFilters({ maxPrice: e.target.value })} />
            </div>

            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 block">Carbon Footprint ({filters.maxCarbon}kg)</label>
              <input type="range" min="0" max="50" step="1" className="w-full accent-emerald-500" value={filters.maxCarbon} onChange={(e) => updateFilters({ maxCarbon: e.target.value })} />
            </div>

            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative w-10 h-6">
                <input type="checkbox" className="sr-only peer" checked={filters.featured} onChange={e => updateFilters({ featured: e.target.checked })} />
                <div className="w-full h-full bg-gray-200 peer-checked:bg-emerald-500 rounded-full transition-all"></div>
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all peer-checked:translate-x-4"></div>
              </div>
              <span className="text-xs font-bold text-gray-600 group-hover:text-emerald-600 transition-colors">Featured Only</span>
            </label>
          </div>
        </div>
      </aside>

      {/* Main Grid */}
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-10">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Marketplace</h1>
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <SlidersHorizontal className="w-5 h-5 text-gray-400" />
            <select 
              className="p-3 bg-white border border-gray-100 rounded-2xl text-sm font-bold shadow-sm focus:ring-2 focus:ring-emerald-500/20 outline-none"
              value={filters.sortBy}
              onChange={(e) => updateFilters({ sortBy: e.target.value })}
            >
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="carbon_asc">Carbon: Low to High</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1,2,3,4,5,6].map(i => <div key={i} className="bg-white h-96 rounded-[32px] animate-pulse border border-gray-100 shadow-sm" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(p => (
              <div key={p.id} className="group bg-white rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden relative">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[10px] font-black text-white uppercase shadow-lg" style={{ backgroundColor: ECO_COLORS[p.ecoRating] }}>Eco {p.ecoRating}</span>
                  </div>
                  <button onClick={() => setSelectedProduct(p)} className="absolute bottom-4 right-4 p-3 bg-white/90 backdrop-blur shadow-xl rounded-2xl opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <Info className="w-5 h-5 text-emerald-600" />
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{p.category}</p>
                    {p.verified && <ShieldCheck className="w-4 h-4 text-emerald-500" />}
                  </div>
                  <h3 className="text-xl font-black text-gray-900 mb-1 line-clamp-1">{p.name}</h3>
                  <p className="text-gray-400 text-xs font-medium mb-6">by {p.sellerName}</p>

                  <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase">Price</p>
                      <p className="text-2xl font-black text-gray-900">${p.price}</p>
                    </div>
                    <button 
                      onClick={() => handleAddToCart(p)}
                      className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl hover:bg-emerald-600 hover:text-white transition-all shadow-sm active:scale-95"
                    >
                      <ShoppingCart className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-[40px] max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl animate-in zoom-in-95 duration-300">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors z-10">
              <X className="w-6 h-6 text-gray-400" />
            </button>
            
            <div className="flex flex-col md:flex-row h-full">
              <div className="md:w-1/2 p-8 h-full">
                <img src={selectedProduct.imageUrl} className="w-full h-96 object-cover rounded-[32px] shadow-2xl" />
              </div>
              <div className="md:w-1/2 p-12 space-y-8">
                <div>
                   <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full text-[10px] font-black text-white uppercase" style={{ backgroundColor: ECO_COLORS[selectedProduct.ecoRating] }}>Eco {selectedProduct.ecoRating} Rating</span>
                    {selectedProduct.verified && <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded-full flex items-center gap-1 uppercase"><ShieldCheck className="w-3 h-3" /> Verified Seller</span>}
                  </div>
                  <h2 className="text-4xl font-black text-gray-900 mb-2">{selectedProduct.name}</h2>
                  <p className="text-gray-500 leading-relaxed font-medium">{selectedProduct.description}</p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Sustainability Lifecycle</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: Box, label: 'Production', val: selectedProduct.manufacturing },
                      { icon: Truck, label: 'Shipping', val: selectedProduct.transportation },
                      { icon: Recycle, label: 'Packaging', val: selectedProduct.packaging },
                      { icon: Trash2, label: 'End Life', val: selectedProduct.disposal }
                    ].map((item, i) => (
                      <div key={i} className="bg-gray-50 p-4 rounded-3xl flex items-center gap-3">
                        <item.icon className="w-5 h-5 text-emerald-600" />
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase">{item.label}</p>
                          <p className="text-sm font-black text-gray-900">{item.val}kg CO₂e</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-8 border-t border-gray-100">
                  <p className="text-4xl font-black text-emerald-600">${selectedProduct.price}</p>
                  <button onClick={() => handleAddToCart(selectedProduct)} className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-emerald-500/20 hover:bg-emerald-700 transition-all active:scale-95">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
