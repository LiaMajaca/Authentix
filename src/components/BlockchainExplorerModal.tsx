import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';

interface BlockchainExplorerModalProps {
  isOpen: boolean;
  onClose: () => void;
  trustData: {
    trustScore: number;
    fraudFlags: number;
    vttTokensEarned: number;
    conversionRateLift: number;
    lastVerification: string;
  };
}

const BlockchainExplorerModal: React.FC<BlockchainExplorerModalProps> = ({ isOpen, onClose, trustData }) => {
  if (!isOpen) return null;

  const mockTransactionHash = "0x7b1c8d9e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c";
  const mockVerificationTimestamp = "2024-07-20 14:30:00 UTC";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4 z-50"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -50, opacity: 0, scale: 0.95 }}
            className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-2xl shadow-blue-500/30 p-8 w-full max-w-lg relative border border-blue-200/50"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg p-1 transition-colors">
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent mb-6">VeriChain Trust Data</h3>

            <div className="space-y-4 mb-6 p-4 bg-gradient-to-br from-slate-50 to-cyan-50 rounded-lg border border-cyan-200/50">
              <p className="text-slate-700"><span className="font-bold text-slate-800">Trust Score:</span> <span className="text-lg font-bold text-cyan-600">{trustData.trustScore}/100</span></p>
              <p className="text-slate-700"><span className="font-bold text-slate-800">Fraud Flags:</span> <span className="text-lg font-bold text-emerald-600">{trustData.fraudFlags}</span></p>
              <p className="text-slate-700"><span className="font-bold text-slate-800">VTT Tokens Earned:</span> <span className="text-lg font-bold text-purple-600">{trustData.vttTokensEarned}</span></p>
              <p className="text-slate-700"><span className="font-bold text-slate-800">Conversion Rate Lift:</span> <span className="text-lg font-bold text-rose-600">+{trustData.conversionRateLift}%</span></p>
              <p className="text-slate-700"><span className="font-bold text-slate-800">Last Verified:</span> {trustData.lastVerification}</p>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-cyan-50 p-6 rounded-lg border-2 border-cyan-300 shadow-md">
              <h4 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <div className="w-3 h-3 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full mr-2 animate-pulse"></div>
                Blockchain Record
              </h4>
              <p className="text-slate-700 text-sm break-all mb-3 p-3 bg-white rounded border border-slate-200">
                <span className="font-bold block text-slate-800 mb-1">Transaction Hash:</span> <span className="font-mono text-cyan-700 text-xs">{mockTransactionHash}</span>
              </p>
              <p className="text-slate-700 text-sm mb-4">
                <span className="font-bold text-slate-800">Timestamp:</span> <span className="text-slate-600">{mockVerificationTimestamp}</span>
              </p>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="inline-flex items-center bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold px-4 py-2 rounded-lg transition-all shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-400/60 transform hover:-translate-y-0.5"
              >
                View on VeriChain Explorer <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BlockchainExplorerModal;