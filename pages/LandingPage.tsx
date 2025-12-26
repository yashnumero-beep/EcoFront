
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../services/apiService';
import { Product } from '../types';
import { Leaf, Globe, ShoppingBag, ShieldCheck, ArrowRight, Zap } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const [featured, setFeatured] = useState<Product[]>([]);

  useEffect(() => {
    apiService.getProducts({ featured: true }).then(setFeatured);
  }, []);

  return (
    <div className="-mt-8 space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden rounded-3xl">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542601906-973be30ed35f?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-60 grayscale-[20%]"
            alt="Sustainability"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 to-teal-900/60" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl px-4">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-emerald-500/30 mb-8">
            <Zap className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-bold tracking-wide uppercase">Join the Green Revolution</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            The Future of Commerce is <span className="text-emerald-400">Carbon-Aware</span>
          </h1>
          <p className="text-lg md:text-xl text-emerald-50/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Shop your values. Track your impact. EcoBazaar helps you discover sustainable products with real-time carbon tracking and verified eco-ratings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop" className="bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-4 rounded-2xl font-black text-lg transition-all shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2">
              Start Shopping <ArrowRight className="w-6 h-6" />
            </Link>
            <Link to="/register" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-2xl font-bold text-lg transition-all">
              Become a Seller
            </Link>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="text-center group">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-all transform group-hover:-translate-y-2">
            <Leaf className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-black mb-4 text-gray-900">Carbon Tracking</h3>
          <p className="text-gray-500 leading-relaxed">Every product comes with a detailed carbon lifecycle breakdown—from factory to your door.</p>
        </div>
        <div className="text-center group">
          <div className="w-20 h-20 bg-teal-100 text-teal-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-teal-500 group-hover:text-white transition-all transform group-hover:-translate-y-2">
            <ShieldCheck className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-black mb-4 text-gray-900">Verified Quality</h3>
          <p className="text-gray-500 leading-relaxed">Our admin team manually verifies eco-claims to ensure you're getting truly sustainable goods.</p>
        </div>
        <div className="text-center group">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-all transform group-hover:-translate-y-2">
            <Globe className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-black mb-4 text-gray-900">Gamified Impact</h3>
          <p className="text-gray-500 leading-relaxed">Unlock achievements and level up your badge as you reduce your personal carbon footprint.</p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-900 py-24 -mx-8 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black text-white mb-4">Carbon-Conscious Favorites</h2>
              <p className="text-emerald-50/50">Curated products with the lowest environmental impact.</p>
            </div>
            <Link to="/shop" className="text-emerald-400 font-bold hover:underline flex items-center gap-2">
              Browse All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.length > 0 ? featured.map(p => (
              <Link key={p.id} to={`/shop?id=${p.id}`} className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-colors">
                <img src={p.imageUrl} className="w-full aspect-square object-cover rounded-xl mb-4" />
                <h4 className="text-white font-bold mb-1 truncate">{p.name}</h4>
                <div className="flex justify-between items-center">
                  <span className="text-emerald-400 font-black">${p.price}</span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold uppercase">Eco {p.ecoRating}</span>
                </div>
              </Link>
            )) : (
              <p className="text-white/40 col-span-full text-center py-12">Start adding featured products to see them here.</p>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-4 text-center">
        <div className="bg-emerald-500 rounded-[40px] p-12 md:p-20 text-white shadow-2xl shadow-emerald-500/20">
          <h2 className="text-4xl md:text-5xl font-black mb-8">Ready to reduce your footprint?</h2>
          <p className="text-emerald-50 mb-12 text-lg max-w-xl mx-auto">
            Create an account today and get your first carbon-neutral badge. Join over 1,200 conscious shoppers.
          </p>
          <Link to="/register" className="bg-white text-emerald-600 px-12 py-5 rounded-2xl font-black text-xl hover:bg-emerald-50 transition-all inline-block">
            Join the Marketplace
          </Link>
        </div>
      </section>
    </div>
  );
};
