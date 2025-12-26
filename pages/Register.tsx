
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiService } from '../services/apiService';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { UserPlus, Mail, Lock, User, Shield } from 'lucide-react';

export const Register: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: UserRole.USER as UserRole
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const user = await apiService.register(formData);
      login(user);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
            <div className="inline-flex p-3 bg-emerald-100 text-emerald-600 rounded-2xl mb-4">
                <UserPlus className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Join EcoBazaar</h1>
            <p className="text-gray-500">Start your sustainable journey today</p>
        </div>

        {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm font-medium">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input required type="text" className="w-full pl-10 pr-4 py-2 border rounded-xl" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input required type="email" className="w-full pl-10 pr-4 py-2 border rounded-xl" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Role</label>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setFormData({...formData, role: UserRole.USER})} className={`p-3 border rounded-xl text-sm font-bold ${formData.role === UserRole.USER ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-white'}`}>Shopper</button>
              <button type="button" onClick={() => setFormData({...formData, role: UserRole.SELLER})} className={`p-3 border rounded-xl text-sm font-bold ${formData.role === UserRole.SELLER ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-white'}`}>Seller</button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input required type="password" placeholder="••••••••" className="w-full pl-10 pr-4 py-2 border rounded-xl" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
            </div>
          </div>
          <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors">Create Account</button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account? <Link to="/login" className="text-emerald-600 font-bold">Login here</Link>
        </p>
      </div>
    </div>
  );
};
