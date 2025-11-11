import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, BarChart2 } from 'lucide-react';

interface SellerDashboardPageProps {
  storeName: string;
}

const SellerDashboardPage: React.FC<SellerDashboardPageProps> = ({ storeName }) => {
  // Mock data for metrics and chart
  const trustScore = 92;
  const fraudFlags = 0;
  const vttTokensEarned = 340;
  const conversionRateLift = 18;

  // Mock data for monthly trust growth (simple array for demonstration)
  const monthlyTrustGrowth = [80, 82, 85, 88, 90, 92];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-xl shadow-blue-500/20 border border-blue-200/50"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">Welcome, {storeName}!</h2>
        <div className="flex items-center bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 px-4 py-2 rounded-full font-semibold text-lg shadow-md border border-emerald-300">
          <ShieldCheck className="w-6 h-6 mr-2" />
          VeriChain Verified
        </div>
      </div>

      <p className="text-slate-600 mb-8 font-medium">Your trusted store overview.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-cyan-50 to-blue-100 p-6 rounded-lg shadow-md border-2 border-cyan-300 hover:shadow-lg hover:shadow-cyan-400/30 transition-all"
        >
          <h3 className="text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wide">Trust Score</h3>
          <p className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">{trustScore}/100</p>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-emerald-50 to-teal-100 p-6 rounded-lg shadow-md border-2 border-emerald-300 hover:shadow-lg hover:shadow-emerald-400/30 transition-all"
        >
          <h3 className="text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wide">Fraud Flags</h3>
          <p className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">{fraudFlags}</p>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-purple-50 to-pink-100 p-6 rounded-lg shadow-md border-2 border-purple-300 hover:shadow-lg hover:shadow-purple-400/30 transition-all"
        >
          <h3 className="text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wide">VTT Tokens Earned</h3>
          <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{vttTokensEarned}</p>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-rose-50 to-orange-100 p-6 rounded-lg shadow-md border-2 border-rose-300 hover:shadow-lg hover:shadow-rose-400/30 transition-all"
        >
          <h3 className="text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wide">Conversion Rate Lift</h3>
          <p className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">+{conversionRateLift}%</p>
        </motion.div>
      </div>

      <div className="bg-gradient-to-br from-slate-50 to-cyan-50 p-8 rounded-xl shadow-md border-2 border-cyan-200/50 hover:border-cyan-300 transition-colors">
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center mr-3 shadow-md">
            <BarChart2 className="w-5 h-5 text-white" />
          </div>
          Monthly Trust Growth
        </h3>
        {/* Simple mock chart - in a real app, this would be a charting library */}
        <div className="flex items-end h-32 mt-6 gap-1">
          {monthlyTrustGrowth.map((score, index) => (
            <motion.div
              key={index}
              whileHover={{ scaleY: 1.1 }}
              className="flex-1 bg-gradient-to-t from-cyan-500 to-blue-400 mx-0.5 rounded-t-lg shadow-md hover:shadow-lg cursor-pointer transition-shadow"
              style={{ height: `${score - 70}%` }}
            >
              <span className="sr-only">Month {index + 1}: {score}</span>
            </motion.div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-slate-600 mt-3 font-semibold">
          <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
        </div>
      </div>
    </motion.div>
  );
};

export default SellerDashboardPage;