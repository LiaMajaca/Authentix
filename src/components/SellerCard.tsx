import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

interface SellerCardProps {
  name: string;
  trustScore: number;
  imageUrl: string;
}

const SellerCard: React.FC<SellerCardProps> = ({ name, trustScore, imageUrl }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-lg shadow-blue-500/20 p-6 text-center border border-blue-200/50 hover:shadow-xl hover:shadow-blue-400/30 transition-all duration-300 group hover:-translate-y-1"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
        <img src={imageUrl} alt={name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-cyan-300 shadow-lg" />
      </div>
      <h3 className="text-xl font-semibold bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent mb-2">{name}</h3>
      <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 text-sm font-semibold px-3 py-1 rounded-full mb-3 border border-emerald-300">
        <ShieldCheck className="w-4 h-4 mr-1" />
        Trust Score: {trustScore}/100
      </div>
      <p className="text-slate-600 text-sm font-medium">Verified on VeriChain</p>
    </motion.div>
  );
};

export default SellerCard;