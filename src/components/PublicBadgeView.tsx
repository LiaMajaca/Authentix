import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, X } from 'lucide-react';
import BlockchainExplorerModal from './BlockchainExplorerModal';

interface PublicBadgeViewProps {
  storeName: string;
}

const PublicBadgeView: React.FC<PublicBadgeViewProps> = ({ storeName }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const lastVerificationDate = "2024-07-20"; // Mock date

  const trustData = {
    trustScore: 92,
    fraudFlags: 0,
    vttTokensEarned: 340,
    conversionRateLift: 18,
    lastVerification: lastVerificationDate,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-md mx-auto bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-xl shadow-blue-500/20 border border-blue-200/50 text-center"
    >
      <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent mb-6">{storeName}</h2>
      <motion.div
        whileHover={{ scale: 1.05 }}
        onClick={() => setIsModalOpen(true)}
        className="inline-flex items-center bg-gradient-to-r from-emerald-200 to-teal-200 text-emerald-900 px-6 py-3 rounded-full font-bold text-lg shadow-lg shadow-emerald-400/50 cursor-pointer hover:shadow-xl hover:shadow-emerald-300/60 transition-all border-2 border-emerald-400 transform hover:-translate-y-1"
      >
        <ShieldCheck className="w-7 h-7 mr-2" />
        Verified on VeriChain
      </motion.div>

      <BlockchainExplorerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        trustData={trustData}
      />
    </motion.div>
  );
};

export default PublicBadgeView;