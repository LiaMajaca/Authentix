import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import HowItWorks from './components/HowItWorks';
import SellerCard from './components/SellerCard';
import SellerRegistrationPage from './components/SellerRegistrationPage';
import VerificationFlowPage from './components/VerificationFlowPage';
import SellerDashboardPage from './components/SellerDashboardPage';
import PublicBadgeView from './components/PublicBadgeView';
import { mockSellers } from './data/mockSellers';

type AppState = 'landing' | 'register' | 'verify' | 'dashboard' | 'publicView';

function App() {
  const [appState, setAppState] = useState<AppState>('landing');
  const [registeredStoreName, setRegisteredStoreName] = useState('');

  const handleRegistrationSuccess = (storeName: string) => {
    setRegisteredStoreName(storeName);
    setAppState('verify');
  };

  const handleVerificationComplete = () => {
    setAppState('dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {appState === 'landing' && (
            <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <HeroSection onGetVerified={() => setAppState('register')} />
              <HowItWorks />
              <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-cyan-50 relative">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-bl from-blue-300 to-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                </div>
                <div className="container mx-auto px-4 text-center relative z-10">
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 via-blue-700 to-indigo-700 bg-clip-text text-transparent mb-12">Trusted Stores Showcase</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {mockSellers.slice(0, 3).map((seller) => (
                      <SellerCard key={seller.id} name={seller.name} trustScore={seller.trustScore} imageUrl={seller.imageUrl} />
                    ))}
                  </div>
                </div>
              </section>
            </motion.div>
          )}
          {appState === 'register' && (
            <SellerRegistrationPage key="register" onRegisterSuccess={handleRegistrationSuccess} />
          )}
          {appState === 'verify' && (
            <VerificationFlowPage key="verify" onVerificationComplete={handleVerificationComplete} />
          )}
          {appState === 'dashboard' && (
            <SellerDashboardPage key="dashboard" storeName={registeredStoreName} />
          )}
          {appState === 'publicView' && (
            <PublicBadgeView key="publicView" storeName={registeredStoreName || "Demo Store"} />
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default App;