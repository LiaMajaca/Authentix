import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

interface HeroSectionProps {
  onGetVerified: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onGetVerified }) => {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:w-1/2 text-center md:text-left"
          >
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-slate-900 via-blue-700 to-purple-700 bg-clip-text text-transparent mb-6 leading-tight">
              Build Trust. Boost Sales.
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-md mx-auto md:mx-0 leading-relaxed">
              Verify your store once — and let customers shop with confidence.
            </p>
            <button
              onClick={onGetVerified}
              className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-lg
                         bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white
                         shadow-xl shadow-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-400/60 transition-all duration-300 ease-in-out
                         transform hover:-translate-y-1 active:translate-y-0"
            >
              Get Verified
            </button>
          </motion.div>

          {/* Right Image/Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotate: 5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="md:w-1/2 flex justify-center md:justify-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-2xl shadow-blue-500/20 flex items-center justify-center p-6 transform rotate-3 hover:rotate-0 transition-transform duration-300 ease-in-out border border-blue-200/50">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 rounded-2xl"></div>
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <ShieldCheck className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent mb-2">Verified Store</h3>
                <p className="text-slate-600 text-lg font-medium">VeriChain Certified</p>
                <div className="mt-6 inline-flex items-center bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 text-sm font-semibold px-4 py-2 rounded-full border border-emerald-300">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
                  Trust Score: 92/100
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;