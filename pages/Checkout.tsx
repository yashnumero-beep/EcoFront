
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../services/apiService';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, Truck, CreditCard, ShieldCheck } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    address: '',
    phone: '',
    paymentMethod: 'Credit Card' as 'Credit Card' | 'COD'
  });

  const handleOrder = async () => {
    try {
        await apiService.createOrder(user!.id, formData);
        setStep(3);
        setTimeout(() => navigate('/dashboard'), 3000);
    } catch (e) {
        alert("Checkout failed");
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12">
      {/* Wizard Header */}
      <div className="flex items-center justify-between mb-12 relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10" />
        {[1, 2, 3].map(s => (
          <div key={s} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= s ? 'bg-emerald-500 text-white' : 'bg-white border-2 border-gray-200 text-gray-400'}`}>
            {s}
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-2xl border shadow-sm">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2"><Truck className="w-6 h-6 text-emerald-600" /> Shipping Details</h2>
            <div>
              <label className="block text-sm font-semibold mb-2">Delivery Address</label>
              <textarea required rows={3} className="w-full p-3 border rounded-xl" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} placeholder="123 Green St, Eco City" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Phone Number</label>
              <input required type="text" className="w-full p-3 border rounded-xl" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+1 234 567 890" />
            </div>
            <button onClick={() => setStep(2)} className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold">Continue to Payment</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2"><CreditCard className="w-6 h-6 text-emerald-600" /> Payment Method</h2>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => setFormData({...formData, paymentMethod: 'Credit Card'})} className={`p-4 border rounded-xl text-left ${formData.paymentMethod === 'Credit Card' ? 'border-emerald-500 bg-emerald-50' : ''}`}>
                <div className="font-bold">Credit Card</div>
                <div className="text-xs text-gray-500">Secure Payment Gateway</div>
              </button>
              <button onClick={() => setFormData({...formData, paymentMethod: 'COD'})} className={`p-4 border rounded-xl text-left ${formData.paymentMethod === 'COD' ? 'border-emerald-500 bg-emerald-50' : ''}`}>
                <div className="font-bold">COD</div>
                <div className="text-xs text-gray-500">Cash on Delivery</div>
              </button>
            </div>
            <div className="flex items-center gap-2 p-4 bg-gray-50 rounded-xl">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-medium text-gray-600">Your carbon-offset contribution is included.</span>
            </div>
            <button onClick={handleOrder} className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold">Complete Order</button>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-8 space-y-4">
            <CheckCircle className="w-20 h-20 text-emerald-500 mx-auto" />
            <h2 className="text-3xl font-bold">Order Confirmed!</h2>
            <p className="text-gray-500">Your sustainable package will be shipped shortly. Redirecting to dashboard...</p>
          </div>
        )}
      </div>
    </div>
  );
};
