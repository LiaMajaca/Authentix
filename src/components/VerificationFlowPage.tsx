import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Loader, XCircle } from 'lucide-react';

interface VerificationFlowPageProps {
  onVerificationComplete: () => void;
}

const VerificationFlowPage: React.FC<VerificationFlowPageProps> = ({ onVerificationComplete }) => {
  const [step, setStep] = useState(0);
  const [identityVerified, setIdentityVerified] = useState(false);
  const [aiScanComplete, setAiScanComplete] = useState(false);
  const [blockchainRecorded, setBlockchainRecorded] = useState(false);

  useEffect(() => {
    if (step === 0) {
      // Step 1: Identity Verification
      setTimeout(() => {
        setIdentityVerified(true);
        setStep(1);
      }, 2000);
    } else if (step === 1) {
      // Step 2: AI Risk Scan
      setTimeout(() => {
        setAiScanComplete(true);
        setStep(2);
      }, 3000);
    } else if (step === 2) {
      // Step 3: Blockchain Record
      setTimeout(() => {
        setBlockchainRecorded(true);
        setStep(3);
        onVerificationComplete();
      }, 2500);
    }
  }, [step, onVerificationComplete]);

  const renderStepIcon = (stepStatus: boolean, currentStep: number) => {
    if (stepStatus) {
      return <CheckCircle className="w-6 h-6 text-emerald-500 animate-pulse" />;
    } else if (step === currentStep) {
      return <Loader className="w-6 h-6 text-cyan-500 animate-spin" />;
    } else {
      return <XCircle className="w-6 h-6 text-slate-400" />;
    }
  };

  const mockTransactionHash = "0x7b1c8d9e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-xl shadow-blue-500/20 border border-blue-200/50"
    >
      <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent mb-2 text-center">Verification Flow</h2>
      <p className="text-slate-600 mb-8 text-center font-medium">We're verifying your store to ensure trust and transparency.</p>

      <div className="space-y-6">
        <div className="flex items-center space-x-4 p-4 rounded-lg bg-gradient-to-r from-slate-50 to-cyan-50 border border-cyan-200/50 hover:border-cyan-300 transition-colors">
          {renderStepIcon(identityVerified, 0)}
          <div>
            <h3 className="text-lg font-semibold text-slate-800">Step 1: Identity Verification</h3>
            <p className="text-slate-600">{identityVerified ? '✓ Verified successfully.' : '⏳ Verifying your identity...'}</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 p-4 rounded-lg bg-gradient-to-r from-slate-50 to-cyan-50 border border-cyan-200/50 hover:border-cyan-300 transition-colors">
          {renderStepIcon(aiScanComplete, 1)}
          <div>
            <h3 className="text-lg font-semibold text-slate-800">Step 2: AI Risk Scan</h3>
            <p className="text-slate-600">{aiScanComplete ? '✓ AI scan complete.' : '⏳ Scanning transactions for risks...'}</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 p-4 rounded-lg bg-gradient-to-r from-slate-50 to-cyan-50 border border-cyan-200/50 hover:border-cyan-300 transition-colors">
          {renderStepIcon(blockchainRecorded, 2)}
          <div>
            <h3 className="text-lg font-semibold text-slate-800">Step 3: Blockchain Record</h3>
            <p className="text-slate-600">
              {blockchainRecorded ? (
                <>
                  ✓ Hash Recorded: <span className="font-mono text-xs bg-slate-200 px-2 py-1 rounded text-slate-700 ml-1">{mockTransactionHash.slice(0, 20)}...</span>
                </>
              ) : (
                '⏳ Recording verification on blockchain...'
              )}
            </p>
          </div>
        </div>
      </div>

      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-10 text-center p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg border-2 border-emerald-300"
        >
          <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">Verification Complete! 🎉</h3>
          <p className="text-slate-700 mb-6 font-medium">Your store is now VeriChain Verified.</p>
          <div className="inline-block bg-gradient-to-r from-emerald-200 to-teal-200 text-emerald-900 px-6 py-3 rounded-full font-bold text-lg shadow-lg border border-emerald-400">
            ✓ VeriChain Verified Badge Preview
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default VerificationFlowPage;