import { useState, useEffect } from 'react';
import { Award, TrendingUp, Coins, Shield } from 'lucide-react';
import { useWeb3 } from '../hooks/useWeb3';
import { getSellerByWallet, getSellerTransactions, getSellerRewards } from '../utils/supabase';


const SELLER_REGISTRY_ADDRESS = import.meta.env.VITE_SELLER_REGISTRY_ADDRESS || '';

interface SellerInfo {
  id: string;
  name: string;
  takealot_store_id: string;
  trust_score: number;
  has_trust_badge: boolean;
  delivery_stats_success_rate: number;
}

export const SellerDashboard = () => {
  const { address, isConnected } = useWeb3();
  const [seller, setSeller] = useState<SellerInfo | null>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [rewards, setRewards] = useState<any[]>([]);
  const [totalVTT, setTotalVTT] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isConnected && address) {
      loadSellerData();
    }
  }, [isConnected, address]);

  const loadSellerData = async () => {
    try {
      setLoading(true);
      // Placeholder usage to avoid unused variable warnings
      console.log("Seller Registry Address:", SELLER_REGISTRY_ADDRESS);


      const sellerData = await getSellerByWallet(address!);

      if (sellerData) {
        setSeller(sellerData);

        const txns = await getSellerTransactions(sellerData.id);
        setTransactions(txns || []);

        const vttRewards = await getSellerRewards(sellerData.id);
        setRewards(vttRewards || []);

        const total = vttRewards?.reduce((sum: number, r: any) => sum + r.amount, 0) || 0;
        setTotalVTT(total);
      }
    } catch (error) {
      console.error('Error loading seller data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isConnected) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600">Connect your wallet to view seller dashboard</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600">Loading seller data...</p>
      </div>
    );
  }

  if (!seller) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600">No seller profile found. Register to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">{seller.name}</h2>
        <p className="text-slate-600 mb-4">Store ID: {seller.takealot_store_id}</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Trust Score</p>
                <p className="text-3xl font-bold text-blue-600">{seller.trust_score}/100</p>
              </div>
              <Shield className="w-8 h-8 text-blue-400" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-teal-100 p-4 rounded-lg border-2 border-emerald-300 shadow-md hover:shadow-lg transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-700 mb-1 uppercase tracking-wide">Success Rate</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  {Math.round(seller.delivery_stats_success_rate)}%
                </p>
              </div>
              <div className="p-3 bg-emerald-200 rounded-lg shadow-md">
                <TrendingUp className="w-8 h-8 text-emerald-700" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-amber-100 p-4 rounded-lg border-2 border-orange-300 shadow-md hover:shadow-lg transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-700 mb-1 uppercase tracking-wide">VTT Rewards</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">{totalVTT.toFixed(0)}</p>
              </div>
              <div className="p-3 bg-orange-200 rounded-lg shadow-md">
                <Coins className="w-8 h-8 text-orange-700" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-violet-50 to-purple-100 p-4 rounded-lg border-2 border-purple-300 shadow-md hover:shadow-lg transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-700 mb-1 uppercase tracking-wide">Badge Status</p>
                <p className="text-lg font-bold text-purple-700">
                  {seller.has_trust_badge ? '✓ Verified' : '⏳ Not Yet'}
                </p>
              </div>
              <div className="p-3 bg-purple-200 rounded-lg shadow-md">
                <Award className="w-8 h-8 text-purple-700" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-6 shadow-md border-2 border-blue-200/50">
        <h3 className="text-xl font-bold bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent mb-4">Recent Transactions</h3>
        {transactions.length > 0 ? (
          <div className="space-y-2">
            {transactions.slice(0, 5).map((tx: any) => (
              <div key={tx.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-cyan-50 rounded-lg border border-cyan-200/50 hover:border-cyan-300 transition-colors">
                <div>
                  <p className="font-semibold text-slate-800">{tx.product_name}</p>
                  <p className="text-sm text-slate-600">
                    Amount: {tx.amount} | Status: {tx.status}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-bold transition-all ${
                  tx.delivery_confirmed
                    ? 'bg-gradient-to-r from-emerald-200 to-teal-200 text-emerald-800 border border-emerald-400'
                    : 'bg-gradient-to-r from-amber-200 to-orange-200 text-amber-800 border border-amber-400'
                }`}>
                  {tx.delivery_confirmed ? '✓ Delivered' : '⏳ Pending'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-600">No transactions yet</p>
        )}
      </div>

      <div className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-6 shadow-md border-2 border-blue-200/50">
        <h3 className="text-xl font-bold bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent mb-4">VTT Rewards History</h3>
        {rewards.length > 0 ? (
          <div className="space-y-2">
            {rewards.slice(0, 5).map((reward: any) => (
              <div key={reward.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-cyan-50 rounded-lg border border-cyan-200/50 hover:border-cyan-300 transition-colors">
                <div>
                  <p className="font-semibold text-slate-800">+{reward.amount} VTT</p>
                  <p className="text-sm text-slate-600">
                    {new Date(reward.created_at).toLocaleDateString()}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-bold transition-all ${
                  reward.claimed
                    ? 'bg-gradient-to-r from-cyan-200 to-blue-200 text-cyan-800 border border-cyan-400'
                    : 'bg-gradient-to-r from-slate-200 to-slate-300 text-slate-800 border border-slate-400'
                }`}>
                  {reward.claimed ? '✓ Claimed' : '⏳ Pending'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-600">No rewards yet</p>
        )}
      </div>
    </div>
  );
};