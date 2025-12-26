
import React, { useState, useEffect } from 'react';
import { apiService } from '../services/apiService';
import { useAuth } from '../context/AuthContext';
import { Product } from '../types';
import { Heart, ShoppingCart, Trash2, ArrowLeft, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ECO_COLORS } from '../constants';

export const Wishlist: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    loadWishlist();
  }, [user]);

  const loadWishlist = async () => {
    setLoading(true);
    if (user) {
      const data = await apiService.getWishlist(user.id);
      setProducts(data);
    }
    setLoading(false);
  };

  const handleRemove = async (productId: string) => {
    if (!user) return;
    await apiService.toggleWishlist(user.id, productId);
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  const handleAddToCart = async (productId: string) => {
    if (!user) return;
    await apiService.addToCart(user.id, productId, 1);
    alert('Added to cart!');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 text-emerald-500 animate-spin" />
        <p className="mt-4 text-gray-500">Loading your favorites...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link to="/shop" className="text-sm text-emerald-600 font-bold flex items-center gap-1 mb-2 hover:underline">
            <ArrowLeft className="w-4 h-4" /> Back to Shop
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
        </div>
        <div className="bg-emerald-50 px-4 py-2 rounded-full">
          <span className="text-emerald-700 font-bold text-sm">{products.length} Items Saved</span>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-3xl border border-dashed border-gray-200 p-16 text-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-10 h-10 text-gray-300" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto">
            You haven't saved any products yet. Explore our sustainable marketplace and save items you love!
          </p>
          <Link 
            to="/shop" 
            className="inline-flex items-center justify-center bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-100"
          >
            Start Exploring
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-[16/9] relative overflow-hidden">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3">
                  <span 
                    className="px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase"
                    style={{ backgroundColor: ECO_COLORS[product.ecoRating] }}
                  >
                    Eco {product.ecoRating}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-gray-900 line-clamp-1">{product.name}</h3>
                    <p className="text-xs text-gray-500">{product.category}</p>
                  </div>
                  <span className="font-bold text-gray-900">${product.price.toFixed(2)}</span>
                </div>
                
                <div className="bg-gray-50 p-3 rounded-xl mb-4 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Carbon Impact</span>
                    <span className="text-xs font-bold text-gray-700">{product.carbonFootprint}kg CO₂e</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => handleAddToCart(product.id)}
                    className="flex-1 bg-emerald-600 text-white py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                  </button>
                  <button 
                    onClick={() => handleRemove(product.id)}
                    className="p-2.5 border border-red-100 text-red-500 rounded-xl hover:bg-red-50 transition-colors"
                    title="Remove from Wishlist"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
