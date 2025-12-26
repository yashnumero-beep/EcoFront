
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiService } from '../services/apiService';
import { useAuth } from '../context/AuthContext';
import { CartItem } from '../types';
import { Trash2, ShoppingBag, Leaf, ArrowRight } from 'lucide-react';
import { ECO_COLORS } from '../constants';

export const Cart: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) loadCart();
  }, [user]);

  const loadCart = async () => {
    setLoading(true);
    const data = await apiService.getCart(user!.id);
    setItems(data);
    setLoading(false);
  };

  const total = items.reduce((acc, i) => acc + (i.price * i.quantity), 0);
  const carbon = items.reduce((acc, i) => acc + (i.carbonFootprint * i.quantity), 0);

  if (items.length === 0 && !loading) return (
    <div className="text-center py-20">
      <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
      <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
      <p className="text-gray-500 mb-8">Discover sustainable products in the marketplace.</p>
      <Link to="/shop" className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold">Start Shopping</Link>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-2xl border flex gap-4">
              <img src={item.imageUrl} className="w-24 h-24 rounded-xl object-cover" alt="" />
              <div className="flex-1">
                <div className="flex justify-between">
                  <h3 className="font-bold text-gray-900">{item.productName}</h3>
                  <button className="text-gray-400 hover:text-red-500"><Trash2 className="w-5 h-5" /></button>
                </div>
                <p className="text-sm text-gray-500 mb-2">{item.category}</p>
                <div className="flex items-center gap-4">
                    <span className="font-bold text-emerald-600">${item.price.toFixed(2)}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full text-white font-bold" style={{ backgroundColor: ECO_COLORS[item.ecoRating] }}>{item.ecoRating}</span>
                    <span className="text-xs text-gray-400 flex items-center gap-1"><Leaf className="w-3 h-3" /> {item.carbonFootprint}kg CO₂</span>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center">
                <input type="number" min="1" className="w-12 text-center border rounded p-1" value={item.quantity} onChange={() => {}} />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-2xl border h-fit sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-bold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-emerald-600">
                    <span className="font-medium flex items-center gap-1"><Leaf className="w-4 h-4" /> Carbon Footprint</span>
                    <span className="font-bold">{carbon.toFixed(1)}kg</span>
                </div>
                <div className="flex justify-between border-t pt-4">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-xl font-black">${total.toFixed(2)}</span>
                </div>
            </div>
            <button onClick={() => navigate('/checkout')} className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700">
                Proceed to Checkout <ArrowRight className="w-5 h-5" />
            </button>
        </div>
      </div>
    </div>
  );
};
