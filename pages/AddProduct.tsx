
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../services/apiService';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES } from '../constants';
import { Package, Globe, Truck, Box, Recycle, Trash2, Upload, Image as ImageIcon, X } from 'lucide-react';

export const AddProduct: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    quantity: 0,
    category: CATEGORIES[0],
    manufacturing: 0,
    transportation: 0,
    packaging: 0,
    usage: 0,
    disposal: 0,
    imageBase64: ''
  });

  const totalCarbon = formData.manufacturing + formData.transportation + formData.packaging + formData.usage + formData.disposal;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Image size should be less than 2MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, imageBase64: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData({ ...formData, imageBase64: '' });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.imageBase64) {
      alert("Please upload a product image");
      return;
    }
    await apiService.addProduct({ ...formData, userId: user?.id });
    navigate('/dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-2">Add New Sustainable Product</h1>
      <p className="text-gray-500 mb-8">Products will be marked as 'Pending Verification' until reviewed by an admin.</p>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6 bg-white p-6 rounded-2xl border">
          <h2 className="font-bold flex items-center gap-2"><Package className="w-5 h-5" /> Basic Information</h2>
          
          {/* Image Upload Field */}
          <div>
            <label className="block text-sm font-semibold mb-2">Product Image</label>
            <div 
              onClick={() => !formData.imageBase64 && fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-xl h-48 flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden ${
                formData.imageBase64 ? 'border-emerald-500' : 'border-gray-300 hover:border-emerald-400 hover:bg-emerald-50'
              }`}
            >
              {formData.imageBase64 ? (
                <>
                  <img src={formData.imageBase64} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={(e) => { e.stopPropagation(); removeImage(); }}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-md"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <Upload className="w-10 h-10 text-gray-400 mb-2" />
                  <p className="text-sm font-medium text-gray-500">Click to upload image</p>
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 2MB</p>
                </>
              )}
            </div>
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleImageChange}
              accept="image/*"
              className="hidden"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Product Name</label>
            <input required type="text" className="w-full p-2 border rounded-lg" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Description</label>
            <textarea required rows={4} className="w-full p-2 border rounded-lg" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Price ($)</label>
              <input required type="number" step="0.01" className="w-full p-2 border rounded-lg" value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Stock Quantity</label>
              <input required type="number" className="w-full p-2 border rounded-lg" value={formData.quantity} onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Category</label>
            <select className="w-full p-2 border rounded-lg" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-6 bg-white p-6 rounded-2xl border">
          <h2 className="font-bold flex items-center gap-2"><Globe className="w-5 h-5 text-emerald-600" /> Carbon Lifecycle (kg CO₂e)</h2>
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center gap-4">
                <Box className="w-8 h-8 text-gray-400" />
                <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase">Manufacturing</label>
                    <input type="number" step="0.1" className="w-full p-1 border-b" value={formData.manufacturing} onChange={e => setFormData({...formData, manufacturing: parseFloat(e.target.value) || 0})} />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <Truck className="w-8 h-8 text-gray-400" />
                <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase">Transportation</label>
                    <input type="number" step="0.1" className="w-full p-1 border-b" value={formData.transportation} onChange={e => setFormData({...formData, transportation: parseFloat(e.target.value) || 0})} />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <Recycle className="w-8 h-8 text-gray-400" />
                <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase">Packaging</label>
                    <input type="number" step="0.1" className="w-full p-1 border-b" value={formData.packaging} onChange={e => setFormData({...formData, packaging: parseFloat(e.target.value) || 0})} />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <Trash2 className="w-8 h-8 text-gray-400" />
                <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase">Usage & Disposal</label>
                    <input type="number" step="0.1" className="w-full p-1 border-b" value={formData.usage + formData.disposal} onChange={e => setFormData({...formData, usage: parseFloat(e.target.value) || 0, disposal: 0})} />
                </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-emerald-50 rounded-xl">
            <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-emerald-800 text-sm">Estimated Carbon Total</span>
                <span className="text-xl font-black text-emerald-900">{totalCarbon.toFixed(2)}kg</span>
            </div>
            <div className="w-full bg-emerald-200 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-600 h-full" style={{ width: `${Math.min(100, (totalCarbon/10)*100)}%` }} />
            </div>
          </div>

          <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors mt-4 shadow-lg shadow-emerald-100">
            Submit for Verification
          </button>
        </div>
      </form>
    </div>
  );
};
