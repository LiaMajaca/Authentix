import { useState } from 'react';
import { useWeb3 } from '../hooks/useWeb3';
import { createSellerProfile, submitVerification } from '../utils/supabase';

interface FormData {
  name: string;
  takealotStoreId: string;
  email: string;
  deliverySuccessRate: number;
}

export const SellerRegistration = ({ onSuccess }: { onSuccess: () => void }) => {
  const { address, isConnected } = useWeb3();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    takealotStoreId: '',
    email: '',
    deliverySuccessRate: 85,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'deliverySuccessRate' ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected || !address) {
      setError('Wallet not connected');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const aiTrustScore = Math.min(95, Math.round(formData.deliverySuccessRate * 1.1));

      const profile = await createSellerProfile({
        user_id: address,
        name: formData.name,
        takealot_store_id: formData.takealotStoreId,
        email: formData.email,
        wallet_address: address,
        delivery_stats_success_rate: formData.deliverySuccessRate,
        trust_score: aiTrustScore,
        has_trust_badge: aiTrustScore >= 80,
      });

      await submitVerification({
        seller_id: profile.id,
        submission_status: 'verified',
        ai_trust_score: aiTrustScore,
        verification_data: {
          storeName: formData.name,
          storeId: formData.takealotStoreId,
          successRate: formData.deliverySuccessRate,
          verifiedAt: new Date().toISOString(),
        },
        verified_at: new Date().toISOString(),
      });

      setFormData({
        name: '',
        takealotStoreId: '',
        email: '',
        deliverySuccessRate: 85,
      });
      onSuccess();
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Registration failed';
      setError(errorMsg);
      console.error('Registration error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isConnected) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
        <p className="text-slate-700">Connect your wallet to register as a seller</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Seller Registration</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Store Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            placeholder="Your store name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Takealot Store ID
          </label>
          <input
            type="text"
            name="takealotStoreId"
            value={formData.takealotStoreId}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            placeholder="Your Takealot store ID"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            placeholder="contact@store.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Delivery Success Rate (%) - This determines your initial trust score
          </label>
          <select
            name="deliverySuccessRate"
            value={formData.deliverySuccessRate}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value={75}>75% (Trust Score: ~82)</option>
            <option value={80}>80% (Trust Score: ~88)</option>
            <option value={85}>85% (Trust Score: ~93)</option>
            <option value={90}>90% (Trust Score: ~95)</option>
            <option value={95}>95% (Trust Score: ~95)</option>
          </select>
          <p className="mt-2 text-sm text-slate-600 bg-blue-50 p-3 rounded-lg">
            AI Trust Score will be automatically calculated based on your delivery success rate.
            Score ≥80 earns you a VeriChain Trust Badge!
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-2 rounded-lg font-medium transition-colors"
        >
          {loading ? 'Registering...' : 'Register as Seller'}
        </button>
      </form>
    </div>
  );
};
