
import React, { useEffect, useState } from 'react';
import { apiService } from '../services/apiService';
import { Product } from '../types';
import { useAuth } from '../context/AuthContext';
import { Package, Plus, Search, ShieldCheck, Clock, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ECO_COLORS } from '../constants';

export const SellerProducts: React.FC = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) loadProducts();
  }, [user]);

  const loadProducts = async () => {
    setLoading(true);
    const data = await apiService.getProducts({ sellerId: user!.id });
    setProducts(data);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-gray-900">My Inventory</h1>
          <p className="text-gray-500">Manage and track your sustainable products.</p>
        </div>
        <Link 
            to="/seller/add-product" 
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl font-black flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
        >
            <Plus className="w-5 h-5" /> Add Product
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(p => (
          <div key={p.id} className="bg-white rounded-3xl border overflow-hidden shadow-sm group">
            <div className="aspect-square relative overflow-hidden">
                <img src={p.imageUrl} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3">
                    <span 
                        className="px-2 py-1 rounded-lg text-[10px] font-black text-white uppercase"
                        style={{ backgroundColor: ECO_COLORS[p.ecoRating] }}
                    >
                        Eco {p.ecoRating}
                    </span>
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Link to="/shop" className="bg-white p-3 rounded-full text-gray-900 shadow-xl">
                        <ExternalLink className="w-5 h-5" />
                    </Link>
                </div>
            </div>
            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-900 truncate flex-1">{p.name}</h3>
                    <span className="font-black text-emerald-600 ml-2">${p.price}</span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                    {p.status === 'verified' ? (
                        <span className="flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                            <ShieldCheck className="w-3 h-3" /> VERIFIED
                        </span>
                    ) : (
                        <span className="flex items-center gap-1 text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                            <Clock className="w-3 h-3" /> PENDING
                        </span>
                    )}
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{p.category}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t pt-4">
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase">In Stock</p>
                        <p className="font-bold text-gray-900">{p.quantity}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase">Carbon</p>
                        <p className="font-bold text-gray-900">{p.carbonFootprint}kg</p>
                    </div>
                </div>
            </div>
          </div>
        ))}

        {products.length === 0 && !loading && (
            <div className="col-span-full bg-gray-50 border-2 border-dashed rounded-[40px] p-24 text-center">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">No products yet</h3>
                <p className="text-gray-500 mb-8">Start your sustainability journey by adding your first item.</p>
                <Link to="/seller/add-product" className="text-emerald-600 font-black hover:underline">Add First Product</Link>
            </div>
        )}
      </div>
    </div>
  );
};
